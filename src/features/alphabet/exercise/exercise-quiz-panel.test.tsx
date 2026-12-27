import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { messagesIn } from '@/i18n/messages/index.ts';
import { ExerciseQuizPanel } from '@/features/alphabet/exercise/exercise-quiz-panel.tsx';
import type { QuizQuestion } from '@/features/alphabet/exercise/exercise-quiz.ts';

// Stub Next's navigation hooks since there is no App Router in tests (next-intl's
// navigation reads them under the hood).
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn()
  }),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
  permanentRedirect: vi.fn()
}));

function renderWithI18n(ui: ReactElement) {
  return render(
    <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
      {ui}
    </NextIntlClientProvider>
  );
}

const shiQuestion: QuizQuestion = {
  mode: 'romaji',
  correctItem: {
    char: 'し',
    romaji: 'shi'
  },
  optionItems: [
    {
      char: 'し',
      romaji: 'shi'
    }
  ],
  correctAnswers: ['shi']
};

function renderRomajiPanel(props: Partial<Parameters<typeof ExerciseQuizPanel>[0]> = {}) {
  const onAnswer = vi.fn();
  renderWithI18n(
    <ExerciseQuizPanel
      mode="romaji"
      scriptLabel="Hiragana"
      question={shiQuestion}
      questionNumber={1}
      wrongAnswers={[]}
      answeredCorrectly={false}
      onAnswer={onAnswer}
      {...props}
    />
  );
  return { onAnswer };
}

describe('ExerciseQuizPanel (romaji mode)', () => {
  it('offers a manual Show answer affordance instead of revealing it upfront', () => {
    renderRomajiPanel();
    expect(screen.getByRole('button', { name: 'Hiện đáp án' })).toBeInTheDocument();
  });

  it('submits the typed romaji value', async () => {
    const user = userEvent.setup();
    const { onAnswer } = renderRomajiPanel();

    await user.type(screen.getByPlaceholderText('Nhập romaji'), 'shi');
    await user.click(screen.getByRole('button', { name: 'Kiểm tra' }));

    expect(onAnswer).toHaveBeenCalledWith('shi');
  });

  it('only trims and lowercases the typed value (no alias conversion)', async () => {
    const user = userEvent.setup();
    const { onAnswer } = renderRomajiPanel();

    // Kunrei-shiki `si` is NOT converted to `shi`; it submits as typed.
    await user.type(screen.getByPlaceholderText('Nhập romaji'), ' SI ');
    await user.click(screen.getByRole('button', { name: 'Kiểm tra' }));

    expect(onAnswer).toHaveBeenCalledWith('si');
  });

  it('locks the input and disables Check once answered correctly', () => {
    renderRomajiPanel({ answeredCorrectly: true });

    expect(screen.getByPlaceholderText('Nhập romaji')).toHaveAttribute('readonly');
    expect(screen.getByRole('button', { name: 'Kiểm tra' })).toBeDisabled();
  });
});
