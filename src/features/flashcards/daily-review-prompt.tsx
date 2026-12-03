'use client';

import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import { Box, Button, Dialog, Stack, Typography } from '@mui/material';
import { IconBadge } from '@/components/icon-badge';
import { LocaleLink } from '@/components/locale-link';
import { reviewKindOf } from '@/constants/flashcards/collections.ts';
import { dayNumber, promptDueCardIds, REVIEW_PROMPT_DAY_KEY } from '@/constants/flashcards/srs.ts';
import { routes } from '@/constants/routes.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { usePathname } from '@/i18n/navigation.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useIsClient } from '@/utils/use-is-client.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';

function sanitizeDay(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : 0;
}

type DueCounts = { vocab: number; grammar: number };

const NOTHING_DUE: DueCounts = { vocab: 0, grammar: 0 };

/**
 * The due counts read once, when the page first loads in the browser. Later
 * changes in the same page load (adding a card, moving to another page) never
 * reopen the prompt; the next full load reads it again.
 */
let dueAtPageOpen: DueCounts | null = null;

function readDueAtPageOpen(read: () => DueCounts) {
  if (dueAtPageOpen === null) {
    dueAtPageOpen = read();
  }

  return dueAtPageOpen;
}

/**
 * Once a day, on the first page opened, say how many flashcards are due and
 * offer to review them, with one button per review page (vocabulary, grammar)
 * that has cards due. Checked only once, when the page loads: shown only when
 * cards from before today are due then, and never when the page opened on a
 * review page itself.
 */
export function DailyReviewPrompt() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const isClient = useIsClient();
  const { store } = useFlashcardReviews();
  const today = dayNumber();
  // Read the stored list only once it is the browser's, not the server's empty copy.
  const due = isClient
    ? readDueAtPageOpen(() => {
        if (pathname === routes.reviewVocabulary || pathname === routes.reviewGrammar) {
          return NOTHING_DUE;
        }

        const ids = promptDueCardIds(store, today);
        const grammar = ids.filter((id) => reviewKindOf(id) === 'grammar').length;

        return { vocab: ids.length - grammar, grammar };
      })
    : NOTHING_DUE;
  const total = due.vocab + due.grammar;
  // The bigger list gets the filled button.
  const pages = [
    { kind: 'vocab', count: due.vocab, to: routes.reviewVocabulary },
    { kind: 'grammar', count: due.grammar, to: routes.reviewGrammar }
  ]
    .filter((page) => page.count > 0)
    .sort((left, right) => right.count - left.count);
  const [promptDay, setPromptDay] = usePersistentState(REVIEW_PROMPT_DAY_KEY, 0, sanitizeDay);
  const open = total > 0 && promptDay !== today;

  const close = () => {
    setPromptDay(today);
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      fullWidth
      maxWidth="xs"
      aria-labelledby="daily-review-prompt-title"
      aria-describedby="daily-review-prompt-count"
      slotProps={{ paper: { sx: { borderRadius: 4, m: 2 } } }}
    >
      <Stack spacing={3} sx={{ p: { xs: 3, sm: 4 }, alignItems: 'center', textAlign: 'center' }}>
        <IconBadge>
          <EventRepeatOutlined />
        </IconBadge>

        <Stack spacing={1} sx={{ alignItems: 'center' }}>
          <Typography
            id="daily-review-prompt-title"
            component="h2"
            variant="h5"
            sx={{ fontWeight: 700 }}
          >
            {t('flashcards.reviewTitle')}
          </Typography>
          <Typography id="daily-review-prompt-count" variant="body1" color="text.secondary">
            {/* Two lines: the count, then the nudge. */}
            <Box component="span" sx={{ display: 'block' }}>
              {t('flashcards.reviewPromptBody', { count: total })}
            </Box>
            <Box component="span" sx={{ display: 'block' }}>
              {t('flashcards.reviewPromptNudge', { count: total })}
            </Box>
          </Typography>
        </Stack>

        <Stack spacing={1} sx={{ width: '100%' }}>
          {pages.map((page, index) => (
            <Button
              key={page.kind}
              variant={index === 0 ? 'contained' : 'outlined'}
              size="large"
              component={LocaleLink}
              to={page.to}
              onClick={close}
              sx={{ minHeight: 52, fontWeight: 700, textTransform: 'none' }}
            >
              {t(
                page.kind === 'grammar'
                  ? 'flashcards.reviewPromptGrammar'
                  : 'flashcards.reviewPromptVocab',
                { count: page.count }
              )}
            </Button>
          ))}
          <Button
            size="large"
            onClick={close}
            sx={{ minHeight: 48, color: 'text.secondary', textTransform: 'none' }}
          >
            {t('flashcards.reviewLater')}
          </Button>
        </Stack>
      </Stack>
    </Dialog>
  );
}
