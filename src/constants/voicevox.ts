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
 * In settings order: Nữ 1 No.7 アナウンス, Nữ 2 冥鳴ひまり, Nam 1 青山龍星 (the default), Nam 2 玄野武宏.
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

/**
 * Voices for the people in a conversation, by gender, in order of who speaks first:
 * No.7 アナウンス, 冥鳴ひまり, 春日部つむぎ / 青山龍星, 玄野武宏, 剣崎雌雄.
 */
const CONVERSATION_VOICES: Record<ConversationSpeaker['gender'], number[]> = {
  female: [30, 14, 8],
  male: [13, 11, 21]
};

/** A grammar mini dialogue (question, then answer): the asker is a man, the one answering a woman. */
const MINI_DIALOGUE_VOICES = [13, 30];

/** Every VOICEVOX voice the site uses, credited in the footer as `VOICEVOX: name, ...`. */
export const VOICEVOX_CREDIT_NAMES = [
  'No.7',
  '冥鳴ひまり',
  '春日部つむぎ',
  '青山龍星',
  '玄野武宏',
  '剣崎雌雄'
];

export const VOICEVOX_SITE_URL = 'https://voicevox.hiroshiba.jp/';

/** The voice of each speaker in a scene: first woman to speak 30, second 14, first man 13, ... */
export function conversationVoices(
  speakers: readonly ConversationSpeaker[],
  lines: readonly Pick<ConversationLine, 'speakerId'>[]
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

    const list = CONVERSATION_VOICES[speaker.gender];

    voices.set(id, list[used[speaker.gender]++ % list.length]);
  }

  return voices;
}

/** The voice of line `index` (0 = the question) of a grammar mini dialogue. */
export function miniDialogueVoice(index: number): number {
  return MINI_DIALOGUE_VOICES[index % MINI_DIALOGUE_VOICES.length];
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
