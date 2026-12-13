'use client';

import { useState, type SyntheticEvent } from 'react';
import ArrowForwardOutlined from '@mui/icons-material/ArrowForwardOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import { Box, Button, ButtonBase, Dialog, IconButton } from '@mui/material';
import { LocaleLink } from '@/components/locale-link';
import { GrammarPointCard } from '@/components/grammar-point-card';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FONT_FAMILY_JP } from '@/theme/fonts.ts';
import type { GrammarFlashcardData } from '@/constants/flashcards/catalog.ts';
import { formatGrammarPatternDisplay } from '@/utils/grammar-highlight.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';

type GrammarPatternChipProps = {
  grammar: GrammarFlashcardData;
};

/** Keeps a press on the chip from flipping or swiping the flashcard under it. */
function stop(event: SyntheticEvent) {
  event.stopPropagation();
}

/**
 * A grammar flashcard's pattern as a grey pill with a details icon. Pressing it
 * opens the whole grammar point, as the lesson page shows it, in a modal, with a
 * link to that point on its lesson page, in a new tab so the flashcard session
 * stays put.
 */
export function GrammarPatternChip({ grammar }: GrammarPatternChipProps) {
  const { point } = grammar;
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <ButtonBase
        aria-haspopup="dialog"
        aria-label={`${formatGrammarPatternDisplay(point.pattern)}: ${t('flashcards.grammarDetails')}`}
        onClick={(event) => {
          stop(event);
          setOpen(true);
        }}
        onPointerDown={stop}
        onKeyDown={stop}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.75,
          maxWidth: '100%',
          borderRadius: 2,
          bgcolor: 'grey.200',
          color: 'text.primary',
          px: 1.5,
          py: 0.5,
          fontSize: '1rem',
          textAlign: 'center',
          // The card faces ignore the pointer so a tap flips the card; the chip takes it back.
          pointerEvents: 'auto',
          '@media (hover: hover)': { '&:hover': { bgcolor: 'grey.300' } }
        }}
      >
        <Box component="span" lang="ja" sx={{ fontFamily: FONT_FAMILY_JP, fontWeight: 500 }}>
          {formatGrammarPatternDisplay(point.pattern)}
        </Box>
        <InfoOutlined aria-hidden sx={{ fontSize: '1.25rem', color: 'text.secondary' }} />
      </ButtonBase>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        // Events still bubble through the portal to the card: keep them there.
        onClick={stop}
        onPointerDown={stop}
        onKeyDown={stop}
        // Selecting text and right-clicking opens the study menu, as on any page.
        data-selection-menu=""
        // A long point scrolls inside the modal, which stays within the screen.
        scroll="paper"
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            elevation: 0,
            // The top and bottom padding belong to the modal: the point scrolls between them.
            sx: [elevatedSurfaceSx, { m: 2, maxHeight: 'calc(100% - 32px)', py: { xs: 3, md: 4 } }]
          }
        }}
      >
        <Box
          className="thin-scrollbar"
          sx={{
            // Shrinks inside the flex paper so this box scrolls, with the page's thin
            // scrollbar, while the close button stays in the corner.
            flex: '1 1 auto',
            minHeight: 0,
            overflowY: 'auto',
            overscrollBehavior: 'contain',
            // The modal is the surface: the card inside draws no shadow of its own.
            '& > .MuiCard-root': { boxShadow: 'none', borderRadius: 0 },
            // Roomier than the lesson list: the card is the whole modal. Keep the
            // first line clear of the close button.
            '& .MuiCardContent-root': {
              py: 0,
              px: { xs: 3, md: 4 },
              pr: { xs: 7, md: 8 },
              '&:last-child': { pb: 0 }
            }
          }}
        >
          <GrammarPointCard
            point={point}
            afterTitle={
              <Button
                component={LocaleLink}
                to={grammar.path}
                target="_blank"
                rel="noopener"
                endIcon={<ArrowForwardOutlined />}
                sx={{ px: 1, ml: -1 }}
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
          onClick={() => setOpen(false)}
          sx={{ position: 'absolute', top: { xs: 12, md: 20 }, right: { xs: 12, md: 20 } }}
        >
          <CloseOutlined />
        </IconButton>
      </Dialog>
    </>
  );
}
