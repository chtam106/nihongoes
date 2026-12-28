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
 *   ... --voice ja-JP-Neural2-C      (only the clips of one voice folder)
 *   pnpm voicevox:upload --restore   (download the records from R2 into voicevox-out/)
 *   pnpm voicevox:upload --headers   (set CACHE_CONTROL again on every clip already on R2)
 *   ... --over-free                  (go on even when the run would pass the free Class A operations)
 *   pnpm voicevox:prune              (list clips the site can no longer play, on R2 and in voicevox-out/)
 *   pnpm voicevox:prune --delete     (delete them: from R2, voicevox-out/ and the records)
 *
 * A clip goes stale when the text the site speaks changes (a new hash, a new file: an edited
 * sentence, or a kanji example word, which is named after its kana reading) or a voice stops being
 * used for it. A sentence reading fix keeps the file name (ruby is not part of it), so it leaves
 * nothing stale. `pnpm voicevox:prune` first
 * writes every clip the site can play (`voicevox:audio --list-paths`), then compares.
 *
 * `voicevox-out/r2-usage.json` keeps what the free tier limits: every request by UTC month (a PUT
 * is a Class A operation, a GET Class B; retries count too, since R2 bills every request) and the
 * size of the clips on R2 now (storage is a level, not a monthly count). Each run prints both
 * against the free allowance and stops before going past it (see checkFreeTier).
 *
 * Uses the S3-compatible API with a hand-rolled SigV4 signature, so it needs no AWS SDK.
 */
import { createHash, createHmac } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync
} from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(rootDir, 'voicevox-out');
const audioDir = join(outDir, 'audio');
const recordPath = join(outDir, 'uploaded.json');
const cachePath = join(outDir, 'cache.json');
const usagePath = join(outDir, 'r2-usage.json');
const revisionsPath = join(rootDir, 'src', 'constants', 'voicevox-revisions.json');
/** The local records backed up to the bucket, by file name under `_meta/`. */
const META_FILES = {
  'cache.json': cachePath,
  'uploaded.json': recordPath,
  'r2-usage.json': usagePath,
  'timepoints.json': join(outDir, 'timepoints.json')
};
/**
 * The R2 free allowance: Class A operations (writes, copies) and Class B (reads) each month, and
 * storage (10 GB-month: under 10 GB stored all month is free; counted in decimal GB to be safe).
 */
const FREE_TIER = {
  classA: 1_000_000,
  classB: 10_000_000,
  storageBytes: 10_000_000_000
};
const CONCURRENCY = 8;
/** A clip never changes under its URL: a remade one gets a new `?v=N` (see the top of this file). */
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');
const restore = process.argv.includes('--restore');
const headers = process.argv.includes('--headers');
const overFree = process.argv.includes('--over-free');
const voiceIndex = process.argv.indexOf('--voice');
/** The only folder of `voicevox-out/audio` to send, or '' for all. */
const voiceFolder = voiceIndex >= 0 ? (process.argv[voiceIndex + 1] ?? '') : '';
const prune = process.argv.includes('--prune');
const deleteStale = process.argv.includes('--delete');
const expectedPath = join(outDir, 'expected-paths.json');

type MonthOperations = { classA: number; classB: number };
type R2Usage = {
  /** Size of the clips on R2 when last measured (the clips in uploaded.json, from their local files). */
  storage?: { bytes: number; measuredAt: string };
  /** Requests by UTC month (`2026-12`). */
  months: Record<string, MonthOperations>;
};

function readUsage(): R2Usage {
  return existsSync(usagePath)
    ? (JSON.parse(readFileSync(usagePath, 'utf8')) as R2Usage)
    : { months: {} };
}

const currentMonth = () => new Date().toISOString().slice(0, 7);
const formatCount = (value: number) => value.toLocaleString('en-US');
const formatBytes = (bytes: number) => `${(bytes / 1_000_000).toFixed(1)} MB`;

/** Total size of these clips, from their local files; a clip whose file is gone counts as 0. */
function clipBytes(keys: string[]): number {
  return keys.reduce((sum, key) => {
    const path = join(audioDir, key);

    return sum + (existsSync(path) ? statSync(path).size : 0);
  }, 0);
}

/**
 * Stops before a run that would take this month's Class A operations, or the storage, past the free
 * allowance, unless --over-free: going over is billed, so the user decides first (per the user's
 * choice).
 */
function checkFreeTier(plannedWrites: number, storageAfter?: number): void {
  if (overFree) {
    return;
  }

  const used = readUsage().months[currentMonth()]?.classA ?? 0;
  const problems: string[] = [];

  if (used + plannedWrites > FREE_TIER.classA) {
    problems.push(
      `about ${formatCount(plannedWrites)} writes on top of ${formatCount(used)} this month, past the ${formatCount(FREE_TIER.classA)} free Class A operations`
    );
  }

  if (storageAfter !== undefined && storageAfter > FREE_TIER.storageBytes) {
    problems.push(
      `${formatBytes(storageAfter)} stored afterwards, past the ${formatBytes(FREE_TIER.storageBytes)} free storage`
    );
  }

  if (problems.length > 0) {
    throw new Error(
      `This run would make ${problems.join(', and ')}. Run again with --over-free to go on anyway.`
    );
  }
}

/** Requests sent by this run, added to the month's total at the end. */
const runOperations = {
  classA: 0,
  classB: 0
};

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
  method: 'GET' | 'PUT' | 'DELETE',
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

  // R2 does not bill a DELETE.
  if (method !== 'DELETE') {
    runOperations[method === 'PUT' ? 'classA' : 'classB']++;
  }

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

    if (response.status === 404) {
      console.log(`_meta/${name} is not on R2: skipped`);
      continue;
    }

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
      checkFreeTier(keys.length);
      await runAll(keys, (key) => resetHeaders(config, key));
      console.log(`Done: cache-control is now "${CACHE_CONTROL}".`);
    }

    return;
  }

  if (prune) {
    await pruneStale();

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
  const pending = listFiles(join(audioDir, voiceFolder))
    .map((path) => {
      const body = readFileSync(path);

      return {
        key: relative(audioDir, path).split(sep).join('/'),
        body,
        hash: sha256(body)
      };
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

  // Each clip is one write, plus the records backed up to _meta/ afterwards; the storage is the
  // clips that stay as they are plus the new and replaced ones.
  const pendingKeys = new Set(pending.map((file) => file.key));

  checkFreeTier(
    pending.length + Object.keys(META_FILES).length,
    clipBytes(Object.keys(record).filter((key) => !pendingKeys.has(key))) +
      pending.reduce((sum, file) => sum + file.body.length, 0)
  );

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

/**
 * Clips on R2 (`uploaded.json`) or in voicevox-out/audio that the site can no longer play: listed,
 * and with --delete removed from R2, from disk, and from the records (uploaded, cache, revisions).
 */
async function pruneStale(): Promise<void> {
  if (!existsSync(expectedPath)) {
    throw new Error('No expected-paths.json: run pnpm voicevox:prune (it lists them first).');
  }

  const expected = new Set(JSON.parse(readFileSync(expectedPath, 'utf8')) as string[]);
  const record: Record<string, string> = existsSync(recordPath)
    ? (JSON.parse(readFileSync(recordPath, 'utf8')) as Record<string, string>)
    : {};
  const local = existsSync(audioDir)
    ? listFiles(audioDir).map((path) => relative(audioDir, path).split(sep).join('/'))
    : [];
  const known = new Set([...Object.keys(record), ...local]);
  const stale = [...known].filter((key) => !expected.has(key)).sort();
  const onR2 = stale.filter((key) => key in record);
  const byVoice = new Map<string, number>();

  for (const key of stale) {
    const voice = key.split('/')[0];

    byVoice.set(voice, (byVoice.get(voice) ?? 0) + 1);
  }

  console.log(
    `${expected.size} clips the site can play; ${stale.length} of ${known.size} clips are stale (${onR2.length} on R2, ${formatBytes(clipBytes(stale))} on disk): ${[
      ...byVoice
    ]
      .map(([voice, count]) => `${voice} ${count}`)
      .join(', ')}`
  );
  stale.slice(0, 20).forEach((key) => console.log(`  ${key}`));

  if (!deleteStale || stale.length === 0) {
    if (stale.length > 0) {
      console.log('Run pnpm voicevox:prune --delete to delete them.');
    }

    return;
  }

  // A wrong expected list would delete clips the site still plays: refuse a sweep that big.
  if (stale.length > known.size / 4 && !force) {
    throw new Error(
      `${stale.length} of ${known.size} clips would go: check expected-paths.json, or pass --force.`
    );
  }

  const config = readConfig();
  const cache = existsSync(cachePath)
    ? (JSON.parse(readFileSync(cachePath, 'utf8')) as Record<string, unknown>)
    : {};
  const revisions: Record<string, number> = existsSync(revisionsPath)
    ? (JSON.parse(readFileSync(revisionsPath, 'utf8')) as Record<string, number>)
    : {};
  const staleSet = new Set(stale);

  await runAll(onR2, async (key) => {
    const response = await r2Request(config, 'DELETE', key);

    if (!response.ok && response.status !== 404) {
      throw new Error(`DELETE ${key}: ${response.status} ${await response.text()}`);
    }

    delete record[key];
  });

  for (const key of stale) {
    rmSync(join(audioDir, key), { force: true });
    delete revisions[key];
  }

  for (const cacheKey of Object.keys(cache)) {
    if (staleSet.has(cacheKey.split('|')[0].slice('audio/'.length))) {
      delete cache[cacheKey];
    }
  }

  writeFileSync(recordPath, `${JSON.stringify(record, null, 2)}\n`);
  writeFileSync(cachePath, `${JSON.stringify(cache, null, 2)}\n`);
  writeFileSync(revisionsPath, `${JSON.stringify(revisions, null, 2)}\n`);
  await backupMeta(config);
  console.log(
    `Done: deleted ${onR2.length} clips from ${config.bucket} and ${stale.length} from voicevox-out.`
  );
}

/**
 * Adds this run's requests`);
 to its UTC month in r2-usage.json, measures the storage again, and
 * prints both against the free allowance.
 */
function recordOperations(): void {
  if (runOperations.classA === 0 && runOperations.classB === 0) {
    return;
  }

  const usage = readUsage();
  const month = currentMonth();
  const total = usage.months[month] ?? {
    classA: 0,
    classB: 0
  };

  total.classA += runOperations.classA;
  total.classB += runOperations.classB;
  usage.months[month] = total;

  if (existsSync(recordPath)) {
    usage.storage = {
      bytes: clipBytes(Object.keys(JSON.parse(readFileSync(recordPath, 'utf8')) as object)),
      measuredAt: new Date().toISOString()
    };
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(usagePath, `${JSON.stringify(usage, null, 2)}\n`);

  const share = (used: number, free: number, format = formatCount) =>
    `${format(used)} / ${format(free)} free (${((used / free) * 100).toFixed(1)}%)`;

  console.log(
    `R2 in ${month} (UTC): Class A ${share(total.classA, FREE_TIER.classA)}, Class B ${share(total.classB, FREE_TIER.classB)}${usage.storage ? `, storage ${share(usage.storage.bytes, FREE_TIER.storageBytes, formatBytes)}` : ''}`
  );
}

main().then(recordOperations, (error: unknown) => {
  recordOperations();
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
