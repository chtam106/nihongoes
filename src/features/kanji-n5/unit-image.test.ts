import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const PUBLIC = join(process.cwd(), 'public');
const PNG_SIGNATURE = '89504e470d0a1a0a';

const files = ['people', 'kanji-n5', 'kanji-n4'].flatMap((series) =>
  readdirSync(join(PUBLIC, series), { recursive: true })
    .map((file) => `${series}/${String(file).replaceAll('\\', '/')}`)
    .filter((file) => file.includes('.'))
);

/** The frame of each file in the list for whoever draws the pictures. */
const frames = new Map<string, number>(
  readFileSync(join(process.cwd(), 'docs', 'KANJI-PICTURES.md'), 'utf8')
    .split(/^## /m)
    .flatMap((section) => {
      const folder = /`public\/(people|kanji-n\d\/[\w-]+)\/`/.exec(section)?.[1];

      return [...section.matchAll(/^\| `([\w-]+\.png)`\s*\| (\d+) x (\d+)/gm)].map(
        ([, file, width, height]) => [`${folder}/${file}`, Number(width) / Number(height)]
      );
    })
);

describe('pictures of the Kanji N5 and N4 units', () => {
  it('are all in the list, and the list names no other file', () => {
    expect([...frames.keys()].sort()).toEqual([...files].sort());
  });

  // Any resolution will do: the size on the page is set in the code.
  it.each(files)('%s is a light PNG with the shape of its frame', (file) => {
    const data = readFileSync(join(PUBLIC, file));

    expect(file).toMatch(/\.png$/);
    expect(data.subarray(0, 8).toString('hex')).toBe(PNG_SIGNATURE);
    expect(data.length).toBeLessThan(400 * 1024);

    const shape = data.readUInt32BE(16) / data.readUInt32BE(20);

    expect(Math.abs(shape / (frames.get(file) ?? 0) - 1)).toBeLessThan(0.02);
  });
});
