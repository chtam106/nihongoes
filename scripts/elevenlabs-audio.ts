/**
 * Makes the clips of lesson conversations and grammar mini dialogues with ElevenLabs. Not used by
 * the site yet: see the ElevenLabs bullet in `.claude/rules/audio.md`.
 *
 * Needs `ELEVENLABS_API_KEY` in `.env.local`. Run with:
 *   pnpm elevenlabs:audio --level n5 --from 1 --to 12
 *   ... --limit N, --dry-run     (first N lines; print what would be sent, no request)
 *   ... --remaster               (filter the kept originals again after changing SOFTEN_S, no request)
 *
 * Clips go to `voicevox-out/elevenlabs/{voice}/`, outside `voicevox-out/audio` so that
 * `pnpm voicevox:upload` does not send them. A line already made with the same text is skipped.
 * What ElevenLabs sent is kept in `voicevox-out/elevenlabs-raw/`.
 * `voicevox-out/elevenlabs-{level}-{from}-{to}.html` is a page to listen to them.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';
import { getCourse, isCourseLevel } from '@/constants/courses';
import {
  conversationVoices,
  miniDialogueVoices,
  READING_VOICE,
  voicevoxAudioPath,
  voicevoxVoiceOf
} from '@/constants/voicevox';
import type { RubyText } from '@/types/course';
import { parseRubyText } from '@/utils/ruby-text';
import { sentenceReading } from '@/utils/spoken-reading';
import { encodeM4a } from './encode-audio';
import { LINE_TAGS } from './elevenlabs-tags';

const MODEL = 'eleven_v4';
/** Credits a month after which the script stops (per the user's choice): the free plan has 10,000. */
const MONTHLY_LIMIT = 9_000;
/** Requests at the same time. */
const CONCURRENCY = 2;

/**
 * The voices of the free plan, by the VOICEVOX voice of the same speaker (`DIALOGUE_VOICES`), so
 * the n-th man or woman of a scene is the same person in both.
 */
const VOICES: Readonly<Record<number, { name: string; id: string }>> = {
  14: {
    name: 'Sarah',
    id: 'EXAVITQu4vr4xnSDxMaL'
  },
  30: {
    name: 'Jessica',
    id: 'cgSgspJ2msm6clMCkdW9'
  },
  8: {
    name: 'Laura',
    id: 'FGY2WhTYpPnrIDTdsKH5'
  },
  21: {
    name: 'Brian',
    id: 'nPczCjzI2devNBz1zQrb'
  },
  11: {
    name: 'George',
    id: 'JBFqnCBsd6RMkjVDRZzb'
  },
  13: {
    name: 'Bill',
    id: 'pqHfZKP75CvOlQylNhV4'
  }
};

/**
 * These voices hiss on "s" (5 to 10 dB over the VOICEVOX and Google clips). The part above 4.5 kHz
 * is pressed down only while it is loud, then the top is lowered a little (per the user's choice
 * of three strengths).
 */
const SOFTEN_S = [
  'asplit[a][b]',
  '[a]lowpass=f=4500,lowpass=f=4500[low]',
  '[b]highpass=f=4500,highpass=f=4500,acompressor=threshold=0.02:ratio=6:attack=1:release=40[high]',
  '[low][high]amix=inputs=2,volume=2,highshelf=f=6000:width_type=q:w=0.7:g=-3'
].join(';');

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(rootDir, 'voicevox-out');
const cachePath = join(outDir, 'elevenlabs-cache.json');
const usagePath = join(outDir, 'elevenlabs-usage.json');

const hasFlag = (name: string) => process.argv.includes(`--${name}`);

function argValue(name: string, fallback: string): string {
  const index = process.argv.indexOf(`--${name}`);

  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const readJson = <T>(path: string): Record<string, T> =>
  existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as Record<string, T>) : {};

const saveJson = (path: string, value: unknown) =>
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);

type Line = {
  id: string;
  scene: string;
  speaker: string;
  /** What the site shows and speaks: names the file. */
  text: string;
  reading: string;
  /** What ElevenLabs is sent. */
  sent: string;
  voice: { name: string; id: string };
  /** Under `voicevox-out/elevenlabs/`. */
  file: string;
};

/** Digits read one by one (a phone number), each with its own furigana. */
const DIGIT_BY_DIGIT = /(?:\{\d\|[^{}]+\}){2,}/g;
/** A number whose reading changes with its counter (`{4時|よじ}`, `{2人|ふたり}`), but not `{1か|いっか}月`. */
const FUSED_NUMBER = /\{\d+[^\d|{}か,]+\|([^{}]+)\}/g;
/** 何 before kana (なに / なん) and 方 (かた / ほう) have two common readings. */
const TWO_READINGS = /\{(?:何\|([^{}]+)\}(?!\{)|方\|([^{}]+)\})/g;

/**
 * The model takes no reading, so what it may misread is written in kana; the rest keeps its kanji
 * and digits, which it reads more naturally.
 */
const sentText = (ja: RubyText) =>
  parseRubyText(
    ja
      .replace(DIGIT_BY_DIGIT, (digits) => digits.replace(/\{\d\|([^{}]+)\}/g, '$1'))
      .replace(FUSED_NUMBER, '$1')
      .replace(TWO_READINGS, (_, what?: string, which?: string) => what ?? which ?? '')
  ).text;

function dialogueLine(
  key: string,
  scene: string,
  speaker: string,
  ja: RubyText,
  speakerVoice: number | undefined
): Line {
  const voice = VOICES[speakerVoice ?? -1];

  if (!voice) {
    throw new Error(`${key}: no ElevenLabs voice for the voice ${speakerVoice} (${speaker})`);
  }

  const { text } = parseRubyText(ja);
  const tag = LINE_TAGS[key];

  return {
    id: key,
    scene,
    speaker,
    text,
    reading: sentenceReading(ja),
    sent: `${tag ? `[${tag}] ` : ''}${sentText(ja)}`,
    voice,
    file: `${voice.name}/${basename(voicevoxAudioPath(text, READING_VOICE))}`
  };
}

function collectLines(level: string, from: number, to: number): Line[] {
  if (!isCourseLevel(level)) {
    throw new Error(`Unknown level: ${level}`);
  }

  return getCourse(level, 'vi')
    .lessons.filter(({ number }) => number >= from && number <= to)
    .flatMap((lesson) => [
      ...(lesson.conversation ?? []).flatMap((scene) => {
        const voices = conversationVoices(scene.speakers, scene.lines);

        return scene.lines.map((line, index) =>
          dialogueLine(
            `${level}:${scene.id}:${index}`,
            `Bài ${lesson.number}: ${scene.title}`,
            scene.speakers.find(({ id }) => id === line.speakerId)?.name ?? line.speakerId,
            line.ja,
            voicevoxVoiceOf(voices.get(line.speakerId) ?? READING_VOICE)
          )
        );
      }),
      ...lesson.grammar.flatMap(({ examples }) =>
        [...new Set(examples.flatMap(({ dialogueGroup }) => dialogueGroup ?? []))].flatMap(
          (group) => {
            const lines = examples.filter(({ dialogueGroup }) => dialogueGroup === group);
            const voices = miniDialogueVoices(lines);

            return lines.map((line, index) =>
              dialogueLine(
                `${level}:${group}:${index}`,
                `Bài ${lesson.number}: mini dialogue`,
                line.speaker?.name ?? '',
                line.ja,
                voicevoxVoiceOf(voices[index])
              )
            );
          }
        )
      )
    ]);
}

const month = () => new Date().toISOString().slice(0, 7);
const creditsUsed = () => readJson<number>(usagePath)[month()] ?? 0;

function addCredits(credits: number) {
  saveJson(usagePath, {
    ...readJson<number>(usagePath),
    [month()]: creditsUsed() + credits
  });
}

/** Speaks one line; returns an MP3 file. */
async function speak(sent: string, voiceId: string, key: string): Promise<ArrayBuffer> {
  const credits = Array.from(sent).length;

  for (let attempt = 1; ; attempt++) {
    if (creditsUsed() + credits > MONTHLY_LIMIT) {
      throw new Error(`Stopped: the next line would pass ${MONTHLY_LIMIT} credits in ${month()}.`);
    }

    // Counted before it is sent: a request that fails halfway may still be billed.
    addCredits(credits);

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': key
        },
        body: JSON.stringify({
          text: sent,
          model_id: MODEL,
          language_code: 'ja'
        })
      }
    ).catch((error: unknown) => {
      if (attempt === 4) {
        throw error;
      }

      return null;
    });

    if (response?.ok) {
      return response.arrayBuffer();
    }

    if (response) {
      // Refused, so not billed.
      addCredits(-credits);

      if (attempt === 4 || (response.status !== 429 && response.status < 500)) {
        throw new Error(`ElevenLabs: ${response.status} ${await response.text()}`);
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 5000 * attempt));
  }
}

const clipPath = (file: string) => join(outDir, 'elevenlabs', file);
const rawPath = (file: string) => join(outDir, 'elevenlabs-raw', file.replace(/\.m4a$/, '.src'));

/** The site's clip from the kept original: softer "s", then the loudness of the other clips. */
function master(file: string) {
  const path = clipPath(file);
  const softened = `${path}.soft.wav`;

  mkdirSync(dirname(path), { recursive: true });
  execFileSync(
    ffmpegInstaller.path,
    ['-y', '-loglevel', 'error', '-i', rawPath(file), '-filter_complex', SOFTEN_S, softened],
    { stdio: 'inherit' }
  );
  encodeM4a(new Uint8Array(readFileSync(softened)).buffer, path);
  rmSync(softened);
}

/** Every scene with its lines to play one by one or in a row. The audio is inside the page. */
function listeningPage(title: string, lines: readonly Line[]): string {
  const scenes = new Map<string, Line[]>();

  for (const line of lines) {
    const key = line.id.slice(0, line.id.lastIndexOf(':'));

    scenes.set(key, [...(scenes.get(key) ?? []), line]);
  }

  const sections = [...scenes.values()].map((scene) => {
    const rows = scene.map((line) => {
      const path = clipPath(line.file);
      const audio = existsSync(path)
        ? `<audio controls preload="none" src="data:audio/mp4;base64,${readFileSync(path).toString('base64')}"></audio>`
        : '(chưa có)';

      return `<p><b>${line.speaker}</b> (${line.voice.name}): <span lang="ja">${line.text}</span><br><small lang="ja">${line.reading}</small><br>${audio}</p>`;
    });

    return `<section><h2>${scene[0].scene}</h2><button>Nghe cả đoạn</button>${rows.join('')}</section>`;
  });
  const script = `let timer;document.addEventListener('click',(e)=>{const s=e.target.closest('button')?.parentElement;if(!s)return;clearTimeout(timer);document.querySelectorAll('audio').forEach((a)=>{a.onended=null;a.pause();a.currentTime=0});const q=[...s.querySelectorAll('audio')];const play=(i)=>{if(!q[i])return;q[i].onended=()=>{timer=setTimeout(()=>play(i+1),700)};q[i].play()};play(0)});`;

  return `<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><title>${title}</title><body style="font-family:sans-serif"><h1>${title}</h1>${sections.join('')}<script>${script}</script></html>\n`;
}

function writePage(level: string, from: number, to: number, lines: readonly Line[]) {
  writeFileSync(
    join(outDir, `elevenlabs-${level}-${from}-${to}.html`),
    listeningPage(`Hội thoại ${level.toUpperCase()} bài ${from} đến ${to}, ElevenLabs`, lines)
  );
}

async function main() {
  const envFile = join(rootDir, '.env.local');

  if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }

  const level = argValue('level', 'n5');
  const from = Number(argValue('from', '1'));
  const to = Number(argValue('to', String(from)));
  const limit = Number(argValue('limit', '0'));
  const all = collectLines(level, from, to);
  const lines = limit > 0 ? all.slice(0, limit) : all;

  if (hasFlag('remaster')) {
    const files = [...new Set(lines.map(({ file }) => file))].filter((file) =>
      existsSync(rawPath(file))
    );

    files.forEach(master);
    writePage(level, from, to, lines);
    console.log(`Filtered again: ${files.length} clips`);

    return;
  }

  const cache = readJson<{ sent: string }>(cachePath);
  const seen = new Set<string>();
  // The same words in the same voice share one clip: the first one wins.
  const missing = lines.filter(({ file, sent }) => {
    const first = !seen.has(file);

    seen.add(file);

    return first && !(cache[file]?.sent === sent && existsSync(clipPath(file)));
  });
  const credits = missing.reduce((sum, { sent }) => sum + Array.from(sent).length, 0);

  if (hasFlag('dry-run')) {
    missing.forEach(({ id, voice, sent }) => console.log(`${id}\t${voice.name}\t${sent}`));
  } else {
    const key = process.env.ELEVENLABS_API_KEY;

    if (!key) {
      throw new Error('ELEVENLABS_API_KEY is missing: add it to .env.local (see README).');
    }

    // The workers share one queue, so each line is taken once and in order.
    const queue = missing.values();

    await Promise.all(
      Array.from({ length: CONCURRENCY }, async () => {
        for (const { file, sent, voice } of queue) {
          const audio = await speak(sent, voice.id, key);

          mkdirSync(dirname(rawPath(file)), { recursive: true });
          writeFileSync(rawPath(file), Buffer.from(audio));
          master(file);
          cache[file] = { sent };
          saveJson(cachePath, cache);
        }
      })
    );
    writePage(level, from, to, lines);
  }

  console.log(
    `${hasFlag('dry-run') ? 'To make' : 'Made'}: ${missing.length} clips, ${credits} credits; ${seen.size - missing.length} already there`
  );
  console.log(`ElevenLabs in ${month()}: ${creditsUsed()} / ${MONTHLY_LIMIT} credits`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
