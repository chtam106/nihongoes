import { miniDialogueVoices, type GoogleVoice } from '@/constants/voicevox.ts';
import { rubyPlain, type RubyText } from '@/utils/ruby-text.ts';
import { KANJI_N5_CONTENTS } from './contents.ts';
import { PICTURE_LINES, type PictureLine } from './picture-lines.ts';
import { wordSpeech } from './picture-readings.ts';
import { splitTargets, withoutTargets } from './target-text.ts';
import type { UsageLine } from './usage-section.tsx';

/** The content of one unit in Vietnamese: only its Japanese is read here. */
export type KanjiContent = (locale: 'vi') => unknown;

const CONTENTS: KanjiContent[] = Object.values(KANJI_N5_CONTENTS);

type KanjiWord = {
  id: string;
  ja: RubyText;
  /** What the page passes to `speakJapanese`: names the clip. */
  siteText: string;
};

type KanjiSentence = {
  id: string;
  ja: RubyText;
  meaning: string;
  voice: GoogleVoice;
};

export type KanjiSpeech = { words: KanjiWord[]; sentences: KanjiSentence[] };

/**
 * Everything the units read aloud: the words of their cards and pictures, the
 * underlined words of `使い方`, and their sentences and
 * dialogues, as in the JLPT courses. `firstUnit` is the number of the first
 * content: Kanji N4 (`src/features/kanji-n4/spoken-texts.ts`) goes on from 21.
 */
export function collectKanjiSpeech(
  contents: readonly KanjiContent[],
  firstUnit: number,
  pictureLines: Readonly<Record<number, PictureLine[]>>,
  from = 1,
  to = Number.MAX_SAFE_INTEGER
): KanjiSpeech {
  const words: KanjiWord[] = [];
  const sentences: KanjiSentence[] = [];

  contents.forEach((getContent, index) => {
    const number = firstUnit + index;

    if (number < from || number > to) {
      return;
    }

    const addWord = (word: RubyText) =>
      words.push({
        id: `${number}:${rubyPlain(word)}`,
        ja: word,
        siteText: wordSpeech(word)
      });
    const addLine = (line: Pick<UsageLine, 'ja' | 'speaker'> & { meaning?: string }) => {
      const ja = withoutTargets(line.ja);

      sentences.push({
        id: `${number}:${rubyPlain(ja)}`,
        ja,
        meaning: line.meaning ?? '',
        // The same as in the whole dialogue: it has one woman and one man (dialogues.test.ts).
        voice: miniDialogueVoices([line])[0]
      });
    };
    const walk = (value: unknown, path: string) => {
      if (typeof value !== 'object' || value === null) {
        return;
      }

      const {
        word,
        ja,
        label,
        size,
        name,
        price,
        job,
        country,
        value: coin,
        meaning
      } = value as Record<string, unknown>;

      if (typeof meaning === 'string') {
        if (/\.usage/.test(path) && typeof ja === 'string') {
          addLine(value as UsageLine);
          // The modal of an underlined word reads that word alone.
          splitTargets(ja).forEach(({ text, target }) => target && addWord(text));
        } else {
          [word, /\.picture/.test(path) && ja, /\.card/.test(path) && label, size].forEach(
            (text) => typeof text === 'string' && addWord(text)
          );
        }
      }

      if (typeof name === 'string' && typeof price === 'string') {
        addWord(`${name}、${price}`);
      }

      if (typeof job === 'string') {
        [name, job, country].forEach((text) => addWord(text as string));
      }

      if (/\.coins/.test(path) && typeof coin === 'string') {
        addWord(coin);
      }

      Object.entries(value).forEach(([key, item]) => walk(item, `${path}.${key}`));
    };

    walk(getContent('vi'), '');
    (pictureLines[number] ?? []).forEach(addLine);
  });

  return {
    words,
    sentences
  };
}

export const collectKanjiN5Speech = (from?: number, to?: number): KanjiSpeech =>
  collectKanjiSpeech(CONTENTS, 1, PICTURE_LINES, from, to);
