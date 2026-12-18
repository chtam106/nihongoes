/**
 * Uploads the VOICEVOX clips in `voicevox-out/audio/` to the Cloudflare R2 bucket the site plays
 * them from (`NEXT_PUBLIC_VOICEVOX_AUDIO_URL`). Only new or changed files are sent: the sha256 of
 * every uploaded file is kept in `voicevox-out/uploaded.json`.
 *
 * A file name is the hash of the text it speaks, not of its reading, so a clip remade after a
 * reading fix keeps its name. When an upload replaces a clip that was already on R2 with other
 * bytes, its revision in `src/constants/voicevox-revisions.json` goes up by one, and the site asks
 * for it as `?v=N`: browsers and the Cloudflare cache see a new URL and fetch the new clip, while
 * every other clip stays cached for a year. Upload first, then deploy the site with that file.
 *
 * After each upload the two records (`cache.json`: what pnpm voicevox:audio made, `uploaded.json`:
 * what is on R2) are backed up to `_meta/` in the bucket. If `voicevox-out/` is lost, `--restore`
 * brings them back, and pnpm voicevox:audio then skips every clip already on R2 instead of making
 * them all again.
 *
 * Needs in `.env.local` (an R2 API token with Object Read & Write on the bucket):
 *   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
 * Run with:
 *   pnpm voicevox:upload             (upload what changed)
 *   pnpm voicevox:upload --dry-run   (list what would be uploaded)
 *   pnpm voicevox:upload --force     (upload everything again)
 *   pnpm voicevox:upload --restore   (download the records from R2 into voicevox-out/)
 *   pnpm voicevox:upload --headers   (set CACHE_CONTROL again on every clip already on R2)
 *
 * Uses the S3-compatible API with a hand-rolled SigV4 signature, so it needs no AWS SDK.
 */
import { createHash, createHmac } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(rootDir, 'voicevox-out');
const audioDir = join(outDir, 'audio');
const recordPath = join(outDir, 'uploaded.json');
const cachePath = join(outDir, 'cache.json');
const revisionsPath = join(rootDir, 'src', 'constants', 'voicevox-revisions.json');
/** The local records backed up to the bucket, by file name under `_meta/`. */
const META_FILES = { 'cache.json': cachePath, 'uploaded.json': recordPath };
const CONCURRENCY = 8;
/** A clip never changes under its URL: a remade one gets a new `?v=N` (see the top of this file). */
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');
const restore = process.argv.includes('--restore');
const headers = process.argv.includes('--headers');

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

/** One request signed with AWS Signature V4 (region `auto`, service `s3`). */
async function r2Request(
  config: R2Config,
  method: 'GET' | 'PUT',
  key: string,
  body?: Buffer,
  extraHeaders: Record<string, string> = {}
): Promise<Response> {
  const host = `${config.accountId}.r2.cloudflarestorage.com`;
  const path = `/${config.bucket}/${key.split('/').map(encodeURIComponent).join('/')}`;
  const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, '');
  const day = amzDate.slice(0, 8);
  const payloadHash = sha256(body ?? '');
  const headers: Record<string, string> = {
    ...extraHeaders,
    host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate
  };
  const signedHeaders = Object.keys(headers).sort().join(';');
  const canonicalRequest = [
    method,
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

  return fetch(`https://${host}${path}`, {
    method,
    headers: {
      ...headers,
      authorization: `AWS4-HMAC-SHA256 Credential=${config.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`
    },
    body: body && new Uint8Array(body)
  });
}

async function putObject(
  config: R2Config,
  key: string,
  body: Buffer,
  contentType = 'audio/mp4',
  cacheControl = CACHE_CONTROL
): Promise<void> {
  const response = await r2Request(config, 'PUT', key, body, {
    'cache-control': cacheControl,
    'content-type': contentType
  });

  if (!response.ok) {
    throw new Error(`PUT ${key}: ${response.status} ${await response.text()}`);
  }
}

/** Sets CACHE_CONTROL on a clip already on R2 by copying it onto itself (no re-upload). */
async function resetHeaders(config: R2Config, key: string): Promise<void> {
  const source = `/${config.bucket}/${key.split('/').map(encodeURIComponent).join('/')}`;
  let response: Response | undefined;

  // R2 answers 429 when one object is written too often (for example during an upload run), and a
  // long run meets the odd dropped connection: wait and try again.
  for (let attempt = 0; ; attempt++) {
    try {
      response = await r2Request(config, 'PUT', key, undefined, {
        'cache-control': CACHE_CONTROL,
        'content-type': 'audio/mp4',
        'x-amz-copy-source': source,
        'x-amz-metadata-directive': 'REPLACE'
      });
    } catch (error) {
      if (attempt === 5) {
        throw error;
      }
    }

    if ((response && response.status !== 429) || attempt === 5) {
      break;
    }

    response = undefined;
    await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt));
  }

  if (!response) {
    throw new Error(`COPY ${key}: no response`);
  }

  if (!response.ok) {
    throw new Error(`COPY ${key}: ${response.status} ${await response.text()}`);
  }
}

/** Runs task on every item, CONCURRENCY at a time, logging progress. */
async function runAll<T>(items: T[], task: (item: T) => Promise<void>, onProgress?: () => void) {
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < items.length) {
      await task(items[next++]);
      done++;

      if (done % 50 === 0 || done === items.length) {
        onProgress?.();
        console.log(`${done} / ${items.length}`);
      }
    }
  };

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  return done;
}

/** Copies the local records to `_meta/` in the bucket. */
async function backupMeta(config: R2Config): Promise<void> {
  for (const [name, path] of Object.entries(META_FILES)) {
    if (existsSync(path)) {
      await putObject(config, `_meta/${name}`, readFileSync(path), 'application/json', 'no-store');
    }
  }
}

/** Downloads the records from `_meta/`; a local copy is kept unless --force. */
async function restoreMeta(config: R2Config): Promise<void> {
  mkdirSync(outDir, { recursive: true });

  for (const [name, path] of Object.entries(META_FILES)) {
    if (existsSync(path) && !force) {
      console.log(`voicevox-out/${name} already exists: kept (--force to replace it)`);
      continue;
    }

    const response = await r2Request(config, 'GET', `_meta/${name}`);

    if (!response.ok) {
      throw new Error(`GET _meta/${name}: ${response.status} ${await response.text()}`);
    }

    writeFileSync(path, Buffer.from(await response.arrayBuffer()));
    console.log(`Restored voicevox-out/${name}`);
  }
}

function readConfig(): R2Config {
  return {
    accountId: requireEnv('R2_ACCOUNT_ID'),
    accessKeyId: requireEnv('R2_ACCESS_KEY_ID'),
    secretAccessKey: requireEnv('R2_SECRET_ACCESS_KEY'),
    bucket: requireEnv('R2_BUCKET')
  };
}

async function main() {
  const envFile = join(rootDir, '.env.local');

  if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }

  if (restore) {
    await restoreMeta(readConfig());

    return;
  }

  if (headers) {
    const keys = Object.keys(
      JSON.parse(readFileSync(recordPath, 'utf8')) as Record<string, string>
    );
    const config = readConfig();

    console.log(`${keys.length} clips to update`);

    if (!dryRun) {
      await runAll(keys, (key) => resetHeaders(config, key));
      console.log(`Done: cache-control is now "${CACHE_CONTROL}".`);
    }

    return;
  }

  if (!existsSync(audioDir)) {
    throw new Error('voicevox-out/audio is empty: run pnpm voicevox:audio first.');
  }

  // Read even with --force, so a clip that comes back with other bytes still gets a new revision.
  const record: Record<string, string> = existsSync(recordPath)
    ? (JSON.parse(readFileSync(recordPath, 'utf8')) as Record<string, string>)
    : {};
  const revisions: Record<string, number> = existsSync(revisionsPath)
    ? (JSON.parse(readFileSync(revisionsPath, 'utf8')) as Record<string, number>)
    : {};
  const pending = listFiles(audioDir)
    .map((path) => {
      const body = readFileSync(path);

      return { key: relative(audioDir, path).split(sep).join('/'), body, hash: sha256(body) };
    })
    .filter((file) => force || record[file.key] !== file.hash);
  const replaced = pending.filter((file) => record[file.key] && record[file.key] !== file.hash);
  const saveRevisions = () => {
    const sorted = Object.fromEntries(
      Object.entries(revisions).sort(([a], [b]) => a.localeCompare(b))
    );

    writeFileSync(revisionsPath, `${JSON.stringify(sorted, null, 2)}\n`);
  };

  console.log(
    `${pending.length} files to upload, ${replaced.length} of them replacing an older clip`
  );

  if (dryRun || pending.length === 0) {
    pending.slice(0, 20).forEach((file) => console.log(`  ${file.key}`));

    return;
  }

  const config = readConfig();
  let done: number;

  try {
    done = await runAll(
      pending,
      async (file) => {
        await putObject(config, file.key, file.body);

        // A clip that was on R2 with other bytes: a new revision, so caches fetch it again.
        if (record[file.key] && record[file.key] !== file.hash) {
          revisions[file.key] = (revisions[file.key] ?? 1) + 1;
        }

        record[file.key] = file.hash;
      },
      // Save as we go, so a stopped run does not upload the same files again.
      () => {
        writeFileSync(recordPath, `${JSON.stringify(record, null, 2)}\n`);
        saveRevisions();
      }
    );
  } finally {
    writeFileSync(recordPath, `${JSON.stringify(record, null, 2)}\n`);
    saveRevisions();
  }

  await backupMeta(config);

  console.log(`Done: uploaded ${done} files to ${config.bucket}.`);

  if (replaced.length > 0) {
    console.log(
      `${replaced.length} clips have a new revision in src/constants/voicevox-revisions.json: deploy the site so it asks for them.`
    );
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
