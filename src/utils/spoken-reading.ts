import { spokenJapanese, withoutBracketNotes } from '@/utils/japanese-display.ts';
import { rubyReading, vocabKana, vocabKanji, type RubyText } from '@/utils/ruby-text.ts';
import type { VocabItem } from '@/types/course.ts';

/** Kana and punctuation only, so the VOICEVOX engine's reading can be compared with it. */
const KANA_TEXT = /^[぀-ヿー\s、。！？!?「」『』（）()・…〜～]+$/u;

/** False for a reading that still holds a kanji, a digit or a Latin letter (no furigana on it). */
export function isKanaText(text: string): boolean {
  return KANA_TEXT.test(text);
}

/** How a sentence is read: its furigana spelled out, with no learner spaces or `[ ]` notes. */
export function sentenceReading(ja: RubyText): string {
  return spokenJapanese(rubyReading(ja));
}

/** How a word is read: `speech` when it has one, else its kana without `〜`. */
export function wordReading(item: Pick<VocabItem, 'word' | 'reading' | 'speech'>): string {
  return spokenJapanese(item.speech ?? vocabKana(item)).replace(/[〜～]/g, '');
}

/**
 * What the audio script sends the engine for a word (`text`, in kanji) and the reading it expects
 * back (`expected`, in kana), both without `〜` and `[ ]` notes. The learner spaces of older lessons
 * stay: the script finds the clips it already made by this text.
 */
export function engineWord(item: Pick<VocabItem, 'word' | 'reading' | 'speech'>): {
  text: string;
  expected: string;
} {
  const strip = (text: string) => withoutBracketNotes(text.replace(/[〜～]/g, ''));
  const expected = strip(item.speech ?? vocabKana(item));

  return { text: item.speech ? expected : strip(vocabKanji(item) ?? vocabKana(item)), expected };
}
