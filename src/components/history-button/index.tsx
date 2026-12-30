'use client';

import { useEffect, useSyncExternalStore } from 'react';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import { useSearchParams } from 'next/navigation';
import { storageKey } from '@/constants/site.ts';
import { splitLocale } from '@/i18n/locale.ts';
import { useBarePathname } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { LinkRow } from '@/components/link-row';
import { latestLessonPerKind, useCurrentLessons } from '@/features/course/current-lesson';
import { useDueReviewCount } from '@/features/flashcards/use-due-review-count.ts';
import { routes } from '@/constants/routes.ts';
import { barePath, pageTitleFromPath } from './page-title.ts';

const LAST_PAGE_KEY = storageKey('LAST_PAGE');
const LAST_PAGE_USED_KEY = storageKey('LAST_PAGE_USED');

/** Without `/vi`: the page opens again in the language of the page that offers it. */
function currentPage() {
  return `${splitLocale(window.location.pathname).path}${window.location.search}${window.location.hash}`;
}

function isSavedPage(value: string | null): value is string {
  return Boolean(
    value && value.startsWith('/') && !value.startsWith('//') && !value.includes('\\')
  );
}

/** Pages that are gone (kanji by school grade and Kanken level, the old sync pages) and the error test page. */
const REMOVED_PAGE =
  /^\/(?:(?:drive|sync|sentry-test)$|kanji(?:$|\/(?:grade|kanken)-)|flashcards\/default-(?:grade|kanken)-)/;

function readLastPage() {
  try {
    const value = localStorage.getItem(LAST_PAGE_KEY);

    if (!isSavedPage(value)) {
      return null;
    }

    const path = barePath(value);
    // Older builds could save the home page itself.
    return path === routes.home || REMOVED_PAGE.test(path) ? null : value;
  } catch {
    return null;
  }
}

/**
 * The home page is where the row shows, so it is never saved, nor is an address with no page
 * (`NotFoundPage`): the page saved before it stays.
 */
function saveLastPage() {
  if (barePath(currentPage()) === routes.home || document.querySelector('[data-not-found-page]')) {
    return;
  }

  try {
    localStorage.setItem(LAST_PAGE_KEY, currentPage());
  } catch {
    // Ignore a full or blocked store. The button stays hidden.
  }
}

function subscribe() {
  return () => {};
}

const usedListeners = new Set<() => void>();

function subscribeUsed(onStoreChange: () => void) {
  usedListeners.add(onStoreChange);
  return () => {
    usedListeners.delete(onStoreChange);
  };
}

function readHistoryUsed() {
  try {
    return sessionStorage.getItem(LAST_PAGE_USED_KEY) === '1';
  } catch {
    return false;
  }
}

function markHistoryUsed() {
  try {
    sessionStorage.setItem(LAST_PAGE_USED_KEY, '1');
  } catch {
    return;
  }

  usedListeners.forEach((listener) => listener());
}

function subscribeHash(onStoreChange: () => void) {
  window.addEventListener('hashchange', onStoreChange);
  return () => window.removeEventListener('hashchange', onStoreChange);
}

function useCurrentPage() {
  const pathname = useBarePathname();
  const search = useSearchParams().toString();
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => ''
  );

  return `${pathname}${search ? `?${search}` : ''}${hash}`;
}

/** Renders nothing; saves the open page on `pagehide` so the home page can offer it back. */
export function LastPageSaver() {
  useEffect(() => {
    window.addEventListener('pagehide', saveLastPage);
    return () => window.removeEventListener('pagehide', saveLastPage);
  }, []);

  return null;
}

/**
 * Home page row linking to the page that was open when the window last
 * closed, titled from its URL. Hidden until a page is saved, while that page
 * is open, when a Continue row already links to that same lesson page, when
 * the daily review row already links to the review hub, and for
 * the rest of the session once used.
 */
export function RestoreSessionLink() {
  const { t } = useTranslation();
  const here = useCurrentPage();
  const lastPage = useSyncExternalStore(subscribe, readLastPage, () => null);
  const used = useSyncExternalStore(subscribeUsed, readHistoryUsed, () => false);
  const continueLessons = latestLessonPerKind(useCurrentLessons());
  const dueReviews = useDueReviewCount();
  // A "Continue" row already links there; a practice page of that lesson still shows.
  const sameAsContinue =
    lastPage !== null &&
    continueLessons.some((entry) => barePath(entry.path) === barePath(lastPage));

  // The daily review row (shown while cards are due) already links to the review hub.
  const sameAsReview =
    lastPage !== null && dueReviews > 0 && barePath(lastPage) === barePath(routes.review);

  if (!lastPage || lastPage === here || used || sameAsContinue || sameAsReview) {
    return null;
  }

  // The last part says which page it is, so it is the one kept on a narrow screen.
  const pageTitle = pageTitleFromPath(lastPage, t);
  const lastPart = pageTitle.lastIndexOf(' / ');

  return (
    <LinkRow
      icon={<HistoryOutlinedIcon />}
      title={t('nav.lastPage')}
      subtitle={lastPart < 0 ? pageTitle : pageTitle.slice(0, lastPart)}
      ending={lastPart < 0 ? undefined : pageTitle.slice(lastPart)}
      to={lastPage}
      onClick={markHistoryUsed}
      highlight
    />
  );
}
