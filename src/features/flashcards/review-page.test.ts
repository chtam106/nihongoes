import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { describe, expect, it } from 'vitest';
import { createFlashcardResolver } from '@/constants/flashcards/catalog.ts';
import type { FlashcardCollection } from '@/constants/flashcards/collections.ts';
import { unresolvedCardIds } from '@/features/flashcards/review-page.tsx';

const resolveCards = createFlashcardResolver([], getAllCourseLessons('vi'));

describe('unresolvedCardIds', () => {
  it('keeps course words and phrases saved in a collection', () => {
    const collections: FlashcardCollection[] = [
      {
        id: 'mine',
        name: 'Mine',
        cards: [
          {
            id: 'clip:00000000deadbeef',
            type: 'phrase',
            text: 'こんにちは'
          }
        ]
      }
    ];

    expect(
      unresolvedCardIds(['n5:1:私', 'clip:00000000deadbeef'], collections, resolveCards)
    ).toEqual([]);
  });

  it('lists a saved phrase whose collection is gone and a word the course dropped', () => {
    expect(
      unresolvedCardIds(['n5:1:私', 'clip:00000000deadbeef', 'n5:99:私'], [], resolveCards)
    ).toEqual(['clip:00000000deadbeef', 'n5:99:私']);
  });
});
