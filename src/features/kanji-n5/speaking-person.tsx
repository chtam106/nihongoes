'use client';

import { Box } from '@mui/material';
import { INK } from './drawing.tsx';
import type { PictureLine } from './picture-lines.ts';
import { miniDialogueVoices } from '@/constants/voicevox.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import { SpeakableSurface } from '@/components/speakable-surface';
import { FuriganaText } from '@/components/furigana-text';
import { rubyPlain, rubyTextParts } from '@/utils/ruby-text.ts';

type SpeakingPersonProps = {
  line: PictureLine;
  color: string;
};

/** A person with a speech bubble. */
export function SpeakingPerson({ line, color }: SpeakingPersonProps) {
  const text = rubyPlain(line.ja);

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
      <SpeakableSurface
        text={formatJapaneseDisplay(text)}
        voice={miniDialogueVoices([line])[0]}
        label={`${line.speaker.name}: ${text}`}
        sx={{
          border: 1,
          borderColor: 'text.primary',
          borderRadius: 4,
          px: 2,
          py: 1,
          fontSize: '1.125rem',
          boxShadow: 'none'
        }}
      >
        <span lang="ja">
          <FuriganaText {...rubyTextParts(text)} />
        </span>
      </SpeakableSurface>
    </Box>
  );
}
