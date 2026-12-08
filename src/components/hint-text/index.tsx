import type { SxProps, Theme } from '@mui/material';
import { Box, Typography } from '@mui/material';

type HintTextProps = {
  children: string;
  sx?: SxProps<Theme>;
};

export function HintText({ children, sx }: HintTextProps) {
  const sxOverrides = Array.isArray(sx) ? sx : [sx];

  return (
    <Typography
      variant="body2"
      sx={[
        {
          color: 'text.secondary',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'flex-start'
        },
        ...sxOverrides
      ]}
    >
      <Box
        component="span"
        aria-hidden="true"
        // A margin, not the flex gap: a caller may set display: block (or hide
        // the hint at one breakpoint), and the space after * must stay the same.
        sx={{
          display: 'inline-block',
          flexShrink: 0,
          mr: 0.5,
          lineHeight: 1,
          transform: 'translateY(0.4em)'
        }}
      >
        *
      </Box>
      <Box component="span" sx={{ minWidth: 0 }}>
        {children}
      </Box>
    </Typography>
  );
}
