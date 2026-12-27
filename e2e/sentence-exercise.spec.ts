import { expect, test, type Page } from '@playwright/test';

const SENTENCE_EXERCISE_PATH = '/vi/alphabet/exercise/sentence';

// The romaji answer text lives in the polite live region; it stays in the DOM
// but is hidden via CSS until the learner asks for it.
const answerText = (page: Page) => page.locator('[aria-live="polite"] [lang="en"]').first();

test.describe('kana sentence romaji exercise', () => {
  test('keeps the answer hidden until the Show/Hide toggle is used', async ({ page }) => {
    await page.goto(SENTENCE_EXERCISE_PATH);

    const showAnswer = page.getByRole('button', { name: 'Hiện đáp án' });
    const hideAnswer = page.getByRole('button', { name: 'Ẩn đáp án' });

    await expect(showAnswer).toBeVisible();
    await expect(hideAnswer).toBeHidden();
    await expect(answerText(page)).toBeHidden();

    await showAnswer.click();
    await expect(answerText(page)).toBeVisible();
    await expect(hideAnswer).toBeVisible();

    await hideAnswer.click();
    await expect(answerText(page)).toBeHidden();
  });

  test('does not auto-reveal the answer after a correct submission', async ({ page }) => {
    await page.goto(SENTENCE_EXERCISE_PATH);

    // Peek at the expected romaji, hide it again, then answer correctly.
    await page.getByRole('button', { name: 'Hiện đáp án' }).click();
    const expected = (await answerText(page).textContent())?.trim() ?? '';
    expect(expected.length).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Ẩn đáp án' }).click();

    await page.getByPlaceholder('Nhập romaji').fill(expected);
    await page.getByRole('button', { name: 'Kiểm tra' }).click();

    // Advancing to the next sentence confirms the answer was accepted...
    await expect(page.getByText(/Câu\s+2\s*\//)).toBeVisible();
    // ...and the romaji answer is still NOT shown automatically.
    await expect(answerText(page)).toBeHidden();
  });
});
