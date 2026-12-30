import { act, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StorageWarning } from '@/components/storage-warning';
import { messagesIn } from '@/i18n/messages/index.ts';
import { writeStorageItem } from '@/utils/use-persistent-state.ts';

describe('StorageWarning', () => {
  afterEach(() => vi.restoreAllMocks());

  it('shows when a value could not be saved', () => {
    render(
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <StorageWarning />
      </NextIntlClientProvider>
    );
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    act(() => writeStorageItem('NIHONGOES_TEST', '1'));

    expect(screen.getByRole('alert')).toHaveTextContent('chưa được lưu');
  });
});
