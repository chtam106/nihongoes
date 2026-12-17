/**
 * Uploads the VOICEVOX clips in `voicevox-out/audio/` to the Cloudflare R2 bucket the site plays
 * them from (`NEXT_PUBLIC_VOICEVOX_AUDIO_URL`). Only new or changed files are sent: the sha256 of
 * every uploaded file is kept in `voicevox-out/uploaded.json`.
 *
 * Needs in `.env.local` (an R2 API token with Object Read & Write on the bucket):
 *   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
 * Run with:
 *   pnpm voicevox:upload             (upload what changed)
 *   pnpm voicevox:upload --dry-run   (list what would be uploaded)
 *   pnpm voicevox:upload --force     (upload everything again)
 *
 * Uses the S3-compatible API with a hand-rolled SigV4 signature, so it needs no AWS SDK.
 */
import { createHash, createHmac } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(rootDir, 'voicevox-out');
const audioDir = join(outDir, 'audio');
const recordPath = join(outDir, 'uploaded.json');
const CONCURRENCY = 8;
/** A file name is the hash of the text it speaks, so a cached copy is right for as long as it is kept. */
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');

const sha256 = (data: Buffer | string) => createHash('sha256').update(data).digest('hex');
const hmac = (key: Buffer | string, data: string) =>
  createHmac('sha256', key).update(data).digest();

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is missing: add it to .env.local (see scripts/voicevox-upload.ts).`);
  }

  return value;
}

function listFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);

    if (entry.isDirectory()) {
      return listFiles(path);
    }

    return entry.name.endsWith('.m4a') ? [path] : [];
  });
}

type R2Config = { accountId: string; accessKeyId: string; secretAccessKey: string; bucket: string };

/** PUT one object with an AWS Signature V4 header (region `auto`, service `s3`). */
async function putObject(config: R2Config, key: string, body: Buffer): Promise<void> {
  const host = `${config.accountId}.r2.cloudflarestorage.com`;
  const path = `/${config.bucket}/${key.split('/').map(encodeURIComponent).join('/')}`;
  const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, '');
  const day = amzDate.slice(0, 8);
  const payloadHash = sha256(body);
  const headers: Record<string, string> = {
    'cache-control': CACHE_CONTROL,
    'content-type': 'audio/mp4',
    host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate
  };
  const signedHeaders = Object.keys(headers).sort().join(';');
  const canonicalRequest = [
    'PUT',
    path,
    '',
    ...Object.keys(headers)
      .sort()
      .map((name) => `${name}:${headers[name]}`),
    '',
    signedHeaders,
    payloadHash
  ].join('\n');
  const scope = `${day}/auto/s3/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256(canonicalRequest)].join('\n');
  const signingKey = hmac(
    hmac(hmac(hmac(`AWS4${config.secretAccessKey}`, day), 'auto'), 's3'),
    'aws4_request'
  );
  const signature = createHmac('sha256', signingKey).update(stringToSign).digest('hex');
  const response = await fetch(`https://${host}${path}`, {
    method: 'PUT',
    headers: {
      ...headers,
      authorization: `AWS4-HMAC-SHA256 Credential=${config.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`
    },
    body: new Uint8Array(body)
  });

  if (!response.ok) {
    throw new Error(`PUT ${key}: ${response.status} ${await response.text()}`);
  }
}

async function main() {
  const envFile = join(rootDir, '.env.local');

  if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }

  if (!existsSync(audioDir)) {
    throw new Error('voicevox-out/audio is empty: run pnpm voicevox:audio first.');
  }

  const record: Record<string, string> =
    existsSync(recordPath) && !force
      ? (JSON.parse(readFileSync(recordPath, 'utf8')) as Record<string, string>)
      : {};
  const pending = listFiles(audioDir)
    .map((path) => {
      const body = readFileSync(path);

      return { key: relative(audioDir, path).split(sep).join('/'), body, hash: sha256(body) };
    })
    .filter((file) => record[file.key] !== file.hash);

  console.log(`${pending.length} files to upload`);

  if (dryRun || pending.length === 0) {
    pending.slice(0, 20).forEach((file) => console.log(`  ${file.key}`));

    return;
  }

  const config: R2Config = {
    accountId: requireEnv('R2_ACCOUNT_ID'),
    accessKeyId: requireEnv('R2_ACCESS_KEY_ID'),
    secretAccessKey: requireEnv('R2_SECRET_ACCESS_KEY'),
    bucket: requireEnv('R2_BUCKET')
  };
  let done = 0;
  let next = 0;

  const worker = async () => {
    while (next < pending.length) {
      const file = pending[next++];

      await putObject(config, file.key, file.body);
      record[file.key] = file.hash;
      done++;

      if (done % 50 === 0 || done === pending.length) {
        // Save as we go, so a stopped run does not upload the same files again.
        writeFileSync(recordPath, `${JSON.stringify(record, null, 2)}\n`);
        console.log(`${done} / ${pending.length}`);
      }
    }
  };

  try {
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  } finally {
    writeFileSync(recordPath, `${JSON.stringify(record, null, 2)}\n`);
  }

  console.log(`Done: uploaded ${done} files to ${config.bucket}.`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
