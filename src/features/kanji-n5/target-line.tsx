'use client';

import { Fragment, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { Box } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { DetailsDialog } from '@/components/kanji-gloss';
import { SpeakButton } from '@/components/speak-button';
import { WORD_VOICE } from '@/constants/voicevox.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { focusVisibleSx } from '@/theme/focus.ts';
import { shownJapanese } from '@/utils/japanese-display.ts';
import { rubyPlain, rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';
import { wordSpeech } from './picture-readings.ts';
import { splitTargets } from './target-text.ts';

/** An empty `（ ）`: a gap to fill, drawn with a fixed width, since the text loses its wide spaces. */
const BLANK = /（\s*）/;

/** The particle or ending right after a gap, which stays on its line: `（ ）は`, `（ ）ました。` */
const AFTER_BLANK =
  /^(?:[\u3041-\u309f]{0,5}[、。？]|[\u3041-\u309f]{1,5}(?![\u3041-\u309f])|[\u3041-\u309f])/;

/** Lines break between phrases, never inside です or ました (Chrome and Edge; others break anywhere). */
const PHRASE_SX = { wordBreak: 'auto-phrase' } as const;

/** A word to read stays whole: one underline, never cut by a line break. */
const TARGET_SX = {
  whiteSpace: 'nowrap',
  borderBottom: 1,
  borderColor: 'text.primary',
  pb: '1px'
} as const;

/** A word to click stands out: a thick pink underline, no fill (per the user's choice). */
const CLICKABLE_TARGET_SX = {
  borderBottom: 2,
  borderColor: 'primary.main',
  cursor: 'pointer'
} as const;

type PlainTextProps = {
  text: string;
};

/** The text around the words asked, with every gap as wide as a word. */
function PlainText({ text }: PlainTextProps) {
  return text.split(BLANK).map((part, index) => {
    const ending = (index > 0 && AFTER_BLANK.exec(part)?.[0]) || '';

    return (
      <Fragment key={index}>
        {index > 0 && (
          <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
            <Box
              component="span"
              sx={{
                display: 'inline-flex',
                justifyContent: 'space-between',
                width: '4em'
              }}
            >
              <span>（</span>
              <span>）</span>
            </Box>
            {shownJapanese(ending)}
          </Box>
        )}
        {part
          .slice(ending.length)
          .split(/((?:\{[^{}]+\})+)/)
          .map(
            (piece, position) =>
              piece && (
                // The kanji of a word stay together.
                <Box
                  key={position}
                  component="span"
                  sx={position % 2 === 1 ? { whiteSpace: 'nowrap' } : undefined}
                >
                  <FuriganaText {...rubyTextParts(piece)} />
                </Box>
              )
          )}
      </Fragment>
    );
  });
}

type TargetWordProps = {
  text: RubyText;
  showReading: boolean;
};

/** A word this unit teaches, its reading shown or hidden. */
function TargetWord({ text, showReading }: TargetWordProps) {
  return (
    <Box component="span" sx={TARGET_SX}>
      {showReading && <FuriganaText {...rubyTextParts(text)} always />}
      {!showReading && <FuriganaText text={rubyPlain(text)} />}
    </Box>
  );
}

/**
 * A word whose reading opens in a small modal on a click (per the user's choice: each word on its
 * own, never over the word in the sentence). The click stays here, so the sentence around it is
 * not read aloud.
 */
function RevealableWord({ text }: Pick<TargetWordProps, 'text'>) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const word = rubyPlain(text);
  const show = (event: MouseEvent | KeyboardEvent) => {
    event.stopPropagation();
    setOpen(true);
  };

  return (
    <>
      <Box
        component="span"
        role="button"
        tabIndex={0}
        aria-label={`${word}, ${t('kanjiN5.showReading')}`}
        aria-haspopup="dialog"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={show}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            show(event);
          }
        }}
        sx={[
          TARGET_SX,
          CLICKABLE_TARGET_SX,
          (theme) => ({
            '&:focus-visible': focusVisibleSx(theme)
          })
        ]}
      >
        <FuriganaText text={word} />
      </Box>
      <DetailsDialog
        open={open}
        onClose={() => setOpen(false)}
        label={`${t('kanjiN5.reading')}: ${word}`}
      >
        <Box
          sx={{
            display: 'flex',
            // On a phone the button goes under a long word (電話をかけました), which stays whole.
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            // As much room on the left as the close button takes on the right.
            pl: { sm: 4 }
          }}
        >
          <Box
            lang="ja"
            sx={{
              // The furigana makes its own room: a taller line would only add space under the word.
              lineHeight: 1,
              whiteSpace: 'nowrap',
              // The longest words (友達に会いました) fit a phone.
              fontSize: {
                xs: '1.5rem',
                sm: '2rem'
              }
            }}
          >
            <FuriganaText {...rubyTextParts(text)} always />
          </Box>
          <SpeakButton text={wordSpeech(text)} size="medium" voice={WORD_VOICE} />
        </Box>
      </DetailsDialog>
    </>
  );
}

type TargetLineProps = {
  ja: string;
  showReading?: boolean;
  /** Each underlined word opens its reading in a modal on a click (`使い方`). */
  revealOnClick?: boolean;
  /** Take the text size and line height of the parent (a dialogue line). */
  inherit?: boolean;
};

/** A sentence with this unit's words underlined, so the learner reads them unaided first. */
export function TargetLine({
  ja,
  showReading = false,
  revealOnClick = false,
  inherit = false
}: TargetLineProps) {
  return (
    <Box
      lang="ja"
      sx={
        inherit
          ? PHRASE_SX
          : {
              ...PHRASE_SX,
              fontSize: '1.125rem',
              lineHeight: 2.1
            }
      }
    >
      {splitTargets(ja).map(({ text, target }, index) => (
        <Fragment key={index}>
          {!target && (
            <Box component="span">
              <PlainText text={text} />
            </Box>
          )}
          {target && revealOnClick && <RevealableWord text={text} />}
          {target && !revealOnClick && <TargetWord text={text} showReading={showReading} />}
        </Fragment>
      ))}
    </Box>
  );
}
