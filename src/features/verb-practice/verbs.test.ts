import { describe, expect, it } from 'vitest';
import {
  createVerbPracticeGroups,
  createVerbQuestion,
  displayVerbChoice,
  displayVerbForm
} from './verbs.ts';

const verbs = createVerbPracticeGroups('vi').flatMap((group) => group.verbs);

function shown(dictionary: string, form: string) {
  const verb = verbs.find((item) => item.dictionary === dictionary);
  if (!verb) throw new Error(`no verb ${dictionary}`);
  return displayVerbForm(verb, form);
}

describe('createVerbQuestion', () => {
  it('never offers a lone kana as a dictionary form', () => {
    for (const group of createVerbPracticeGroups('vi')) {
      for (const verb of group.verbs) {
        // The choices are drawn at random: enough draws to meet every trap.
        for (let draw = 0; draw < 30; draw += 1) {
          const { options } = createVerbQuestion(verb, 'dictionary', group.id);

          expect(options).toHaveLength(4);
          expect(options.filter(({ label }) => label.length < 2)).toEqual([]);
        }
      }
    }
  });
});

describe('displayVerbForm', () => {
  it('gives each kanji its own furigana', () => {
    expect(shown('べんきょうする', 'べんきょうして')).toEqual({
      text: '勉強して',
      ruby: [
        {
          base: '勉',
          reading: 'べん'
        },
        {
          base: '強',
          reading: 'きょう'
        }
      ]
    });
    expect(shown('かいものする', 'かいものしない')).toEqual({
      text: '買い物しない',
      ruby: [
        {
          base: '買',
          reading: 'か'
        },
        {
          base: '物',
          reading: 'もの'
        }
      ]
    });
  });

  it('asks 来ます in kanji, so きない of 着ます is not a second answer', () => {
    const kuru = verbs.find((item) => item.dictionary === 'くる')!;

    expect(displayVerbForm(kuru, 'きます')).toEqual({
      text: '来ます',
      ruby: [
        {
          base: '来',
          reading: 'き'
        }
      ]
    });
    expect(displayVerbChoice(kuru, 'こない')).toEqual({
      text: 'こない',
      ruby: undefined
    });
    expect(displayVerbChoice(kuru, 'きない')).toEqual({
      text: 'きない',
      ruby: undefined
    });
  });

  it('keeps okurigana', () => {
    expect(shown('たべる', 'たべて')).toEqual({
      text: '食べて',
      ruby: [
        {
          base: '食',
          reading: 'た'
        }
      ]
    });
  });
});
