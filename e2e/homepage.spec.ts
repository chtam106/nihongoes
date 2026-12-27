import { expect, test } from '@playwright/test';

test.describe('homepage metadata', () => {
  test('names the site and what it teaches in the document and social titles', async ({ page }) => {
    await page.goto('/');

    const title = 'Nihongoes | Learn Japanese for Free: Kana, Kanji, JLPT N5-N4';

    await expect(page).toHaveTitle(title);

    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute('content', title);
  });
});
