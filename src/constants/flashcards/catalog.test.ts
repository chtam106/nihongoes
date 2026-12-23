import { describe, expect, it } from 'vitest';
import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { createFlashcardResolver, flashcardRefsForLesson } from '@/constants/flashcards/catalog.ts';
import { flashcardCard, grammarCardId } from '@/constants/flashcards/collections.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';

const firstLesson = getAllCourseLessons()[0]!.lesson;

const allCardSentences = () =>
  getAllCourseLessons().flatMap(({ lesson }) =>
    lesson.grammar.flatMap((point) =>
      (point.flashcardSentences ?? []).map((sentence) => ({ lesson: lesson.number, sentence }))
    )
  );

describe('grammar flashcards', () => {
  it('adds one grammar card per card sentence after the vocab cards', () => {
    const refs = flashcardRefsForLesson(firstLesson);
    const grammar = refs.filter((card) => card.type === 'grammar');

    expect(grammar.length).toBe(
      firstLesson.grammar.reduce((sum, point) => sum + (point.flashcardSentences?.length ?? 0), 0)
    );
    expect(grammar[0]?.id).toBe(
      grammarCardId('n5', firstLesson.number, firstLesson.grammar[0]!.flashcardSentences![0]!.ja)
    );
    expect(refs.at(-1)?.type).toBe('grammar');
  });

  it('keeps the old id for the first sentence and numbers the others', () => {
    expect(grammarCardId('n5', 4, '{今日|きょう}は {休|やす}みですね。')).toBe(
      'grammar:n5:4:今日は休みですね。'
    );
  });

  it('accepts grammar ids as stored cards', () => {
    expect(flashcardCard('grammar:1:0')).toEqual({ id: 'grammar:1:0', type: 'grammar' });
    expect(flashcardCard('grammar:1:0:2')).toEqual({ id: 'grammar:1:0:2', type: 'grammar' });
    expect(flashcardCard('grammar:x:0')).toBeNull();
  });

  it('resolves each grammar card with its pattern and its own sentence', () => {
    const point = firstLesson.grammar[0]!;
    const sentences = point.flashcardSentences!;
    const cards = createFlashcardResolver([])(
      sentences.map(({ ja }) => grammarCardId('n5', firstLesson.number, ja))
    );

    expect(cards.map((card) => card.item.kana)).toEqual(
      sentences.map((sentence) => rubyPlain(sentence.ja))
    );
    expect(cards[0]?.grammar?.point.pattern).toBe(point.pattern);
  });

  it('gives every grammar point with examples its own card sentence', () => {
    const missing = getAllCourseLessons().flatMap(({ lesson }) =>
      lesson.grammar
        .filter((point) => point.examples.length > 0 && !point.flashcardSentences?.length)
        .map((point) => `L${lesson.number} ${point.pattern}`)
    );

    expect(missing).toEqual([]);
  });

  // Each meaning face leads to one Japanese answer, so no two cards of a lesson share a meaning.
  it('never repeats a card sentence or its meaning within a lesson', () => {
    const seen = new Set<string>();
    const repeated = allCardSentences().flatMap(({ lesson, sentence }) =>
      [
        `${lesson} ${rubyPlain(sentence.ja)}`,
        `${lesson} ${sentence.meaning.vi}`,
        `${lesson} ${sentence.meaning.en}`
      ].filter((key) => (seen.has(key) ? true : (seen.add(key), false)))
    );

    expect(repeated).toEqual([]);
  });

  // The meaning face cannot tell 会った from 会いました, so a plain-form card says it is casual.
  it('marks every plain-form card sentence as casual in both meanings', () => {
    // A polite reason (〜ましたから) and a polite refusal left hanging (すみません、ちょっと……) are not plain.
    const polite =
      /(?:(ます|ました|ません|ませんでした|ましょう|です|でした|ください|でしょう|なさい)(から)?(か|ね|よ|よね)?|……)[。？！]*$/;
    const unmarked = allCardSentences()
      .filter(({ sentence }) => !polite.test(rubyPlain(sentence.ja).trim()))
      .filter(
        ({ sentence }) =>
          // The note may also name the question it answers: (trả lời câu "...", nói thân mật).
          !/[(,] ?nói thân mật\)$/.test(sentence.meaning.vi) ||
          !/[(,] ?casual\)$/.test(sentence.meaning.en)
      )
      .map(({ lesson, sentence }) => `L${lesson} ${rubyPlain(sentence.ja)}`);

    expect(unmarked).toEqual([]);
  });
});
