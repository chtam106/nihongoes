'use client';

import { Typography } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { SpeakableSurface } from '@/components/speakable-surface';
import { WORD_VOICE } from '@/constants/voicevox.ts';
import { WORD_CARD_JA_FONT_SIZE, WORD_CARD_PADDING } from '@/theme/word-card.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { rubyPlain, rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { shownHanViet } from './han-viet.ts';
import { wordSpeech } from './picture-readings.ts';

export type BookWord<T = string> = {
  word: RubyText;
  meaning: T;
};

type WordCardProps = BookWord & {
  /** The small flat card of the reference part and of a solved task. */
  compact?: boolean;
};

/** The word with its furigana and, under it, its meaning: what a card or a table cell shows. */
export function WordText({ word, meaning, compact = false }: WordCardProps) {
  const isVietnamese = usePageLocale() === 'vi';
  const [{ showHanViet }] = useUserPreferences();
  const hanViet = isVietnamese && showHanViet && shownHanViet(word, meaning);

  return (
    <>
      <Typography
        component="div"
        lang="ja"
        sx={{
          fontWeight: compact ? 400 : 600,
          fontSize: compact ? '1.125rem' : WORD_CARD_JA_FONT_SIZE,
          lineHeight: 1.3
        }}
      >
        <FuriganaText {...rubyTextParts(word)} />
      </Typography>
      <Typography variant="body2" sx={{ mt: 0.5 }}>
        {hanViet && `[${hanViet}] `}
        {meaning}
      </Typography>
    </>
  );
}

/** Every vocabulary word of a unit sits in this card (or in a cell of `WordTable`): a click reads it with the word voice. */
export function WordCard({ word, meaning, compact = false }: WordCardProps) {
  return (
    <SpeakableSurface
      text={wordSpeech(word)}
      voice={WORD_VOICE}
      label={`${rubyPlain(word)}, ${meaning}`}
      sx={
        compact
          ? {
              px: 1.25,
              py: 1,
              height: '100%',
              boxShadow: 'none',
              bgcolor: 'action.hover'
            }
          : {
              p: WORD_CARD_PADDING,
              height: '100%'
            }
      }
    >
      <WordText word={word} meaning={meaning} compact={compact} />
    </SpeakableSurface>
  );
}
