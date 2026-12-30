import { describe, expect, it } from 'vitest';
import { SITEMAP_PATHS, routes } from '@/constants/routes.ts';
import { messagesIn } from '@/i18n/messages/index.ts';
import type { TranslationParams } from '@/types/i18n.ts';
import { barePath, pageTitleFromPath } from './page-title.ts';

function t(key: string, params?: TranslationParams): string {
  const value = key
    .split('.')
    .reduce<unknown>(
      (node, part) => (node as Record<string, unknown> | undefined)?.[part],
      messagesIn('vi')
    );

  if (typeof value !== 'string') {
    throw new Error(`missing ${key}`);
  }

  return value.replace(/\{(\w+)\}/g, (_, name: string) => String(params?.[name] ?? ''));
}

const title = (path: string) => pageTitleFromPath(path, t);

describe('pageTitleFromPath', () => {
  it('names course lessons and their practice pages', () => {
    expect(title('/n5/lesson-2/grammar')).toBe('JLPT N5 / Bài 2 / Luyện ngữ pháp');
    expect(title('/n4/lesson-27')).toBe('JLPT N4 / Bài 27');
    expect(title('/n5/intro')).toBe('JLPT N5 / Mở đầu');
  });

  it('names kanji tracks, lessons and radicals', () => {
    expect(title('/kanji/radicals#radical-12')).toBe('Bộ thủ');
    expect(title('/kanji/radicals/quiz')).toBe('Trắc nghiệm bộ thủ');
  });

  it('names the Kanji N5 units', () => {
    expect(title('/kanji-n5')).toBe('Kanji N5');
    expect(title('/kanji-n5/unit-1')).toBe('Kanji N5 / Bài 1');
    expect(title('/kanji-n4')).toBe('Kanji N4');
    expect(title('/kanji-n4/unit-21')).toBe('Kanji N4 / Bài 21');
  });

  it('names flashcard collections and other pages', () => {
    expect(title('/flashcards/default-n5-lesson-4')).toBe('Flashcards / JLPT N5 - Bài 4');
    expect(title('/flashcards/default-kanji-n4-unit-24')).toBe('Flashcards / Kanji N4 - Bài 24');
    expect(title('/flashcards?tab=mine')).toBe('Flashcards');
    expect(title('/flashcards/clip-collection')).toBe('Flashcards');
    expect(title('/alphabet/exercise/romaji')).toBe('Bảng chữ cái / Luyện tập / Điền romaji');
    expect(title('/guides/verb-forms')).toBe('Cẩm nang / Các thể của động từ');
    expect(title('/')).toBe('Trang chủ');
  });

  it('names listening exercises and mock tests', () => {
    expect(title('/listening')).toBe('Luyện nghe');
    expect(title('/listening/n5/my-day')).toBe('Luyện nghe / JLPT N5 / 14');
    expect(title('/mock-test#jlpt-n5')).toBe('Thi thử JLPT');
    expect(title('/mock-test/n5/test-1')).toBe('Thi thử JLPT / N5 / 1');
  });

  it('never titles another page as the home page', () => {
    const wrong = SITEMAP_PATHS.filter(
      (path) => path !== routes.home && title(path) === title(routes.home)
    );
    expect(wrong).toEqual([]);
  });
});

describe('barePath', () => {
  it('drops the query and hash', () => {
    expect(barePath('/n5/lesson-2?x=1#grammar')).toBe('/n5/lesson-2');
    expect(barePath('/n5/lesson-2/sentences')).toBe('/n5/lesson-2/sentences');
    expect(barePath('/?x=1')).toBe('/');
  });
});
