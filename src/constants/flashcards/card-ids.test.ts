import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { describe, expect, it } from 'vitest';
import {
  isOldCardId,
  moveCollectionIds,
  moveReviewIds,
  RENAMED_CARD_IDS
} from '@/constants/flashcards/card-ids.ts';
import { allFlashcards, grammarCardIdsByPoint } from '@/constants/flashcards/catalog.ts';
import {
  flashcardCardId,
  flashcardCardType,
  sanitizeFlashcardStore
} from '@/constants/flashcards/collections.ts';
import { newCardIdOf } from '@/constants/flashcards/legacy-card-ids.ts';
import legacyGrammarSentences from '@/constants/flashcards/legacy-grammar-sentences.json';
import legacyVocabWords from '@/constants/flashcards/legacy-vocab-words.json';
import { sanitizeReviewStore, type ReviewCard } from '@/constants/flashcards/srs.ts';

const wordIds = allFlashcards(getAllCourseLessons('vi')).map((card) => card.id);
const grammarIds = grammarCardIdsByPoint(getAllCourseLessons('vi')).flat();
const ids = new Set([...wordIds, ...grammarIds]);

const card = (last: number): ReviewCard => ({
  due: last + 3,
  interval: 3,
  ease: 2.5,
  reps: 1,
  lapses: 0,
  last
});

describe('course card ids', () => {
  it('ignore furigana and learner spaces', () => {
    expect(flashcardCardId('n5', 16, '{飲|の}みます')).toBe('n5:16:飲みます');
    expect(flashcardCardId('n5', 16, 'すごい ですね。')).toBe('n5:16:すごいですね。');
  });

  it('are all different', () => {
    expect(ids.size).toBe(wordIds.length + grammarIds.length);
  });

  it('are all kept when a saved store is read back', () => {
    for (const id of ids) {
      expect(flashcardCardType(id), id).toBe(id.startsWith('grammar:') ? 'grammar' : 'vocab');
      expect(isOldCardId(id), id).toBe(false);
    }

    const cards = Object.fromEntries([...ids].map((id) => [id, card(1)]));

    expect(Object.keys(sanitizeReviewStore({ cards }).cards)).toHaveLength(ids.size);
  });
});

describe('newCardIdOf', () => {
  // A failure here means a published word or card sentence was changed or removed: a changed one needs a
  // line in RENAMED_CARD_IDS, or learners lose its review schedule.
  it('leads every published position to a card of today', () => {
    const lost = Object.values(legacyVocabWords).flatMap((lessons) =>
      Object.entries(lessons).flatMap(([lesson, words]) =>
        words.flatMap((word, index) => {
          const id = newCardIdOf(`${lesson}:${index}`);

          return id && ids.has(id) ? [] : [`${lesson}:${index} ${word}`];
        })
      )
    );

    expect(lost).toEqual([]);
  });

  it('leads every published grammar position to a card of today', () => {
    const lost = Object.values(legacyGrammarSentences).flatMap((lessons) =>
      Object.entries(lessons).flatMap(([lesson, points]) =>
        points.flatMap((sentences, point) =>
          sentences.flatMap((text, index) => {
            const oldId = `grammar:${lesson}:${point}${index === 0 ? '' : `:${index}`}`;
            const id = newCardIdOf(oldId);

            return id && ids.has(id) ? [] : [`${oldId} ${text}`];
          })
        )
      )
    );

    expect(lost).toEqual([]);
    expect(newCardIdOf('grammar:4:6')).toBe('grammar:n5:4:今日は休みですね。');
    expect(newCardIdOf('grammar:1:99')).toBeNull();
  });

  it('follows a respelled word and drops an unknown position', () => {
    expect(newCardIdOf('17:8')).toBe('n5:17:持って行きます');
    expect(newCardIdOf('n5:17:持っていきます')).toBe('n5:17:持って行きます');
    expect(newCardIdOf('1:999')).toBeNull();
    expect(newCardIdOf('99:0')).toBeNull();
  });

  it('renames only to cards of today or another rename', () => {
    for (const [oldId, id] of Object.entries(RENAMED_CARD_IDS)) {
      expect(ids.has(oldId), oldId).toBe(false);
      expect(ids.has(id) || id in RENAMED_CARD_IDS, id).toBe(true);
    }
  });
});

describe('moving saved data', () => {
  it('keeps every schedule under the new id, the latest one when two meet', () => {
    const store = {
      cards: {
        '1:0': card(5),
        'n5:1:私': card(9),
        '17:8': card(7),
        '1:999': card(1),
        'kana:h:あ': card(2)
      },
      newDay: 3,
      newCount: 4
    };
    const moved = moveReviewIds(store, newCardIdOf);

    expect(moved).toEqual({
      cards: {
        'n5:1:私': card(9),
        'n5:17:持って行きます': card(7),
        'kana:h:あ': card(2)
      },
      newDay: 3,
      newCount: 4
    });
    expect(moveReviewIds(moved, newCardIdOf)).toBe(moved);
  });

  it('keeps the cards and order of a saved collection', () => {
    const store = sanitizeFlashcardStore({
      overrides: [
        {
          id: 'a',
          name: 'A',
          cards: ['1:0', 'kana:h:あ', '17:8', '1:0', '1:999']
        }
      ],
      hidden: []
    });
    const moved = moveCollectionIds(store, newCardIdOf);

    expect(moved.overrides[0]?.cards.map(({ id }) => id)).toEqual([
      'n5:1:私',
      'kana:h:あ',
      'n5:17:持って行きます'
    ]);
    expect(moveCollectionIds(moved, newCardIdOf)).toBe(moved);
  });
});
