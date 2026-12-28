import { miniDialogueVoices } from '@/constants/voicevox.ts';
import { rubyPlain, type RubyText } from '@/utils/ruby-text.ts';
import { KANJI_N5_CONTENTS } from './contents.ts';
import { PICTURE_LINES, type PictureLine } from './picture-lines.ts';
import { wordSpeech } from './picture-readings.ts';
import { withoutTargets } from './target-text.ts';
import type { UsageLine } from './usage-section.tsx';

const CONTENTS: ((locale: 'vi') => unknown)[] = Object.values(KANJI_N5_CONTENTS);

type KanjiN5Word = {
  id: string;
  ja: RubyText;
  /** What the page passes to `speakJapanese`: names the clip. */
  siteText: string;
};

type KanjiN5Sentence = {
  id: string;
  ja: RubyText;
  meaning: string;
  /** VOICEVOX speaker id. */
  voice: number;
};

/**
 * Everything the units read aloud: the words of their cards and pictures (Google), and their
 * sentences and dialogues (VOICEVOX), as in the JLPT courses.
 */
export function collectKanjiN5Speech(
  from = 1,
  to = CONTENTS.length
): { words: KanjiN5Word[]; sentences: KanjiN5Sentence[] } {
  const words: KanjiN5Word[] = [];
  const sentences: KanjiN5Sentence[] = [];

  CONTENTS.forEach((getContent, index) => {
    const number = index + 1;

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
    ((PICTURE_LINES as Record<number, PictureLine[]>)[number] ?? []).forEach(addLine);
  });

  return {
    words,
    sentences
  };
}
