import { describe, expect, it } from 'vitest';
import {
  COMMON_RADICAL_MIN_KANJI,
  COMMON_RADICAL_NUMBERS,
  confusableRadicalsOf,
  formatRadicalComponentMeaning,
  formatRadicalMeaning,
  getPartRadical,
  getRadicalByChar,
  getRadicalByNumber,
  radicalLooksLike,
  radicalsIn
} from '@/constants/kanji/index.ts';
import { computeRadicalUsage, kanjiByRadical, kanjiTracksIn } from '@/constants/kanji/tracks.ts';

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

describe('common radicals', () => {
  it('lists exactly the radicals that head enough kanji of the site', () => {
    const usage = computeRadicalUsage();
    const expected = radicals
      .filter((radical) => (usage[radical.number] ?? 0) >= COMMON_RADICAL_MIN_KANJI)
      .map((radical) => radical.number);

    // After adding or moving kanji, update COMMON_RADICAL_NUMBERS in radicals.ts to this list.
    expect([...COMMON_RADICAL_NUMBERS]).toEqual(expected);
  });
});

describe('kanjiByRadical', () => {
  it('files every kanji under its main radical, in teaching order', () => {
    const byRadical = kanjiByRadical();
    const total = kanjiTracks.flatMap((track) => track.lessons.flatMap((lesson) => lesson.kanji));

    expect(Object.values(byRadical).flat()).toHaveLength(total.length);
    // 水 (85): the grade 1 kanji 水 comes before 氷 and 海 of later grades.
    expect(byRadical[85]?.[0]).toBe('水');
    expect(byRadical[85]).toEqual(expect.arrayContaining(['海', '泳']));
  });
});

describe('look-alike radicals', () => {
  it('knows which radicals a glyph could be taken for', () => {
    const byNumber = (number: number) => getRadicalByNumber(number, 'vi')!;

    // 阝 is a form of both 邑 (163) and 阜 (170).
    expect(radicalLooksLike(byNumber(163), '阝')).toBe(true);
    expect(radicalLooksLike(byNumber(170), '阝')).toBe(true);
    // ⺼ of 肉 (130) is drawn like 月 (74), both ways.
    expect(radicalLooksLike(byNumber(74), '⺼')).toBe(true);
    expect(radicalLooksLike(byNumber(130), '月')).toBe(true);
    // 口 and 囗, 夂 and 夊 are drawn almost alike; 匚 and 匸 can be told apart.
    expect(radicalLooksLike(byNumber(31), '口')).toBe(true);
    expect(radicalLooksLike(byNumber(35), '夂')).toBe(true);
    expect(radicalLooksLike(byNumber(23), '匚')).toBe(false);
    expect(radicalLooksLike(byNumber(72), '月')).toBe(false);
  });

  it('says which glyph of 肉 and of the two 阝 radicals is asked', () => {
    expect(getRadicalByNumber(130, 'vi')?.variantNotes?.['⺼']).toBeTruthy();
    expect(getRadicalByNumber(163, 'en')?.variantNotes?.['阝']).toBe('on the right of a kanji');
  });

  it('keeps every radical in one look-alike group only', () => {
    // A radical shows its first group, so one in two groups would miss the second.
    const oneSided = radicals.flatMap((radical) =>
      (confusableRadicalsOf(radical, 'vi')?.radicals ?? [])
        .filter(
          (other) =>
            !confusableRadicalsOf(other, 'vi')?.radicals.some(
              (back) => back.number === radical.number
            )
        )
        .map((other) => `${radical.char} ${other.char}`)
    );

    expect(oneSided).toEqual([]);
  });

  it('gives a radical the others of its group and how to tell them apart', () => {
    const earth = confusableRadicalsOf({ number: 32 }, 'vi');

    expect(earth?.radicals.map((radical) => radical.char)).toEqual(['士']);
    expect(earth?.note).toContain('土');
    expect(confusableRadicalsOf({ number: 33 }, 'en')?.radicals.map((r) => r.char)).toEqual(['土']);
    expect(confusableRadicalsOf({ number: 1 }, 'vi')).toBeUndefined();
  });
});
