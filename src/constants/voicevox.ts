import type { ConversationLine, ConversationSpeaker } from '@/types/course.ts';
import { spokenJapanese } from '@/utils/japanese-display.ts';

/**
 * Pre-generated VOICEVOX audio (`scripts/voicevox-audio.ts`), served from Cloudflare R2.
 * Empty when `NEXT_PUBLIC_VOICEVOX_AUDIO_URL` is unset: the site then speaks with Web Speech only.
 */
export const VOICEVOX_AUDIO_BASE_URL = (process.env.NEXT_PUBLIC_VOICEVOX_AUDIO_URL ?? '').replace(
  /\/+$/,
  ''
);

/** Default voice for vocab, phrases, plain examples and kanji: No.7 アナウンス. */
export const VOICEVOX_VOCAB_SPEAKER = 30;

/**
 * The reading voice a learner picks in settings: everything but dialogue lines uses it. `female`
 * and `male` keep their old stored values (now Nữ 1 / Nam 1).
 */
export type ReadingVoice =
  | 'female'
  | 'female2'
  | 'female3'
  | 'female4'
  | 'male'
  | 'male2'
  | 'male3'
  | 'male4';

/**
 * In settings order: Nữ 1 No.7 アナウンス, Nữ 2 冥鳴ひまり (the default), Nữ 3 春日部つむぎ, Nữ 4
 * もち子さん, Nam 1 青山龍星, Nam 2 玄野武宏, Nam 3 剣崎雌雄, Nam 4 麒ヶ島宗麟.
 */
export const READING_VOICES: Record<ReadingVoice, number> = {
  female: VOICEVOX_VOCAB_SPEAKER,
  female2: 14,
  female3: 8,
  female4: 20,
  male: 13,
  male2: 11,
  male3: 21,
  male4: 53
};

/** Every reading voice, in settings order. */
export const READING_VOICE_OPTIONS = Object.keys(READING_VOICES) as ReadingVoice[];

export function isReadingVoice(value: unknown): value is ReadingVoice {
  return typeof value === 'string' && value in READING_VOICES;
}

export type Gender = ConversationSpeaker['gender'];

export const READING_VOICE_GENDER: Record<ReadingVoice, Gender> = {
  female: 'female',
  female2: 'female',
  female3: 'female',
  female4: 'female',
  male: 'male',
  male2: 'male',
  male3: 'male',
  male4: 'male'
};

/**
 * Every voice a dialogue speaker of each gender can get, in settings order: Nữ 1 No.7 アナウンス, Nữ 2
 * 冥鳴ひまり, Nữ 3 春日部つむぎ, Nữ 4 もち子さん; Nam 1 青山龍星, Nam 2 玄野武宏, Nam 3 剣崎雌雄, Nam 4
 * 麒ヶ島宗麟.
 */
export const DIALOGUE_VOICE_POOL: Record<Gender, readonly number[]> = {
  female: [
    READING_VOICES.female,
    READING_VOICES.female2,
    READING_VOICES.female3,
    READING_VOICES.female4
  ],
  male: [READING_VOICES.male, READING_VOICES.male2, READING_VOICES.male3, READING_VOICES.male4]
};

/**
 * The order a learner sets for each gender (per the user's choice): the first woman to speak in a
 * conversation gets `female[0]`, the second `female[1]`..., men the same; a mini dialogue asks in
 * `male[0]` and answers in `female[0]`.
 */
export type DialogueVoiceOrder = Record<Gender, number[]>;

/** Nữ 2, Nữ 1, Nữ 3, Nữ 4 and Nam 2, Nam 1, Nam 3, Nam 4: the voices before the order was a setting. */
export const DEFAULT_DIALOGUE_VOICE_ORDER: DialogueVoiceOrder = {
  female: [READING_VOICES.female2, READING_VOICES.female, 8, 20],
  male: [READING_VOICES.male2, READING_VOICES.male, 21, 53]
};

/** One gender's order with `voice` moved to the top (the reading voice leads its gender). */
export function withVoiceFirst(order: readonly number[], voice: number): number[] {
  return order.includes(voice) ? [voice, ...order.filter((id) => id !== voice)] : [...order];
}

/**
 * A stored order made whole: known voices of that gender in the stored order, then any missing
 * ones in the default order; anything else falls back to the default.
 */
export function sanitizeVoiceOrder(gender: Gender, value: unknown): number[] {
  const pool = DIALOGUE_VOICE_POOL[gender];
  const fallback = DEFAULT_DIALOGUE_VOICE_ORDER[gender];

  if (!Array.isArray(value)) {
    return [...fallback];
  }

  const kept = [
    ...new Set(value.filter((id): id is number => typeof id === 'number' && pool.includes(id)))
  ];

  return [...kept, ...fallback.filter((id) => !kept.includes(id))];
}

/**
 * The order from the settings that came before it: the reading voice leads its gender and the old
 * other-gender setting leads the other.
 */
export function legacyVoiceOrder(
  readingVoice: ReadingVoice,
  otherVoice: unknown
): DialogueVoiceOrder {
  const order: DialogueVoiceOrder = {
    female: [...DEFAULT_DIALOGUE_VOICE_ORDER.female],
    male: [...DEFAULT_DIALOGUE_VOICE_ORDER.male]
  };
  const lead = (voice: ReadingVoice) => {
    const gender = READING_VOICE_GENDER[voice];

    order[gender] = withVoiceFirst(order[gender], READING_VOICES[voice]);
  };

  if (
    isReadingVoice(otherVoice) &&
    READING_VOICE_GENDER[otherVoice] !== READING_VOICE_GENDER[readingVoice]
  ) {
    lead(otherVoice);
  }
  lead(readingVoice);

  return order;
}

/**
 * Each voice's name in settings, in romaji (the same in both locales, per the user's choice). No.7
 * has no personal name, so settings call it Nanase (七瀬, after its 7; per the user's choice); the
 * credits keep the official names.
 */
export const VOICE_NAMES: Record<number, string> = {
  30: 'Nanase',
  14: 'Meimei Himari',
  8: 'Kasukabe Tsumugi',
  20: 'Mochiko-san',
  13: 'Aoyama Ryusei',
  11: 'Kurono Takehiro',
  21: 'Kenzaki Mesuo',
  53: 'Kigashima Sorin'
};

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
 * The voice of each speaker in a scene: the n-th woman to speak gets the n-th voice of the female
 * order, men the same; a fifth starts over.
 */
export function conversationVoices(
  speakers: readonly ConversationSpeaker[],
  lines: readonly Pick<ConversationLine, 'speakerId'>[],
  order: DialogueVoiceOrder = DEFAULT_DIALOGUE_VOICE_ORDER
): Map<string, number> {
  const ids = [
    ...new Set([...lines.map((line) => line.speakerId), ...speakers.map((speaker) => speaker.id)])
  ];
  const used: Record<Gender, number> = { female: 0, male: 0 };
  const voices = new Map<string, number>();

  for (const id of ids) {
    const speaker = speakers.find((candidate) => candidate.id === id);

    if (!speaker) {
      continue;
    }

    const list = order[speaker.gender];

    voices.set(id, list[used[speaker.gender]++ % list.length]);
  }

  return voices;
}

/**
 * The voice of line `index` of a grammar mini dialogue: the question in the first male voice, the
 * answer in the first female voice.
 */
export function miniDialogueVoice(
  index: number,
  order: DialogueVoiceOrder = DEFAULT_DIALOGUE_VOICE_ORDER
): number {
  return index % 2 === 0 ? order.male[0] : order.female[0];
}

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
 * Path of a clip inside the audio bucket, from the text the site passes to `speakJapanese`
 * (normalized the same way it is spoken), so the generator and the player agree on it.
 */
export function voicevoxAudioPath(text: string, speaker = VOICEVOX_VOCAB_SPEAKER): string {
  return `v${speaker}/${cyrb53(spokenJapanese(text)).toString(36)}.m4a`;
}
