import { Fragment } from 'react';
import { renderRubyText } from '@/utils/japanese-text.tsx';

/** Kana, kanji, full-width marks and ruby markup inside a Vietnamese or English sentence. */
const JAPANESE_RUN = /((?:\{[^{}|]+\|[^{}|]+\}|[\u3001-\u30ff\u3400-\u9fff\uff01-\uff9f])+)/;

type RubyProseProps = {
  /** May hold ruby markup: `{医|い}{者|しゃ}に なる: trở thành bác sĩ`. */
  text: string;
};

/**
 * An explanation with Japanese in it: furigana on its kanji, and only the Japanese marked `ja`, so
 * a screen reader does not read the rest with a Japanese voice.
 */
export function RubyProse({ text }: RubyProseProps) {
  return text
    .split(JAPANESE_RUN)
    .map((part, index) => (
      <Fragment key={index}>
        {index % 2 === 1 ? renderRubyText(part, { keepSpaces: true }) : part}
      </Fragment>
    ));
}
