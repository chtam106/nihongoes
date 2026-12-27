import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { dayNumber, FLASHCARD_REVIEWS_KEY } from '@/constants/flashcards/srs.ts';
import { formatRadicalMeaning } from '@/constants/kanji/index.ts';
import { messagesIn } from '@/i18n/messages/index.ts';
import RadicalQuizPage from './radical-quiz.tsx';
import { radicalQuizPrompts, radicalsForQuizRange } from './radical-quiz-pool.ts';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn()
  }),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
  permanentRedirect: vi.fn()
}));

afterEach(() => {
  window.localStorage.removeItem(FLASHCARD_REVIEWS_KEY);
  vi.restoreAllMocks();
});

describe.each([false, true])('radical miss with existing review card: %s', (existing) => {
  it('keeps the review schedule unchanged', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99);
    const { container } = render(
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <RadicalQuizPage />
      </NextIntlClientProvider>
    );
    const glyph = container.querySelector('[lang="ja"]')?.textContent;
    const prompt = radicalQuizPrompts(
      radicalsForQuizRange(
        {
          from: 1,
          to: 214
        },
        'vi'
      )
    ).find((item) => item.glyph === glyph);
    if (!prompt) throw new Error('Expected a radical prompt');
    const correct = screen.getByRole('button', {
      name: formatRadicalMeaning(prompt.radical)
    });
    const wrong = screen.getAllByRole('button').find((button) => button !== correct);
    if (!wrong) throw new Error('Expected an incorrect option');
    const today = dayNumber();
    const initial = existing
      ? JSON.stringify({
          cards: {
            [`radical:${prompt.radical.number}`]: {
              due: today + 20,
              interval: 8,
              ease: 2.5,
              reps: 2,
              lapses: 0,
              last: today - 1
            }
          },
          newDay: today,
          newCount: 0
        })
      : null;
    if (initial) window.localStorage.setItem(FLASHCARD_REVIEWS_KEY, initial);

    fireEvent.click(wrong);
    fireEvent.click(correct);

    expect(window.localStorage.getItem(FLASHCARD_REVIEWS_KEY)).toBe(initial);
  });
});
