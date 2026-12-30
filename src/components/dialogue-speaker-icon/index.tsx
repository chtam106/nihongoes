import { hasJapanese } from '@/utils/japanese-text.tsx';
import RecordVoiceOverOutlinedIcon from '@mui/icons-material/RecordVoiceOverOutlined';
import { Box } from '@mui/material';

type SpeakerIconColumnProps = {
  color: string;
  label: string;
};

/** Fixed column. `DialogueLineLayout` sits it on the baseline of the first text line. */
export function SpeakerIconColumn({ color, label }: SpeakerIconColumnProps) {
  return (
    <Box
      sx={{
        flexShrink: 0,
        width: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 1,
        // Down from the baseline to the middle of the characters.
        position: 'relative',
        top: '0.18em'
      }}
    >
      {/* `titleAccess`, not `aria-label`: an icon without it is `aria-hidden`, which hid the name. */}
      <RecordVoiceOverOutlinedIcon
        titleAccess={label}
        lang={label && hasJapanese(label) ? 'ja' : undefined}
        sx={{
          color,
          fontSize: '1.125rem',
          display: 'block'
        }}
      />
    </Box>
  );
}

export function SpeakerIconSpacer() {
  return (
    <Box
      aria-hidden
      sx={{
        flexShrink: 0,
        width: '1.5rem'
      }}
    />
  );
}
