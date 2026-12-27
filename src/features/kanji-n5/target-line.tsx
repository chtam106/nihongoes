'use client';

import { Box } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { rubyPlain, rubyTextParts } from '@/utils/ruby-text.ts';
import { splitTargets } from './target-text.ts';

/** Lines break between phrases, never inside です or ました (Chrome and Edge; others break anywhere). */
const PHRASE_SX = { wordBreak: 'auto-phrase' } as const;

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
          {(!target || showReading) && <FuriganaText {...rubyTextParts(text)} />}
          {target && !showReading && <FuriganaText text={rubyPlain(text)} />}
        </Box>
      ))}
    </Box>
  );
}
