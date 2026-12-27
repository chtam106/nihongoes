import { describe, expect, it } from 'vitest';
import {
  currentUnitIndex,
  lineUnits,
  moraTimings,
  splitMoras,
  timedLineUnits,
  type MoraTime
} from '@/utils/kana-timing.ts';

describe('splitMoras', () => {
  it('joins small kana to the mora before and turns hiragana into katakana', () => {
    expect(splitMoras('きょうは')).toEqual(['キョ', 'ウ', 'ハ']);
    expect(splitMoras('コーヒー、')).toEqual(['コ', 'ー', 'ヒ', 'ー']);
  });
});

describe('moraTimings', () => {
  it('adds consonant and vowel lengths after the leading silence, and pauses', () => {
    const timings = moraTimings({
      prePhonemeLength: 0.1,
      speedScale: 1,
      accent_phrases: [
        {
          moras: [
            {
              text: 'ハ',
              consonant_length: 0.05,
              vowel_length: 0.1
            },
            {
              text: 'イ',
              consonant_length: null,
              vowel_length: 0.1
            }
          ],
          pause_mora: { vowel_length: 0.3 }
        },
        {
          moras: [
            {
              text: 'ソ',
              consonant_length: 0.05,
              vowel_length: 0.1
            }
          ]
        }
      ]
    });

    expect(timings).toEqual([
      ['ハ', 100],
      ['イ', 250],
      ['ソ', 650]
    ]);
  });
});

describe('moraTimings of a question', () => {
  it('counts the rising vowel added at the end of a question', () => {
    const phrase = {
      moras: [
        {
          text: 'カ',
          consonant_length: 0.05,
          vowel_length: 0.1
        }
      ]
    };

    expect(
      moraTimings({
        prePhonemeLength: 0.1,
        speedScale: 1,
        accent_phrases: [
          {
            ...phrase,
            is_interrogative: true
          },
          phrase
        ]
      })
    ).toEqual([
      ['カ', 100],
      ['カ', 400]
    ]);
  });
});

describe('lineUnits', () => {
  it('keeps a small kana with the kana before it', () => {
    expect(lineUnits('しゅみ').map((unit) => unit.text)).toEqual(['しゅ', 'み']);
  });

  it('keeps a kanji with its reading and drops learner spaces', () => {
    expect(lineUnits('{今|いま} {行|い}きます。')).toEqual([
      {
        text: '今',
        reading: 'いま'
      },
      {
        text: '行',
        reading: 'い'
      },
      { text: 'き' },
      { text: 'ま' },
      { text: 'す' },
      { text: '。' }
    ]);
  });
});

describe('timedLineUnits', () => {
  it('times each piece from the engine moras, through は read ワ and a spelled long vowel', () => {
    const timings: MoraTime[] = [
      ['キョ', 100],
      ['ー', 200],
      ['ワ', 300],
      ['ア', 400],
      ['メ', 500]
    ];
    const units = timedLineUnits('{今日|きょう}は {雨|あめ}。', timings);

    expect(units.map((unit) => [unit.text, unit.startMs])).toEqual([
      ['今日', 100],
      ['は', 300],
      ['雨', 400],
      ['。', 400]
    ]);
    expect(currentUnitIndex(units, 350)).toBe(1);
    expect(currentUnitIndex(units, 900)).toBe(2);
    expect(currentUnitIndex(units, 50)).toBe(-1);
  });

  it('leaves the pieces untimed without timings', () => {
    expect(timedLineUnits('はい。').every((unit) => unit.startMs === undefined)).toBe(true);
  });
});
