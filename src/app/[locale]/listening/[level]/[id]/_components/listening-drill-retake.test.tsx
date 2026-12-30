import { act, fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ListeningExercise } from '@/types/listening.ts';
import { messagesIn } from '@/i18n/messages/index.ts';
import { ListeningExercisePage } from './listening-exercise-page.tsx';

const speech = vi.hoisted(() => ({ onEnd: undefined as (() => void) | undefined }));

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({}),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
  permanentRedirect: vi.fn()
}));

vi.mock('@/utils/speech.ts', async (original) => ({
  ...(await original<typeof import('@/utils/speech.ts')>()),
  useSpeechEnabled: () => true,
  cancelSpeech: () => {},
  speakJapanese: (_text: string, _voice: number, options: { onEnd?: () => void }) => {
    speech.onEnd = options.onEnd;
  }
}));

const question = {
  id: 'q1',
  prompt: 'どれですか。',
  choices: ['いち', 'に', 'さん'],
  answer: 0
};
const exercise = {
  title: 'Drill',
  intro: 'Intro',
  speakers: [],
  lines: [
    {
      ja: 'いちばん',
      translation: ''
    }
  ],
  questions: [question],
  drill: {
    instruction: 'きいてください。',
    example: {
      ...question,
      id: 'example'
    },
    partStarts: [0]
  }
} as unknown as ListeningExercise;

describe('taking a JLPT question type again', () => {
  const scrollIntoView = vi.fn();

  beforeEach(() => {
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        disconnect() {}
      }
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    scrollIntoView.mockClear();
  });

  it('locks the results again until the tape has ended or every question is answered', () => {
    render(
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <ListeningExercisePage
          exercise={exercise}
          level="n5"
          number={1}
          timings={[undefined]}
          spoken={[
            {
              text: 'いちばん',
              voice: 30
            }
          ]}
        />
      </NextIntlClientProvider>
    );

    const results = () => screen.getByRole('button', { name: 'Xem kết quả' });

    expect(results()).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Nghe' }));
    act(() => speech.onEnd?.());
    expect(results()).toBeEnabled();

    fireEvent.click(results());
    fireEvent.click(screen.getByRole('button', { name: 'Làm lại' }));
    expect(results()).toBeDisabled();
    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Nghe' })).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('radio')[1]);
    expect(results()).toBeEnabled();
  });
});
