import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import type { CourseLevel } from '@/types/course.ts';
import { engineWord, fewestForced, rubyWords, soundedReading } from '@/utils/spoken-reading.ts';

const LEVELS: CourseLevel[] = ['n5', 'n4'];

describe('engineWord', () => {
  it('leaves out the notes in square brackets', () => {
    expect(engineWord({ word: '{不|ふ}{思|し}{議|ぎ} [な]' })).toEqual({
      text: '不思議',
      expected: 'ふしぎ'
    });
    expect(engineWord({ word: 'カレー[ライス]' })).toEqual({
      text: 'カレー',
      expected: 'カレー'
    });
    expect(engineWord({ word: '{多|おお}い [{人|ひと}が]' })).toEqual({
      text: '多い',
      expected: 'おおい'
    });
  });

  it('leaves out 〜 and says the speech override when there is one', () => {
    expect(engineWord({ word: '〜{分|ふん}' })).toEqual({
      text: '分',
      expected: 'ふん'
    });
    expect(
      engineWord({
        word: 'は',
        speech: 'わ'
      })
    ).toEqual({
      text: 'わ',
      expected: 'わ'
    });
  });

  it('sends no bracket or 〜 for any word of the courses', () => {
    const words = LEVELS.flatMap((level) => getCourse(level, 'vi').lessons).flatMap((lesson) => [
      ...lesson.vocab,
      ...(lesson.phrases ?? []),
      ...(lesson.reference ?? []).flatMap((block) => (block.kind === 'vocab' ? block.items : []))
    ]);
    const wrong = words
      .map(engineWord)
      .filter(({ text, expected }) => !text || /[[\]〜～]/.test(text + expected));

    expect(words.length).toBeGreaterThan(0);
    expect(wrong).toEqual([]);
  });
});

describe('soundedReading', () => {
  it('spells the particles は and へ as they sound', () => {
    expect(soundedReading('お{名|な}{前|まえ}は{何|なん}ですか？')).toBe('おなまえわなんですか？');
    expect(soundedReading('これは{本|ほん}ではありません。')).toBe('これわほんでわありません。');
    expect(soundedReading('{駅|えき}へ{行|い}きます。')).toBe('えきえいきます。');
  });

  it('keeps は and へ of a word', () => {
    expect(soundedReading('はい、{母|はは}は{部|へ}{屋|や}です。')).toBe('はい、ははわへやです。');
    expect(soundedReading('おはようございます。')).toBe('おはようございます。');
    expect(soundedReading('ごはんはいくらですか？')).toBe('ごはんわいくらですか？');
  });
});

describe('fewestForced', () => {
  const words = rubyWords('お{名|な}{前|まえ}は{何|なん}ですか？');

  it('takes adjacent furigana as one word', () => {
    expect(words).toEqual([
      {
        base: '名前',
        reading: 'なまえ'
      },
      {
        base: '何',
        reading: 'なん'
      }
    ]);
  });

  it('forces only the words read wrong', async () => {
    const forced = await fewestForced(3, async (set) => set.has(1));

    expect([...forced]).toEqual([1]);
  });

  it('forces every word when nothing reads right', async () => {
    const forced = await fewestForced(2, async () => false);

    expect([...forced]).toEqual([0, 1]);
  });
});
