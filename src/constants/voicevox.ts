import oldNames from '@/constants/voicevox-old-names.json';
import type {
  ConversationLine,
  ConversationSpeaker,
  CourseLevel,
  Gender,
  GrammarExample
} from '@/types/course.ts';
import type { FlashcardCardType } from '@/constants/flashcards/collections.ts';
import { spokenJapanese } from '@/utils/japanese-display.ts';
import { rubyPlain, rubyReading, type RubyText } from '@/utils/ruby-text.ts';

/**
 * Pre-generated VOICEVOX audio (`scripts/voicevox-audio.ts`), served from Cloudflare R2.
 * Empty when `NEXT_PUBLIC_VOICEVOX_AUDIO_URL` is unset: the site then speaks with Web Speech only.
 */
export const VOICEVOX_AUDIO_BASE_URL = (process.env.NEXT_PUBLIC_VOICEVOX_AUDIO_URL ?? '').replace(
  /\/+$/,
  ''
);

/**
 * The VOICEVOX voice of what no Google voice reads (the kana charts, the radicals), and the clip
 * tried after another VOICEVOX voice before the browser voice: 剣崎雌雄 (per the user's choice).
 */
export const READING_VOICE = 21;

/**
 * The Google Cloud Text-to-Speech voice of course vocab, useful phrases, reference words and
 * tables (the N5 reference page too), the words of Kanji N5 and N4, the kanji tracks' words and
 * the grammar flashcards of GOOGLE_GRAMMAR_LEVELS (per the user's choice), made by
 * `pnpm google:audio`.
 */
export const WORD_VOICE = 'ja-JP-Neural2-C';

/** The voice of kanji and their example words. */
export const KANJI_VOICE = WORD_VOICE;

/** The voice of plain example sentences and conjugation tables: the main man of the dialogues. */
export const SENTENCE_VOICE = WORD_VOICE;

/**
 * The voices of dialogue speakers, the same for every learner (per the user's choice): the first
 * woman to speak gets the first female voice, the second the next one, men the same. No scene has
 * more than three women or two men (`voicevox.test.ts`).
 */
const DIALOGUE_VOICES = {
  female: ['ja-JP-Neural2-B', 'ja-JP-Chirp3-HD-Kore', 'ja-JP-Chirp3-HD-Aoede'],
  male: [SENTENCE_VOICE, 'ja-JP-Chirp3-HD-Charon']
} as const satisfies Record<Gender, readonly string[]>;

/** A Google Cloud Text-to-Speech voice. */
export type GoogleVoice = (typeof DIALOGUE_VOICES)[Gender][number];

/** Who reads a clip: a VOICEVOX speaker id, or a Google voice. */
export type SpeechVoice = number | GoogleVoice;

/**
 * The VOICEVOX voice that read each Google voice's lines before the lessons moved to Google voices
 * (29/12/2026), a woman for a woman and a man for a man: 冥鳴ひまり, No.7 アナウンス, 春日部つむぎ;
 * 剣崎雌雄, 玄野武宏. The site no longer plays them; the scripts still name the old clips by them.
 */
const VOICEVOX_STAND_INS: Record<GoogleVoice, number> = {
  'ja-JP-Neural2-B': 14,
  'ja-JP-Chirp3-HD-Kore': 30,
  'ja-JP-Chirp3-HD-Aoede': 8,
  'ja-JP-Neural2-C': READING_VOICE,
  'ja-JP-Chirp3-HD-Charon': 11
};

/** The VOICEVOX voice that read a line of `voice` before the Google voices. */
export const voicevoxVoiceOf = (voice: SpeechVoice): number =>
  typeof voice === 'number' ? voice : VOICEVOX_STAND_INS[voice];

/**
 * The voices whose clip is tried for a text, in order, before the browser's own voice: a Google
 * voice has no VOICEVOX stand-in (per the user's choice, 29/12/2026), another VOICEVOX voice falls
 * back to the reading voice.
 */
export const clipVoices = (voice: SpeechVoice): SpeechVoice[] =>
  typeof voice === 'number' ? [...new Set([voice, READING_VOICE])] : [voice];

/** The levels whose grammar flashcards are read in WORD_VOICE. */
export const GOOGLE_GRAMMAR_LEVELS: readonly CourseLevel[] = ['n5', 'n4'];

type SpokenCard = {
  id: string;
  type: FlashcardCardType;
  grammar?: { level: CourseLevel };
};

/** The voice of a flashcard or word card. */
export function cardVoice({ id, type, grammar }: SpokenCard): SpeechVoice {
  if (type === 'kanji' || id.startsWith('kanji:word:')) {
    return KANJI_VOICE;
  }

  if (type === 'grammar') {
    return grammar && GOOGLE_GRAMMAR_LEVELS.includes(grammar.level) ? WORD_VOICE : READING_VOICE;
  }

  return type === 'vocab' || type === 'phrase' ? WORD_VOICE : READING_VOICE;
}

/** Every VOICEVOX voice the site uses, credited on the /credits page as `VOICEVOX:name`. */
export const VOICEVOX_CREDIT_NAMES = [
  'No.7',
  '冥鳴ひまり',
  '春日部つむぎ',
  '青山龍星',
  '玄野武宏',
  '剣崎雌雄',
  'もち子(cv 明日葉よもぎ)',
  '麒ヶ島宗麟',
  // The JLPT mock tests' listening tape (MOCK_TEST_VOICES).
  '九州そら',
  '雀松朱司',
  // The listening exercises' characters (each one's fixed voice, src/constants/listening).
  '白上虎太郎',
  '東北イタコ',
  '四国めたん',
  '東北ずん子',
  'ちび式じい',
  '小夜/SAYO',
  '†聖騎士 紅桜†',
  '春歌ナナ',
  '雨晴はう'
];

export const VOICEVOX_SITE_URL = 'https://voicevox.hiroshiba.jp/';

/**
 * The voice of each speaker in a scene: the n-th woman to speak gets the n-th female voice of
 * `DIALOGUE_VOICES`, men the same; one more than there are voices starts over.
 */
export function conversationVoices(
  speakers: readonly ConversationSpeaker[],
  lines: readonly Pick<ConversationLine, 'speakerId'>[]
): Map<string, GoogleVoice> {
  const ids = [
    ...new Set([...lines.map((line) => line.speakerId), ...speakers.map((speaker) => speaker.id)])
  ];
  const used: Record<Gender, number> = {
    female: 0,
    male: 0
  };
  const voices = new Map<string, GoogleVoice>();

  for (const id of ids) {
    const speaker = speakers.find((candidate) => candidate.id === id);

    if (!speaker) {
      continue;
    }

    const list = DIALOGUE_VOICES[speaker.gender];

    voices.set(id, list[used[speaker.gender]++ % list.length]);
  }

  return voices;
}

/** The voice of each line of a grammar mini dialogue, from who says it (`GrammarExample.speaker`). */
export function miniDialogueVoices(
  lines: readonly Pick<GrammarExample, 'speaker'>[]
): GoogleVoice[] {
  const speakers = lines.flatMap(({ speaker }) =>
    speaker
      ? [
          {
            id: speaker.name,
            ...speaker
          }
        ]
      : []
  );
  const voices = conversationVoices(
    speakers,
    speakers.map(({ id }) => ({ speakerId: id }))
  );

  return lines.map(({ speaker }) => voices.get(speaker?.name ?? '') ?? SENTENCE_VOICE);
}

/**
 * Mock test clips made when full-width digits still counted in a clip's name, by the name they would
 * have now. They keep the name they were uploaded with; a new clip never needs a line here.
 */
const OLD_NAMES: Record<string, string> = oldNames;

/** cyrb53: a fast 53-bit string hash, the same in the browser and in Node. */
function cyrb53(text: string): number {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;

  for (let index = 0; index < text.length; index++) {
    const code = text.charCodeAt(index);

    h1 = Math.imul(h1 ^ code, 2654435761);
    h2 = Math.imul(h2 ^ code, 1597334677);
  }

  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);

  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

/**
 * What a clip is named after: the text as written and, when it has furigana, how it is read
 * (`{降|お}ります` -> `降ります|おります`), so two words that share only one of the two never share a clip.
 */
function clipName(text: RubyText): string {
  const written = spokenJapanese(rubyPlain(text));
  const reading = spokenJapanese(rubyReading(text));

  return written === reading ? written : `${written}|${reading}`;
}

/**
 * Path of a clip inside the audio bucket, from the text the site passes to `speakJapanese`
 * (normalized the same way it is spoken), so the generator and the player agree on it.
 */
export function voicevoxAudioPath(text: RubyText, voice: SpeechVoice = READING_VOICE): string {
  const folder = typeof voice === 'number' ? `v${voice}` : voice;

  const path = `${folder}/${cyrb53(clipName(text)).toString(36)}.m4a`;

  return OLD_NAMES[path] ?? path;
}
