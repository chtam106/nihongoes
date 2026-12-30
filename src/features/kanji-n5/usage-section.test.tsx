import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { messagesIn } from '@/i18n/messages/index.ts';
import { UsageSection } from './usage-section.tsx';

const speak = vi.hoisted(() => vi.fn());

vi.mock('@/utils/speech.ts', async (original) => ({
  ...(await original<typeof import('@/utils/speech.ts')>()),
  speakJapanese: speak,
  useSpeechEnabled: () => true
}));

describe('UsageSection', () => {
  beforeEach(() => {
    speak.mockClear();
    render(
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <UsageSection
          items={[
            [
              {
                ja: 'いつですか。',
                meaning: 'Khi nào?'
              },
              {
                ja: '__{火|か}{曜|よう}{日|び}__です。',
                meaning: 'Thứ ba.'
              }
            ]
          ]}
        />
      </NextIntlClientProvider>
    );
  });

  it('reads the whole dialogue from the first line on a click of any line, with the play button', () => {
    fireEvent.click(screen.getByText('です。'));

    expect(speak).toHaveBeenCalledTimes(1);
    expect(speak.mock.calls[0][0]).toBe('いつですか。');
    expect(screen.getByRole('button', { name: 'Tạm dừng' })).toBeInTheDocument();
  });

  it('opens the modal of an underlined word without reading the dialogue', () => {
    fireEvent.click(screen.getByRole('button', { name: /火曜日/ }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(speak).not.toHaveBeenCalled();
  });
});
