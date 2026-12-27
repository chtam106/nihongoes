import type { ComponentProps, ReactNode } from 'react';
import { Box } from '@mui/material';
import { TranslationToggleActions } from '@/components/section-header-with-translation';
import { subtleSurfaceSx } from '@/theme/surfaces.ts';

type ExampleBlockProps = ComponentProps<typeof TranslationToggleActions> & {
  children: ReactNode;
};

/**
 * The grey block of an example sentence or a mini dialogue, with no label (per the user's choice):
 * its buttons sit on the right of the text, or above it on a phone, where the text needs the width.
 */
export function ExampleBlock({ children, ...actions }: ExampleBlockProps) {
  return (
    <Box
      sx={[
        subtleSurfaceSx,
        {
          px: 1.5,
          py: 1.5,
          display: 'flex',
          flexDirection: {
            xs: 'column',
            sm: 'row-reverse'
          },
          columnGap: 2,
          rowGap: 1
        }
      ]}
    >
      <Box
        sx={{
          flexShrink: 0,
          alignSelf: {
            xs: 'flex-end',
            sm: 'flex-start'
          }
        }}
      >
        <TranslationToggleActions {...actions} />
      </Box>
      <Box
        sx={{
          flex: { sm: 1 },
          minWidth: 0
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
