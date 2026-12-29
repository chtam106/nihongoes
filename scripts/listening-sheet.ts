/**
 * Writes one listening exercise as three sheets for the `listening-qa` agent, which first takes the
 * exercise like a learner and only then opens the key (see .claude/agents/listening-qa.md).
 *
 *   pnpm listening:sheet --level n5 --number 1     (the exercise numbered 1 on /listening)
 *
 * Writes in tmp/listening (ignored by git):
 *   n5-01-<id>-cau-hoi.md     the scene and the questions, with no answer
 *   n5-01-<id>-loi-thoai.md   what is heard, in kana only
 *   n5-01-<id>-dap-an.md      the key, both languages, and how the engine read each line
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import {
  isListeningLevel,
  LISTENING_IDS,
  listeningExercisesIn,
  listeningLineVoice,
  listeningTimings
} from '@/constants/listening/index';
import type { ListeningQuestion } from '@/types/listening';
import { splitMoras, type MoraTime } from '@/utils/kana-timing';
import { rubyPlain, rubyReading } from '@/utils/ruby-text';

const OUT_DIR = join('tmp', 'listening');

const { values } = parseArgs({
  options: {
    level: {
      type: 'string',
      default: 'n5'
    },
    number: { type: 'string' }
  }
});
const { level } = values;
const number = Number(values.number);

if (!isListeningLevel(level)) {
  throw new Error(`No listening exercises for level "${level}"`);
}

if (!Number.isInteger(number) || number < 1 || number > LISTENING_IDS[level].length) {
  throw new Error(`--number takes an exercise number from 1 to ${LISTENING_IDS[level].length}`);
}

const vi = listeningExercisesIn(level, 'vi')[number - 1];
const en = listeningExercisesIn(level, 'en')[number - 1];
const timings = listeningTimings(vi);

const speakerName = (id: string) =>
  rubyPlain(vi.speakers.find((speaker) => speaker.id === id)?.name ?? id);

const VOWEL_ROWS = [
  'アカガサザタダナハバパマヤラワャァヮ',
  'イキギシジチヂニヒビピミリィ',
  'ウクグスズツヅヌフブプムユルュゥヴ',
  'エケゲセゼテデネヘベペメレェ',
  'オコゴソゾトドノホボポモヨロヲョォ'
];

/**
 * Moras as they are heard, so that only real differences are left between the text and the engine:
 * a long vowel takes the vowel before it (キョウ and キョー are read キョオ) and ヲ is オ. Both sides
 * go through it: the engine spells the same long vowel now as オ (トオキョオ), now as ウ (フウトウ),
 * so its spelling tells nothing about how the clip sounds; a split reading is only heard.
 */
function heard(moras: readonly string[]): string {
  return moras
    .map((mora, index) => {
      const last = moras[index - 1]?.at(-1) ?? '';
      const row = VOWEL_ROWS.find((vowels) => vowels.includes(last));
      const vowel = row?.[0] ?? (last === 'ー' ? 'ー' : '');
      const isLong =
        mora === 'ー' || (mora === 'ウ' && vowel === 'オ') || (mora === 'イ' && vowel === 'エ');

      if (isLong && vowel) {
        return vowel;
      }

      return mora === 'ヲ' ? 'オ' : mora;
    })
    .join('');
}

/**
 * The reading of a line with its particles as they are said: は and へ at the end of a word (the
 * exercises put a space after it) are わ and え, so a clip that reads わたしは as ワタシハ shows.
 */
function saidParticles(reading: string): string {
  return reading
    .replace(/へは(?=[\s、。？！…]|$)/g, 'えわ')
    .replace(/は(?=[\s、。？！…]|$)/g, 'わ')
    .replace(/へ(?=[\s、。？！…]|$)/g, 'え');
}

/** A mora lasts about 0.1 to 0.2 seconds, so a longer step holds a pause (、 or 。). */
const PAUSE_MS = 300;

/** Moras a second at 1x, the pauses left out: how fast the line itself is spoken. */
function speed(line: readonly MoraTime[]): string {
  const steps = line
    .slice(1)
    .map(([, startMs], index) => startMs - line[index][1])
    .filter((ms) => ms < PAUSE_MS);
  const seconds = steps.reduce((sum, ms) => sum + ms, 0) / 1000;

  return seconds > 0 ? `${(steps.length / seconds).toFixed(1)} mora/giây` : '-';
}

function questionBlock(question: ListeningQuestion, withAnswer: boolean): string {
  const facts = [
    question.promptShown && 'câu hỏi in sẵn',
    question.spoken && 'lựa chọn chỉ nghe',
    question.choicePictures && 'lựa chọn là hình'
  ].filter(Boolean);

  return [
    `### ${question.id}${facts.length > 0 ? ` (${facts.join(', ')})` : ''}`,
    question.prompt,
    ...question.choices.map(
      (choice, index) =>
        `${index + 1}. ${choice}${withAnswer && index === question.answer ? '  <- ĐÁP ÁN' : ''}`
    )
  ].join('\n');
}

const title = `# ${level.toUpperCase()} bài nghe ${number}: ${vi.title} (${vi.id}, ${vi.kind})`;

const questions = [
  title,
  `Bối cảnh (vi): ${vi.intro}`,
  `Bối cảnh (en): ${en.intro}`,
  '## Câu hỏi',
  ...vi.questions.map((question) => questionBlock(question, false))
];

const heardLines = [
  title,
  '## Nghe được',
  vi.lines
    .map((line, index) => `${index + 1}. ${speakerName(line.speakerId)}: ${rubyReading(line.ja)}`)
    .join('\n')
];

const key = [
  title,
  `Tên bài (en): ${en.title}`,
  '## Nhân vật',
  vi.speakers
    .map((speaker) => `- ${speaker.name}: ${speaker.gender}, giọng VOICEVOX ${speaker.voice}`)
    .join('\n'),
  '## Lời thoại',
  ...vi.lines.map((line, index) => {
    const lineTimings = timings[index];
    const engine = lineTimings?.map(([mora]) => mora) ?? [];
    const spelled = splitMoras(saidParticles(rubyReading(line.ja)));
    const differs = heard(engine) !== heard(spelled);

    return [
      `### ${index + 1}. ${speakerName(line.speakerId)} (giọng ${listeningLineVoice(vi, line)})`,
      `- ja: ${line.ja}`,
      `- vi: ${line.translation}`,
      `- en: ${en.lines[index].translation}`,
      ...(lineTimings
        ? [
            `- máy đọc: ${engine.join('')} (${speed(lineTimings)})`,
            ...(differs ? [`- KHÁC chữ viết: ${spelled.join('')}`] : [])
          ]
        : ['- máy đọc: CHƯA CÓ CLIP'])
    ].join('\n');
  }),
  '## Đáp án',
  ...vi.questions.map((question) => questionBlock(question, true))
];

mkdirSync(OUT_DIR, { recursive: true });

const name = `${level}-${String(number).padStart(2, '0')}-${vi.id}`;

for (const [kind, blocks] of [
  ['cau-hoi', questions],
  ['loi-thoai', heardLines],
  ['dap-an', key]
] as const) {
  const file = join(OUT_DIR, `${name}-${kind}.md`);

  writeFileSync(file, `${blocks.join('\n\n')}\n`);
  console.log(file);
}
