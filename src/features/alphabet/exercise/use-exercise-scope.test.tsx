import type { ReactNode } from 'react';
import { renderHook } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import { messagesIn } from '@/i18n/messages/index.ts';
import type { ExerciseOverviewScope } from '@/constants/alphabet-charts.ts';
import { ALL_ROWS_VALUE, useExerciseScope } from './use-exercise-scope.ts';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({}),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
  permanentRedirect: vi.fn()
}));

type WrapperProps = { children: ReactNode };

function Wrapper({ children }: WrapperProps) {
  return (
    <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
      {children}
    </NextIntlClientProvider>
  );
}

function scopeOf(overviewScope: ExerciseOverviewScope) {
  return renderHook(
    () =>
      useExerciseScope(
        {
          overviewScope,
          rowFrom: '',
          rowTo: ''
        },
        vi.fn()
      ),
    { wrapper: Wrapper }
  ).result.current;
}

describe('useExerciseScope', () => {
  it('shows the only row of Maru in both locked pickers', () => {
    const maru = scopeOf('handakuten');

    expect(maru.showRowRangeControls).toBe(false);
    expect(maru.rowFromSelectValue).toBe('row-5-handakuten');
    expect(maru.rowToSelectValue).toBe('row-5-handakuten');
    expect(maru.rowFromSelectOptions.map((option) => option.label)).toEqual(['Hàng Pa (ぱ)']);
    expect(maru.scope).toBe('handakuten');
  });

  it('starts on every row for a scope of several rows', () => {
    const seion = scopeOf('seion');

    expect(seion.rowFromSelectValue).toBe(ALL_ROWS_VALUE);
    expect(seion.rowToSelectValue).toBe(ALL_ROWS_VALUE);
  });
});
