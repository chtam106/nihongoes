'use client';

import { Box } from '@mui/material';
import type { PictureLine } from './picture-lines.ts';
import { UnitImage } from './unit-image.tsx';
import { miniDialogueVoices } from '@/constants/voicevox.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import { SpeakableSurface } from '@/components/speakable-surface';
import { FuriganaText } from '@/components/furigana-text';
import { rubyPlain, rubyTextParts } from '@/utils/ruby-text.ts';

/** The portrait file of each person who speaks in a picture. */
const PORTRAITS: Record<string, string> = {
  山田: 'yamada',
  中川: 'nakagawa',
  マリア: 'maria',
  ミラー: 'miller',
  佐藤: 'sato',
  タワポン: 'thawaphon'
};

type SpeakingPersonProps = {
  line: PictureLine;
};

/** A person with a speech bubble. */
export function SpeakingPerson({ line }: SpeakingPersonProps) {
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
        sx={{
          width: {
            xs: 72,
            sm: 160
          },
          flexShrink: 0
        }}
      >
        <UnitImage unit="people" name={PORTRAITS[line.speaker.name]} size={[72, 72]} />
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
