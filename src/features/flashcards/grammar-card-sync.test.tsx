import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { render, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, expect, it, vi } from 'vitest';
import { grammarCardIdsByPoint } from '@/constants/flashcards/catalog.ts';
import {
  dayNumber,
  FLASHCARD_REVIEWS_KEY,
  GRAMMAR_CARDS_KNOWN_KEY
} from '@/constants/flashcards/srs.ts';
import { CardIdMigration } from '@/features/flashcards/card-id-migration.tsx';
import { GrammarCardSync } from '@/features/flashcards/grammar-card-sync.tsx';

vi.mock('@/features/account-sync/account-sync.ts', () => {
  const snapshot = {
    status: 'signed-out',
    email: null,
    avatar: null
  };

  return {
    subscribeAccountSync: () => () => {},
    getAccountSyncSnapshot: () => snapshot,
    getServerAccountSyncSnapshot: () => snapshot
  };
});

afterEach(() => window.localStorage.clear());

const stored = () =>
  JSON.parse(window.localStorage.getItem(FLASHCARD_REVIEWS_KEY) ?? '{}') as {
    cards: Record<string, { interval: number }>;
  };

it('moves grammar schedules saved by position, and leaves off a card the learner took off', async () => {
  const points = grammarCardIdsByPoint(getAllCourseLessons('vi'));
  const point = points.find((ids) => ids.length >= 3 && ids[0]?.startsWith('grammar:n5:5:'))!;
  const position = points
    .filter((ids) => ids[0]?.startsWith('grammar:n5:5:'))
    .findIndex((ids) => ids === point);
  const today = dayNumber();
  const card = {
    due: today + 5,
    interval: 8,
    ease: 2.5,
    reps: 2,
    lapses: 0,
    last: today - 3
  };
  const old = `grammar:5:${position}`;

  // The first card is on the list, the second was taken off, the rest were never offered.
  window.localStorage.setItem(
    FLASHCARD_REVIEWS_KEY,
    JSON.stringify({
      cards: { [old]: card },
      newDay: 0,
      newCount: 0
    })
  );
  window.localStorage.setItem(GRAMMAR_CARDS_KNOWN_KEY, JSON.stringify([old, `${old}:1`]));

  render(
    <NextIntlClientProvider locale="vi" messages={{}}>
      <CardIdMigration />
      <GrammarCardSync />
    </NextIntlClientProvider>
  );

  await waitFor(() =>
    expect(Object.keys(stored().cards).sort()).toEqual(
      point.filter((_, index) => index !== 1).sort()
    )
  );
  expect(stored().cards[point[0]!]?.interval).toBe(8);
});
