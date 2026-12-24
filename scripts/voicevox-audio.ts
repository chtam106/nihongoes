/**
 * Speaks JLPT lesson vocab + phrases, grammar examples, grammar mini dialogues and lesson
 * conversations with a local VOICEVOX engine into .m4a clips that the site
 * plays instead of Web Speech (`src/utils/voicevox-audio.ts`), once uploaded to R2
 * (`scripts/voicevox-upload.ts`).
 *
 * Needs the VOICEVOX app (or engine) running: it serves http://127.0.0.1:50021.
 * Run with:
 *   pnpm voicevox:audio                                          (N5 lessons 1-5)
 *   pnpm voicevox:audio --level n5 --from 1 --to 25 --speed 1
 *   pnpm voicevox:audio --kinds grammar,dialogue   (vocab, grammar, dialogue, conversation, reference)
 *   pnpm voicevox:audio --level kanji:grade-1 --from 1 --to 7   (a kanji track: readings + example words)
 *   pnpm voicevox:audio --level mock        (the JLPT mock tests' listening: one clip per tape line, fixed voices)
 *   pnpm voicevox:audio --level listening   (the listening exercises: one clip per line, fixed voices, mora timings)
 *   pnpm voicevox:audio --list-speakers
 *   pnpm voicevox:audio --samples           (one sentence per character; --all-styles for every style)
 *   pnpm voicevox:audio --from 1 --to 1 --limit 5   (first 5 cards only)
 *   pnpm voicevox:audio --check-particles   (list texts that may misread は / へ: a particle read ハ / ヘ, a word read ワ / エ)
 *   pnpm voicevox:audio --dry-run           (print the texts, no engine)
 *
 * Output goes to `voicevox-out/` (git-ignored): the clips in `audio/v{speaker}/{hash}.m4a`, laid
 * out as in the bucket, the hash coming from the text the site speaks (`voicevoxAudioPath`); per
 * run `{level}-{from}-{to}-{kinds}-x{speed}.json` + `.html`, a page to listen to every card
 * next to the Web Speech voice. Cards the site speaks the same way (two words with the same kana)
 * share one clip.
 *
 * Reading check: each word is sent as written (kanji), since the engine picks a better
 * accent when it knows the word. If the reading the engine chose differs from our `kana`
 * (今日 read こんにち), the word is sent again as kana and marked "kana" on the page. In a sentence
 * only the words read wrong are spelled in katakana (お名前はナンですか？): kana such as the particle
 * は stays as written, and the other words keep the accent of their kanji.
 * A text whose furigana leaves a digit, a Latin letter or a kanji cannot be checked: no new clip is
 * made of it, its card id is listed and the run ends with exit code 1.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';
import { COURSE_LEVELS, getCourse, isCourseLevel } from '@/constants/courses';
import { kanjiTracks } from '@/constants/kanji/tracks';
import { MOCK_LEVELS, MOCK_TESTS } from '@/constants/mock-tests';
import { mockTestClips } from '@/constants/mock-tests/tape';
import { LISTENING_INTONATION, withRisingQuestions } from '@/constants/listening/intonation';
import { LISTENING_EXERCISES, LISTENING_LEVELS, listeningLineVoice } from '@/constants/listening';
import { moraTimings, type MoraQuery, type MoraTime } from '@/utils/kana-timing';
import {
  conversationVoices,
  miniDialogueVoices,
  READING_VOICE,
  voicevoxAudioPath
} from '@/constants/voicevox';
import { spokenJapanese } from '@/utils/japanese-display';
import type { GrammarExample, RubySegment, VocabItem } from '@/types/course';
import { parseRubyText, vocabKana, vocabKanji } from '@/utils/ruby-text';
import {
  engineWord,
  fewestForced,
  isKanaText,
  rubyWords,
  sentenceReading,
  soundedReading,
  wordReading
} from '@/utils/spoken-reading';

const ENGINE = process.env.VOICEVOX_URL ?? 'http://127.0.0.1:50021';
const outDir = join(dirname(fileURLToPath(import.meta.url)), '../voicevox-out');

type Mora = { text: string };
type AccentPhrase = { moras: Mora[]; pause_mora: Mora | null };
type AudioQuery = { accent_phrases: AccentPhrase[]; speedScale: number; [key: string]: unknown };
type Speaker = { name: string; styles: { name: string; id: number }[] };

const CARD_KINDS = [
  'vocab',
  'grammar',
  'dialogue',
  'conversation',
  'reference',
  'kanji',
  'example',
  'mock',
  'listening'
] as const;

/**
 * vocab + phrases (also what the review flashcards speak), grammar examples + conjugation tables
 * + grammar flashcard sentences, grammar mini dialogues, lesson conversations, reference blocks;
 * on a kanji track (`--level kanji:<slug>`): each kanji's readings and its example words.
 */
type CardKind = (typeof CARD_KINDS)[number];

type Card = {
  id: string;
  kind: CardKind;
  lesson: number;
  kanji?: string;
  kana: string;
  meaning: string;
  /** What the engine is asked to read first. */
  text: string;
  /** The reading we expect, in kana. */
  expected: string;
  /** Its furigana does not spell the whole text in kana, so the engine's reading cannot be checked. */
  uncheckable?: boolean;
  /** What the site passes to `speakJapanese` for this card (`speech ?? kana`): names the file. */
  siteText: string;
  /** VOICEVOX speaker id. */
  voice: number;
  /** A single word: no particles, so は / へ must be read ハ / ヘ. */
  word?: boolean;
  /** `expected` with the particles は / へ spelled わ / え, to catch one read as written. */
  sounded?: string;
  /** The words with furigana: those read wrong are sent in katakana after a reading mismatch. */
  rubyWords?: readonly RubySegment[];
  /** Sent instead of `text` after a mismatch when there are no `rubyWords`; `expected` when unset. */
  fallback?: string;
  /** `intonationScale` of the clip (1, the engine's own, when unset). */
  intonation?: number;
  /** Another level speaks this clip too (a listening line that is also a lesson's): never remake it. */
  shared?: boolean;
};

type ManifestEntry = Card & {
  file: string;
  /** The text actually spoken: `text`, or `expected` after a reading mismatch. */
  spoken: string;
  /** The engine's reading of `text`, when it did not match `expected`. */
  engineReading?: string;
};

function argValue(name: string, fallback: string): string {
  const index = process.argv.indexOf(`--${name}`);

  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const hasFlag = (name: string) => process.argv.includes(`--${name}`);

const toHiragana = (text: string) =>
  text.replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));

const E_ROW = 'えぇけげせぜてでねへべぺめれ';
const O_ROW = 'おぉこごそぞとどのほぼぽもろよょ';

/** Folds spellings that sound the same (せんせい / せんせー, を / お) so readings compare by sound. */
/**
 * `particles`: the text may hold the particles は / へ, which the engine spells as they sound
 * (ワ / エ); a sentence has no spaces to tell a particle from a word, so は/わ and へ/え compare
 * equal there. A single word compares them strictly, except a final は (では, 実は, こんにちは are
 * read わ), but not
 * when the word is that kana alone (歯 は, read ハ): the engine reads a lone kana word like はは as ワワ.
 */
function soundKey(text: string, particles = true): string {
  const hiragana = toHiragana(text);
  const chars = Array.from(
    (particles
      ? hiragana.replace(/は/g, 'わ').replace(/へ/g, 'え')
      : hiragana.replace(/(?<=.)は$/, 'わ').replace(/(?<=.)へ$/, 'え')
    )
      .replace(/[、。！？!?\s・「」『』（）()…〜～]/g, '')
      .replace(/を/g, 'お')
      .replace(/ぢ/g, 'じ')
      .replace(/づ/g, 'ず')
  );
  const out: string[] = [];

  for (const char of chars) {
    const previous = out[out.length - 1] ?? '';

    if (char === 'ー' || (char === 'い' && E_ROW.includes(previous))) {
      out.push(vowelOf(previous) ?? char);
    } else if (char === 'う' && O_ROW.includes(previous)) {
      out.push('お');
    } else {
      out.push(char);
    }
  }

  return out.join('');
}

const VOWELS: [string, string][] = [
  ['あぁかがさざただなはばぱまやゃらわ', 'あ'],
  ['いぃきぎしじちぢにひびぴみり', 'い'],
  ['うぅくぐすずつづぬふぶぷむゆゅる', 'う'],
  [E_ROW, 'え'],
  [O_ROW, 'お']
];

function vowelOf(char: string): string | undefined {
  return VOWELS.find(([row]) => row.includes(char))?.[1];
}

const readingOf = (query: AudioQuery) =>
  query.accent_phrases.flatMap((phrase) => phrase.moras.map((mora) => mora.text)).join('');

/**
 * Accent phrases that end in ハ / ヘ while the text has は / へ: a particle は / へ ends its phrase
 * and should be read ワ / エ, so these may be the particle read as written. The reading check
 * cannot see it, since it treats は/わ and へ/え alike.
 */
function particleSuspects(query: AudioQuery, text: string): string[] {
  return query.accent_phrases
    .map((phrase) => phrase.moras.map((mora) => mora.text).join(''))
    .filter(
      (phrase) =>
        phrase.length > 1 &&
        ((phrase.endsWith('ハ') && text.includes('は')) ||
          (phrase.endsWith('ヘ') && text.includes('へ')))
    );
}

/** fetch, retried a few times: the engine can drop a request while it loads a new voice model. */
async function fetchWithRetry(url: string, init?: RequestInit): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fetch(url, init);
    } catch (error) {
      if (attempt >= 4) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
    }
  }
}

async function engine<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetchWithRetry(`${ENGINE}${path}`, init);

  if (!response.ok) {
    throw new Error(`${path}: ${response.status} ${await response.text()}`);
  }

  return (path.startsWith('/synthesis') ? response.arrayBuffer() : response.json()) as Promise<T>;
}

const audioQuery = (text: string, speaker: number) =>
  engine<AudioQuery>(`/audio_query?text=${encodeURIComponent(text)}&speaker=${speaker}`, {
    method: 'POST'
  });

const toKatakana = (text: string) =>
  text.replace(/[ぁ-ゖ]/g, (char) => String.fromCharCode(char.charCodeAt(0) + 0x60));

/** `jp` with the `forced` words of `words` spelled in katakana, in surface order. */
function forceWords(
  jp: string,
  words: readonly RubySegment[],
  forced: ReadonlySet<number>
): string | undefined {
  let out = '';
  let cursor = 0;

  for (const [index, segment] of words.entries()) {
    const at = jp.indexOf(segment.base, cursor);

    if (at < 0) {
      return undefined;
    }

    out += jp.slice(cursor, at) + (forced.has(index) ? toKatakana(segment.reading) : segment.base);
    cursor = at + segment.base.length;
  }

  out += jp.slice(cursor);

  return out;
}

/** True when the engine reads the text as we expect, the particles は / へ aside. */
const readsRight = (card: Card, query: AudioQuery) =>
  card.expected === '' ||
  soundKey(readingOf(query), !card.word) === soundKey(card.expected, !card.word);

/** The は / へ read the wrong way (a particle as written, a word as ワ / エ), else undefined. */
function haHeMisread(card: Card, query: AudioQuery, spoken: string): string | undefined {
  const reading = readingOf(query);
  const sounded = card.word ? card.expected : card.sounded;

  if (!sounded) {
    return particleSuspects(query, spoken).join(' / ') || undefined;
  }

  return soundKey(reading) === soundKey(card.expected) &&
    soundKey(reading, false) !== soundKey(sounded, false)
    ? reading
    : undefined;
}

/** What to send the engine for a card: its text, or that text with the misread words in kana. */
async function engineRequest(
  card: Card
): Promise<{ spoken: string; query: AudioQuery; engineReading?: string }> {
  const query = await audioQuery(card.text, card.voice);

  if (readsRight(card, query)) {
    return { spoken: card.text, query };
  }

  const words = card.rubyWords ?? [];
  const force = (forced: ReadonlySet<number>) => forceWords(card.text, words, forced);
  let spoken = card.fallback ?? card.expected;

  if (words.length > 0 && force(new Set()) !== undefined) {
    const forced = await fewestForced(words.length, async (candidate) => {
      const text = force(candidate) ?? card.text;
      const forcedQuery = await audioQuery(text, card.voice);

      return readsRight(card, forcedQuery) && !haHeMisread(card, forcedQuery, text);
    });

    spoken = force(forced) ?? spoken;
  }

  return {
    spoken,
    query: spoken === card.text ? query : await audioQuery(spoken, card.voice),
    engineReading: readingOf(query)
  };
}

type SentenceSource = Pick<GrammarExample, 'ja' | 'meaning'>;

function sentenceCard(
  id: string,
  kind: CardKind,
  lesson: number,
  sentence: SentenceSource,
  voice: number
): Card {
  const { text: jp } = parseRubyText(sentence.ja);
  const text = spokenJapanese(jp);
  const reading = sentenceReading(sentence.ja);
  const checkable = isKanaText(reading);

  return {
    id,
    kind,
    lesson,
    kanji: jp,
    kana: '',
    meaning: sentence.meaning.vi,
    text,
    expected: checkable ? reading : '',
    uncheckable: !checkable,
    sounded: checkable ? soundedReading(sentence.ja) : undefined,
    rubyWords: rubyWords(sentence.ja),
    fallback: text,
    siteText: jp,
    voice
  };
}

/** Plain examples get the reading voice; a mini dialogue line gets its speaker's voice. */
function grammarExampleCards(
  lessonNumber: number,
  pointIndex: number,
  listName: string,
  examples: readonly GrammarExample[]
): Card[] {
  return examples.map((example, index) => {
    const group = example.dialogueGroup;
    const id = `${lessonNumber}:g${pointIndex}:${listName}${index}`;

    if (!group) {
      return sentenceCard(id, 'grammar', lessonNumber, example, READING_VOICE);
    }

    const lines = examples.filter((line) => line.dialogueGroup === group);

    return sentenceCard(
      id,
      'dialogue',
      lessonNumber,
      example,
      miniDialogueVoices(lines)[lines.indexOf(example)]
    );
  });
}

/**
 * A kanji track: what a kanji card, its writing page and its flashcards speak. Every text is kana:
 * the kanji flashcard reads `kunyomi[0] ?? onyomi[0]` (`kanji-defaults.ts`), the writing page
 * `onyomi[0] ?? kunyomi[0]` (`kanji-writing.tsx`), an example word (card and `kanji-word:`
 * flashcard) its joined reading. An example is sent as written first, for a better accent.
 */
function collectKanjiCards(slug: string, from: number, to: number, kinds: Set<CardKind>): Card[] {
  const track = kanjiTracks.find((candidate) => candidate.slug === slug);

  if (!track) {
    throw new Error(
      `Unknown kanji track "${slug}": use ${kanjiTracks.map((t) => t.slug).join(', ')}`
    );
  }

  const kanaCard = (
    id: string,
    kind: CardKind,
    lesson: number,
    kanji: string,
    reading: string,
    meaning: string,
    text = reading
  ): Card => ({
    id,
    kind,
    lesson,
    kanji,
    kana: reading,
    meaning,
    text,
    expected: reading,
    siteText: reading,
    voice: READING_VOICE,
    word: !/[\s、。！？!?]/u.test(reading),
    fallback: toKatakana(reading)
  });

  return track.lessons
    .filter((lesson) => lesson.number >= from && lesson.number <= to)
    .flatMap((lesson) =>
      lesson.kanji.flatMap((entry) => {
        const meaning = entry.meaning.vi;
        const readings = kinds.has('kanji')
          ? [
              (entry.kunyomi[0] ?? entry.onyomi[0] ?? entry.char).replace(/\./g, ''),
              (entry.onyomi[0] ?? entry.kunyomi[0] ?? entry.char).replace('.', '')
            ]
          : [];
        const readingCards = [...new Set(readings)].map((reading, index) =>
          kanaCard(
            `${lesson.number}:${entry.char}:${index}`,
            'kanji',
            lesson.number,
            entry.char,
            reading,
            meaning
          )
        );
        const exampleCards = kinds.has('example')
          ? entry.examples.map((example) => {
              const word = example.parts.map((part) => part.text).join('');
              const reading = example.parts.map((part) => part.reading).join('');

              return kanaCard(
                `${lesson.number}:${entry.char}:${word}`,
                'example',
                lesson.number,
                word,
                reading,
                example.meaning.vi,
                word
              );
            })
          : [];

        return [...readingCards, ...exampleCards];
      })
    );
}

/**
 * The JLPT mock tests' listening (`--level mock`): every tape line is its own clip in its fixed voice
 * (`MOCK_TEST_VOICES`), so the silences between lines stay in code. The texts are kana, so the
 * reading check is skipped (`expected` empty); particle warnings still show.
 */
function collectMockCards(): Card[] {
  return MOCK_LEVELS.flatMap((level) =>
    MOCK_TESTS[level].flatMap((test) =>
      mockTestClips(test).map((clip, index) => ({
        id: `mock:${level}:${test.id}:${index + 1}`,
        kind: 'mock' as const,
        lesson: 0,
        kana: clip.text,
        meaning: '',
        text: clip.text,
        expected: '',
        siteText: clip.text,
        voice: clip.voice
      }))
    )
  );
}

/**
 * The listening exercises (`--level listening`): one clip per line in its speaker's fixed voice.
 * Each line's mora timings go to `src/constants/listening/timings.json` so the transcript can mark
 * the character being read.
 */
function collectListeningCards(): Card[] {
  return LISTENING_LEVELS.flatMap((level) =>
    LISTENING_EXERCISES[level].flatMap((exercise) =>
      exercise.lines.map((line, index) => {
        const voice = listeningLineVoice(exercise, line);
        const card = sentenceCard(
          `listening:${level}:${exercise.id}:${index + 1}`,
          'listening',
          0,
          { ja: line.ja, meaning: line.translation },
          voice
        );

        return {
          ...card,
          text: withRisingQuestions(card.text),
          fallback: withRisingQuestions(card.text),
          intonation: LISTENING_INTONATION[voice]
        };
      })
    )
  );
}

/**
 * The listening cards to make: a line that a lesson, kanji card or mock test also speaks in the same
 * voice shares its clip (same text, same name), so it keeps the plain reading of that clip.
 */
function listeningCardsToMake(cards: Card[]): Card[] {
  const others = clipPathsOf([...LESSON_LEVELS, 'mock']);

  return cards.map((card) => {
    if (!others.has(voicevoxAudioPath(card.siteText, card.voice))) {
      return card;
    }

    console.log(`${card.id}\t${card.siteText} keeps the clip it shares with a lesson`);

    return {
      ...card,
      text: spokenJapanese(card.siteText),
      fallback: spokenJapanese(card.siteText),
      intonation: undefined,
      shared: true
    };
  });
}

const TIMINGS_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  '../src/constants/listening/timings.json'
);

function collectCards(level: string, from: number, to: number, kinds: Set<CardKind>): Card[] {
  if (level === 'mock') {
    return kinds.has('mock') ? collectMockCards() : [];
  }

  if (level === 'listening') {
    return kinds.has('listening') ? collectListeningCards() : [];
  }

  if (level.startsWith('kanji:')) {
    return collectKanjiCards(level.slice('kanji:'.length), from, to, kinds);
  }

  if (!isCourseLevel(level)) {
    throw new Error(`Unknown level "${level}"`);
  }

  const lessons = getCourse(level).lessons.filter(
    (lesson) => lesson.number >= from && lesson.number <= to
  );

  return lessons.flatMap((lesson) => {
    const wordCard =
      (kind: CardKind, prefix: string) =>
      (item: VocabItem, index: number): Card => {
        const kana = vocabKana(item);
        const kanji = vocabKanji(item);
        const { text, expected } = engineWord(item);
        // `speech` spells a particle as it sounds (わ), so it is never a word to check strictly.
        const word = !item.speech && !/[\s、。！？!?]/u.test(expected);
        const sentence = !word && !item.speech;
        const sounded = sentence ? soundedReading(item.word).replace(/[〜～]/g, '') : undefined;

        return {
          id: `${lesson.number}:${prefix}${index}`,
          kind,
          lesson: lesson.number,
          kanji,
          kana,
          meaning: item.meaning.vi,
          text,
          expected,
          uncheckable: !isKanaText(wordReading(item)),
          siteText: item.speech ?? kana,
          voice: READING_VOICE,
          word,
          sounded,
          rubyWords: sentence ? rubyWords(item.word) : undefined,
          // Katakana keeps a lone kana word from being read as particles (はは -> ワワ).
          fallback: toKatakana(sounded ?? expected)
        };
      };
    const vocab = [...lesson.vocab, ...(lesson.phrases ?? [])].map(wordCard('vocab', ''));
    const plain = (id: string, kind: CardKind, sentence: SentenceSource) =>
      sentenceCard(`${lesson.number}:${id}`, kind, lesson.number, sentence, READING_VOICE);
    const grammar = (lesson.grammar ?? []).flatMap((point, pointIndex) => {
      const examples = [...point.examples, ...(point.answers?.examples ?? [])];

      return [
        ...grammarExampleCards(lesson.number, pointIndex, 'e', point.examples),
        ...grammarExampleCards(lesson.number, pointIndex, 'a', point.answers?.examples ?? []),
        // The grammar practice page reads every example, mini dialogue lines too, in the vocab voice.
        ...examples
          .filter((example) => example.dialogueGroup)
          .map((example, index) => plain(`g${pointIndex}:q${index}`, 'grammar', example)),
        ...(point.formTables ?? []).flatMap((table, tableIndex) =>
          table.rows.flatMap((row, rowIndex) =>
            [row.polite, row.plain].map((cell, cellIndex) =>
              plain(`g${pointIndex}:t${tableIndex}.${rowIndex}.${cellIndex}`, 'grammar', {
                ...cell,
                meaning: row.label
              })
            )
          )
        ),
        ...(point.flashcardSentences ?? []).map((sentence, index) =>
          plain(`g${pointIndex}:f${index}`, 'grammar', sentence)
        )
      ];
    });
    const reference = (lesson.reference ?? []).flatMap((block, blockIndex): Card[] => {
      const id = `r${blockIndex}:`;

      if (block.kind === 'vocab') {
        return block.items.map(wordCard('reference', id));
      }

      if (block.kind === 'list') {
        return block.rows.flatMap((row, index) =>
          row.ja && !row.number
            ? [
                plain(`${id}${index}`, 'reference', {
                  ja: row.ja,
                  meaning: row.meaning
                })
              ]
            : []
        );
      }

      if (block.kind === 'table') {
        return block.rows.flatMap((row, rowIndex) =>
          [row.country, row.person, ...row.languages].map((cell, index) =>
            plain(`${id}${rowIndex}.${index}`, 'reference', {
              // A cell's `speech` is what the site reads, so it names the clip too.
              // `speech` is plain kana, so it carries no ruby.
              ja: cell.speech ?? cell.ja,
              meaning: cell.meaning ?? { vi: '' }
            })
          )
        );
      }

      return [];
    });
    const conversation = (lesson.conversation ?? []).flatMap((scene) => {
      const voices = conversationVoices(scene.speakers, scene.lines);

      return scene.lines.map((line, index) =>
        sentenceCard(
          `${lesson.number}:${scene.id}:${index}`,
          'conversation',
          lesson.number,
          line,
          voices.get(line.speakerId) ?? READING_VOICE
        )
      );
    });

    return [...vocab, ...grammar, ...conversation, ...reference].filter((card) =>
      kinds.has(card.kind)
    );
  });
}

/** Every clip is brought to this mean volume, so short phrases (9歳です) are not quieter... */
const TARGET_MEAN_DB = -20;
/** ...as long as the loudest sample stays under this. */
const MAX_PEAK_DB = -1;
/**
 * Part of the cache key: bump it when the encoding changes, so the next run makes every clip
 * again. 2: loudness normalized.
 */
const ENCODE_VERSION = 2;

/** Gain in dB that brings the clip's mean volume to TARGET_MEAN_DB without clipping. */
function normalizeGain(wavPath: string): number {
  // volumedetect reports on stderr.
  const { stderr } = spawnSync(
    ffmpegInstaller.path,
    ['-hide_banner', '-i', wavPath, '-af', 'volumedetect', '-f', 'null', '-'],
    { encoding: 'utf8' }
  );
  const read = (name: string) => Number(new RegExp(`${name}: (-?[\\d.]+) dB`).exec(stderr)?.[1]);
  const mean = read('mean_volume');
  const peak = read('max_volume');

  if (!Number.isFinite(mean) || !Number.isFinite(peak)) {
    return 0;
  }

  return Math.min(TARGET_MEAN_DB - mean, MAX_PEAK_DB - peak);
}

/** Encodes to a `.part` file and renames it, so a run stopped midway never leaves a file that looks done. */
function encodeM4a(wav: ArrayBuffer, outPath: string) {
  const wavPath = `${outPath}.wav`;
  const partPath = `${outPath}.part`;

  writeFileSync(wavPath, Buffer.from(wav));
  const gain = normalizeGain(wavPath);

  execFileSync(
    ffmpegInstaller.path,
    [
      '-y',
      '-loglevel',
      'error',
      '-i',
      wavPath,
      '-af',
      `volume=${gain.toFixed(2)}dB`,
      '-ac',
      '1',
      '-c:a',
      'aac',
      '-b:a',
      '48k',
      '-f',
      'mp4',
      partPath
    ],
    { stdio: 'inherit' }
  );
  renameSync(partPath, outPath);
  rmSync(wavPath);
}

/**
 * What an earlier run decided for a card, keyed by file + text + expected reading + speed:
 * a card whose key and file are both there is skipped without asking the engine again.
 */
type CacheEntry = { spoken: string; engineReading?: string };

const cachePath = () => join(outDir, 'cache.json');

/**
 * The cache, without the clips last made from a word with its `[ ]` note (目覚まし[時計], きれい [な]),
 * which older runs read aloud: whatever else the cache says of such a file, it is to be made again.
 */
function readCache(): Record<string, CacheEntry> {
  if (!existsSync(cachePath())) {
    return {};
  }

  const entries = Object.entries(
    JSON.parse(readFileSync(cachePath(), 'utf8')) as Record<string, CacheEntry>
  );
  // Entries are in the order the clips were made, so the last one of a file is what it holds.
  const lastSpoken = new Map(entries.map(([key, entry]) => [key.split('|')[0], entry.spoken]));

  return Object.fromEntries(
    entries.filter(([key]) => !lastSpoken.get(key.split('|')[0])?.includes('['))
  );
}

const clipFile = (card: Card) => `audio/${voicevoxAudioPath(card.siteText, card.voice)}`;

const cacheKeyOf = (card: Card, speed: number) =>
  `${clipFile(card)}|${card.text}|${card.expected}|${speed}|e${ENCODE_VERSION}${card.intonation ? `|i${card.intonation}` : ''}`;

const writeCache = (cache: Record<string, CacheEntry>) =>
  writeFileSync(cachePath(), `${JSON.stringify(cache, null, 2)}\n`);

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);

function writePreview(entries: ManifestEntry[], title: string, fileName: string) {
  const rows = entries
    .map(
      (entry) => `<tr${entry.engineReading ? ' class="fallback"' : ''}>
  <td>${entry.lesson}</td>
  <td class="jp">${escapeHtml(entry.kanji ?? '')}</td>
  <td class="jp">${escapeHtml(entry.kana)}</td>
  <td>${escapeHtml(entry.meaning)}</td>
  <td><audio controls preload="none" src="${entry.file}"></audio></td>
  <td><button data-text="${escapeHtml(entry.expected)}">Web Speech</button></td>
  <td class="jp">${entry.engineReading ? `kana (engine: ${escapeHtml(toHiragana(entry.engineReading))})` : ''}</td>
</tr>`
    )
    .join('\n');

  writeFileSync(
    join(outDir, fileName),
    `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 24px; }
  table { border-collapse: collapse; width: 100%; }
  th, td { border-bottom: 1px solid #ddd; padding: 6px 8px; text-align: left; vertical-align: middle; }
  .jp { font-size: 1.125rem; }
  .fallback { background: #fff4e5; }
  audio { height: 32px; }
</style>
</head>
<body>
<h1>${escapeHtml(title)}</h1>
<p>${entries.length} card. Orange rows: the engine read the kanji differently from our kana, so the kana was spoken instead.</p>
<table>
<thead><tr><th>Bài</th><th>Kanji</th><th>Kana</th><th>Nghĩa</th><th>VOICEVOX</th><th>Trình duyệt</th><th>Ghi chú</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
<script>
  document.addEventListener('click', (event) => {
    const text = event.target.dataset && event.target.dataset.text;
    if (!text) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    speechSynthesis.speak(utterance);
  });
</script>
</body>
</html>
`
  );
}

async function listSpeakers() {
  const speakers = await engine<Speaker[]>('/speakers');

  for (const speaker of speakers) {
    console.log(
      `${speaker.name}: ${speaker.styles.map((style) => `${style.id} ${style.name}`).join(', ')}`
    );
  }
}

const SAMPLE_TEXT = 'はじめまして。わたしは ミラーです。これは 日本語の 本です。';

/** One clip of the same sentence per voice style, on `voicevox-out/samples.html`. */
async function makeSamples(speed: number, allStyles: boolean) {
  const speakers = await engine<Speaker[]>('/speakers');
  const sections: string[] = [];

  mkdirSync(join(outDir, 'samples'), { recursive: true });

  for (const speaker of speakers) {
    const rows: string[] = [];

    // The first style is each character's base voice (ノーマル / ふつう).
    for (const style of allStyles ? speaker.styles : speaker.styles.slice(0, 1)) {
      const file = `samples/${style.id}-${speed}.m4a`;
      const outPath = join(outDir, file);

      const label = `<span><b>${style.id}</b> ${escapeHtml(style.name)}</span>`;

      try {
        if (!existsSync(outPath)) {
          const query = await audioQuery(SAMPLE_TEXT, style.id);

          query.speedScale = speed;
          const wav = await engine<ArrayBuffer>(`/synthesis?speaker=${style.id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(query)
          });

          encodeM4a(wav, outPath);
        }
      } catch (error) {
        // One voice failing (a model the engine cannot load) should not stop the others.
        console.warn(`${style.id}\t${speaker.name} ${style.name}\tFAILED: ${String(error)}`);
        rows.push(`<div class="style">${label}<span class="failed">engine lỗi</span></div>`);
        continue;
      }

      console.log(`${style.id}\t${speaker.name} ${style.name}`);
      rows.push(
        `<div class="style">${label}<audio controls preload="none" src="${file}"></audio></div>`
      );
    }

    sections.push(`<section><h2>${escapeHtml(speaker.name)}</h2>${rows.join('')}</section>`);
  }

  writeFileSync(
    join(outDir, 'samples.html'),
    `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>VOICEVOX - giọng mẫu</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 24px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 16px; }
  section { box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15); border-radius: 8px; padding: 12px 16px; }
  h2 { font-size: 1.125rem; margin: 0 0 8px; }
  .failed { color: #c62828; }
  .style { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 0; }
  audio { height: 32px; }
</style>
</head>
<body>
<h1>VOICEVOX - giọng mẫu</h1>
<p class="jp">${escapeHtml(SAMPLE_TEXT)}</p>
<p>Số in đậm là ID giọng, dùng với <code>--speaker</code>. Tốc độ ${speed}.</p>
<div class="grid">
${sections.join('\n')}
</div>
</body>
</html>
`
  );
  console.log('Open voicevox-out/samples.html');
}

const LESSON_LEVELS: readonly string[] = [
  ...COURSE_LEVELS,
  ...kanjiTracks.map((track) => `kanji:${track.slug}`)
];

/** The clips the site can play for these levels. */
function clipPathsOf(levels: readonly string[]): Set<string> {
  const kinds = new Set(CARD_KINDS);
  const paths = new Set<string>();

  for (const level of levels) {
    for (const card of collectCards(level, 1, Number.MAX_SAFE_INTEGER, kinds)) {
      paths.add(voicevoxAudioPath(card.siteText, card.voice));
    }
  }

  return paths;
}

/**
 * Every clip the site can play: each JLPT and kanji lesson, every kind of card, the mock tests
 * and the listening exercises.
 * Written to `voicevox-out/expected-paths.json` for `pnpm voicevox:prune`.
 */
function listExpectedPaths() {
  const levels = [...LESSON_LEVELS, 'mock', 'listening'];
  const paths = clipPathsOf(levels);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'expected-paths.json'), JSON.stringify([...paths].sort()));
  console.log(`${paths.size} clips the site can play (${levels.join(', ')})`);
}

/**
 * Mora timings of every listening line, from the same audio query its clip was made from (`spoken`,
 * the katakana copy when the reading check fell back to it), keyed by clip path.
 */
async function writeListeningTimings(entries: ManifestEntry[], speed: number) {
  const timings: Record<string, MoraTime[]> = {};

  for (const entry of entries) {
    const query = await audioQuery(entry.spoken, entry.voice);

    query.speedScale = speed;
    timings[entry.file.slice('audio/'.length)] = moraTimings(query as unknown as MoraQuery);
  }

  writeFileSync(TIMINGS_PATH, `${JSON.stringify(timings)}\n`);
  console.log(`Mora timings of ${entries.length} lines in src/constants/listening/timings.json`);
}

/** Lists the cards whose reading cannot be checked and makes the run end with exit code 1. */
function reportUncheckable(cards: readonly Card[]) {
  if (cards.length === 0) {
    return;
  }

  for (const card of cards) {
    console.error(
      `${card.id}\t${card.text}\tno kana reading: add furigana to every digit and Latin word`
    );
  }
  console.error(`${cards.length} cards have no kana reading to check the engine against`);
  process.exitCode = 1;
}

async function main() {
  if (hasFlag('list-paths')) {
    listExpectedPaths();

    return;
  }

  if (hasFlag('list-speakers')) {
    await listSpeakers();

    return;
  }

  if (hasFlag('samples')) {
    await makeSamples(Number(argValue('speed', '1')), hasFlag('all-styles'));

    return;
  }

  const level = argValue('level', 'n5');
  const from = Number(argValue('from', '1'));
  const to = Number(argValue('to', '5'));
  const speed = Number(argValue('speed', '1'));
  const limit = Number(argValue('limit', '0'));
  const kindArg = argValue('kinds', CARD_KINDS.join(','));
  const kinds = new Set(kindArg.split(',') as CardKind[]);

  for (const kind of kinds) {
    if (!CARD_KINDS.includes(kind)) {
      throw new Error(`Unknown kind "${kind}": use ${CARD_KINDS.join(', ')}`);
    }
  }

  const allCards = collectCards(level, from, to, kinds);
  const limited = limit > 0 ? allCards.slice(0, limit) : allCards;
  const cards = level === 'listening' ? listeningCardsToMake(limited) : limited;

  if (hasFlag('check-particles')) {
    const cache = readCache();
    let suspects = 0;

    for (const card of cards) {
      // A clip already made is checked by the text it was made from.
      const made = cache[cacheKeyOf(card, speed)]?.spoken;
      const { spoken, query } = made
        ? { spoken: made, query: await audioQuery(made, card.voice) }
        : await engineRequest(card);
      const misread = haHeMisread(card, query, spoken);

      if (misread) {
        suspects++;
        console.log(`${card.id}\t${spoken}\t${misread}`);
      }
    }
    console.log(`${cards.length} cards checked, ${suspects} may misread は / へ`);

    return;
  }

  if (hasFlag('dry-run')) {
    for (const card of cards) {
      console.log(`${card.id}\tv${card.voice}\t${card.text}\t${card.expected}`);
    }
    reportUncheckable(cards.filter((card) => card.uncheckable));
    console.log(`${cards.length} cards`);

    return;
  }

  const version = await engine<string>('/version').catch(() => {
    throw new Error(`VOICEVOX engine not reachable at ${ENGINE}. Open the VOICEVOX app first.`);
  });

  console.log(`VOICEVOX ${version}, speed ${speed}, ${cards.length} cards (${kindArg})`);
  mkdirSync(outDir, { recursive: true });

  const entries: ManifestEntry[] = [];
  const cache = readCache();
  const uploadedPath = join(outDir, 'uploaded.json');
  const uploaded = existsSync(uploadedPath)
    ? (JSON.parse(readFileSync(uploadedPath, 'utf8')) as Record<string, string>)
    : {};
  let made = 0;
  /** Cards with no clip yet whose reading cannot be checked: left out, never made unchecked. */
  const skipped: Card[] = [];

  /** Clips made or kept in this run, by file: two cards the site speaks the same way share one. */
  const byFile = new Map<string, ManifestEntry>();
  let shared = 0;

  for (const card of cards) {
    // Named after the text the site passes to `speakJapanese`, so the player can find it.
    const speaker = card.voice;
    const file = clipFile(card);
    const outPath = join(outDir, file);
    const sibling = byFile.get(file);

    if (sibling) {
      entries.push({ ...card, file, spoken: sibling.spoken, engineReading: sibling.engineReading });
      if (sibling.text !== card.text) {
        shared++;
        console.warn(
          `${card.id}\t${card.text} shares the clip of ${sibling.id} ${sibling.text} (both spoken as ${card.siteText})`
        );
      }
      continue;
    }

    const cacheKey = cacheKeyOf(card, speed);
    const cached = cache[cacheKey];

    // Made before and still here, or uploaded (the file may be gone after voicevox:upload --restore).
    if (cached && (existsSync(outPath) || file.slice('audio/'.length) in uploaded)) {
      const entry = { ...card, ...cached, file };

      entries.push(entry);
      byFile.set(file, entry);
      continue;
    }

    if (card.uncheckable) {
      skipped.push(card);
      continue;
    }

    // A mock test line has no `expected`: its text is not checked here.
    const { spoken, query, engineReading } = await engineRequest(card);
    const misread = haHeMisread(card, query, spoken);

    if (misread) {
      console.warn(`${card.id}\t${spoken}\tは / へ read the wrong way? ${misread}`);
    }

    // A mock test or listening line that is also a lesson word (いち, れい) keeps the lesson clip, which went
    // through the reading check: never remake it under the same name.
    if (
      (card.kind === 'mock' || card.shared) &&
      (existsSync(outPath) || file.slice('audio/'.length) in uploaded)
    ) {
      const entry = { ...card, file, spoken: card.text };

      entries.push(entry);
      byFile.set(file, entry);
      continue;
    }

    // Not in the cache (new card, changed text or another speed): (re)make the clip.
    mkdirSync(dirname(outPath), { recursive: true });
    query.speedScale = speed;
    query.intonationScale = card.intonation ?? 1;
    const wav = await engine<ArrayBuffer>(`/synthesis?speaker=${speaker}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(query)
    });

    encodeM4a(wav, outPath);
    made++;

    const entry = { ...card, file, spoken, engineReading };

    entries.push(entry);
    byFile.set(file, entry);
    cache[cacheKey] = { spoken, engineReading };
    writeCache(cache);
    console.log(`${card.id}\t${spoken}${engineReading ? `\t(engine read ${engineReading})` : ''}`);
  }

  // With a line left out the timings would miss it, so the file is kept as it is.
  if (level === 'listening' && skipped.length === 0) {
    await writeListeningTimings(entries, speed);
  }

  const runName = `${level.replace(':', '-')}-${from}-${to}${limit > 0 ? `-first${limit}` : ''}-${[...kinds].join('-')}-x${speed}`;

  writeFileSync(join(outDir, `${runName}.json`), `${JSON.stringify(entries, null, 2)}\n`);
  writePreview(
    entries,
    `VOICEVOX ${level.toUpperCase()} bài ${from}-${to} (${kindArg}, tốc độ ${speed})`,
    `${runName}.html`
  );

  const fallbacks = entries.filter((entry) => entry.engineReading).length;

  console.log(
    `Done: ${made} new files, ${byFile.size - made} already there, ${shared} cards sharing another card's clip, ${fallbacks} read from kana. Open voicevox-out/${runName}.html`
  );
  reportUncheckable(skipped);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
