import { describe, expect, it } from 'vitest';
import {
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  getPartRadical,
  getRadicalByChar,
  getRadicalByNumber,
  radicalsIn
} from '@/constants/kanji/index.ts';
import { kanjiTracksIn } from '@/constants/kanji/tracks.ts';

const radicals = radicalsIn('vi');
const kanjiTracks = kanjiTracksIn('vi');

describe('formatRadicalMeaning', () => {
  it('formats 犬 with bracketed Hán-Việt', () => {
    const dog = radicals.find((radical) => radical.char === '犬');

    expect(dog).toBeDefined();
    expect(dog!.hanViet).toBe('khuyển');
    expect(dog!.meaning).toEqual('con chó');

    expect(formatRadicalMeaning(dog!)).toBe('[Khuyển] con chó');
    expect(formatRadicalComponentMeaning(dog!)).toBe(dog!.componentMeaning!);
  });

  it('gives every radical a component meaning', () => {
    expect(radicals).toHaveLength(214);

    for (const radical of radicals) {
      expect(radical.componentMeaning).toBeTruthy();
    }
  });
});

describe('getRadicalByChar', () => {
  it('finds radicals by their combining forms', () => {
    expect(getRadicalByChar('川', 'vi')?.number).toBe(47);
    expect(getRadicalByChar('覀', 'vi')?.number).toBe(146);
    expect(getRadicalByChar('⺼', 'vi')?.number).toBe(130);
    expect(getRadicalByChar('旡', 'vi')?.number).toBe(71);
  });

  it('does not treat separate characters as radicals', () => {
    for (const char of ['母', '尤', '西', '采']) {
      expect(getRadicalByChar(char, 'vi')).toBeUndefined();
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

          const radical = getRadicalByNumber(part.radical, 'vi');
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

    expect(getPartRadical(radicalOf('都')!, 'vi')?.number).toBe(163);
    expect(getPartRadical(radicalOf('院')!, 'vi')?.number).toBe(170);
  });
});
