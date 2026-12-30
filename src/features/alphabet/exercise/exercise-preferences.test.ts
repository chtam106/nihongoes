import { describe, expect, it } from 'vitest';
import { hiraganaChartRows } from '@/constants/alphabet-charts.ts';
import { sanitizeWritingPreferences } from '@/features/alphabet/exercise/exercise-preferences.ts';

describe('sanitizeWritingPreferences', () => {
  it('keeps a row of the chart and falls back to every row for any other number', () => {
    const last = hiraganaChartRows.length - 1;

    expect(sanitizeWritingPreferences({ row: last }).row).toBe(last);
    expect(sanitizeWritingPreferences({ row: last + 1 }).row).toBe('all');
    expect(sanitizeWritingPreferences({ row: 99 }).row).toBe('all');
    expect(sanitizeWritingPreferences({ row: -1 }).row).toBe('all');
  });
});
