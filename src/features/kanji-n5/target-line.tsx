'use client';

import { Fragment } from 'react';
import { Box } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { shownJapanese } from '@/utils/japanese-display.ts';
import { rubyPlain, rubyTextParts } from '@/utils/ruby-text.ts';
import { splitTargets } from './target-text.ts';

/** An empty `（ ）`: a gap to fill, drawn with a fixed width, since the text loses its wide spaces. */
const BLANK = /（\s*）/;

/** The particle or ending right after a gap, which stays on its line: `（ ）は`, `（ ）ました。` */
const AFTER_BLANK =
  /^(?:[\u3041-\u309f]{0,5}[、。？]|[\u3041-\u309f]{1,5}(?![\u3041-\u309f])|[\u3041-\u309f])/;

/** Lines break between phrases, never inside です or ました (Chrome and Edge; others break anywhere). */
const PHRASE_SX = { wordBreak: 'auto-phrase' } as const;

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

type TargetLineProps = {
  ja: string;
  showReading?: boolean;
  /** Take the text size and line height of the parent (a dialogue line). */
  inherit?: boolean;
};

/** A sentence with this unit's words underlined, so the learner reads them unaided first. */
export function TargetLine({ ja, showReading = false, inherit = false }: TargetLineProps) {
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
        <Box
          key={index}
          component="span"
          sx={
            target
              ? {
                  // A word to read stays whole: one underline, never cut by a line break.
                  whiteSpace: 'nowrap',
                  borderBottom: 1,
                  borderColor: 'text.primary',
                  pb: '1px'
                }
              : undefined
          }
        >
          {!target && <PlainText text={text} />}
          {target && showReading && <FuriganaText {...rubyTextParts(text)} />}
          {target && !showReading && <FuriganaText text={rubyPlain(text)} />}
        </Box>
      ))}
    </Box>
  );
}
