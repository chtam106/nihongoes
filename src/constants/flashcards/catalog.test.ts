import { describe, expect, it } from 'vitest';
import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { createFlashcardResolver, flashcardRefsForLesson } from '@/constants/flashcards/catalog.ts';
import { flashcardCard, grammarCardId } from '@/constants/flashcards/collections.ts';

const firstLesson = getAllCourseLessons()[0]!.lesson;

describe('grammar flashcards', () => {
  it('adds one grammar card per grammar point after the vocab cards', () => {
    const refs = flashcardRefsForLesson(firstLesson);
    const grammar = refs.filter((card) => card.type === 'grammar');

    expect(grammar.length).toBeGreaterThan(0);
    expect(grammar.length).toBeLessThanOrEqual(firstLesson.grammar.length);
    expect(grammar[0]?.id).toBe(grammarCardId(firstLesson.number, 0));
    expect(refs.at(-1)?.type).toBe('grammar');
  });

  it('accepts grammar ids as stored cards', () => {
    expect(flashcardCard('grammar:1:0')).toEqual({ id: 'grammar:1:0', type: 'grammar' });
    expect(flashcardCard('grammar:x:0')).toBeNull();
  });

  it('resolves a grammar card with its pattern and fixed sentence', () => {
    const [card] = createFlashcardResolver([])([grammarCardId(firstLesson.number, 0)]);

    expect(card?.type).toBe('grammar');
    expect(card?.grammar?.point.pattern).toBe(firstLesson.grammar[0]!.pattern);
    const point = firstLesson.grammar[0]!;
    expect(card?.item.kana).toBe(point.flashcardSentence!.jp);
  });

  it('gives every grammar point with examples its own card sentence', () => {
    const missing = getAllCourseLessons().flatMap(({ lesson }) =>
      lesson.grammar
        .filter((point) => point.examples.length > 0 && !point.flashcardSentence)
        .map((point) => `L${lesson.number} ${point.pattern}`)
    );

    expect(missing).toEqual([]);
  });

  // The meaning face cannot tell 会った from 会いました, so a plain-form card says it is casual.
  it('marks every plain-form card sentence as casual in both meanings', () => {
    const polite =
      /(ます|ました|ません|ませんでした|ましょう|です|でした|ください|でしょう|なさい)(か|ね|よ|よね)?[。？！]*$/;
    const unmarked = getAllCourseLessons().flatMap(({ lesson }) =>
      lesson.grammar
        .map((point) => point.flashcardSentence)
        .filter((sentence) => sentence && !polite.test(sentence.jp.trim()))
        .filter(
          (sentence) =>
            !sentence!.meaning.vi.endsWith('(nói thân mật)') ||
            !sentence!.meaning.en.endsWith('(casual)')
        )
        .map((sentence) => `L${lesson.number} ${sentence!.jp}`)
    );

    expect(unmarked).toEqual([]);
  });
});
