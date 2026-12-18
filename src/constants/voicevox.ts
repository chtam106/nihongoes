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
export type ReadingVoice = 'female' | 'female2' | 'male' | 'male2';

/**
 * In settings order: Nữ 1 No.7 アナウンス, Nữ 2 冥鳴ひまり (the default), Nam 1 青山龍星, Nam 2 玄野武宏.
 */
export const READING_VOICES: Record<ReadingVoice, number> = {
  female: VOICEVOX_VOCAB_SPEAKER,
  female2: 14,
  male: 13,
  male2: 11
};

/** Every reading voice, in settings order. */
export const READING_VOICE_OPTIONS = Object.keys(READING_VOICES) as ReadingVoice[];

export function isReadingVoice(value: unknown): value is ReadingVoice {
  return typeof value === 'string' && value in READING_VOICES;
}

type Gender = ConversationSpeaker['gender'];

export const READING_VOICE_GENDER: Record<ReadingVoice, Gender> = {
  female: 'female',
  female2: 'female',
  male: 'male',
  male2: 'male'
};

/** The two settings voices of each gender, in settings order. */
export const GENDER_VOICE_OPTIONS: Record<Gender, readonly ReadingVoice[]> = {
  female: ['female', 'female2'],
  male: ['male', 'male2']
};

/** A gender's main voice when the settings do not name one: Nữ 2, Nam 2 (per the user's choice). */
const DEFAULT_GENDER_VOICE: Record<Gender, ReadingVoice> = { female: 'female2', male: 'male2' };

/** The gender of the second voice setting: the one the reading voice is not. */
export function otherVoiceGender(readingVoice: ReadingVoice): Gender {
  return READING_VOICE_GENDER[readingVoice] === 'female' ? 'male' : 'female';
}

/** The second voice setting as it applies: a stored voice of the wrong gender reads as the default. */
export function effectiveOtherVoice(
  readingVoice: ReadingVoice,
  otherVoice: ReadingVoice
): ReadingVoice {
  const gender = otherVoiceGender(readingVoice);

  return READING_VOICE_GENDER[otherVoice] === gender ? otherVoice : DEFAULT_GENDER_VOICE[gender];
}

/** The main female and male voices of dialogues (VOICEVOX ids). */
export type MainDialogueVoices = Record<Gender, number>;

/** Main voices from the two voice settings: the reading voice for its gender, the other setting for the other. */
export function mainDialogueVoices(
  readingVoice: ReadingVoice,
  otherVoice: ReadingVoice
): MainDialogueVoices {
  const other = effectiveOtherVoice(readingVoice, otherVoice);
  const voices = {
    [READING_VOICE_GENDER[readingVoice]]: readingVoice,
    [READING_VOICE_GENDER[other]]: other
  };

  return { female: READING_VOICES[voices.female], male: READING_VOICES[voices.male] };
}

/** The settings defaults: Nữ 2 and Nam 2. */
export const DEFAULT_MAIN_DIALOGUE_VOICES: MainDialogueVoices = {
  female: READING_VOICES[DEFAULT_GENDER_VOICE.female],
  male: READING_VOICES[DEFAULT_GENDER_VOICE.male]
};

/** Every pair of main voices a learner can pick, for making every clip a dialogue may play. */
export const ALL_MAIN_DIALOGUE_VOICES: MainDialogueVoices[] = GENDER_VOICE_OPTIONS.female.flatMap(
  (female) =>
    GENDER_VOICE_OPTIONS.male.map((male) => ({
      female: READING_VOICES[female],
      male: READING_VOICES[male]
    }))
);

/**
 * Voices of a third and a fourth person of the same gender in a conversation: 春日部つむぎ / 剣崎雌雄,
 * then もち子さん / 麒ヶ島宗麟 (no lesson has a fourth yet, so it has no clips until one does). The first
 * two get the main voice and the other settings voice of their gender; a fifth starts over.
 */
const EXTRA_VOICES: Record<Gender, number[]> = { female: [8, 20], male: [21, 53] };

/** Every VOICEVOX voice the site uses, credited in the footer as `VOICEVOX: name, ...`. */
export const VOICEVOX_CREDIT_NAMES = [
  'No.7',
  '冥鳴ひまり',
  '春日部つむぎ',
  '青山龍星',
  '玄野武宏',
  '剣崎雌雄',
  'もち子(cv 明日葉よもぎ)',
  '麒ヶ島宗麟'
];

export const VOICEVOX_SITE_URL = 'https://voicevox.hiroshiba.jp/';

/**
 * The voice of each speaker in a scene: the first woman to speak gets the main female voice, the
 * second the other female settings voice, the third 春日部つむぎ; men the same (per the user's choice).
 */
export function conversationVoices(
  speakers: readonly ConversationSpeaker[],
  lines: readonly Pick<ConversationLine, 'speakerId'>[],
  main: MainDialogueVoices = DEFAULT_MAIN_DIALOGUE_VOICES
): Map<string, number> {
  const order = [
    ...new Set([...lines.map((line) => line.speakerId), ...speakers.map((speaker) => speaker.id)])
  ];
  const used: Record<ConversationSpeaker['gender'], number> = { female: 0, male: 0 };
  const voices = new Map<string, number>();

  for (const id of order) {
    const speaker = speakers.find((candidate) => candidate.id === id);

    if (!speaker) {
      continue;
    }

    const gender = speaker.gender;
    const pair = GENDER_VOICE_OPTIONS[gender].map((voice) => READING_VOICES[voice]);
    const list = [
      main[gender],
      ...pair.filter((voice) => voice !== main[gender]),
      ...EXTRA_VOICES[gender]
    ];

    voices.set(id, list[used[speaker.gender]++ % list.length]);
  }

  return voices;
}

/**
 * The voice of line `index` of a grammar mini dialogue: the question in the main male voice, the
 * answer in the main female voice.
 */
export function miniDialogueVoice(
  index: number,
  main: MainDialogueVoices = DEFAULT_MAIN_DIALOGUE_VOICES
): number {
  return index % 2 === 0 ? main.male : main.female;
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
