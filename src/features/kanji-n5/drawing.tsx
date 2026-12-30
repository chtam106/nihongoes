'use client';

import { Fragment, useState, type ReactNode } from 'react';
import { Box, keyframes, Typography, type SxProps, type Theme } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { SpeakButton } from '@/components/speak-button';
import { SpeakableSurface } from '@/components/speakable-surface';
import { WORD_VOICE } from '@/constants/voicevox.ts';
import { focusVisibleSx } from '@/theme/focus.ts';
import { rubyPlain, rubyReading, rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { wordClip, wordSpeech } from './picture-readings.ts';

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
  /** Ruby markup on every kanji, except where the picture imitates real use (`picture-words.test.ts`). */
  word: RubyText;
  sx?: SxProps<Theme>;
};

/**
 * A Japanese word in a picture. The room for furigana is kept while furigana is on, so words side by
 * side stay level, and given up when the learner turns it off.
 */
export function PictureWord({ word, sx }: PictureWordProps) {
  const [preferences] = useUserPreferences();

  return (
    <Box
      lang="ja"
      sx={[
        {
          minHeight: preferences.showFurigana ? '2.4em' : '1.7em',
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
      text={wordClip(word)}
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

/** The reading of a word kanji by kanji: a long one goes to a second line between two of them only. */
function readingParts(word: RubyText): string[] {
  const reading = wordSpeech(word);
  const parts = word.match(/\{[^}]*\}[ぁ-ゖ]*|[^{]+/g)?.map(rubyReading) ?? [];

  return parts.join('') === reading ? parts : [reading];
}

const SLIDE_IN = keyframes({
  from: { transform: 'translateX(100%)' },
  to: { transform: 'translateX(0)' }
});

const SLIDE_OUT = keyframes({
  from: {
    transform: 'translateX(0)',
    visibility: 'visible'
  },
  to: {
    transform: 'translateX(-100%)',
    visibility: 'visible'
  }
});

/**
 * One side of the text of a `FlipWord`. Both lie in the same cell, so a flip never changes the
 * height. One side leaves to the left while the other comes in from the right, both ways (per the
 * user's choice); nothing moves before the first click.
 */
function faceSx(shown: boolean, touched: boolean) {
  return {
    gridArea: '1 / 1',
    minWidth: 0,
    visibility: shown ? 'visible' : 'hidden',
    animation: touched ? `${shown ? SLIDE_IN : SLIDE_OUT} 0.35s ease-in-out` : undefined,
    '@media (prefers-reduced-motion: reduce)': { animation: 'none' }
  } as const;
}

type FlipWordProps = WordUnderProps & {
  /** The drawing, which stays while the text under it flips. */
  children?: ReactNode;
  wordSx?: SxProps<Theme>;
  sx?: SxProps<Theme>;
};

/**
 * A picture word, with no furigana. On a click its text (never the drawing) slides away to the
 * left and the reading of the whole word comes in from the right with a listen button; the next click
 * brings the word back the same way (per the user's choice). Only that button speaks.
 */
function FlipWord({ word, meaning, children, wordSx, sx }: FlipWordProps) {
  const [clicks, setClicks] = useState(0);
  const flipped = clicks % 2 === 1;
  const written = rubyPlain(word);
  const reading = wordSpeech(word);
  const flip = () => setClicks((value) => value + 1);

  return (
    <Box
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={flipped ? reading : `${written}, ${meaning}`}
      // Quick clicks flip back and forth: the second one must not select the word like a double click.
      onMouseDown={(event) => {
        if (event.detail > 1) {
          event.preventDefault();
        }
      }}
      onClick={(event) => {
        // The end of a drag that selected the word or its meaning is no click.
        const selection = window.getSelection();

        if (!selection?.toString() || !selection.containsNode(event.currentTarget, true)) {
          flip();
        }
      }}
      onKeyDown={(event) => {
        // The listen button inside has its own Enter and Space.
        if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          flip();
        }
      }}
      sx={[
        {
          minWidth: 44,
          textAlign: 'center',
          cursor: 'pointer',
          WebkitTapHighlightColor: 'transparent'
        },
        (theme) => ({ '&:focus-visible': focusVisibleSx(theme) }),
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      {children}
      <Box
        sx={{
          display: 'grid',
          overflow: 'hidden'
        }}
      >
        <Box
          inert={flipped}
          sx={{
            ...faceSx(!flipped, clicks > 0),
            px: 0.5,
            pb: 1
          }}
        >
          <PictureWord
            word={written}
            sx={[
              ...(Array.isArray(wordSx) ? wordSx : [wordSx]),
              {
                minHeight: 0,
                pt: 0.75
              }
            ]}
          />
          <Box sx={{ lineHeight: 1.3 }}>{meaning}</Box>
        </Box>
        <Box
          inert={!flipped}
          sx={{
            ...faceSx(flipped, clicks > 0),
            display: 'flex',
            alignItems: 'center',
            // As wide as the listen button, so the kana stands in the middle of the card.
            pl: '40px',
            // Only this side cannot be selected (per the user's choice).
            userSelect: 'none',
            WebkitUserSelect: 'none'
          }}
        >
          <Box
            component="span"
            lang="ja"
            sx={{
              // All the room the listen button leaves.
              flex: '1 1 auto',
              minWidth: 0,
              fontSize: '1.125rem',
              lineHeight: 1.3,
              wordBreak: 'keep-all',
              overflowWrap: 'anywhere'
            }}
          >
            {readingParts(word).map((part, index) => (
              <Fragment key={index}>
                {index > 0 && <wbr />}
                {part}
              </Fragment>
            ))}
          </Box>
          {/* A smaller icon in the same 40px, still easy to tap. */}
          <Box
            sx={{
              flexShrink: 0,
              '& .MuiIconButton-root': {
                width: 40,
                height: 40,
                fontSize: '1.25rem'
              }
            }}
          >
            <SpeakButton text={wordClip(word)} voice={WORD_VOICE} size="medium" />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

/** The word a drawing shows, with its meaning, under the drawing. */
export function WordUnder({ word, meaning }: WordUnderProps) {
  return <FlipWord word={word} meaning={meaning} wordSx={{ whiteSpace: 'nowrap' }} />;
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

/** A small drawing with its word and meaning; a click anywhere on it flips the text to the reading. */
export function DrawingCard({ word, meaning, children, wordSx }: DrawingCardProps) {
  return (
    <FlipWord word={word} meaning={meaning} wordSx={wordSx} sx={DRAWING_CARD_SX}>
      {children}
    </FlipWord>
  );
}
