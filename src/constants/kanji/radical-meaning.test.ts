import { describe, expect, it } from 'vitest';
import {
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  getPartRadical,
  getRadicalByChar,
  getRadicalByNumber,
  radicals
} from '@/constants/kanji/index.ts';
import { kanjiTracks } from '@/constants/kanji/tracks.ts';

describe('formatRadicalMeaning', () => {
  it('formats 犬 with bracketed Hán-Việt in vi and plain gloss in en', () => {
    const dog = radicals.find((radical) => radical.char === '犬');

    expect(dog).toBeDefined();
    expect(dog!.hanViet).toBe('khuyển');
    expect(dog!.meaning).toEqual({ en: 'dog', vi: 'con chó' });

    expect(formatRadicalMeaning(dog!, 'vi')).toBe('[Khuyển] con chó');
    expect(formatRadicalMeaning(dog!, 'en')).toBe('dog');
    expect(formatRadicalComponentMeaning(dog!, 'vi')).toBe(dog!.componentMeaning!.vi);
    expect(formatRadicalComponentMeaning(dog!, 'en')).toBe(dog!.componentMeaning!.en);
  });

  it('gives every radical a component meaning in both locales', () => {
    expect(radicals).toHaveLength(214);

    for (const radical of radicals) {
      expect(radical.componentMeaning?.en).toBeTruthy();
      expect(radical.componentMeaning?.vi).toBeTruthy();
    }
  });
});

describe('getRadicalByChar', () => {
  it('finds radicals by their combining forms', () => {
    expect(getRadicalByChar('川')?.number).toBe(47);
    expect(getRadicalByChar('覀')?.number).toBe(146);
    expect(getRadicalByChar('⺼')?.number).toBe(130);
    expect(getRadicalByChar('旡')?.number).toBe(71);
  });

  it('does not treat separate characters as radicals', () => {
    for (const char of ['母', '尤', '西', '采']) {
      expect(getRadicalByChar(char)).toBeUndefined();
    }
  });

  it('gives every kanji one main radical whose glyph is a form of that numbered radical', () => {
    const problems = kanjiTracks.flatMap((track) =>
      track.lessons.flatMap((lesson) =>
        lesson.kanji.flatMap((entry) => {
          const radicalParts = entry.parts.filter((part) => part.role === 'radical');
          const part = radicalParts[0];

          if (radicalParts.length !== 1 || part?.role !== 'radical') {
            return [`${track.slug} ${entry.char}: ${radicalParts.length} radical parts`];
          }

          const radical = getRadicalByNumber(part.radical);
          const forms = radical ? [radical.char, ...(radical.variants ?? [])] : [];

          return forms.includes(part.char)
            ? []
            : [
                `${track.slug} ${entry.char}: ${part.char} is not a form of radical ${part.radical}`
              ];
        })
      )
    );

    expect(problems).toEqual([]);
  });

  it('tells the two 阝 radicals apart by number', () => {
    const radicalOf = (char: string) =>
      kanjiTracks
        .flatMap((track) => track.lessons.flatMap((lesson) => lesson.kanji))
        .find((entry) => entry.char === char)
        ?.parts.find((part) => part.role === 'radical');

    expect(getPartRadical(radicalOf('都')!)?.number).toBe(163);
    expect(getPartRadical(radicalOf('院')!)?.number).toBe(170);
  });
});
