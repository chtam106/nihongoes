import { describe, expect, it } from 'vitest';
import { getAllCourseLessons, lessonGlossWords } from '@/constants/courses/index.ts';
import { getKanjiTrack, kanjiGlossesFor, kanjiTracksIn } from './tracks.ts';

function exampleOf(track: string, char: string, word: string) {
  const entry = getKanjiTrack(track, 'vi')
    ?.lessons.flatMap((lesson) => lesson.kanji)
    .find((kanji) => kanji.char === char);

  return entry?.examples.find(
    (example) => example.parts.map((part) => part.text).join('') === word
  );
}

/** Kanji made in Japan that Vietnamese has no reading for. */
const NO_HAN_VIET = /[峠枠]/;

describe('example word Hán-Việt', () => {
  it('is given to a kanji-only word whatever its reading', () => {
    expect(exampleOf('grade-1', '一', '一人')?.hanViet).toBe('nhất nhân');
    expect(exampleOf('grade-1', '学', '学校')?.hanViet).toBe('học hiệu');
  });

  it('is known for every kanji-only word (add a missing kanji to EXTRA_HAN_VIET)', () => {
    const missing = kanjiTracksIn('vi')
      .flatMap((track) => track.lessons.flatMap((lesson) => lesson.kanji))
      .flatMap((entry) => entry.examples)
      .map((example) => ({
        example,
        word: example.parts.map((part) => part.text).join('')
      }))
      .filter(
        ({ example, word }) =>
          !/[\u3040-\u30ff]/.test(word) && !NO_HAN_VIET.test(word) && !example.hanViet
      )
      .map(({ word }) => word);

    expect(missing).toEqual([]);
  });

  it('is left out when the word has kana', () => {
    for (const lesson of getKanjiTrack('grade-1', 'vi')?.lessons ?? []) {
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

describe('example word kanji', () => {
  it('lists every kanji with its own card meaning, the card kanji first here', () => {
    const example = exampleOf('grade-1', '学', '学校');

    expect(example?.wordKanji?.map((kanji) => kanji.char)).toEqual(['学', '校']);
    expect(example?.wordKanji?.[1]).toEqual(
      expect.objectContaining({
        char: '校',
        hanViet: 'hiệu',
        meaning: expect.any(String)
      })
    );
    expect(example?.wordKanji?.[1].meaning?.startsWith('hiệu - ')).toBe(true);
  });

  it('skips the iteration mark and repeats', () => {
    for (const track of ['grade-1', 'grade-2']) {
      for (const lesson of getKanjiTrack(track, 'vi')?.lessons ?? []) {
        for (const entry of lesson.kanji) {
          for (const example of entry.examples) {
            const chars = (example.wordKanji ?? []).map((kanji) => kanji.char);

            expect(chars).not.toContain('々');
            expect(new Set(chars).size).toBe(chars.length);
          }
        }
      }
    }
  });
});

describe('word kanji list', () => {
  it('has a meaning for every kanji of an example or course word (add one to EXTRA_KANJI_MEANINGS)', () => {
    const words = [
      ...kanjiTracksIn('vi')
        .flatMap((track) => track.lessons.flatMap((lesson) => lesson.kanji))
        .flatMap((entry) => entry.examples)
        .map((example) => example.parts.map((part) => part.text).join('')),
      ...getAllCourseLessons('vi').flatMap(({ lesson }) => lessonGlossWords(lesson))
    ];
    const glosses = kanjiGlossesFor(words, 'vi');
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
