'use client';

import { Fragment, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { Box } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { useTranslation } from '@/i18n/use-translation.ts';
import { focusVisibleSx } from '@/theme/focus.ts';
import { shownJapanese } from '@/utils/japanese-display.ts';
import { rubyPlain, rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';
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
 * A word whose reading the learner shows by clicking it, and hides again the same way (per the
 * user's choice: each word on its own, no button for the whole sentence). The click stays here, so
 * the sentence around it is not read aloud.
 */
function RevealableWord({ text }: Pick<TargetWordProps, 'text'>) {
  const { t } = useTranslation();
  const [showReading, setShowReading] = useState(false);
  const label = showReading ? t('kanjiN5.hideReading') : t('kanjiN5.showReading');
  const toggle = (event: MouseEvent | KeyboardEvent) => {
    event.stopPropagation();
    setShowReading((value) => !value);
  };

  return (
    <Box
      component="span"
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={showReading}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggle(event);
        }
      }}
      sx={[
        TARGET_SX,
        {
          cursor: 'pointer',
          borderRadius: 0.5
        },
        (theme) => ({ '&:focus-visible': focusVisibleSx(theme) })
      ]}
    >
      {showReading && <FuriganaText {...rubyTextParts(text)} always />}
      {!showReading && <FuriganaText text={rubyPlain(text)} />}
    </Box>
  );
}

type TargetLineProps = {
  ja: string;
  showReading?: boolean;
  /** Each underlined word shows its reading on a click of that word (`使い方`). */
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
