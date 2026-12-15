'use client';

import CloseOutlined from '@mui/icons-material/CloseOutlined';
import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import { Box, Button, Dialog, IconButton, Stack, Typography } from '@mui/material';
import { IconBadge } from '@/components/icon-badge';
import { LocaleLink } from '@/components/locale-link';
import { REVIEW_KINDS, REVIEW_KIND_PATHS } from '@/constants/flashcards/review-kinds.ts';
import { routes } from '@/constants/routes.ts';
import { dayNumber, promptDueCardIds, REVIEW_PROMPT_DAY_KEY } from '@/constants/flashcards/srs.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { usePathname } from '@/i18n/navigation.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { useIsClient } from '@/utils/use-is-client.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';

function sanitizeDay(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : 0;
}

/** The hub and every review page: the prompt never opens on one of them. */
const REVIEW_PATHS = [routes.review, ...REVIEW_KINDS.map((kind) => REVIEW_KIND_PATHS[kind])];

/**
 * The due counts read once, when the page first loads in the browser. Later
 * changes in the same page load (adding a card, moving to another page) never
 * reopen the prompt; the next full load reads it again.
 */
let dueAtPageOpen: number | null = null;

function readDueAtPageOpen(read: () => number) {
  if (dueAtPageOpen === null) {
    dueAtPageOpen = read();
  }

  return dueAtPageOpen;
}

/**
 * Once a day, on the first page opened, say how many flashcards are due and
 * offer one button to the review hub (`/review`), which lists the parts due. Checked only once, when the page loads: shown only when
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
  const total = isClient
    ? readDueAtPageOpen(() =>
        REVIEW_PATHS.includes(pathname) ? 0 : promptDueCardIds(store, today).length
      )
    : 0;
  const [promptDay, setPromptDay] = usePersistentState(REVIEW_PROMPT_DAY_KEY, 0, sanitizeDay);
  const [preferences, setPreferences] = useUserPreferences();
  const open = total > 0 && promptDay !== today && preferences.showReviewReminder;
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
      <IconButton
        aria-label={t('flashcards.close')}
        onClick={close}
        sx={{ position: 'absolute', top: 12, right: 12 }}
      >
        <CloseOutlined />
      </IconButton>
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
          <Button
            variant="contained"
            size="large"
            component={LocaleLink}
            to={routes.review}
            onClick={close}
            sx={{ minHeight: 52, fontWeight: 700, textTransform: 'none' }}
          >
            {t('flashcards.reviewPromptOpen')}
          </Button>
          <Button
            size="large"
            onClick={() => {
              setPreferences({ ...preferences, showReviewReminder: false });
              close();
            }}
            sx={{ minHeight: 48, color: 'text.secondary', textTransform: 'none' }}
          >
            {t('flashcards.reviewPromptNever')}
          </Button>
        </Stack>
      </Stack>
    </Dialog>
  );
}
