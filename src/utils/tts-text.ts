import { spokenJapanese } from '@/utils/japanese-display.ts';
import { rubyReading, vocabKana, type RubyText } from '@/utils/ruby-text.ts';
import type { VocabItem } from '@/types/course.ts';

/** Kana and Japanese punctuation only: what a `tts` field may hold. */
const TTS_TEXT = /^[ぁ-ゖァ-ヺー、。？！・「」…]+$/u;

export function isTtsText(text: string): boolean {
  return TTS_TEXT.test(text);
}

/** The `tts` a sentence should carry: its furigana read out, with no spaces or `[ ]` notes. */
export function ttsOfSentence(ja: RubyText): string {
  return spokenJapanese(rubyReading(ja));
}

/** The `tts` a word should carry: `speech` when it has one, else its kana without `〜`. */
export function ttsOfWord(item: Pick<VocabItem, 'word' | 'reading' | 'speech'>): string {
  return spokenJapanese(item.speech ?? vocabKana(item)).replace(/[〜～]/g, '');
}
