'use client';

import { useCallback, useMemo } from 'react';
import {
  createCollection,
  deleteCollection,
  EMPTY_FLASHCARD_STORE,
  FLASHCARD_COLLECTIONS_KEY,
  renameCollection,
  resolveCollections,
  sanitizeFlashcardStore,
  storeFromResolved,
  setCardsInCollection,
  type FlashcardCard,
  type FlashcardCollection
} from '@/constants/flashcards/collections.ts';
import { useFlashcardDefaults } from '@/features/flashcards/flashcard-defaults.tsx';
import { usePersistentState } from '@/utils/use-persistent-state.ts';

export function useFlashcardCollections() {
  const { defaults } = useFlashcardDefaults();
  const [store, setStore] = usePersistentState(
    FLASHCARD_COLLECTIONS_KEY,
    EMPTY_FLASHCARD_STORE,
    sanitizeFlashcardStore
  );
  const collections = useMemo(() => resolveCollections(store, defaults), [store, defaults]);

  const update = useCallback(
    (reducer: (current: FlashcardCollection[]) => FlashcardCollection[]) => {
      setStore((previous) => {
        const current = resolveCollections(previous, defaults);
        const next = reducer(current);

        if (next === current) {
          return previous;
        }

        return storeFromResolved(previous, next, defaults);
      });
    },
    [setStore, defaults]
  );

  const includeCards = useCallback(
    (collectionId: string, cards: readonly FlashcardCard[], included: boolean) => {
      update((current) => setCardsInCollection(current, collectionId, cards, included));
    },
    [update]
  );

  const create = useCallback(
    (name: string, cards: readonly FlashcardCard[] = []) => {
      const trimmed = name.trim();

      if (!trimmed) {
        return null;
      }

      const id = crypto.randomUUID();
      update((current) =>
        createCollection(current, trimmed, {
          id,
          cards
        })
      );

      return id;
    },
    [update]
  );

  const rename = useCallback(
    (collectionId: string, name: string) => {
      update((current) => renameCollection(current, collectionId, name));
    },
    [update]
  );

  const remove = useCallback(
    (collectionId: string) => {
      update((current) => deleteCollection(current, collectionId));
    },
    [update]
  );

  return {
    collections,
    defaults,
    includeCards,
    create,
    rename,
    remove
  };
}
