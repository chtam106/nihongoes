'use client';

import { type SyntheticEvent } from 'react';
import ArrowForwardOutlined from '@mui/icons-material/ArrowForwardOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import { Box, Button, Dialog, IconButton } from '@mui/material';
import { AppLink } from '@/components/app-link';
import { GrammarPointCard } from '@/components/grammar-point-card';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { GrammarFlashcardData } from '@/constants/flashcards/card-item.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';

type GrammarDetailsDialogProps = {
  grammar: GrammarFlashcardData;
  open: boolean;
  onClose: () => void;
};

/** Keeps a press inside the modal from flipping or swiping the flashcard under it. */
function stop(event: SyntheticEvent) {
  event.stopPropagation();
}

/**
 * A grammar flashcard's whole grammar point, as the lesson page shows it, in a modal,
 * with a link to that point on its lesson page, in a new tab so the flashcard session
 * stays put. Opened from the card's details button or the I key.
 */
export function GrammarDetailsDialog({ grammar, open, onClose }: GrammarDetailsDialogProps) {
  const { t } = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      // Events still bubble through the portal to the card: keep them there.
      onClick={stop}
      onPointerDown={stop}
      onKeyDown={stop}
      // Selecting text and right-clicking opens the study menu, as on any page.
      // A long point scrolls inside the modal, which stays within the screen.
      scroll="paper"
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          elevation: 0,
          // The top and bottom padding belong to the modal: the point scrolls between them.
          sx: [
            elevatedSurfaceSx,
            {
              m: 2,
              maxHeight: 'calc(100% - 32px)',
              py: {
                xs: 3,
                md: 4
              }
            }
          ]
        }
      }}
    >
      <Box
        sx={{
          // Shrinks inside the flex paper so this box scrolls, with the page's thin
          // scrollbar, while the close button stays in the corner.
          flex: '1 1 auto',
          minHeight: 0,
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          // The modal is the surface: the card inside draws no shadow of its own.
          '& > .MuiCard-root': {
            boxShadow: 'none',
            borderRadius: 0
          },
          // Roomier than the lesson list: the card is the whole modal. Keep the
          // first line clear of the close button.
          '& .MuiCardContent-root': {
            py: 0,
            px: {
              xs: 3,
              md: 4
            },
            pr: {
              xs: 7,
              md: 8
            },
            '&:last-child': { pb: 0 }
          }
        }}
      >
        <GrammarPointCard
          point={grammar.point}
          afterTitle={
            <Button
              component={AppLink}
              to={grammar.path}
              target="_blank"
              rel="noopener"
              endIcon={<ArrowForwardOutlined />}
              sx={{
                px: 1,
                ml: -1
              }}
            >
              {t('flashcards.grammarInLesson', {
                course: `JLPT ${grammar.level.toUpperCase()}`,
                lesson: t('course.lessonLabel', { number: grammar.lessonNumber })
              })}
            </Button>
          }
        />
      </Box>
      {/* Outside the scrolling box, so it stays in the corner while the point scrolls. */}
      <IconButton
        aria-label={t('flashcards.grammarDetailsClose')}
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: {
            xs: 12,
            md: 20
          },
          right: {
            xs: 12,
            md: 20
          }
        }}
      >
        <CloseOutlined />
      </IconButton>
    </Dialog>
  );
}
