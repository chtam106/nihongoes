'use client';

import type { ReactNode } from 'react';
import { Typography, type TypographyProps } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import type { HeadwordParts } from '@/utils/ruby-text.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { formatJapaneseDisplay, shownJapanese } from '@/utils/japanese-display.ts';
import { renderJapaneseText } from '@/utils/japanese-text.tsx';

type VocabHeadwordProps = {
  /** A course word passes `vocabHeadwordParts(item)`; a flashcard item fits as it is. */
  item: HeadwordParts;
  variant?: TypographyProps['variant'];
  sx?: TypographyProps['sx'];
  /** Show the kanji bare, whatever the furigana preference (kanji review). */
  hideFurigana?: boolean;
};

/** Vocab card headword with authored furigana when the word has a kanji form. */
export function VocabHeadword({
  item,
  variant = 'subtitle1',
  sx,
  hideFurigana = false
}: VocabHeadwordProps) {
  const [preferences] = useUserPreferences();
  const hasKanji = Boolean(item.kanji && item.kanji !== item.kana);

  // Phrases are stored with learner spaces (どう したんですか。): show them without, like sentences.
  let display: ReactNode = shownJapanese(formatJapaneseDisplay(item.kana));

  if (hasKanji && item.kanji) {
    if (preferences.showFurigana && !hideFurigana && item.ruby?.length) {
      display = renderJapaneseText(item.kanji, item.ruby);
    } else {
      display = shownJapanese(formatJapaneseDisplay(item.kanji));
    }
  }

  return (
    <Typography
      variant={variant}
      component="div"
      lang="ja"
      sx={
        [
          {
            fontWeight: 600,
            lineHeight: 1.3
          },
          ...(sx == null ? [] : [sx])
        ] as SxProps<Theme>
      }
    >
      {display}
    </Typography>
  );
}
