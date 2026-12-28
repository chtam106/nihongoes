'use client';

import { Box } from '@mui/material';
import { INK } from './drawing.tsx';
import { FuriganaText } from '@/components/furigana-text';
import { rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';

type SpeakingPersonProps = {
  text: RubyText;
  color: string;
};

/** A person with a speech bubble. */
export function SpeakingPerson({ text, color }: SpeakingPersonProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1
      }}
    >
      <Box
        component="svg"
        aria-hidden
        viewBox="0 0 48 72"
        sx={{
          width: 48,
          flexShrink: 0,
          fill: '#ffffff',
          stroke: INK,
          strokeWidth: 2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round'
        }}
      >
        <path d="M6 70c0-20 6-28 18-28s18 8 18 28z" fill={color} />
        <circle cx="24" cy="24" r="14" />
        <path d="M10 22c2-14 26-14 28 0-8-1-12-3-15-6-3 4-7 6-13 6z" fill={INK} />
        <path d="M19 27v1M29 27v1M20 33c3 2 5 2 8 0" fill="none" />
      </Box>
      <Box
        lang="ja"
        sx={{
          border: 1,
          borderColor: 'text.primary',
          borderRadius: 4,
          px: 2,
          // More room above than below: the furigana takes the top of the line.
          pt: text.includes('{') ? 2.75 : 1,
          pb: 1,
          fontSize: '1.125rem'
        }}
      >
        <FuriganaText {...rubyTextParts(text)} />
      </Box>
    </Box>
  );
}
