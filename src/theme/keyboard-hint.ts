import type { SxProps, Theme } from '@mui/material';

/**
 * A hint that names keyboard keys, and its touch counterpart: render both and
 * CSS shows one, by width only: a PC always gets the keys, touch screen or not.
 */
export const keyboardHintSx = {
  display: {
    xs: 'none',
    md: 'flex'
  }
} as const satisfies SxProps<Theme>;

export const touchHintSx = {
  display: {
    xs: 'flex',
    md: 'none'
  }
} as const satisfies SxProps<Theme>;
