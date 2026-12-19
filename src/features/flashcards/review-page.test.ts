import { describe, expect, it } from 'vitest';
import { createFlashcardResolver } from '@/constants/flashcards/catalog.ts';
import type { FlashcardCollection } from '@/constants/flashcards/collections.ts';
import { unresolvedCardIds } from '@/features/flashcards/review-page.tsx';

const resolveCards = createFlashcardResolver([]);

describe('unresolvedCardIds', () => {
  it('keeps course words and phrases saved in a collection', () => {
    const collections: FlashcardCollection[] = [
      {
        id: 'mine',
        name: 'Mine',
        cards: [{ id: 'clip:00000000deadbeef', type: 'phrase', text: 'こんにちは' }]
      }
    ];

    expect(unresolvedCardIds(['1:0', 'clip:00000000deadbeef'], collections, resolveCards)).toEqual(
      []
    );
  });

  it('lists a saved phrase whose collection is gone and a word the course dropped', () => {
    expect(unresolvedCardIds(['1:0', 'clip:00000000deadbeef', '999:0'], [], resolveCards)).toEqual([
      'clip:00000000deadbeef',
      '999:0'
    ]);
  });
});
