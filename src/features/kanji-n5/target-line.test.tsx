import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { messagesIn } from '@/i18n/messages/index.ts';
import { storageKey } from '@/constants/site.ts';
import { TargetLine } from './target-line.tsx';

describe('TargetLine revealOnClick', () => {
  it('opens the reading in a modal with furigana off, without clicking the sentence', () => {
    localStorage.setItem(storageKey('USER_PREFERENCES'), JSON.stringify({ showFurigana: false }));
    const speak = vi.fn();
    render(
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <div onClick={speak}>
          <TargetLine ja="__{火|か}{曜|よう}{日|び}__です。" revealOnClick />
        </div>
      </NextIntlClientProvider>
    );
    expect(screen.queryByText('よう')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /火曜日/ }));

    const reading = within(screen.getByRole('dialog')).getByText('よう');
    expect(reading.closest('[data-furigana="always"]')).not.toBeNull();
    expect(speak).not.toHaveBeenCalled();
  });
});
