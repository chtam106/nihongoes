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

/** Voice for vocab and phrases: No.7 アナウンス. */
export const VOICEVOX_VOCAB_SPEAKER = 30;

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

/** Credit line for every VOICEVOX voice the site uses. */
export const VOICEVOX_CREDIT =
  'VOICEVOX:No.7, VOICEVOX:冥鳴ひまり, VOICEVOX:春日部つむぎ, VOICEVOX:青山龍星, VOICEVOX:玄野武宏, VOICEVOX:剣崎雌雄';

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

/** The voice setting's value for VOICEVOX; it is also the default when no voice is stored. */
export const VOICEVOX_VOICE_ID = 'voicevox';

/** Played when a voice or speed is picked in the settings; the generator always makes its clip. */
export const AUDIO_SAMPLE_TEXT = 'こんにちは。はじめまして。';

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
