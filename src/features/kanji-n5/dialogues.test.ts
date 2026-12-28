import { describe, expect, it } from 'vitest';
import { kanjiN5Units } from '@/constants/kanji-n5/index.ts';
import type { UsageLine } from './usage-section.tsx';

/** The `使い方` items with more than one line, wherever the unit keeps them. */
function dialoguesIn(value: unknown): UsageLine[][] {
  if (typeof value !== 'object' || value === null) {
    return [];
  }

  if (
    Array.isArray(value) &&
    value.length > 1 &&
    value.every((line) => line?.ja && 'speaker' in line)
  ) {
    return [value as UsageLine[]];
  }

  return Object.values(value).flatMap(dialoguesIn);
}

describe('the dialogues of Kanji N5', () => {
  it.each(kanjiN5Units.map(({ number }) => number))(
    'names a woman and a man in Unit %i, and addresses them by gender',
    async (number) => {
      const content = await import(`./unit-${number}/content.ts`);
      const dialogues = dialoguesIn(content[`getUnit${number}Content`]('vi'));

      expect(dialogues.length).toBeGreaterThan(0);

      for (const lines of dialogues) {
        const speakers = new Map(lines.map(({ speaker }) => [speaker?.name, speaker?.gender]));

        expect([...speakers.values()].sort(), lines[0].ja).toEqual(['female', 'male']);

        for (const { meaning } of lines) {
          expect(meaning).not.toMatch(/anh\/chị/i);
        }
      }
    }
  );
});
