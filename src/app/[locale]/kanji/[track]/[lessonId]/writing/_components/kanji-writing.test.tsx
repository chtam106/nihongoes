import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import KanjiWritingPage from '@/app/[locale]/kanji/[track]/[lessonId]/writing/_components/kanji-writing';
import { messagesIn } from '@/i18n/messages/index.ts';
import type { KanjiEntry } from '@/types/kanji.ts';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn()
  }),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams()
}));

vi.mock('@/utils/speech.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/utils/speech.ts')>()),
  useSpeechEnabled: () => true
}));

vi.mock('@/components/tracing-canvas', () => ({ TracingCanvas: () => null }));

const kanji = (char: string, word: string, reading: string): KanjiEntry => ({
  char,
  meaning: `nghĩa ${char}`,
  onyomi: ['ガク'],
  kunyomi: ['まな.ぶ'],
  parts: [],
  examples: [
    {
      parts: [
        {
          text: word,
          reading
        }
      ],
      meaning: word
    }
  ]
});

describe('KanjiWritingPage', () => {
  it('reads aloud only a kanji that is a word on its own', () => {
    render(
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <KanjiWritingPage
          trackSlug="grade-1"
          trackName={'Kanji lớp 1'}
          lesson={{
            id: 'lesson-1',
            number: 1,
            title: 'Bài',
            kanji: [kanji('本', '本', 'ほん'), kanji('学', '学校', 'がっこう')]
          }}
        />
      </NextIntlClientProvider>
    );

    expect(screen.queryByRole('button', { name: 'Nghe phát âm' })).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /^学/ }));

    expect(screen.queryByRole('button', { name: 'Nghe phát âm' })).toBeNull();
  });
});
