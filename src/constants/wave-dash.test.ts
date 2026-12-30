import { readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

/** The two dashes look alike, but give a word two card ids: the site uses only `〜`. */
const OLD_DASH = '\uff5e';

/** Old card ids, and code that takes either dash out before a word is read aloud. */
const ALLOWED = [
  'constants/courses/sentence-writing-coverage.ts',
  'constants/flashcards/card-ids.ts',
  'constants/flashcards/legacy-vocab-words.json',
  'utils/spoken-reading.test.ts',
  'utils/spoken-reading.ts',
  'utils/yomigana.ts'
];

describe('wave dash', () => {
  it('is always the Japanese 〜', () => {
    const root = join(process.cwd(), 'src');
    const found = readdirSync(root, {
      recursive: true,
      encoding: 'utf8'
    })
      .map((file) => file.split(sep).join('/'))
      .filter((file) => /\.(ts|tsx|json)$/.test(file) && !ALLOWED.includes(file))
      .filter((file) => readFileSync(join(root, file), 'utf8').includes(OLD_DASH));

    expect(found).toEqual([]);
  });
});
