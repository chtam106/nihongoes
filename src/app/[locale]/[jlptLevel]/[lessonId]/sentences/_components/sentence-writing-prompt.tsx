'use client';

import { RubyProse } from '@/components/ruby-prose';
import { rubyTextParts } from '@/utils/ruby-text.ts';
import { useState } from 'react';
import VisibilityOffOutlined from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import type { SentenceWritingItem } from '@/types/course.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FONT_FAMILY_JP } from '@/theme/fonts.ts';
import { hideOnPrintSx } from '@/theme/print.ts';
import { interactiveSurfaceSx } from '@/theme/surfaces.ts';
import { hasTextSelection } from '@/utils/text-selection.ts';

type SentenceWritingPromptProps = {
  item: SentenceWritingItem;
  /** Place in the list, from 1. */
  number: number;
};

/**
 * One sentence to write on paper, in its own card. A click anywhere on the card
 * shows or hides the answer under the prompt; the eye icon says which, and is the
 * button a keyboard or a screen reader uses.
 */
export function SentenceWritingPrompt({ item, number }: SentenceWritingPromptProps) {
  const { t } = useTranslation();
  const [revealed, setRevealed] = useState(false);
  const toggleLabel = revealed ? t('exercise.hideAnswer') : t('exercise.showAnswer');
  const toggle = () => setRevealed((previous) => !previous);

  return (
    <Box
      component="li"
      onClick={(event) => {
        // Dragging over the text to select it is not a click on the card.
        if (!hasTextSelection(event.currentTarget)) {
          toggle();
        }
      }}
      sx={[
        interactiveSurfaceSx,
        {
          cursor: 'pointer',
          display: 'flex',
          // Not stretch: it would turn the round icon button into an oval.
          alignItems: 'flex-start',
          gap: 1.5,
          p: 2
        }
      ]}
    >
      <Typography
        component="span"
        variant="body1"
        aria-hidden
        sx={{
          flexShrink: 0,
          minWidth: '2.5ch',
          // Lines up with the prompt, which sits beside a 30px icon button.
          py: '3px',
          textAlign: 'right',
          color: 'text.secondary'
        }}
      >
        {`${number}.`}
      </Typography>
      <Stack
        spacing={0.5}
        sx={{
          flexGrow: 1,
          minWidth: 0,
          py: '3px'
        }}
      >
        {/* Regular weight for the prompt and the answer alike (per the user's choice). */}
        <Typography variant="body1">
          <RubyProse text={item.prompt} />
        </Typography>
        {revealed && (
          <Typography
            lang="ja"
            variant="h6"
            component="p"
            sx={{
              fontFamily: FONT_FAMILY_JP,
              fontWeight: 400
            }}
          >
            <FuriganaText {...rubyTextParts(item.ja)} />
          </Typography>
        )}
      </Stack>
      <Tooltip title={toggleLabel}>
        <IconButton
          size="small"
          aria-label={toggleLabel}
          aria-pressed={revealed}
          onClick={(event) => {
            // The card has the same click: do not toggle twice.
            event.stopPropagation();
            toggle();
          }}
          sx={[
            hideOnPrintSx,
            {
              flexShrink: 0,
              color: revealed ? 'secondary.main' : 'text.secondary'
            }
          ]}
        >
          {revealed && <VisibilityOutlined fontSize="small" />}
          {!revealed && <VisibilityOffOutlined fontSize="small" />}
        </IconButton>
      </Tooltip>
    </Box>
  );
}
