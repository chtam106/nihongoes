import { describe, expect, it } from 'vitest';
import { getAllCourseLessons } from '@/constants/courses/index.ts';
import {
  createFlashcardResolver,
  flashcardRefsForLesson,
  grammarExampleFor
} from '@/constants/flashcards/catalog.ts';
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

  it('resolves a grammar card with its pattern and examples', () => {
    const [card] = createFlashcardResolver([])([grammarCardId(firstLesson.number, 0)]);

    expect(card?.type).toBe('grammar');
    expect(card?.grammar?.pattern).toBe(firstLesson.grammar[0]!.pattern);
    expect(card?.grammar?.examples.length).toBeGreaterThan(0);
  });

  it('shows a different example sentence on the next day', () => {
    const point = firstLesson.grammar.findIndex(
      (item) => item.examples.filter((example) => !example.dialogueGroup).length > 1
    );
    const id = grammarCardId(firstLesson.number, point);
    const [card] = createFlashcardResolver([])([id]);
    const grammar = card!.grammar!;

    expect(grammarExampleFor(id, grammar, 100).kana).not.toBe(
      grammarExampleFor(id, grammar, 101).kana
    );
    expect(grammarExampleFor(id, grammar, 100)).toEqual(grammarExampleFor(id, grammar, 100));
  });
});
