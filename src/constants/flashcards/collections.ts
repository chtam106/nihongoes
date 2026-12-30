import { storageKey } from '@/constants/site.ts';
import type { CourseLevel } from '@/types/course.ts';
import { halfwidthDigits } from '@/utils/japanese-digits.ts';
import { rubyPlain, type RubyText } from '@/utils/ruby-text.ts';

export const FLASHCARD_COLLECTIONS_KEY = storageKey('FLASHCARD_COLLECTIONS');

export const FLASHCARD_COLLECTIONS_FRONT_KEY = storageKey('FLASHCARD_COLLECTIONS_FRONT');

/**
 * The script review pages (kanji, hiragana, katakana) share their own Swap sides
 * choice, with Japanese on the front by default.
 */
export const SCRIPT_REVIEW_FRONT_KEY = storageKey('SCRIPT_REVIEW_FRONT');

/** Whether a flashcard reads the word aloud when it flips to the reading face (on by default). */
export const FLASHCARD_AUTO_SPEAK_KEY = storageKey('FLASHCARD_AUTO_SPEAK');

/** Reading aloud on flip is off until the learner turns it on. */
export function sanitizeAutoSpeak(value: unknown): boolean {
  return value === true;
}

export type CollectionFront = 'ja' | 'meaning';

/** The meaning face is on the front until the learner swaps sides. */
export const DEFAULT_COLLECTION_FRONT: CollectionFront = 'meaning';

/** On the script review pages the Japanese face is on the front until swapped. */
export const SCRIPT_REVIEW_DEFAULT_FRONT: CollectionFront = 'ja';

export function sanitizeScriptReviewFront(value: unknown): CollectionFront {
  return value === 'ja' || value === 'meaning' ? value : SCRIPT_REVIEW_DEFAULT_FRONT;
}

/**
 * One Word first / Meaning first choice for every collection.
 * Older builds stored a map of collection id to front; the last saved choice wins.
 */
export function sanitizeCollectionFront(value: unknown): CollectionFront {
  if (value === 'ja' || value === 'meaning') {
    return value;
  }

  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return DEFAULT_COLLECTION_FRONT;
  }

  let front: CollectionFront = DEFAULT_COLLECTION_FRONT;

  for (const entry of Object.values(value)) {
    if (entry === 'ja' || entry === 'meaning') {
      front = entry;
    }
  }

  return front;
}

export const MAX_NAME_LENGTH = 80;

/**
 * A collection name as it is saved. An emoji on the limit is dropped whole: half of one shows as a
 * broken character, and the account database refuses it.
 */
function collectionName(name: string) {
  return name
    .trim()
    .slice(0, MAX_NAME_LENGTH)
    .replace(/[\uD800-\uDBFF]$/, '');
}

/** `n5:16:飲みます`, or a position (`16:10`) saved before, until `CardIdMigration` moves it. */
const VOCAB_CARD_ID = /^(?:n[1-5]:\d+:.+|\d+:\d+)$/u;
const KANA_CARD_ID = /^kana:[hk]:.+$/u;
const RADICAL_CARD_ID = /^radical:\d+(?::.+)?$/u;
const KANJI_CARD_ID = /^kanji:\p{Script=Han}$/u;
/** `grammar:n5:16:{sentence}`, or a position (`grammar:16:0`) until `CardIdMigration` moves it. */
const GRAMMAR_CARD_ID = /^grammar:(?:n[1-5]:\d+:.+|\d+:\d+(?::\d+)?)$/u;
/** The longest id a saved list or collection keeps (the account tables take 200). */
export const MAX_CARD_ID_LENGTH = 120;
const KANJI_WORD_CARD_ID = /^kanji:word:[^:]+:[^:]+$/u;
/**
 * The Jōyō kanji by school grade and Kanken level, with their example words and collections, were
 * deleted (per the user's choice): what a learner saved of them is dropped when it is read.
 */
const REMOVED_CARD_ID = /^kanji(?:-word|:(?:grade|kanken)-[^:]+):/;
const REMOVED_COLLECTION_ID = /^default-(?:grade|kanken)-/;
const CLIP_CARD_ID = /^clip:[0-9a-f]{16}$/;
const MAX_CLIP_LENGTH = 300;

export type FlashcardCardType = 'vocab' | 'phrase' | 'kana' | 'radical' | 'kanji' | 'grammar';

export type FlashcardCard = {
  id: string;
  type: FlashcardCardType;
  /** Selected phrase for a card saved from highlighted text. */
  text?: string;
  /** Meaning typed for a highlighted phrase. Defaults to the phrase itself. */
  meaning?: string;
};

export type FlashcardCollection = {
  id: string;
  /** Empty when a built-in collection was edited but not renamed. */
  name: string;
  cards: FlashcardCard[];
};

export type DefaultCollection = {
  id: string;
  name: string;
  cards: FlashcardCard[];
};

export type FlashcardStore = {
  /** Custom collections, plus built-in ones whose name or cards the user changed. */
  overrides: FlashcardCollection[];
  /** Built-in collection ids the user deleted. */
  hidden: string[];
};

export const EMPTY_FLASHCARD_STORE: FlashcardStore = {
  overrides: [],
  hidden: []
};

/** Stable id for the initial empty custom collection on `/flashcards?tab=mine`. */
export const UNTITLED_FLASHCARD_COLLECTION_ID = 'untitled';

export const UNTITLED_FLASHCARD_COLLECTION_NAME: string = 'Untitled collection';

export function untitledFlashcardCollection(): FlashcardCollection {
  return {
    id: UNTITLED_FLASHCARD_COLLECTION_ID,
    name: UNTITLED_FLASHCARD_COLLECTION_NAME,
    cards: []
  };
}

export function isDefaultCollectionId(id: string) {
  return id.startsWith('default-');
}

export function flashcardCardType(id: string): FlashcardCardType | null {
  if (id.length > MAX_CARD_ID_LENGTH) {
    return null;
  }

  if (VOCAB_CARD_ID.test(id)) {
    return 'vocab';
  }

  if (KANA_CARD_ID.test(id)) {
    return 'kana';
  }

  if (RADICAL_CARD_ID.test(id)) {
    return 'radical';
  }

  if (KANJI_CARD_ID.test(id)) {
    return 'kanji';
  }

  if (GRAMMAR_CARD_ID.test(id)) {
    return 'grammar';
  }

  if (KANJI_WORD_CARD_ID.test(id)) {
    return 'vocab';
  }

  return null;
}

function clipHash(text: string, seed: number) {
  let hash = seed;

  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function clipPhrase(text: string) {
  return text.replace(/\s+/g, ' ').trim().slice(0, MAX_CLIP_LENGTH);
}

/** Stable id for a highlighted phrase. The same phrase is the same card. */
export function clipCardId(text: string) {
  const phrase = halfwidthDigits(clipPhrase(text));

  return `clip:${clipHash(phrase, 2166136261)}${clipHash(phrase, 2166136261 ^ phrase.length)}`;
}

export function isClipCard(card: FlashcardCard) {
  return CLIP_CARD_ID.test(card.id) && typeof card.text === 'string' && card.text.length > 0;
}

/** A phrase saved from a text selection. An empty meaning falls back to the phrase. */
export function clipCard(text: string, meaning: string): FlashcardCard | null {
  const phrase = clipPhrase(text);

  if (!phrase) {
    return null;
  }

  const gloss = clipPhrase(meaning) || phrase;

  return {
    id: clipCardId(phrase),
    type: 'phrase',
    text: phrase,
    meaning: gloss
  };
}

function clipCardFromEntry(entry: unknown): FlashcardCard | null {
  if (!entry || typeof entry !== 'object') {
    return null;
  }

  const record = entry as { id?: unknown; text?: unknown; meaning?: unknown };
  const id = typeof record.id === 'string' ? record.id : '';

  if (!CLIP_CARD_ID.test(id) || typeof record.text !== 'string') {
    return null;
  }

  const phrase = clipPhrase(record.text);

  if (!phrase || clipCardId(phrase) !== id) {
    return null;
  }

  const gloss = typeof record.meaning === 'string' ? clipPhrase(record.meaning) || phrase : phrase;

  return {
    id,
    type: 'phrase',
    text: phrase,
    meaning: gloss
  };
}

function resolvedCards(cards: readonly FlashcardCard[]): FlashcardCard[] {
  const seen = new Set<string>();
  const next: FlashcardCard[] = [];

  for (const card of cards) {
    const resolved = isClipCard(card)
      ? clipCard(card.text ?? '', card.meaning ?? '')
      : flashcardCard(card.id, card.type);

    if (!resolved || seen.has(resolved.id)) {
      continue;
    }

    seen.add(resolved.id);
    next.push(resolved);
  }

  return next;
}

export function flashcardCard(id: string, type?: FlashcardCardType): FlashcardCard | null {
  const derived = flashcardCardType(id);

  if (!derived) {
    return null;
  }

  if (derived === 'vocab' && type === 'phrase') {
    return {
      id,
      type: 'phrase'
    };
  }

  return {
    id,
    type: derived
  };
}

export function flashcardCards(ids: readonly string[]): FlashcardCard[] {
  const seen = new Set<string>();
  const cards: FlashcardCard[] = [];

  for (const id of ids) {
    const card = flashcardCard(id);

    if (!card || seen.has(card.id)) {
      continue;
    }

    seen.add(card.id);
    cards.push(card);
  }

  return cards;
}

function sanitizeCards(value: unknown, keepRemoved: boolean): FlashcardCard[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  const cards: FlashcardCard[] = [];

  for (const entry of value) {
    const clip = clipCardFromEntry(entry);

    if (clip) {
      if (seen.has(clip.id)) {
        continue;
      }

      seen.add(clip.id);
      cards.push(clip);
      continue;
    }

    const id = typeof entry === 'string' ? entry : readCardId(entry);
    const hinted = readCardType(entry);
    const removed: FlashcardCard | null =
      keepRemoved && id && isRemovedCardId(id)
        ? {
            id,
            type: 'kanji'
          }
        : null;
    const card = removed ?? (id ? flashcardCard(id, hinted) : null);

    if (!card || seen.has(card.id)) {
      continue;
    }

    seen.add(card.id);
    cards.push(card);
  }

  return cards;
}

function readCardId(entry: unknown) {
  if (!entry || typeof entry !== 'object' || typeof (entry as { id?: unknown }).id !== 'string') {
    return null;
  }

  return (entry as { id: string }).id;
}

function readCardType(entry: unknown): FlashcardCardType | undefined {
  if (!entry || typeof entry !== 'object') {
    return undefined;
  }

  const type = (entry as { type?: unknown }).type;

  if (
    type === 'vocab' ||
    type === 'phrase' ||
    type === 'kana' ||
    type === 'radical' ||
    type === 'kanji' ||
    type === 'grammar'
  ) {
    return type;
  }

  return undefined;
}

/**
 * A course word or phrase: its level, its lesson and the word itself, with no furigana and
 * no learner spaces (`n5:16:飲みます`), so neither its place in the lesson nor its
 * ruby changes the id. The lesson stays in it because a word taught in two
 * lessons can mean two things (開きます). Digits are half-width in it, whatever the data writes. Respelling a published word needs a line in
 * `RENAMED_CARD_IDS`.
 */
export function flashcardCardId(level: CourseLevel, lessonNumber: number, word: RubyText) {
  return `${level}:${lessonNumber}:${halfwidthDigits(rubyPlain(word)).replace(/\s+/g, '')}`;
}

/** The built-in collection of one lesson's words and phrases (`default-n5-lesson-1`). */
export function lessonCollectionId(level: CourseLevel, lessonId: string) {
  return `default-${level}-${lessonId}`;
}

/** A radical's variant form inside other kanji (`radical:9:亻`), its own card. */
export function radicalVariantCardId(radicalNumber: number, glyph: string) {
  return `radical:${radicalNumber}:${glyph}`;
}

/** True for a card of the deleted Jōyō kanji (`kanji:grade-1:一`, `kanji-word:一月:いちがつ`). */
export function isRemovedCardId(id: string) {
  return REMOVED_CARD_ID.test(id);
}

/** A kanji of Kanji N5 or N4 (`kanji:学`), one card whichever units teach it. */
export function kanjiCardId(char: string) {
  return `kanji:${char}`;
}

/** A word of Kanji N5 or N4 (`kanji:word:一月:いちがつ`), reviewed with the kanji. */
export function kanjiWordCardId(word: string, reading: string) {
  return `kanji:word:${word}:${reading}`;
}

/** True for a word card of Kanji N5 or N4 (`kanji:word:一月:いちがつ`). */
export function isKanjiWordCardId(id: string) {
  return KANJI_WORD_CARD_ID.test(id);
}

/**
 * Daily review is split by kind: grammar, kanji (with their words),
 * radicals (with their variant forms), hiragana, katakana, and every other
 * card (words and phrases).
 */
export type ReviewKind = 'vocab' | 'grammar' | 'kanji' | 'radical' | 'hiragana' | 'katakana';

export function reviewKindOf(cardId: string): ReviewKind {
  if (cardId.startsWith('grammar:')) {
    return 'grammar';
  }

  if (cardId.startsWith('kanji:')) {
    return 'kanji';
  }

  if (cardId.startsWith('radical:')) {
    return 'radical';
  }

  if (cardId.startsWith('kana:h:')) {
    return 'hiragana';
  }

  if (cardId.startsWith('kana:k:')) {
    return 'katakana';
  }

  return 'vocab';
}

/**
 * One card per grammar card sentence, named like a course word by its level,
 * lesson and text (`grammar:n5:16:...`), so points and sentences may be
 * added or reordered. Rewriting a published sentence needs a line in `RENAMED_CARD_IDS`.
 */
export function grammarCardId(level: CourseLevel, lessonNumber: number, sentence: RubyText) {
  return `grammar:${flashcardCardId(level, lessonNumber, sentence)}`;
}

/**
 * `keepRemoved` keeps what is left of the deleted Jōyō kanji. Only the account sync asks for it, for
 * the account's copy: it then differs from this browser's, which has dropped them, so the sync
 * deletes them from the account too.
 */
export function sanitizeFlashcardCollections(
  value: unknown,
  { keepRemoved = false }: { keepRemoved?: boolean } = {}
): FlashcardCollection[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const seenIds = new Set<string>();
  const collections: FlashcardCollection[] = [];

  for (const entry of value) {
    if (!entry || typeof entry !== 'object') {
      continue;
    }

    const record = entry as Record<string, unknown>;
    const id = typeof record.id === 'string' ? record.id.trim() : '';
    const name = typeof record.name === 'string' ? collectionName(record.name) : '';

    if (!id || seenIds.has(id) || (!name && !isDefaultCollectionId(id))) {
      continue;
    }

    if (!keepRemoved && REMOVED_COLLECTION_ID.test(id)) {
      continue;
    }

    const cards = sanitizeCards(record.cards ?? record.cardIds, keepRemoved);

    seenIds.add(id);
    collections.push({
      id,
      name,
      cards
    });
  }

  return collections;
}

export function toggleCardInCollection(
  collections: FlashcardCollection[],
  collectionId: string,
  cardId: string,
  type?: FlashcardCardType
): FlashcardCollection[] {
  const card = flashcardCard(cardId, type);

  if (!card) {
    return collections;
  }

  return collections.map((collection) => {
    if (collection.id !== collectionId) {
      return collection;
    }

    const hasCard = collection.cards.some((item) => item.id === card.id);

    return {
      ...collection,
      cards: hasCard
        ? collection.cards.filter((item) => item.id !== card.id)
        : [...collection.cards, card]
    };
  });
}

/** Add every card, or remove every card, in one collection. Unknown ids are skipped. */
export function setCardsInCollection(
  collections: FlashcardCollection[],
  collectionId: string,
  cards: readonly FlashcardCard[],
  included: boolean
): FlashcardCollection[] {
  const nextCards = resolvedCards(cards);

  if (nextCards.length === 0) {
    return collections;
  }

  const ids = new Set(nextCards.map((card) => card.id));
  let changed = false;
  const next = collections.map((collection) => {
    if (collection.id !== collectionId) {
      return collection;
    }

    if (!included) {
      const remaining = collection.cards.filter((item) => !ids.has(item.id));

      if (remaining.length === collection.cards.length) {
        return collection;
      }

      changed = true;

      return {
        ...collection,
        cards: remaining
      };
    }

    const present = new Set(collection.cards.map((item) => item.id));
    const incoming = new Map(nextCards.map((card) => [card.id, card]));
    let cardsChanged = false;
    const merged = collection.cards.map((item) => {
      const nextCard = incoming.get(item.id);

      if (!nextCard || (nextCard.text === item.text && nextCard.meaning === item.meaning)) {
        return item;
      }

      cardsChanged = true;

      return nextCard;
    });
    const missing = nextCards.filter((card) => !present.has(card.id));

    if (!cardsChanged && missing.length === 0) {
      return collection;
    }

    changed = true;

    return {
      ...collection,
      cards: [...merged, ...missing]
    };
  });

  return changed ? next : collections;
}

export function createCollection(
  collections: FlashcardCollection[],
  name: string,
  options: {
    id: string;
    cardId?: string;
    cardType?: FlashcardCardType;
    cards?: readonly FlashcardCard[];
  }
): FlashcardCollection[] {
  const trimmed = collectionName(name);
  const id = options.id.trim();

  if (!trimmed || !id || collections.some((collection) => collection.id === id)) {
    return collections;
  }

  const single = options.cardId ? flashcardCard(options.cardId, options.cardType) : null;
  const cards = resolvedCards([...(single ? [single] : []), ...(options.cards ?? [])]);

  return [
    {
      id,
      name: trimmed,
      cards
    },
    ...collections
  ];
}

export function renameCollection(
  collections: FlashcardCollection[],
  collectionId: string,
  name: string
): FlashcardCollection[] {
  const trimmed = collectionName(name);

  if (!trimmed || isDefaultCollectionId(collectionId)) {
    return collections;
  }

  return collections.map((collection) =>
    collection.id === collectionId
      ? {
          ...collection,
          name: trimmed
        }
      : collection
  );
}

export function deleteCollection(
  collections: FlashcardCollection[],
  collectionId: string
): FlashcardCollection[] {
  if (isDefaultCollectionId(collectionId)) {
    return collections;
  }

  return collections.filter((collection) => collection.id !== collectionId);
}

export function sanitizeFlashcardStore(value: unknown): FlashcardStore {
  if (Array.isArray(value)) {
    return {
      overrides: sanitizeFlashcardCollections(value),
      hidden: []
    };
  }

  if (!value || typeof value !== 'object') {
    return EMPTY_FLASHCARD_STORE;
  }

  const record = value as Record<string, unknown>;
  const hidden = Array.isArray(record.hidden)
    ? [
        ...new Set(
          record.hidden.filter(
            (id): id is string => typeof id === 'string' && isDefaultCollectionId(id)
          )
        )
      ]
    : [];

  return {
    overrides: sanitizeFlashcardCollections(record.overrides),
    hidden
  };
}

function sameCardSet(left: readonly FlashcardCard[], right: readonly FlashcardCard[]) {
  if (left.length !== right.length) {
    return false;
  }

  const ids = new Set(left.map((card) => card.id));

  return right.every((card) => ids.has(card.id));
}

function isBuiltinName(name: string, builtin: DefaultCollection) {
  return name === builtin.name;
}

/** The empty `Untitled` shown while the learner has no collection: never saved. */
export function isEphemeralUntitled(collection: FlashcardCollection) {
  return (
    collection.id === UNTITLED_FLASHCARD_COLLECTION_ID &&
    collection.cards.length === 0 &&
    collection.name === UNTITLED_FLASHCARD_COLLECTION_NAME
  );
}

/** Custom collections for the save dialog, including the unsaved untitled one. */
export function customCollectionsForSave(store: FlashcardStore): FlashcardCollection[] {
  const custom = store.overrides.filter((collection) => !isDefaultCollectionId(collection.id));

  return custom.length > 0 ? custom : [untitledFlashcardCollection()];
}

/** Write custom collections back without touching built-in overrides. */
export function replaceCustomCollections(
  store: FlashcardStore,
  custom: readonly FlashcardCollection[]
): FlashcardStore {
  const builtins = store.overrides.filter((collection) => isDefaultCollectionId(collection.id));
  const persisted = custom.filter((collection) => !isEphemeralUntitled(collection));

  return {
    overrides: [...persisted, ...builtins],
    hidden: store.hidden
  };
}

/** Built-in collections, with the user's card edits and deletions applied. */
export function resolveCollections(
  store: FlashcardStore,
  defaults: readonly DefaultCollection[]
): FlashcardCollection[] {
  const overrides = new Map(store.overrides.map((collection) => [collection.id, collection]));
  const defaultIds = new Set(defaults.map((collection) => collection.id));
  const customOnly = store.overrides.filter((collection) => !defaultIds.has(collection.id));
  const custom = customOnly.length > 0 ? customOnly : [untitledFlashcardCollection()];
  const builtin = defaults.map((collection) => {
    const override = overrides.get(collection.id);

    if (!override) {
      return {
        id: collection.id,
        name: collection.name,
        cards: collection.cards
      };
    }

    return {
      id: collection.id,
      name: collection.name,
      cards: override.cards
    };
  });

  return [...custom, ...builtin];
}

/** Persist only what differs from the built-in collections. */
export function storeFromResolved(
  _previous: FlashcardStore,
  resolved: readonly FlashcardCollection[],
  defaults: readonly DefaultCollection[]
): FlashcardStore {
  const defaultsById = new Map(defaults.map((collection) => [collection.id, collection]));

  const overrides: FlashcardCollection[] = [];

  for (const collection of resolved) {
    const builtin = defaultsById.get(collection.id);

    if (!builtin) {
      if (!isEphemeralUntitled(collection)) {
        overrides.push(collection);
      }

      continue;
    }

    if (isBuiltinName(collection.name, builtin) && sameCardSet(collection.cards, builtin.cards)) {
      continue;
    }

    overrides.push({
      id: collection.id,
      name: isBuiltinName(collection.name, builtin) ? '' : collection.name,
      cards: collection.cards
    });
  }

  return {
    overrides,
    hidden: []
  };
}

function unionCards(primary: readonly FlashcardCard[], extra: readonly FlashcardCard[]) {
  const byId = new Map<string, FlashcardCard>();

  for (const card of extra) {
    byId.set(card.id, card);
  }

  for (const card of primary) {
    byId.set(card.id, card);
  }

  return [...byId.values()];
}

/**
 * Kept by a three-way merge: what both sides still hold, plus what either side
 * added since `base` (what both held at the last sync). Something one side
 * removed is gone, so a removal is never undone by the other side's copy.
 */
function keptSince(base: ReadonlySet<string>, inLocal: boolean, inRemote: boolean, id: string) {
  return (inLocal && inRemote) || (!base.has(id) && (inLocal || inRemote));
}

function mergeCardsSince(
  base: readonly FlashcardCard[],
  local: readonly FlashcardCard[],
  remote: readonly FlashcardCard[]
) {
  const baseIds = new Set(base.map((card) => card.id));
  const localIds = new Set(local.map((card) => card.id));
  const remoteIds = new Set(remote.map((card) => card.id));

  // This device's cards in its order, then the ones the other side added.
  const cards = [...local, ...remote.filter((card) => !localIds.has(card.id))];

  return cards.filter((card) =>
    keptSince(baseIds, localIds.has(card.id), remoteIds.has(card.id), card.id)
  );
}

/**
 * Combine this device's store with the account's when both changed since the
 * last sync, `base` being what both held then: a collection, card or hidden
 * built-in removed on one side stays removed (unless the other side changed
 * that collection since), anything added on either side is kept, and a name
 * changed on one side only takes that change. With no `base` (an older
 * browser) the two are joined. The device copy wins on name and card type.
 */
export function mergeFlashcardStores(
  local: FlashcardStore,
  drive: FlashcardStore,
  base?: FlashcardStore | null
): FlashcardStore {
  if (base) {
    return mergeFlashcardStoresSince(local, drive, base);
  }

  const driveById = new Map(drive.overrides.map((collection) => [collection.id, collection]));
  const seen = new Set<string>();
  const overrides: FlashcardCollection[] = [];

  for (const collection of local.overrides) {
    seen.add(collection.id);
    const remote = driveById.get(collection.id);

    if (!remote) {
      overrides.push(collection);
      continue;
    }

    overrides.push({
      id: collection.id,
      name: collection.name.trim() ? collection.name : remote.name,
      cards: unionCards(collection.cards, remote.cards)
    });
  }

  for (const collection of drive.overrides) {
    if (seen.has(collection.id)) {
      continue;
    }

    overrides.push(collection);
  }

  return sanitizeFlashcardStore({
    overrides,
    hidden: [...local.hidden, ...drive.hidden]
  });
}

function mergeFlashcardStoresSince(
  local: FlashcardStore,
  remote: FlashcardStore,
  base: FlashcardStore
): FlashcardStore {
  const baseById = new Map(base.overrides.map((collection) => [collection.id, collection]));
  const localById = new Map(local.overrides.map((collection) => [collection.id, collection]));
  const remoteById = new Map(remote.overrides.map((collection) => [collection.id, collection]));
  const ids = [...new Set([...localById.keys(), ...remoteById.keys()])];
  const overrides: FlashcardCollection[] = [];

  for (const id of ids) {
    const mine = localById.get(id);
    const theirs = remoteById.get(id);
    const before = baseById.get(id);

    if (mine && theirs) {
      const name =
        before && mine.name === before.name
          ? theirs.name
          : mine.name.trim()
            ? mine.name
            : theirs.name;
      overrides.push({
        id,
        name,
        cards: mergeCardsSince(before?.cards ?? [], mine.cards, theirs.cards)
      });
      continue;
    }

    const kept = mine ?? theirs;

    // Added on one side, or removed on the other but changed on this one since.
    if (kept && (!before || JSON.stringify(kept) !== JSON.stringify(before))) {
      overrides.push(kept);
    }
  }

  const baseHidden = new Set(base.hidden);
  const localHidden = new Set(local.hidden);
  const remoteHidden = new Set(remote.hidden);

  return sanitizeFlashcardStore({
    overrides,
    hidden: [...new Set([...local.hidden, ...remote.hidden])].filter((id) =>
      keptSince(baseHidden, localHidden.has(id), remoteHidden.has(id), id)
    )
  });
}
