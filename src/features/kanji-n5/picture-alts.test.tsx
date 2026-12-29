import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { kanjiN4PictureAlts } from '@/constants/kanji-n4/picture-alts.ts';
import { kanjiN5PictureAlts } from '@/constants/kanji-n5/picture-alts.ts';
import { LOCALES } from '@/i18n/locale.ts';
import { PictureAltsProvider } from './picture-alts-context.tsx';
import { UnitImage } from './unit-image.tsx';

const PUBLIC = join(process.cwd(), 'public');
const alts = {
  ...kanjiN5PictureAlts,
  ...kanjiN4PictureAlts
};

/** `unit-7/father` of every picture file. */
const files = ['kanji-n5', 'kanji-n4'].flatMap((series) =>
  readdirSync(join(PUBLIC, series)).flatMap((folder) =>
    readdirSync(join(PUBLIC, series, folder)).map((file) => `${folder}/${file}`)
  )
);
const pictures = [...files, ...readdirSync(join(PUBLIC, 'people')).map((file) => `people/${file}`)]
  .map((file) => file.replace(/\.\w+$/, ''))
  .sort();

const entries = Object.entries(alts).flatMap(([folder, names]) =>
  Object.entries(names).map(([name, alt]) => [`${folder}/${name}`, alt] as const)
);

/** A Japanese word with a kanji, and the kana in brackets that must come right after it. */
const KANJI_WORD =
  /[０-９\p{Script=Hiragana}\p{Script=Katakana}ー]*\p{Script=Han}[０-９\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]*(?<kana> \([\p{Script=Hiragana}\p{Script=Katakana}ー]+\))?/gu;

/** Pictures that ask a question of a task: their alt text holds no Japanese, which would be the answer. */
const PROMPTS =
  /^(?:unit-6\/(?:shirt|boxes)-|unit-8\/dog-|unit-18\/(?:spring|summer|autumn|winter)$)/;

describe('the alt texts of the Kanji N5 and N4 pictures', () => {
  it('are written for every picture file and no other', () => {
    expect(entries.map(([picture]) => picture).sort()).toEqual(pictures);
  });

  it.each(entries)('%s has the kana after each kanji word, in both languages', (picture, alt) => {
    const japanese = LOCALES.map((locale) => {
      const words = [...alt[locale].matchAll(KANJI_WORD)];

      expect(alt[locale].trim()).not.toBe('');
      for (const { 0: word, groups } of words) {
        expect(groups?.kana, word).toBeDefined();
      }
      return words.map(([word]) => word).sort();
    });

    expect(japanese[0]).toEqual(japanese[1]);
    if (PROMPTS.test(picture)) {
      expect(japanese[0]).toEqual([]);
    }
  });

  it('reach the picture on the page', () => {
    const { container } = render(
      <PictureAltsProvider alts={{ 'unit-9': { 'get-up': 'A boy getting up' } }}>
        <UnitImage unit={9} name="getUp" />
      </PictureAltsProvider>
    );

    expect(container.querySelector('img')?.alt).toBe('A boy getting up');
  });
});
