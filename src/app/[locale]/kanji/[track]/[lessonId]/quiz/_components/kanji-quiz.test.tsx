import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { dayNumber, FLASHCARD_REVIEWS_KEY } from '@/constants/flashcards/srs.ts';
import { enMessages } from '@/i18n/messages/en/index.ts';
import type { KanjiLesson } from '@/types/kanji.ts';
import KanjiQuizPage from './kanji-quiz.tsx';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
  permanentRedirect: vi.fn()
}));

const words = [
  { char: '一', meaning: 'one' },
  { char: '二', meaning: 'two' },
  { char: '三', meaning: 'three' },
  { char: '四', meaning: 'four' }
];
const lesson: KanjiLesson = {
  id: 'lesson-1',
  number: 1,
  title: { en: 'Numbers', vi: 'Số' },
  kanji: words.map(({ char, meaning }) => ({
    char,
    meaning: { en: meaning, vi: meaning },
    onyomi: [],
    kunyomi: [],
    parts: [{ char: '一', role: 'radical', radical: 1 }],
    examples: []
  }))
};

afterEach(() => {
  window.localStorage.removeItem(FLASHCARD_REVIEWS_KEY);
});

describe.each([false, true])('kanji miss with existing review card: %s', (existing) => {
  it('keeps the review schedule unchanged', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <KanjiQuizPage
          trackSlug="grade-1"
          trackName={{ en: 'Grade 1', vi: 'Lớp 1' }}
          lesson={lesson}
        />
      </NextIntlClientProvider>
    );

    const correct = words.find((word) => screen.queryByText(word.char));
    if (!correct) throw new Error('Expected a kanji prompt');
    const wrong = words.find((word) => word.char !== correct.char);
    if (!wrong) throw new Error('Expected an incorrect option');
    const today = dayNumber();
    const initial = existing
      ? JSON.stringify({
          cards: {
            [`kanji:grade-1:${correct.char}`]: {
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

    fireEvent.click(screen.getByRole('button', { name: wrong.meaning }));
    fireEvent.click(screen.getByRole('button', { name: correct.meaning }));

    expect(window.localStorage.getItem(FLASHCARD_REVIEWS_KEY)).toBe(initial);
  });
});
