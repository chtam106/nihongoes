/**
 * Makes the clips of course vocab, useful phrases, kanji, example sentences and dialogues with
 * Google Cloud Text-to-Speech (the Google voices of `src/constants/voicevox.ts`). The reading comes
 * from the furigana and is sent as yomigana, so Google cannot misread a kanji.
 *
 * Needs `GOOGLE_TTS_API_KEY` in `.env.local`. Run with:
 *   pnpm google:audio --samples                       (a few words in Neural2 and Chirp 3 HD voices)
 *   pnpm google:audio --level n5 --from 1 --to 25     (everything the lessons read aloud)
 *   pnpm google:audio --level n5-reference            (the N5 reference page: verb tables, charts, examples)
 *   pnpm google:audio --level kanji:grade-1           (a kanji track: readings + example words)
 *   pnpm google:audio --level kanji-n5 --from 1 --to 20   (the Kanji N5 units)
 *   pnpm google:audio --level kanji-n4 --from 21 --to 50  (the Kanji N4 units)
 *   pnpm google:audio --level all                     (every level above, in that order)
 *   ... --reference                               (a JLPT level: only its reference blocks)
 *   ... --kinds words | sentences                     (one of the two; both when left out)
 *   ... --limit N, --dry-run                          (first N words; print the words, no request)
 *
 * Clips go next to the others, in `voicevox-out/audio/{voice}/`, and are recorded in the same
 * `voicevox-out/cache.json`: a word already made is skipped. `pnpm voicevox:upload` sends them to R2.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { voicevoxAudioPath } from '@/constants/voicevox';
import { yomiganaSsml } from '@/utils/yomigana';
import { encodeM4a, ENCODE_VERSION } from './encode-audio';
import { GOOGLE_SAMPLE_VOICES, googleSpeech, googleUsageLine } from './google-tts';
import {
  collectSiteSentences,
  collectSiteWords,
  GOOGLE_LEVELS,
  hasKanaReading
} from './site-words';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(rootDir, 'voicevox-out');
const cachePath = join(outDir, 'cache.json');
const usagePath = join(outDir, 'google-tts-usage.json');

/** Requests to Google at the same time. */
const CONCURRENCY = 8;
/** The cache is large, so it is saved this often and at the end, not after every clip. */
const CACHE_SAVE_MS = 5000;

const hasFlag = (name: string) => process.argv.includes(`--${name}`);

function argValue(name: string, fallback: string): string {
  const index = process.argv.indexOf(`--${name}`);

  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const readJson = <T>(path: string): Record<string, T> =>
  existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as Record<string, T>) : {};

/** Words whose accent tells the voices apart, sent the way the real clips are. */
const SAMPLE_WORDS: readonly [text: string, reading: string][] = [
  ['箸', 'はし'],
  ['橋', 'はし'],
  ['雨', 'あめ'],
  ['飴', 'あめ'],
  ['学生', 'がくせい'],
  ['食べます', 'たべます'],
  ['日本語', 'にほんご']
];

async function makeSamples() {
  const rows: string[] = [];

  if (!process.env.GOOGLE_TTS_API_KEY) {
    throw new Error('GOOGLE_TTS_API_KEY is missing: add it to .env.local (see README).');
  }

  mkdirSync(join(outDir, 'samples'), { recursive: true });

  for (const voice of GOOGLE_SAMPLE_VOICES) {
    const file = `samples/${voice}.m4a`;

    if (!existsSync(join(outDir, file))) {
      const words = SAMPLE_WORDS.map(([text, reading]) =>
        yomiganaSsml(text, reading).replace(/<\/?speak>/g, '')
      );
      const ssml = `<speak>${words.join('<break time="600ms"/>')}</speak>`;

      try {
        encodeM4a(await googleSpeech(ssml, voice, usagePath), join(outDir, file));
      } catch (error) {
        // One voice refusing the request should not stop the others.
        console.warn(`${voice}\tFAILED: ${String(error)}`);
        rows.push(`<p>${voice}<br>Google báo lỗi</p>`);
        continue;
      }
    }

    // Inside the page, so it plays wherever it is opened.
    const audio = readFileSync(join(outDir, file)).toString('base64');

    rows.push(
      `<p>${voice}<br><audio controls preload="none" src="data:audio/mp4;base64,${audio}"></audio></p>`
    );
  }

  writeFileSync(
    join(outDir, 'google-samples.html'),
    `<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><title>Google TTS - giọng mẫu</title><h1>Google TTS - giọng mẫu</h1><p lang="ja">${SAMPLE_WORDS.map(([text]) => text).join('、')}</p>${rows.join('')}</html>\n`
  );
  console.log('Open voicevox-out/google-samples.html');
}

async function main() {
  const envFile = join(rootDir, '.env.local');

  if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }

  if (hasFlag('samples')) {
    await makeSamples();

    return;
  }

  const limit = Number(argValue('limit', '0'));
  const level = argValue('level', 'n5');
  const from = Number(argValue('from', '1'));
  const to = Number(argValue('to', String(Number.MAX_SAFE_INTEGER)));
  const kinds = argValue('kinds', 'words,sentences').split(',');
  const unknown = kinds.find((kind) => kind !== 'words' && kind !== 'sentences');

  if (unknown !== undefined) {
    throw new Error(`Unknown kind "${unknown}": use words, sentences`);
  }

  // N5 and N4 first: words with the same kana share the clip of the first one made.
  const levels = level === 'all' ? GOOGLE_LEVELS : [level];
  const collected = levels.flatMap((one) => [
    ...(kinds.includes('words') ? collectSiteWords(one, from, to) : []),
    ...(kinds.includes('sentences') ? collectSiteSentences(one, from, to) : [])
  ]);
  const all = hasFlag('reference') ? collected.filter(({ id }) => /:r\d+\./.test(id)) : collected;
  const words = limit > 0 ? all.slice(0, limit) : all;
  const unreadable = words.filter((word) => !hasKanaReading(word));
  const cache = readJson<{ spoken: string }>(cachePath);
  const uploaded = readJson<string>(join(outDir, 'uploaded.json'));
  /** Files made or kept in this run: two words with the same kana share one. */
  const done = new Set<string>();
  let savedAt = Date.now();
  let made = 0;
  let characters = 0;

  const saveCache = () => {
    writeFileSync(cachePath, `${JSON.stringify(cache, null, 2)}\n`);
    savedAt = Date.now();
  };

  const makeClip = async (word: (typeof words)[number]) => {
    const path = voicevoxAudioPath(word.siteText, word.voice);

    if (done.has(path)) {
      return;
    }

    done.add(path);

    const outPath = join(outDir, 'audio', path);
    // Without the kanji: words with the same kana share the clip of the first one made (N5 first).
    const cacheKey = `audio/${path}|${word.reading}|1|e${ENCODE_VERSION}`;

    if (cache[cacheKey] && (existsSync(outPath) || path in uploaded)) {
      return;
    }

    made++;
    characters += Array.from(word.ssml).length;
    console.log(`${word.id}\t${word.text}\t${word.reading}`);

    if (hasFlag('dry-run')) {
      return;
    }

    mkdirSync(dirname(outPath), { recursive: true });
    encodeM4a(await googleSpeech(word.ssml, word.voice, usagePath), outPath);
    cache[cacheKey] = { spoken: word.text };

    if (Date.now() - savedAt > CACHE_SAVE_MS) {
      saveCache();
    }
  };

  // The workers share one queue, so each word is taken once and in order.
  const queue = words.filter(hasKanaReading).values();

  try {
    await Promise.all(
      Array.from({ length: CONCURRENCY }, async () => {
        for (const word of queue) {
          await makeClip(word);
        }
      })
    );
  } finally {
    if (!hasFlag('dry-run')) {
      saveCache();
    }
  }

  console.log(
    `${hasFlag('dry-run') ? 'To make' : 'Made'}: ${made} clips, ${characters} characters; ${done.size - made} already there`
  );
  console.log(googleUsageLine(usagePath));

  if (unreadable.length > 0) {
    for (const word of unreadable) {
      console.error(`${word.id}\t${word.text}\tno kana reading: add furigana`);
    }
    process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
