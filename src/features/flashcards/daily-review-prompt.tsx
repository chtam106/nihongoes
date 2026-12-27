'use client';

import CloseOutlined from '@mui/icons-material/CloseOutlined';
import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import { Box, Button, Dialog, IconButton, Stack, Typography } from '@mui/material';
import { useSyncExternalStore } from 'react';
import { IconBadge } from '@/components/icon-badge';
import { AppLink } from '@/components/app-link';
import { REVIEW_KINDS, REVIEW_KIND_PATHS } from '@/constants/flashcards/review-kinds.ts';
import { routes } from '@/constants/routes.ts';
import {
  dayNumber,
  dueCardIds,
  promptDueCardIds,
  REVIEW_PROMPT_DAY_KEY
} from '@/constants/flashcards/srs.ts';
import {
  getAccountSyncSnapshot,
  getServerAccountSyncSnapshot,
  subscribeAccountSync,
  type AccountSyncStatus
} from '@/features/account-sync/account-sync.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useBarePathname } from '@/i18n/use-locale-path.ts';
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
 * The day and due counts are read once when the page first loads (after the
 * first account sync, for a signed-in learner). Later page renders never
 * check again, and the prompt stays closed on review routes.
 */
type PromptSnapshot = {
  day: number;
  /** Every card due today, the number the review hub and home row show. */
  due: number;
  /** Due cards that were on the list before today: only these open the prompt. */
  remind: number;
};

/** Still loading the account or bringing it level: the stored list may be about to change. */
const UNSETTLED: AccountSyncStatus[] = ['loading', 'syncing'];

let promptAtPageOpen: PromptSnapshot | null = null;

export function readPromptAtPageOpen(read: () => PromptSnapshot): PromptSnapshot {
  if (promptAtPageOpen === null) {
    promptAtPageOpen = read();
  }

  return promptAtPageOpen;
}

export function shouldOpenDailyReviewPrompt(
  pathname: string,
  prompt: PromptSnapshot,
  promptDay: number,
  showReminder: boolean
) {
  return (
    !REVIEW_PATHS.includes(pathname) &&
    prompt.remind > 0 &&
    promptDay !== prompt.day &&
    showReminder
  );
}

/**
 * Once a day, say how many flashcards are due and offer one button to the
 * review hub (`/review`), which lists the parts due. Never open on a review page.
 */
export function DailyReviewPrompt() {
  const { t } = useTranslation();
  const pathname = useBarePathname();
  const isClient = useIsClient();
  const { store } = useFlashcardReviews();
  const { status } = useSyncExternalStore(
    subscribeAccountSync,
    getAccountSyncSnapshot,
    getServerAccountSyncSnapshot
  );
  const today = dayNumber();
  const onReviewPage = REVIEW_PATHS.includes(pathname);
  // Read the stored list only once it is the browser's (not the server's empty
  // copy) and the first account sync has brought it level with other devices.
  const prompt =
    isClient && !UNSETTLED.includes(status)
      ? readPromptAtPageOpen(() => ({
          day: today,
          due: onReviewPage ? 0 : dueCardIds(store, today).length,
          remind: onReviewPage ? 0 : promptDueCardIds(store, today).length
        }))
      : {
          day: 0,
          due: 0,
          remind: 0
        };
  const [promptDay, setPromptDay] = usePersistentState(REVIEW_PROMPT_DAY_KEY, 0, sanitizeDay);
  const [preferences, setPreferences] = useUserPreferences();
  const open = shouldOpenDailyReviewPrompt(
    pathname,
    prompt,
    promptDay,
    preferences.showReviewReminder
  );
  const close = () => {
    setPromptDay(prompt.day);
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      fullWidth
      maxWidth="xs"
      aria-labelledby="daily-review-prompt-title"
      aria-describedby="daily-review-prompt-count"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 4,
            m: 2
          }
        }
      }}
    >
      <IconButton
        aria-label={t('flashcards.close')}
        onClick={close}
        sx={{
          position: 'absolute',
          top: 12,
          right: 12
        }}
      >
        <CloseOutlined />
      </IconButton>
      <Stack
        spacing={3}
        sx={{
          p: {
            xs: 3,
            sm: 4
          },
          alignItems: 'center',
          textAlign: 'center'
        }}
      >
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
              {t('flashcards.reviewPromptBody', { count: prompt.due })}
            </Box>
            <Box component="span" sx={{ display: 'block' }}>
              {t('flashcards.reviewPromptNudge', { count: prompt.due })}
            </Box>
          </Typography>
        </Stack>

        <Stack spacing={1} sx={{ width: '100%' }}>
          <Button
            variant="contained"
            size="large"
            component={AppLink}
            to={routes.review}
            onClick={close}
            sx={{
              minHeight: 52,
              fontWeight: 700,
              textTransform: 'none'
            }}
          >
            {t('flashcards.reviewPromptOpen')}
          </Button>
          <Button
            size="large"
            onClick={() => {
              setPreferences({
                ...preferences,
                showReviewReminder: false
              });
              close();
            }}
            sx={{
              minHeight: 48,
              color: 'text.secondary',
              textTransform: 'none'
            }}
          >
            {t('flashcards.reviewPromptNever')}
          </Button>
        </Stack>
      </Stack>
    </Dialog>
  );
}
