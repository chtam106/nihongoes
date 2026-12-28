import { beforeEach, describe, expect, it } from 'vitest';
import { readUserPreferences } from '@/utils/user-preferences.ts';

describe('readUserPreferences', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows the daily review reminder unless it was turned off', () => {
    expect(readUserPreferences().showReviewReminder).toBe(true);

    window.localStorage.setItem(
      'NIHONGOES_USER_PREFERENCES',
      JSON.stringify({ showReviewReminder: false })
    );
    expect(readUserPreferences().showReviewReminder).toBe(false);

    window.localStorage.setItem(
      'NIHONGOES_USER_PREFERENCES',
      JSON.stringify({ showReviewReminder: 'no' })
    );
    expect(readUserPreferences().showReviewReminder).toBe(true);
  });

  it('hides Hán-Việt unless it was turned on', () => {
    expect(readUserPreferences().showHanViet).toBe(false);

    window.localStorage.setItem(
      'NIHONGOES_USER_PREFERENCES',
      JSON.stringify({ showHanViet: true })
    );
    expect(readUserPreferences().showHanViet).toBe(true);
  });
});
