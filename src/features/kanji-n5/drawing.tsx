import type { ReactNode } from 'react';
import { Box, Typography, type SxProps, type Theme } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { SpeakableSurface } from '@/components/speakable-surface';
import { WORD_VOICE } from '@/constants/voicevox.ts';
import { rubyPlain, rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';
import { wordSpeech } from './picture-readings.ts';

/** What the pictures of the units are drawn with: one ink, one line, one kind of card. */
export const INK = '#37474f';

/** The line of a drawing whose size is set where it is used. */
export const LINE_SX = {
  display: 'block',
  fill: 'none',
  stroke: INK,
  strokeWidth: 2.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
} as const;

/** A drawing as wide as its card. */
export const DRAWING_SX = {
  ...LINE_SX,
  width: '100%'
} as const;

/** The white card around a drawing and its word. */
export const DRAWING_CARD_SX = {
  border: 1,
  borderColor: INK,
  borderRadius: 2,
  overflow: 'hidden',
  bgcolor: '#ffffff',
  color: INK
} as const;

/** A drawing and its caption. */
export const FIGURE_SX = {
  m: 0,
  display: 'grid',
  gap: 1.5
} as const;

type CaptionProps = {
  children: ReactNode;
};

export function Caption({ children }: CaptionProps) {
  return (
    <Typography
      component="figcaption"
      sx={{
        color: 'text.secondary',
        textAlign: 'center'
      }}
    >
      {children}
    </Typography>
  );
}

type PictureWordProps = {
  /** Ruby markup only on the kanji the earlier units have not taught (`checkPictureWords`). */
  word: RubyText;
  sx?: SxProps<Theme>;
};

/** A Japanese word in a picture. The room for furigana is always kept, so words side by side stay level. */
export function PictureWord({ word, sx }: PictureWordProps) {
  return (
    <Box
      lang="ja"
      sx={[
        {
          minHeight: '2.4em',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          fontSize: {
            xs: '1.25rem',
            sm: '1.5rem'
          },
          lineHeight: 1.4
        },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      <span>
        <FuriganaText {...rubyTextParts(word)} />
      </span>
    </Box>
  );
}

type SpeakingBoxProps = {
  word: RubyText;
  meaning?: string;
  sx?: SxProps<Theme>;
  children: ReactNode;
};

/** A part of a picture that reads its word on a click; it looks as `sx` says, with no card of its own. */
export function SpeakingBox({ word, meaning, sx, children }: SpeakingBoxProps) {
  const written = rubyPlain(word);

  return (
    <SpeakableSurface
      text={wordSpeech(word)}
      voice={WORD_VOICE}
      label={meaning ? `${written}, ${meaning}` : written}
      sx={[
        {
          bgcolor: 'transparent',
          color: 'inherit',
          boxShadow: 'none',
          textAlign: 'center',
          minWidth: 44
        },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      {children}
    </SpeakableSurface>
  );
}

type WordUnderProps = {
  word: RubyText;
  meaning: string;
};

/** The word a drawing shows, with its meaning, under the drawing. */
export function WordUnder({ word, meaning }: WordUnderProps) {
  return (
    <SpeakingBox word={word} meaning={meaning} sx={{ pb: 0.5 }}>
      <PictureWord word={word} sx={{ whiteSpace: 'nowrap' }} />
      <Box sx={{ lineHeight: 1.3 }}>{meaning}</Box>
    </SpeakingBox>
  );
}

type WordRowProps = {
  words: WordUnderProps[];
};

/** The words of a big drawing, side by side under it. */
export function WordRow({ words }: WordRowProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly',
        gap: 1,
        px: 1,
        py: 0.5
      }}
    >
      {words.map((item) => (
        <WordUnder key={item.word} {...item} />
      ))}
    </Box>
  );
}

type DrawingCardProps = WordUnderProps & {
  /** The drawing. */
  children: ReactNode;
  wordSx?: SxProps<Theme>;
};

/** A small drawing with its word and meaning; a click anywhere on it reads the word. */
export function DrawingCard({ word, meaning, children, wordSx }: DrawingCardProps) {
  return (
    <SpeakingBox word={word} meaning={meaning} sx={DRAWING_CARD_SX}>
      {children}
      <PictureWord word={word} sx={wordSx} />
      <Box
        sx={{
          px: 0.5,
          pb: 1,
          lineHeight: 1.3
        }}
      >
        {meaning}
      </Box>
    </SpeakingBox>
  );
}
