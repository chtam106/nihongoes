import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createElement, type ReactNode } from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

type ChildrenProps = {
  children: ReactNode;
};

// Only the pictures matter here: the words around them need the settings of the page.
vi.mock('@/features/kanji-n5/drawing.tsx', async (original) => ({
  ...(await original<object>()),
  Caption: () => null,
  PictureWord: () => null,
  SpeakingBox: ({ children }: ChildrenProps) => children,
  WordRow: () => null,
  WordUnder: () => null,
  DrawingCard: ({ children }: ChildrenProps) => children
}));

vi.mock('@/features/kanji-n5/sheet.tsx', async (original) => ({
  ...(await original<object>()),
  SheetNote: () => null
}));

vi.mock('@/components/speakable-surface', () => ({
  SpeakableSurface: () => null
}));

/** Units 2 and 3 have no picture file; Unit 1 takes its words as `labels`. */
const units = Array.from({ length: 50 }, (_, index) => index + 1).filter(
  (number) => number !== 2 && number !== 3
);

afterEach(cleanup);

describe('the opening picture of a unit', () => {
  it.each(units)(
    'only shows files that exist and fit in Unit %i',
    { timeout: 120000 },
    async (number) => {
      const { [`Unit${number}Picture`]: Picture } =
        number > 20
          ? await import(`../kanji-n4/unit-${number}/picture.tsx`)
          : await import(`./unit-${number}/picture.tsx`);
      const { [`getUnit${number}Content`]: getContent } =
        number > 20
          ? await import(`../kanji-n4/unit-${number}/content.ts`)
          : await import(`./unit-${number}/content.ts`);
      const { picture, labels } = getContent('vi');
      const { container } = render(
        createElement(Picture, {
          picture,
          labels
        })
      );
      const images = [...container.querySelectorAll('img')];

      expect(images.length).toBeGreaterThan(0);

      for (const image of images) {
        const file = join(process.cwd(), 'public', image.getAttribute('src') ?? '');

        expect(existsSync(file), file).toBe(true);

        // The frame on the page has the shape of the file, so nothing is letterboxed.
        const data = readFileSync(file);
        const shape = data.readUInt32BE(16) / data.readUInt32BE(20);
        const frame = Number(image.getAttribute('width')) / Number(image.getAttribute('height'));

        expect(Math.abs(shape / frame - 1), file).toBeLessThan(0.02);
      }
    }
  );
});
