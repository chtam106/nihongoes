import {
  isDefaultCollectionId,
  type FlashcardCollection
} from '@/constants/flashcards/collections.ts';
import { KANJI_TRACK_SLUGS, kanjiTrackMetaIn } from '@/constants/kanji/track-meta.ts';
import type { Locale } from '@/i18n/locale.ts';

const KANJI_TRACK_PREFIX = /^default-(grade-[1-6]|kanken-(?:4|3|pre-2|2))-/;

const GROUP_ORDER: readonly string[] = ['alphabet', 'n5', 'n4', 'radicals', ...KANJI_TRACK_SLUGS];

export type DefaultCollectionGroup = {
  key: string;
  title: string;
  collections: FlashcardCollection[];
};

export function defaultCollectionGroupKey(collectionId: string): string {
  if (collectionId === 'default-hiragana' || collectionId === 'default-katakana') {
    return 'alphabet';
  }

  if (collectionId === 'default-radicals' || collectionId.startsWith('default-radicals-')) {
    return 'radicals';
  }

  if (collectionId.startsWith('default-n5-')) {
    return 'n5';
  }

  if (collectionId.startsWith('default-n4-')) {
    return 'n4';
  }

  const kanjiMatch = collectionId.match(KANJI_TRACK_PREFIX);

  if (kanjiMatch) {
    return kanjiMatch[1];
  }

  return 'other';
}

function lessonSortKey(collectionId: string): number {
  const match = collectionId.match(/-lesson-(\d+)$/);

  return match ? Number(match[1]) : 0;
}

/** The common radicals (`default-radicals-common`) come first, then the blocks by their first number. */
function radicalBlockSortKey(collectionId: string): number {
  if (collectionId === 'default-radicals') {
    return 0;
  }

  const match = collectionId.match(/^default-radicals-(\d+)-\d+$/);

  return match ? Number(match[1]) : 0;
}

function alphabetSortKey(collectionId: string): number {
  if (collectionId === 'default-hiragana') {
    return 0;
  }

  if (collectionId === 'default-katakana') {
    return 1;
  }

  return 2;
}

function defaultCollectionGroupLabel(key: string, locale: Locale): string {
  switch (key) {
    case 'alphabet':
      return locale === 'en' ? 'Alphabet' : 'Bảng chữ cái';
    case 'n5':
      return 'JLPT N5';
    case 'n4':
      return 'JLPT N4';
    case 'radicals':
      return locale === 'en' ? 'Kanji radicals' : 'Bộ thủ kanji';
    case 'other':
      return locale === 'en' ? 'Other' : 'Khác';
    default: {
      const meta = kanjiTrackMetaIn(locale).find((track) => track.slug === key);

      return meta?.name ?? key;
    }
  }
}

/** Previous and next built-in collection in the same group. Custom ids have neither. */
export function adjacentDefaultCollections(
  collections: readonly FlashcardCollection[],
  collectionId: string
): { previous: FlashcardCollection | null; next: FlashcardCollection | null } {
  const none = {
    previous: null,
    next: null
  };

  if (!isDefaultCollectionId(collectionId)) {
    return none;
  }

  const group = groupDefaultCollections(
    collections.filter((collection) => isDefaultCollectionId(collection.id)),
    // Only the order matters here, and it is the same in both languages.
    'en'
  ).find((item) => item.collections.some((collection) => collection.id === collectionId));

  if (!group) {
    return none;
  }

  const index = group.collections.findIndex((collection) => collection.id === collectionId);
  const previous = index > 0 ? (group.collections[index - 1] ?? null) : null;
  const next =
    index >= 0 && index < group.collections.length - 1
      ? (group.collections[index + 1] ?? null)
      : null;

  return {
    previous,
    next
  };
}

export function groupDefaultCollections(
  collections: FlashcardCollection[],
  locale: Locale
): DefaultCollectionGroup[] {
  const buckets = new Map<string, FlashcardCollection[]>();

  for (const collection of collections) {
    const key = defaultCollectionGroupKey(collection.id);
    const list = buckets.get(key);

    if (list) {
      list.push(collection);
    } else {
      buckets.set(key, [collection]);
    }
  }

  const orderedKeys = GROUP_ORDER.filter((key) => (buckets.get(key)?.length ?? 0) > 0);
  const other = buckets.get('other');

  if (other && other.length > 0) {
    orderedKeys.push('other');
  }

  return orderedKeys.map((key) => {
    const groupCollections = buckets.get(key) ?? [];

    groupCollections.sort((left, right) => {
      if (key === 'alphabet') {
        return alphabetSortKey(left.id) - alphabetSortKey(right.id);
      }

      if (key === 'radicals') {
        return radicalBlockSortKey(left.id) - radicalBlockSortKey(right.id);
      }

      return (
        lessonSortKey(left.id) - lessonSortKey(right.id) ||
        left.name.localeCompare(right.name, locale)
      );
    });

    return {
      key,
      title: defaultCollectionGroupLabel(key, locale),
      collections: groupCollections
    };
  });
}
