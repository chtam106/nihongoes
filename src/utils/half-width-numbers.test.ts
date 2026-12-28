import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

/** Folders and files whose Japanese text a page shows. */
const SOURCES = ['src/constants', 'src/app', 'src/components', 'src/features', 'src/i18n/messages'];
/** Card ids use half-width digits on purpose. */
const SKIPPED = /\.test\.tsx?$|card-ids\.ts$/;

const JAPANESE = '\\u3041-\\u309f\\u30a0-\\u30fb\\u30fc\\u3400-\\u9fff々';
const HAS_JAPANESE = new RegExp(`[${JAPANESE}]`);
const RUBY = /\{([^{}|]+)\|[^{}|]+\}/g;
/** `N1`, `V2`: the parts of a pattern, no Japanese numbers. */
const PATTERN_PART = /(?<![A-Za-z])[NV]\d/g;
/** `bài 26 〜て`: a Vietnamese number that Japanese happens to follow. */
const VIETNAMESE_NUMBER = /(?:bài|điểm|mẫu|phần|số|câu) \d+/giu;
const NUMBER = '\\d(?:[\\d,.:-]*\\d)?';
/** A number that touches Japanese, or has only one space between. */
const NEXT_TO_JAPANESE = new RegExp(`[${JAPANESE}] ?${NUMBER}|${NUMBER} ?[${JAPANESE}]`);
const VIETNAMESE_WORD = /[a-zà-ỹ]{2,}/iu;

/** True when a text writes a Japanese number in half-width digits (`6月`, `〒650-0021 神戸`). */
function hasHalfWidthNumber(literal: string): boolean {
  const text = literal
    .replace(/\\n/g, '\n')
    .replace(/\$\{[^}]*\}/g, '')
    .replace(RUBY, '$1')
    .replace(PATTERN_PART, '')
    .replace(VIETNAMESE_NUMBER, '');

  if (!HAS_JAPANESE.test(text) || !/\d/.test(text)) {
    return false;
  }

  // With no Vietnamese in it the whole text is Japanese, so every number is, wherever it stands.
  return NEXT_TO_JAPANESE.test(text) || !VIETNAMESE_WORD.test(text);
}

function filesOf(path: string): string[] {
  if (/\.tsx?$/.test(path)) {
    return [path];
  }

  return readdirSync(path, {
    recursive: true,
    encoding: 'utf8'
  })
    .filter((file) => /\.tsx?$/.test(file) && !SKIPPED.test(file))
    .map((file) => join(path, file));
}

/** String literals and JSX text, line by line; comments are left out. */
function textsOf(file: string): string[] {
  return readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => !/^\s*(?:\/\/|\/?\*|\{\/\*|import )/.test(line))
    .flatMap((line) => {
      const literals = line.match(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g);

      return literals ?? (/^\s*[^\s{}()<>=;/]+\s*$/.test(line) ? [line] : []);
    });
}

/** Reads every source file, which takes over 5 seconds (the default limit) on a busy machine. */
const ALL_FILES_TIMEOUT_MS = 20_000;

describe('numbers in Japanese text', () => {
  it.each([
    ['6月', true],
    ['{4時|よじ}に', true],
    ['3{日|か}で やめました', true],
    ['〒650-0021\\n{兵|ひょう}{庫|ご}', true],
    ['（1）から（4）に', true],
    ['đọc số + にち: 17 じゅうしちにち', true],
    ['６月', false],
    ['N1 は N2 です', false],
    ['So với bài 26 〜て いただけませんか', false],
    ['Ở bài 5, chữ 日 đọc là か', false]
  ])('%s: half-width %s', (text, expected) => {
    expect(hasHalfWidthNumber(text)).toBe(expected);
  });

  it('are full-width everywhere a page shows them', { timeout: ALL_FILES_TIMEOUT_MS }, () => {
    const found = SOURCES.flatMap(filesOf).flatMap((file) =>
      textsOf(file)
        .filter(hasHalfWidthNumber)
        .map((text) => `${file}: ${text.slice(0, 120)}`)
    );

    expect(found).toEqual([]);
  });
});
