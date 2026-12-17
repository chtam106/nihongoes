import { describe, expect, it } from 'vitest';
import { getAllCourseLessons, lessonGlossWords } from '@/constants/courses/index.ts';
import { getKanjiTrack, kanjiGlossesFor, kanjiTracks } from './tracks.ts';

function exampleOf(track: string, char: string, word: string) {
  const entry = getKanjiTrack(track)
    ?.lessons.flatMap((lesson) => lesson.kanji)
    .find((kanji) => kanji.char === char);

  return entry?.examples.find(
    (example) => example.parts.map((part) => part.text).join('') === word
  );
}

describe('example word Hán-Việt', () => {
  it('is given to a kanji-only word whatever its reading', () => {
    expect(exampleOf('grade-1', '一', '一人')?.hanViet).toBe('nhất nhân');
    expect(exampleOf('grade-1', '学', '学校')?.hanViet).toBe('học hiệu');
  });

  it('is known for every kanji-only word (add a missing kanji to EXTRA_HAN_VIET)', () => {
    const missing = kanjiTracks
      .flatMap((track) => track.lessons.flatMap((lesson) => lesson.kanji))
      .flatMap((entry) => entry.examples)
      .map((example) => ({ example, word: example.parts.map((part) => part.text).join('') }))
      .filter(({ example, word }) => !/[\u3040-\u30ff]/.test(word) && !example.hanViet)
      .map(({ word }) => word);

    expect(missing).toEqual([]);
  });

  it('is left out when the word has kana', () => {
    for (const lesson of getKanjiTrack('grade-1')?.lessons ?? []) {
      for (const entry of lesson.kanji) {
        for (const example of entry.examples) {
          const word = example.parts.map((part) => part.text).join('');

          if (/[\u3040-\u30ff]/.test(word)) {
            expect(example.hanViet).toBeUndefined();
          }
        }
      }
    }
  });
});

describe('example other kanji', () => {
  it('lists the other kanji with its own card meaning, not the word meaning', () => {
    const example = exampleOf('grade-1', '学', '学校');

    expect(example?.otherKanji).toEqual([
      expect.objectContaining({ char: '校', hanViet: 'hiệu', meaning: expect.any(Object) })
    ]);
    expect(example?.otherKanji?.[0].meaning?.vi.startsWith('hiệu - ')).toBe(true);
  });

  it('skips the card kanji itself and the iteration mark', () => {
    for (const track of ['grade-1', 'grade-2']) {
      for (const lesson of getKanjiTrack(track)?.lessons ?? []) {
        for (const entry of lesson.kanji) {
          for (const example of entry.examples) {
            for (const other of example.otherKanji ?? []) {
              expect(other.char).not.toBe(entry.char);
              expect(other.char).not.toBe('々');
            }
          }
        }
      }
    }
  });
});

describe('word kanji list', () => {
  it('has a meaning for every kanji of an example or course word (add one to EXTRA_KANJI_MEANINGS)', () => {
    const words = [
      ...kanjiTracks
        .flatMap((track) => track.lessons.flatMap((lesson) => lesson.kanji))
        .flatMap((entry) => entry.examples)
        .map((example) => example.parts.map((part) => part.text).join('')),
      ...getAllCourseLessons().flatMap(({ lesson }) => lessonGlossWords(lesson))
    ];
    const glosses = kanjiGlossesFor(words);
    const missing = [
      ...new Set(
        words.flatMap((word) =>
          [...(word ?? '')].filter(
            (char) => char !== '々' && /\p{Script=Han}/u.test(char) && !glosses[char]?.meaning
          )
        )
      )
    ];

    expect(missing).toEqual([]);
  });
});
