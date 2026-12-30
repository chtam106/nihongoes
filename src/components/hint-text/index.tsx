import { RubyProse } from '@/components/ruby-prose';
import type { ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material';
import { Typography } from '@mui/material';

type HintTextProps = {
  children: ReactNode;
  sx?: SxProps<Theme>;
};

/** A small grey note, with no mark before it. */
export function HintText({ children, sx }: HintTextProps) {
  const sxOverrides = Array.isArray(sx) ? sx : [sx];

  return (
    <Typography
      variant="body2"
      sx={[
        {
          color: 'text.secondary',
          fontSize: '0.8125rem',
          fontWeight: 500
        },
        ...sxOverrides
      ]}
    >
      {typeof children === 'string' ? <RubyProse text={children} /> : children}
    </Typography>
  );
}
