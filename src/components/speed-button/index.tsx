'use client';

import { Button, Tooltip } from '@mui/material';
import {
  formatListeningSpeed,
  type ListeningSpeed,
  nextListeningSpeed
} from '@/constants/listening/speed.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type SpeedButtonProps = {
  speed: ListeningSpeed;
  onChange: (speed: ListeningSpeed) => void;
};

/** The audio player's speed: each press goes to the next one (0.75x, 1x, 1.25x). */
export function SpeedButton({ speed, onChange }: SpeedButtonProps) {
  const { t } = useTranslation();
  const label = t('listening.speed', { speed: formatListeningSpeed(speed) });

  return (
    <Tooltip title={label}>
      <Button
        aria-label={label}
        onClick={() => onChange(nextListeningSpeed(speed))}
        sx={{
          // On a phone it takes the width of an icon button, so both sides match.
          minWidth: {
            xs: 48,
            md: 56
          },
          mx: {
            xs: '-4px',
            md: 0
          },
          px: {
            xs: 0,
            md: 1
          },
          fontWeight: 700,
          fontVariantNumeric: 'tabular-nums'
        }}
      >
        {formatListeningSpeed(speed)}
      </Button>
    </Tooltip>
  );
}
