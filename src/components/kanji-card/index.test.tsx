import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import { KanjiCard } from '@/components/kanji-card';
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
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
  permanentRedirect: vi.fn()
}));

describe('KanjiCard', () => {
  it('hides other parts while keeping the radical and its details available', () => {
    const entry: KanjiEntry = {
      char: '休',
      meaning: 'hưu - nghỉ ngơi',
      onyomi: ['キュウ'],
      kunyomi: ['やす.む'],
      parts: [
        {
          char: '亻',
          role: 'radical',
          radical: 9
        },
        {
          char: '木',
          role: 'semantic'
        }
      ],
      examples: []
    };

    render(
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <KanjiCard entry={entry} index={1} trackSlug="grade-1" />
      </NextIntlClientProvider>
    );

    expect(screen.getByText('Bộ thủ')).toBeInTheDocument();
    expect(screen.queryByText('Cấu tạo')).not.toBeInTheDocument();
    expect(screen.queryByText('木')).not.toBeInTheDocument();
    expect(screen.getByText('キュウ')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /亻/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});
