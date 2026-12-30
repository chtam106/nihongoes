import { isRemovedCardId, MAX_CARD_ID_LENGTH } from '@/constants/flashcards/collections.ts';
import { storageKey } from '@/constants/site.ts';

/**
 * Spaced repetition (SRS) for flashcards: a small SM-2 variant with two
 * grades. "again" (not remembered) brings the card back tomorrow; "good"
 * (remembered) multiplies the gap by the card's ease: 3, 8, 20, 50... days.
 * A card can also be taken out of the schedule (`removeCard`).
 *
 * Dates are whole local days (`dayNumber`), not timestamps, so a card due
 * "tomorrow" turns due at local midnight whatever time it was reviewed.
 */

export const FLASHCARD_REVIEWS_KEY = storageKey('FLASHCARD_REVIEWS');

/** Day the "cards due today" prompt was last dismissed. */
export const REVIEW_PROMPT_DAY_KEY = storageKey('REVIEW_PROMPT_DAY');

export const REVIEW_GRADES = ['again', 'good'] as const;

export type ReviewGrade = (typeof REVIEW_GRADES)[number];

export type ReviewCard = {
  /** Day the card is next due. */
  due: number;
  /** Days between the last review and `due`. 0 after "again", until the card is remembered. */
  interval: number;
  /** SM-2 ease factor. */
  ease: number;
  /** Successful reviews in a row. */
  reps: number;
  /** Times the card was forgotten after it was learned. */
  lapses: number;
  /** Day of the last review. Merging keeps the copy reviewed most recently. */
  last: number;
  /**
   * The day the card was due before a daily pool moved it later. Raising or
   * removing that page's pool size puts it back there (`releasePools`).
   */
  planned?: number;
  /**
   * Not remembered: graded "again" (or missed in an older quiz), and not
   * remembered since. A card added to the list but never reviewed is not missed. `false`
   * marks a card added for a later day (a grammar card following its point),
   * so older stores' rule (due after the last review = missed) leaves it alone.
   */
  missed?: boolean;
  /**
   * Day the learner last graded it on a review page (Đã nhớ or Chưa nhớ). Older quiz
   * misses were not reviews, so they left this as it was.
   */
  graded?: number;
  /**
   * The day the learner pulled this missed card forward ("review now"). While it
   * is due that same day no pool moves it: the learner asked for it.
   */
  pulledOn?: number;
};

export type ReviewStore = {
  cards: Record<string, ReviewCard>;
  /** Day `newCount` counts for. */
  newDay: number;
  /** New cards started on `newDay`. */
  newCount: number;
};

export const EMPTY_REVIEW_STORE: ReviewStore = {
  cards: {},
  newDay: 0,
  newCount: 0
};

const START_EASE = 2.5;
/** Days before a card comes back the first time it is remembered: when new, or after "again". */
const FIRST_INTERVAL = 3;
/** Days before a card not remembered comes back. */
const AGAIN_INTERVAL = 1;
const MIN_EASE = 1.3;
const MAX_EASE = 3.5;
const MAX_INTERVAL = 3650;
const DAY_MS = 86_400_000;

/** Whole local days since 1970-01-01. */
export function dayNumber(date: Date = new Date()): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS);
}

function clampEase(ease: number) {
  return Math.min(MAX_EASE, Math.max(MIN_EASE, Math.round(ease * 100) / 100));
}

function clampInterval(interval: number) {
  return Math.min(MAX_INTERVAL, Math.max(0, Math.round(interval)));
}

/** Days until the next review for each grade, before the card is graded. */
export function nextInterval(card: ReviewCard | undefined, grade: ReviewGrade): number {
  if (grade === 'again') {
    return AGAIN_INTERVAL;
  }

  if (!card || card.interval === 0) {
    return FIRST_INTERVAL;
  }

  return clampInterval(Math.max(card.interval + 1, card.interval * card.ease));
}

export function gradeCard(
  card: ReviewCard | undefined,
  grade: ReviewGrade,
  today: number
): ReviewCard {
  const ease = card?.ease ?? START_EASE;

  if (grade === 'again') {
    const learned = card !== undefined && card.reps > 0;

    return {
      due: today + AGAIN_INTERVAL,
      interval: 0,
      ease: clampEase(learned ? ease - 0.2 : ease),
      reps: 0,
      lapses: (card?.lapses ?? 0) + (learned ? 1 : 0),
      last: today,
      missed: true
    };
  }

  const interval = nextInterval(card, grade);

  return {
    due: today + interval,
    interval,
    ease,
    reps: (card?.reps ?? 0) + 1,
    lapses: card?.lapses ?? 0,
    last: today
  };
}

/** Save a grade. A card graded for the first time counts toward today's new cards. */
export function applyGrade(
  store: ReviewStore,
  cardId: string,
  grade: ReviewGrade,
  today: number
): ReviewStore {
  const previous = store.cards[cardId];
  const isNew = previous === undefined;
  const newCount = isNew ? (store.newDay === today ? store.newCount : 0) + 1 : store.newCount;

  return {
    cards: {
      ...store.cards,
      [cardId]: {
        ...gradeCard(previous, grade, today),
        graded: today
      }
    },
    newDay: isNew ? today : store.newDay,
    newCount
  };
}

/**
 * Model legacy quiz miss scheduling for review-store tests. Unlike a review
 * grade it does not use up one of today's new cards.
 */
export function recordMiss(store: ReviewStore, cardId: string, today: number): ReviewStore {
  const previous = store.cards[cardId];

  // Already waiting to come back by tomorrow after a miss: nothing to change.
  if (previous && isMissed(previous) && previous.due <= today + 1) {
    return store;
  }

  const next = gradeCard(previous, 'again', today);

  // Not a review: the day it was last graded stays.
  if (previous?.graded !== undefined) {
    next.graded = previous.graded;
  }

  return {
    ...store,
    cards: {
      ...store.cards,
      [cardId]: next
    }
  };
}

/**
 * Take a card out of the review schedule ("no need to review"): it is no longer
 * due, and it counts as never reviewed again. Its collection keeps it.
 */
export function removeCard(store: ReviewStore, cardId: string): ReviewStore {
  if (!(cardId in store.cards)) {
    return store;
  }

  const cards = { ...store.cards };
  delete cards[cardId];

  return {
    ...store,
    cards
  };
}

/**
 * Put a card on the review list, due today (or on `due`, a later day). A card
 * already on the list keeps its schedule.
 */
export function addToReview(
  store: ReviewStore,
  cardId: string,
  today: number,
  due = today
): ReviewStore {
  if (cardId in store.cards) {
    return store;
  }

  const later = due > today;

  return {
    ...store,
    cards: {
      ...store.cards,
      [cardId]: {
        due: later ? due : today,
        interval: 0,
        ease: START_EASE,
        reps: 0,
        lapses: 0,
        last: today,
        ...(later ? { missed: false } : {})
      }
    }
  };
}

/** Put every card of a list on the review list. Cards already there keep their schedule. */
export function addAllToReview(
  store: ReviewStore,
  cardIds: readonly string[],
  today: number
): ReviewStore {
  return cardIds.reduce((next, cardId) => addToReview(next, cardId, today), store);
}

/** Take every card of a list off the review list. */
export function removeAllFromReview(store: ReviewStore, cardIds: readonly string[]): ReviewStore {
  return cardIds.reduce((next, cardId) => removeCard(next, cardId), store);
}

/** Put a card back the way it was before a grade, to undo it. `undefined` takes it off the list. */
export function restoreCard(
  store: ReviewStore,
  cardId: string,
  card: ReviewCard | undefined
): ReviewStore {
  if (card === undefined) {
    return removeCard(store, cardId);
  }

  return {
    ...store,
    cards: {
      ...store.cards,
      [cardId]: card
    }
  };
}

/**
 * The next day after today with cards due, and how many fall due that day.
 * `include` limits it to some cards (one review page's kind).
 */
export function nextReview(
  store: ReviewStore,
  today: number,
  include: (cardId: string) => boolean = () => true
): { day: number; count: number } | null {
  let day = Infinity;
  let count = 0;

  for (const [id, card] of Object.entries(store.cards)) {
    if (card.due <= today || card.due > day || !include(id)) {
      continue;
    }

    if (card.due < day) {
      day = card.due;
      count = 0;
    }

    count += 1;
  }

  return count > 0
    ? {
        day,
        count
      }
    : null;
}

/**
 * Cards per day from today on, earliest first. Cards due today or earlier count
 * as today, and so do the cards already graded today (they moved to a later day, but were
 * part of today's round). `include` limits it to some cards (one review page's kind).
 */
export function reviewSchedule(
  store: ReviewStore,
  today: number,
  include: (cardId: string) => boolean = () => true
): { day: number; count: number }[] {
  const counts = new Map<number, number>();

  for (const [id, card] of Object.entries(store.cards)) {
    if (include(id)) {
      const day = Math.max(card.due, today);

      counts.set(day, (counts.get(day) ?? 0) + 1);

      // A card graded today has moved on, but it was part of today's round: keep it in today's count.
      if (day > today && wasGradedOn(card, today)) {
        counts.set(today, (counts.get(today) ?? 0) + 1);
      }
    }
  }

  return [...counts.entries()]
    .sort(([a], [b]) => a - b)
    .map(([day, count]) => ({
      day,
      count
    }));
}

/** Not remembered yet: graded "again" (or missed in a quiz) and not remembered since. */
export function isMissed(card: ReviewCard) {
  return card.missed === true;
}

/**
 * The cards on the list split by where they stand: remembered (last grade Đã nhớ),
 * missed (graded Chưa nhớ or missed in a quiz, not remembered since) and not reviewed
 * yet (added, never graded). The three add up to the cards `include` keeps.
 */
export function reviewListBreakdown(
  store: ReviewStore,
  include: (cardId: string) => boolean = () => true
): { remembered: number; missed: number; notReviewed: number } {
  let remembered = 0;
  let missed = 0;
  let notReviewed = 0;

  for (const [id, card] of Object.entries(store.cards)) {
    if (!include(id)) {
      continue;
    }

    if (isMissed(card)) {
      missed += 1;
    } else if (card.interval > 0 || card.graded !== undefined) {
      // A Đã nhớ grade always leaves an interval of at least FIRST_INTERVAL days.
      remembered += 1;
    } else {
      notReviewed += 1;
    }
  }

  return {
    remembered,
    missed,
    notReviewed
  };
}

/** Ids of the cards graded on `day` on a review page: Đã nhớ or Chưa nhớ, not quiz misses. */
export function reviewedCardIdsOn(store: ReviewStore, day: number): string[] {
  return Object.entries(store.cards)
    .filter(([, card]) => wasGradedOn(card, day))
    .map(([id]) => id);
}

/**
 * Ids of the not-remembered cards that fall due on `day`. Cards remembered
 * earlier keep their own day and are left out.
 */
export function missedCardIdsDueOn(store: ReviewStore, day: number): string[] {
  return Object.entries(store.cards)
    .filter(([, card]) => card.due === day && isMissed(card))
    .map(([id]) => id);
}

/**
 * Review not-remembered cards early: move each listed one that is due later to
 * today. A remembered card keeps its day, so its spacing is not cut short.
 */
export function reviewEarly(
  store: ReviewStore,
  cardIds: readonly string[],
  today: number
): ReviewStore {
  const cards = { ...store.cards };
  let changed = false;

  for (const id of cardIds) {
    const card = cards[id];

    if (card && card.due > today && isMissed(card)) {
      // Asked for now: no longer a day a pool moved it from, and no pool moves it back.
      const next: ReviewCard = {
        ...card,
        due: today,
        pulledOn: today
      };
      delete next.planned;
      cards[id] = next;
      changed = true;
    }
  }

  return changed
    ? {
        ...store,
        cards
      }
    : store;
}

export function isDue(card: ReviewCard | undefined, today: number) {
  return card !== undefined && card.due <= today;
}

/**
 * Due cards worth a daily reminder: due today or earlier and on the list since
 * before today. A card the learner put on the list today needs no prompt, so
 * adding one does not pop the reminder over the page they are on.
 */
export function promptDueCardIds(store: ReviewStore, today: number): string[] {
  return Object.entries(store.cards)
    .filter(([, card]) => isDue(card, today) && card.last < today)
    .map(([id]) => id);
}

/** Ids of every reviewed card that is due today. */
export function dueCardIds(store: ReviewStore, today: number): string[] {
  return Object.entries(store.cards)
    .filter(([, card]) => isDue(card, today))
    .sort(([, left], [, right]) => left.due - right.due)
    .map(([id]) => id);
}

function isWholeNumber(value: unknown, min: number): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= min;
}

export function sanitizeReviewCard(value: unknown): ReviewCard | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const card = value as Record<string, unknown>;

  if (
    !isWholeNumber(card.due, 0) ||
    !isWholeNumber(card.interval, 0) ||
    typeof card.ease !== 'number' ||
    !Number.isFinite(card.ease) ||
    !isWholeNumber(card.reps, 0) ||
    !isWholeNumber(card.lapses, 0) ||
    !isWholeNumber(card.last, 0)
  ) {
    return null;
  }

  // An early build marked "no need to review" cards as `suspended`: they are
  // out of the schedule now, as removeCard would leave them.
  if (card.suspended === true) {
    return null;
  }

  // A damaged day far ahead would hide the card for good.
  const due = Math.min(card.due, dayNumber() + MAX_INTERVAL);

  return {
    due,
    interval: Math.min(card.interval, MAX_INTERVAL),
    ease: clampEase(card.ease),
    reps: card.reps,
    lapses: card.lapses,
    last: card.last,
    ...(isWholeNumber(card.planned, 0) && card.planned < due ? { planned: card.planned } : {}),
    // Stores from before `missed` was saved: a card graded "again" came back a day
    // or more after its last review; a card only added is due the day it was added.
    ...(card.missed === false ? { missed: false } : {}),
    ...(card.missed === true ||
    (card.missed === undefined &&
      card.interval === 0 &&
      (isWholeNumber(card.planned, 0) ? card.planned : due) > card.last)
      ? { missed: true as const }
      : {}),
    ...(card.pulledOn === card.due ? { pulledOn: card.due } : {}),
    ...(isWholeNumber(card.graded, 0) ? { graded: card.graded } : {})
  };
}

export function sanitizeReviewStore(value: unknown): ReviewStore {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return EMPTY_REVIEW_STORE;
  }

  const record = value as Record<string, unknown>;
  const cards: Record<string, ReviewCard> = {};

  if (record.cards && typeof record.cards === 'object' && !Array.isArray(record.cards)) {
    for (const [id, raw] of Object.entries(record.cards)) {
      const card = sanitizeReviewCard(raw);

      if (card && id.length > 0 && id.length <= MAX_CARD_ID_LENGTH && !isRemovedCardId(id)) {
        cards[id] = card;
      }
    }
  }

  return {
    cards,
    newDay: isWholeNumber(record.newDay, 0) ? record.newDay : 0,
    newCount: isWholeNumber(record.newCount, 0) ? record.newCount : 0
  };
}

export function newerCard(left: ReviewCard, right: ReviewCard) {
  if (left.last !== right.last) {
    return left.last > right.last ? left : right;
  }

  return left.reps + left.lapses >= right.reps + right.lapses ? left : right;
}

/** Merge two devices: per card, keep the copy reviewed most recently. */
export function mergeReviewStores(local: ReviewStore, remote: ReviewStore): ReviewStore {
  const cards: Record<string, ReviewCard> = { ...remote.cards };

  for (const [id, card] of Object.entries(local.cards)) {
    const other = cards[id];
    cards[id] = other ? newerCard(card, other) : card;
  }

  const newDay = Math.max(local.newDay, remote.newDay);
  const newCount = Math.max(
    local.newDay === newDay ? local.newCount : 0,
    remote.newDay === newDay ? remote.newCount : 0
  );

  return {
    cards,
    newDay,
    newCount
  };
}

/**
 * How many cards each review page schedules per day (its daily pool), per
 * review page: `{ vocab: 100 }`. A page left out has no limit.
 */
export const REVIEW_POOL_SIZE_KEY = storageKey('REVIEW_POOL_SIZE');

/** The pool size slider steps by this many cards. No stored size means no limit, the default. */
export const REVIEW_POOL_SIZE_STEP = 50;

export type ReviewPoolSizes = Record<string, number>;

export function sanitizeReviewPoolSizes(value: unknown): ReviewPoolSizes {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(value).filter(
      ([, size]) =>
        typeof size === 'number' &&
        Number.isInteger(size) &&
        size > 0 &&
        size % REVIEW_POOL_SIZE_STEP === 0
    )
  ) as ReviewPoolSizes;
}

/** FNV-1a: a stable shuffle key, so packing gives the same order on every read. */
function shuffleKey(cardId: string) {
  let hash = 0x811c9dc5;

  for (let index = 0; index < cardId.length; index += 1) {
    hash ^= cardId.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }

  return hash >>> 0;
}

type Entry = [string, ReviewCard];

function byShuffleKey([left]: Entry, [right]: Entry) {
  return shuffleKey(left) - shuffleKey(right);
}

/**
 * Who keeps a place in a full day: cards not remembered yet first (the latest
 * miss first, so a card just graded "again" gets the earliest pool), then
 * remembered cards scheduled longest ago. A remembered card can wait a day or
 * two without harm; a missed one should come back soon.
 */
function byPoolPriority(left: Entry, right: Entry) {
  const leftMissed = isMissed(left[1]);
  const rightMissed = isMissed(right[1]);

  if (leftMissed !== rightMissed) {
    return leftMissed ? -1 : 1;
  }

  const byLast = leftMissed ? right[1].last - left[1].last : left[1].last - right[1].last;

  return byLast || byShuffleKey(left, right);
}

/** Put on the list for a later day and never graded since (see `packPools`). */
function isWaitingNewCard(card: ReviewCard, today: number) {
  return (
    card.missed === false &&
    card.graded === undefined &&
    card.reps === 0 &&
    card.planned === undefined &&
    card.due > today
  );
}

/** Graded on `day` on a review page (Đã nhớ or Chưa nhớ); a quiz miss does not count. */
function wasGradedOn(card: ReviewCard, day: number) {
  return card.graded === day;
}

/**
 * Daily pools: each review page (`groupOf`) gets at most `poolSizeOf(page)`
 * cards per day. A card keeps its day while that day has room; the overflow and every
 * overdue card move to the next day with room. Each day takes, in order: missed cards
 * (its own and those carried over, the latest miss first), then its own remembered
 * cards (scheduled longest ago first), then the remembered cards carried over (overdue
 * ones in a stable random order, so they mix across lessons). Cards only ever move
 * later, never earlier. Cards graded today and missed cards pulled forward today
 * (`pulledOn`) use up part of today's pool, so changing the size after a finished
 * round adds nothing today; a pulled card itself always stays today. A page with
 * size 0 (no limit) puts every card a pool moved back on its own day, so a limit set
 * on another device (synced through the account) does not hold here.
 */
export function packPools(
  store: ReviewStore,
  today: number,
  poolSizeOf: (group: string) => number,
  groupOf: (cardId: string) => string
): ReviewStore {
  const groups = new Map<
    string,
    { overdue: Entry[]; days: Map<number, Entry[]>; usedToday: number }
  >();
  let cards: Record<string, ReviewCard> | null = null;

  for (const [id, saved] of Object.entries(store.cards)) {
    const group = groupOf(id);
    let card = saved;

    // An earlier build added grammar cards for a later day (`missed: false`, never
    // graded): a card not reviewed yet is due today, like any card put on the list.
    // It keeps `missed: false`, so the legacy rule (due after `last`) leaves it alone.
    if (isWaitingNewCard(card, today)) {
      card = {
        ...card,
        due: today
      };
      cards ??= { ...store.cards };
      cards[id] = card;
    }

    const entry: Entry = [id, card];

    if (poolSizeOf(group) <= 0) {
      if (card.planned !== undefined) {
        const next: ReviewCard = {
          ...card,
          due: card.planned
        };
        delete next.planned;
        cards ??= { ...store.cards };
        cards[id] = next;
      }

      continue;
    }

    let bucket = groups.get(group);

    if (!bucket) {
      bucket = {
        overdue: [],
        days: new Map(),
        usedToday: 0
      };
      groups.set(group, bucket);
    }

    // Pulled forward today on request: it stays, and takes a place in today's pool.
    if (card.pulledOn === today && card.due === today) {
      bucket.usedToday += 1;
      continue;
    }

    if (wasGradedOn(card, today)) {
      bucket.usedToday += 1;
    }

    if (card.due < today) {
      bucket.overdue.push(entry);
    } else {
      const day = bucket.days.get(card.due) ?? [];
      day.push(entry);
      bucket.days.set(card.due, day);
    }
  }

  for (const [group, { overdue, days, usedToday }] of groups) {
    const poolSize = poolSizeOf(group);
    const lastDay = Math.max(today, ...days.keys());
    let carry = overdue.sort(byShuffleKey);

    for (let day = today; day <= lastDay || carry.length > 0; day += 1) {
      const own = days.get(day) ?? [];
      const queue = [
        ...[...own, ...carry].filter(([, card]) => isMissed(card)).sort(byPoolPriority),
        ...own.filter(([, card]) => !isMissed(card)).sort(byPoolPriority),
        ...carry.filter(([, card]) => !isMissed(card))
      ];
      const room = day === today ? Math.max(0, poolSize - usedToday) : poolSize;

      for (const [id, card] of queue.slice(0, room)) {
        if (card.due !== day) {
          // Remember the first day it was due, so a larger pool can put it back.
          const next: ReviewCard = {
            ...card,
            due: day,
            planned: card.planned ?? card.due
          };
          delete next.pulledOn;
          cards ??= { ...store.cards };
          cards[id] = next;
        }
      }

      carry = queue.slice(room);
    }
  }

  return cards
    ? {
        ...store,
        cards
      }
    : store;
}

/**
 * A review page's pool size went up or off: put every card a pool moved back
 * on the day it was due before (today if that day has passed), so the new
 * size packs them again from there. Cards graded since keep their new day.
 */
export function releasePools(
  store: ReviewStore,
  group: string,
  groupOf: (cardId: string) => string
): ReviewStore {
  let cards: Record<string, ReviewCard> | null = null;

  for (const [id, card] of Object.entries(store.cards)) {
    if (card.planned === undefined || groupOf(id) !== group) {
      continue;
    }

    const next: ReviewCard = {
      ...card,
      due: card.planned
    };
    delete next.planned;
    cards ??= { ...store.cards };
    cards[id] = next;
  }

  return cards
    ? {
        ...store,
        cards
      }
    : store;
}

/** Grammar card ids this browser has already offered for points on the review list. */
export const GRAMMAR_CARDS_KNOWN_KEY = storageKey('GRAMMAR_CARDS_KNOWN');

/**
 * Cards written later for a grammar point that is already on the review list:
 * every card of such a point that is neither on the list nor `known` (offered
 * before, so a card the learner took off stays off). Each is a new card, due
 * `today` like any card put on the list. `known` comes back with every card of
 * those points, to store for the next check.
 */
export function newGrammarSiblings(
  store: ReviewStore,
  idsByPoint: readonly (readonly string[])[],
  known: ReadonlySet<string>,
  today: number
): { add: { id: string; due: number }[]; known: string[] } {
  const add: { id: string; due: number }[] = [];
  const nextKnown = new Set(known);

  for (const ids of idsByPoint) {
    if (!ids.some((id) => id in store.cards)) {
      continue;
    }

    for (const id of ids) {
      if (!(id in store.cards) && !known.has(id)) {
        add.push({
          id,
          due: today
        });
      }

      nextKnown.add(id);
    }
  }

  return {
    add,
    known: [...nextKnown]
  };
}
