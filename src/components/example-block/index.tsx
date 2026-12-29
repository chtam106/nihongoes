import type { ComponentProps, ReactNode } from 'react';
import { Box } from '@mui/material';
import { TranslationToggleActions } from '@/components/section-header-with-translation';
import { subtleSurfaceSx } from '@/theme/surfaces.ts';

type ExampleBlockProps = Omit<ComponentProps<typeof TranslationToggleActions>, 'vertical'> & {
  /**
   * The buttons in one column at the right of the text, centered on the block's height, at every
   * width: a mini dialogue and a Kanji N5 `使い方` block (per the user's choice). Without it they
   * sit in a row right of the text, or above it on a phone: an example sentence (per the user's
   * choice).
   */
  vertical?: boolean;
  children: ReactNode;
};

/** The grey block of an example sentence or a mini dialogue, with no label (per the user's choice). */
export function ExampleBlock({ vertical = false, children, ...actions }: ExampleBlockProps) {
  return (
    <Box
      sx={[
        subtleSurfaceSx,
        {
          px: 1.5,
          py: 1.5,
          display: 'flex',
          flexDirection: vertical
            ? 'row-reverse'
            : {
                xs: 'column',
                sm: 'row-reverse'
              },
          columnGap: vertical ? 1 : 2,
          rowGap: 1,
          // Text and buttons centered on each other: with furigana off two lines are lower than
          // the two buttons, and the text would otherwise stick to the top.
          alignItems: vertical ? 'center' : undefined
        }
      ]}
    >
      <Box
        sx={{
          flexShrink: 0,
          alignSelf: vertical
            ? undefined
            : {
                xs: 'flex-end',
                sm: 'flex-start'
              }
        }}
      >
        <TranslationToggleActions {...actions} vertical={vertical} />
      </Box>
      <Box
        sx={{
          flex: vertical ? 1 : { sm: 1 },
          minWidth: 0
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
