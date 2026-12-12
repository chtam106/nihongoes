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
import { isMobileOs } from '@/utils/mobile-os.ts';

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
 * link to that point on its lesson page (a new tab on a desktop OS, so the
 * flashcard session stays put).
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
        scroll="body"
        maxWidth="md"
        fullWidth
        slotProps={{ paper: { sx: { bgcolor: 'transparent', boxShadow: 'none', m: 2 } } }}
      >
        <Box
          sx={{
            position: 'relative',
            // Roomier than the lesson list: the card is the whole modal. Keep the
            // first line clear of the close button.
            '& .MuiCardContent-root': {
              p: { xs: 3, md: 4 },
              pr: { xs: 7, md: 8 },
              '&:last-child': { pb: { xs: 3, md: 4 } }
            }
          }}
        >
          <GrammarPointCard
            point={point}
            afterTitle={
              <Button
                component={LocaleLink}
                to={grammar.path}
                {...(isMobileOs() ? {} : { target: '_blank', rel: 'noopener' })}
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
          <IconButton
            aria-label={t('flashcards.grammarDetailsClose')}
            onClick={() => setOpen(false)}
            sx={{ position: 'absolute', top: { xs: 12, md: 20 }, right: { xs: 12, md: 20 } }}
          >
            <CloseOutlined />
          </IconButton>
        </Box>
      </Dialog>
    </>
  );
}
