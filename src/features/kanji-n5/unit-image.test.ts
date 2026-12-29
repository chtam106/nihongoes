import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readPicture } from './picture-size.ts';

const PUBLIC = join(process.cwd(), 'public');

const files = ['people', 'kanji-n5', 'kanji-n4'].flatMap((series) =>
  readdirSync(join(PUBLIC, series), { recursive: true })
    .map((file) => `${series}/${String(file).replaceAll('\\', '/')}`)
    .filter((file) => file.includes('.'))
);

/** The only shapes a picture may have (`.claude/rules/images.md`). */
const SHAPES = ['1:1', '16:9', '9:16', '3:2', '2:3', '3:4', '4:3'];

/** The shape of each file in the list for whoever draws the pictures. */
const frames = new Map<string, string>(
  readFileSync(join(process.cwd(), 'docs', 'KANJI-PICTURES.md'), 'utf8')
    .split(/^## /m)
    .flatMap((section) => {
      const folder = /`public\/(people|kanji-n\d\/[\w-]+)\/`/.exec(section)?.[1];

      return [...section.matchAll(/^\| `([\w-]+\.(?:png|jpg))`\s*\| (\d+:\d+)/gm)].map(
        ([, file, shape]) => [`${folder}/${file}`, shape]
      );
    })
);

describe('pictures of the Kanji N5 and N4 units', () => {
  it('are all in the list, and the list names no other file', () => {
    expect([...frames.keys()].sort()).toEqual([...files].sort());
  });

  // Any resolution will do: the size on the page is set in the code.
  it.each(files)('%s is a light picture with the shape of its frame', (file) => {
    const data = readFileSync(join(PUBLIC, file));

    const picture = readPicture(data);

    // A JPEG saved under a `.png` name is a mistake, and the other way round.
    expect(file.split('.').at(-1)).toBe(picture.extension);
    expect(data.length).toBeLessThan(1024 * 1024);

    const frame = frames.get(file) ?? '';
    const [width, height] = frame.split(':').map(Number);
    const shape = picture.width / picture.height;

    expect(SHAPES).toContain(frame);
    expect(Math.abs((shape * height) / width - 1)).toBeLessThan(0.02);
  });
});
