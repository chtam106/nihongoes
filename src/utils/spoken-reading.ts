import { spokenJapanese, withoutBracketNotes } from '@/utils/japanese-display.ts';
import {
  parseRubyText,
  rubyReading,
  vocabKana,
  vocabKanji,
  type RubyText
} from '@/utils/ruby-text.ts';
import type { RubySegment, VocabItem } from '@/types/course.ts';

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

  return {
    text: item.speech ? expected : strip(vocabKanji(item) ?? vocabKana(item)),
    expected
  };
}

/** Kana words that hold a は / へ read as written, so not the particle. */
const HA_HE_WORDS = /おはよう|ごはん|やはり|はじめ|はっきり|はず|はらはら|へた|へん/g;

/**
 * `sentenceReading` with the particles は / へ spelled as they sound (わ / え). A particle is never
 * inside furigana, never starts a phrase, and is not part of a word in `HA_HE_WORDS`.
 */
export function soundedReading(ja: RubyText): string {
  const parts = ja.split(/(\{[^{}]*\})/);

  return spokenJapanese(
    parts
      .map((part, index) => {
        if (part.startsWith('{')) {
          return rubyReading(part);
        }

        const kept = [...part.matchAll(HA_HE_WORDS)].map(({ index: at, 0: word }) => [
          at,
          at + word.length
        ]);
        const isParticle = (at: number) =>
          (at > 0 ? !/[\s、。！？!?「『（(…]/u.test(part[at - 1]) : index > 0) &&
          !kept.some(([from, to]) => at >= from && at < to);

        return part.replace(/[はへ]/g, (kana, at: number) => {
          if (!isParticle(at)) {
            return kana;
          }

          return kana === 'は' ? 'わ' : 'え';
        });
      })
      .join('')
  );
}

/** The furigana of a text by word: segments with nothing between them (`{名|な}{前|まえ}`) are one. */
export function rubyWords(ja: RubyText): RubySegment[] {
  return (ja.match(/(?:\{[^{}]*\})+/g) ?? []).map((group) => {
    const { ruby } = parseRubyText(group);

    return {
      base: ruby.map((segment) => segment.base).join(''),
      reading: ruby.map((segment) => segment.reading).join('')
    };
  });
}

/**
 * The fewest of `count` words to spell out for the engine to read a text right: starts from all of
 * them and gives each its kanji back when the text still reads right, so the rest keeps the accent
 * the engine gives the written word. All of them when even that does not read right.
 */
export async function fewestForced(
  count: number,
  readsRight: (forced: ReadonlySet<number>) => Promise<boolean>
): Promise<ReadonlySet<number>> {
  let forced: ReadonlySet<number> = new Set(Array.from({ length: count }, (_, index) => index));

  if (!(await readsRight(forced))) {
    return forced;
  }

  for (const index of [...forced]) {
    const fewer = new Set([...forced].filter((other) => other !== index));

    if (fewer.size > 0 && (await readsRight(fewer))) {
      forced = fewer;
    }
  }

  return forced;
}
