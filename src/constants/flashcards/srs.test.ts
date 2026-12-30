import { describe, expect, it } from 'vitest';
import {
  addAllToReview,
  addToReview,
  applyGrade,
  dayNumber,
  sanitizeReviewCard,
  dueCardIds,
  EMPTY_REVIEW_STORE,
  gradeCard,
  mergeReviewStores,
  recordMiss,
  removeAllFromReview,
  removeCard,
  nextInterval,
  nextReview,
  packPools,
  releasePools,
  sanitizeReviewPoolSizes,
  promptDueCardIds,
  restoreCard,
  missedCardIdsDueOn,
  newGrammarSiblings,
  reviewEarly,
  reviewedCardIdsOn,
  reviewListBreakdown,
  reviewSchedule,
  sanitizeReviewStore,
  type ReviewCard,
  type ReviewStore
} from '@/constants/flashcards/srs.ts';

const TODAY = 20_000;

function card(overrides: Partial<ReviewCard> = {}): ReviewCard {
  return {
    due: TODAY,
    interval: 10,
    ease: 2.5,
    reps: 3,
    lapses: 0,
    last: TODAY - 10,
    ...overrides
  };
}

describe('promptDueCardIds', () => {
  it('lists due cards that were on the list before today', () => {
    const store: ReviewStore = {
      cards: {
        overdue: card({
          due: TODAY - 2,
          last: TODAY - 10
        }),
        missedYesterday: card({
          due: TODAY,
          last: TODAY - 1
        }),
        addedToday: card({
          due: TODAY,
          last: TODAY
        }),
        later: card({
          due: TODAY + 3,
          last: TODAY - 1
        })
      },
      newDay: 0,
      newCount: 0
    };

    expect(promptDueCardIds(store, TODAY).sort()).toEqual(['missedYesterday', 'overdue']);
  });

  it('ignores a card just added to the list', () => {
    const store = addToReview(EMPTY_REVIEW_STORE, '1:0', TODAY);

    expect(dueCardIds(store, TODAY)).toEqual(['1:0']);
    expect(promptDueCardIds(store, TODAY)).toEqual([]);
  });
});

describe('dayNumber', () => {
  it('counts local calendar days, ignoring the time of day', () => {
    const morning = new Date(2026, 10, 27, 0, 5);
    const night = new Date(2026, 10, 27, 23, 55);
    const next = new Date(2026, 10, 28, 0, 1);

    expect(dayNumber(morning)).toBe(dayNumber(night));
    expect(dayNumber(next)).toBe(dayNumber(night) + 1);
  });
});

describe('gradeCard', () => {
  it('schedules a new card', () => {
    expect(gradeCard(undefined, 'again', TODAY)).toMatchObject({
      due: TODAY + 1,
      interval: 0,
      reps: 0
    });
    expect(gradeCard(undefined, 'good', TODAY)).toMatchObject({
      due: TODAY + 3,
      reps: 1
    });
  });

  it('spaces a remembered card out: 3, 8, 20, 50 days', () => {
    let current: ReviewCard | undefined;
    const intervals: number[] = [];

    for (let index = 0; index < 4; index += 1) {
      current = gradeCard(current, 'good', TODAY);
      intervals.push(current.interval);
    }

    expect(intervals).toEqual([3, 8, 20, 50]);
  });

  it('brings a forgotten card back tomorrow and lowers its ease', () => {
    const forgotten = gradeCard(card(), 'again', TODAY);

    expect(forgotten).toMatchObject({
      due: TODAY + 1,
      interval: 0,
      ease: 2.3,
      reps: 0,
      lapses: 1
    });
    expect(gradeCard(forgotten, 'good', TODAY)).toMatchObject({
      due: TODAY + 3,
      interval: 3
    });
  });

  it('never lets the ease drop below 1.3', () => {
    let current = card({ ease: 1.35 });

    for (let index = 0; index < 5; index += 1) {
      current = gradeCard(gradeCard(current, 'good', TODAY), 'again', TODAY);
    }

    expect(current.ease).toBe(1.3);
  });

  it('waits 3 days whether a card is remembered on first sight or after Not yet', () => {
    const missed = gradeCard(undefined, 'again', TODAY);

    expect(gradeCard(missed, 'good', TODAY)).toMatchObject({
      due: TODAY + 3,
      interval: 3
    });
  });

  it('always moves a remembered card at least one day further out', () => {
    expect(
      nextInterval(
        card({
          interval: 2,
          ease: 1.3
        }),
        'good'
      )
    ).toBe(3);
  });
});

describe('applyGrade', () => {
  it('counts only first-time grades toward today’s new cards', () => {
    let store = applyGrade(EMPTY_REVIEW_STORE, 'a', 'good', TODAY);
    store = applyGrade(store, 'b', 'again', TODAY);
    store = applyGrade(store, 'b', 'good', TODAY);

    expect(store.newCount).toBe(2);
  });

  it('restarts the new-card count on a new day', () => {
    const yesterday: ReviewStore = {
      cards: {},
      newDay: TODAY - 1,
      newCount: 7
    };

    expect(applyGrade(yesterday, 'a', 'good', TODAY)).toMatchObject({
      newDay: TODAY,
      newCount: 1
    });
  });
});

describe('dueCardIds', () => {
  it('lists every due card, most overdue first', () => {
    const store: ReviewStore = {
      cards: {
        later: card({ due: TODAY + 3 }),
        due: card({ due: TODAY }),
        overdue: card({ due: TODAY - 5 })
      },
      newDay: 0,
      newCount: 0
    };

    expect(dueCardIds(store, TODAY)).toEqual(['overdue', 'due']);
  });
});

describe('addToReview', () => {
  it('puts a card on the review list, due today', () => {
    const next = addToReview(EMPTY_REVIEW_STORE, 'a', TODAY);

    expect(next.cards.a).toEqual({
      due: TODAY,
      interval: 0,
      ease: 2.5,
      reps: 0,
      lapses: 0,
      last: TODAY
    });
    expect(dueCardIds(next, TODAY)).toEqual(['a']);
    expect(nextInterval(next.cards.a, 'good')).toBe(3);
  });

  it('keeps the schedule of a card already on the list', () => {
    const store: ReviewStore = {
      cards: { a: card({ due: TODAY + 8 }) },
      newDay: 0,
      newCount: 0
    };

    expect(addToReview(store, 'a', TODAY)).toBe(store);
  });
});

describe('sanitizeReviewStore', () => {
  it('drops malformed cards and fields', () => {
    expect(
      sanitizeReviewStore({
        cards: {
          ok: card(),
          bad: { due: 'x' },
          '': card()
        },
        newDay: -1,
        newCount: 2.5
      })
    ).toEqual({
      cards: { ok: card() },
      newDay: 0,
      newCount: 0
    });
    expect(sanitizeReviewStore(null)).toEqual(EMPTY_REVIEW_STORE);
    expect(sanitizeReviewStore([])).toEqual(EMPTY_REVIEW_STORE);
  });
});

describe('mergeReviewStores', () => {
  it('keeps the most recently reviewed copy of each card', () => {
    const local: ReviewStore = {
      cards: {
        a: card({
          last: TODAY,
          due: TODAY + 20
        }),
        b: card({ last: TODAY - 5 })
      },
      newDay: TODAY,
      newCount: 3
    };
    const remote: ReviewStore = {
      cards: {
        a: card({ last: TODAY - 2 }),
        b: card({
          last: TODAY - 1,
          due: TODAY + 9
        }),
        c: card()
      },
      newDay: TODAY,
      newCount: 5
    };
    const merged = mergeReviewStores(local, remote);

    expect(merged.cards.a.due).toBe(TODAY + 20);
    expect(merged.cards.b.due).toBe(TODAY + 9);
    expect(merged.cards.c).toEqual(card());
    expect(merged).toMatchObject({
      newDay: TODAY,
      newCount: 5
    });
  });

  it('ignores a new-card count from an older day', () => {
    const merged = mergeReviewStores(
      {
        cards: {},
        newDay: TODAY - 1,
        newCount: 9
      },
      {
        cards: {},
        newDay: TODAY,
        newCount: 2
      }
    );

    expect(merged).toMatchObject({
      newDay: TODAY,
      newCount: 2
    });
  });
});

describe('removeCard', () => {
  it('takes a card out of the schedule and leaves the rest', () => {
    const store: ReviewStore = {
      cards: {
        a: card({ due: TODAY - 1 }),
        b: card({ due: TODAY })
      },
      newDay: TODAY,
      newCount: 2
    };
    const next = removeCard(store, 'a');

    expect(next.cards).toEqual({ b: card({ due: TODAY }) });
    expect(dueCardIds(next, TODAY)).toEqual(['b']);
    expect(next).toMatchObject({
      newDay: TODAY,
      newCount: 2
    });
    expect(removeCard(next, 'missing')).toBe(next);
  });

  it('drops cards an older build marked "no need to review"', () => {
    const stored = {
      cards: {
        a: {
          ...card(),
          suspended: true
        },
        b: card()
      }
    };

    expect(sanitizeReviewStore(stored).cards).toEqual({ b: card() });
  });
});

describe('recordMiss', () => {
  it('brings a missed card back tomorrow without using a new-card slot', () => {
    const store: ReviewStore = {
      cards: {},
      newDay: TODAY,
      newCount: 3
    };
    const next = recordMiss(store, 'a', TODAY);

    expect(next.cards.a).toMatchObject({
      due: TODAY + 1,
      interval: 0
    });
    expect(next).toMatchObject({
      newDay: TODAY,
      newCount: 3
    });
  });

  it('resets a learned card and counts the lapse', () => {
    const next = recordMiss(
      {
        cards: { a: card({ due: TODAY + 30 }) },
        newDay: 0,
        newCount: 0
      },
      'a',
      TODAY
    );

    expect(next.cards.a).toMatchObject({
      due: TODAY + 1,
      interval: 0,
      lapses: 1
    });
  });

  it('changes nothing for a card already coming back tomorrow', () => {
    const missed = recordMiss(EMPTY_REVIEW_STORE, 'a', TODAY);

    expect(recordMiss(missed, 'a', TODAY)).toBe(missed);
  });
});

describe('addAllToReview', () => {
  it('adds every card and keeps the ones already scheduled', () => {
    const store: ReviewStore = {
      cards: { b: card({ due: TODAY + 8 }) },
      newDay: 0,
      newCount: 0
    };
    const next = addAllToReview(store, ['a', 'b', 'c'], TODAY);

    expect(Object.keys(next.cards).sort()).toEqual(['a', 'b', 'c']);
    expect(next.cards.b).toEqual(card({ due: TODAY + 8 }));
    expect(dueCardIds(next, TODAY).sort()).toEqual(['a', 'c']);
  });
});

describe('restoreCard', () => {
  it('undoes a grade, or takes a card back off the list', () => {
    const before = card({ due: TODAY });
    const graded = applyGrade(
      {
        cards: { a: before },
        newDay: 0,
        newCount: 0
      },
      'a',
      'good',
      TODAY
    );

    expect(restoreCard(graded, 'a', before).cards.a).toEqual(before);
    expect(restoreCard(graded, 'a', undefined).cards).toEqual({});
  });
});

describe('nextReview', () => {
  it('finds the next day with cards due and counts them', () => {
    const store: ReviewStore = {
      cards: {
        today: card({ due: TODAY }),
        soon1: card({ due: TODAY + 2 }),
        soon2: card({ due: TODAY + 2 }),
        later: card({ due: TODAY + 9 })
      },
      newDay: 0,
      newCount: 0
    };

    expect(nextReview(store, TODAY)).toEqual({
      day: TODAY + 2,
      count: 2
    });
    expect(
      nextReview(
        {
          cards: {},
          newDay: 0,
          newCount: 0
        },
        TODAY
      )
    ).toBeNull();
    expect(nextReview(store, TODAY, (id) => id === 'later')).toEqual({
      day: TODAY + 9,
      count: 1
    });
  });
});

describe('reviewSchedule', () => {
  it('counts cards per day, folds overdue cards into today, and filters', () => {
    const store: ReviewStore = {
      cards: {
        overdue: card({ due: TODAY - 4 }),
        today: card({ due: TODAY }),
        later2: card({ due: TODAY + 9 }),
        later1: card({ due: TODAY + 2 }),
        later3: card({ due: TODAY + 2 })
      },
      newDay: 0,
      newCount: 0
    };

    expect(reviewSchedule(store, TODAY)).toEqual([
      {
        day: TODAY,
        count: 2
      },
      {
        day: TODAY + 2,
        count: 2
      },
      {
        day: TODAY + 9,
        count: 1
      }
    ]);
    expect(reviewSchedule(store, TODAY, (id) => id === 'later2')).toEqual([
      {
        day: TODAY + 9,
        count: 1
      }
    ]);
    expect(reviewSchedule(EMPTY_REVIEW_STORE, TODAY)).toEqual([]);
  });

  it('keeps cards graded today in today, next to the day they moved to', () => {
    let store = addAllToReview(EMPTY_REVIEW_STORE, ['left', 'done'], TODAY);

    store = applyGrade(store, 'done', 'good', TODAY);

    const days = reviewSchedule(store, TODAY);

    expect(days[0]).toEqual({
      day: TODAY,
      count: 2
    });
    expect(days.at(-1)?.count).toBe(1);
  });
});

describe('removeAllFromReview', () => {
  it('takes every listed card off and leaves the others', () => {
    const store: ReviewStore = {
      cards: {
        a: card(),
        b: card(),
        c: card()
      },
      newDay: 0,
      newCount: 0
    };

    expect(Object.keys(removeAllFromReview(store, ['a', 'c', 'missing']).cards)).toEqual(['b']);
  });
});

describe('reviewedCardIdsOn', () => {
  it('counts cards graded on a review page today, not quiz misses or cards only added', () => {
    let store = addToReview(EMPTY_REVIEW_STORE, 'added', TODAY);

    store = applyGrade(store, 'good', 'good', TODAY);
    store = applyGrade(store, 'again', 'again', TODAY);
    store = recordMiss(store, 'quiz', TODAY);
    store = applyGrade(store, 'yesterday', 'good', TODAY - 1);

    expect(reviewedCardIdsOn(store, TODAY).sort()).toEqual(['again', 'good']);
    // A quiz miss after a grade keeps the card counted.
    expect(reviewedCardIdsOn(recordMiss(store, 'good', TODAY), TODAY)).toContain('good');
  });
});

describe('reviewListBreakdown', () => {
  it('splits the list into remembered, missed and not reviewed yet', () => {
    let store = addAllToReview(EMPTY_REVIEW_STORE, ['new-1', 'new-2', 'good', 'again'], TODAY);

    store = applyGrade(store, 'good', 'good', TODAY);
    store = applyGrade(store, 'again', 'again', TODAY);
    // A quiz miss on a card never graded counts as missed.
    store = recordMiss(store, 'quiz', TODAY);
    // Remembered after an earlier miss.
    store = applyGrade(store, 'back', 'again', TODAY - 2);
    store = applyGrade(store, 'back', 'good', TODAY - 1);

    const counts = reviewListBreakdown(store);

    expect(counts).toEqual({
      remembered: 2,
      missed: 2,
      notReviewed: 2
    });
    expect(counts.remembered + counts.missed + counts.notReviewed).toBe(
      Object.keys(store.cards).length
    );
  });

  it('counts only the cards the filter keeps', () => {
    let store = addAllToReview(EMPTY_REVIEW_STORE, ['kanji:a', 'kanji:b', '1:0'], TODAY);

    store = applyGrade(store, 'kanji:a', 'good', TODAY);
    store = applyGrade(store, '1:0', 'again', TODAY);

    expect(reviewListBreakdown(store, (id) => id.startsWith('kanji:'))).toEqual({
      remembered: 1,
      missed: 0,
      notReviewed: 1
    });
  });

  it('reads older cards with no grade day by their interval', () => {
    const store: ReviewStore = {
      ...EMPTY_REVIEW_STORE,
      cards: {
        old: card(),
        added: card({
          interval: 0,
          reps: 0,
          last: TODAY
        })
      }
    };

    expect(reviewListBreakdown(store)).toEqual({
      remembered: 1,
      missed: 0,
      notReviewed: 1
    });
  });
});

describe('reviewEarly', () => {
  const store: ReviewStore = {
    cards: {
      today: card({ due: TODAY }),
      remembered: card({
        due: TODAY + 1,
        interval: 3
      }),
      tomorrow1: card({
        due: TODAY + 1,
        interval: 0,
        missed: true
      }),
      tomorrow2: card({
        due: TODAY + 1,
        interval: 0,
        missed: true
      }),
      // Added to the list, never reviewed: not missed.
      added: card({
        due: TODAY + 1,
        interval: 0,
        reps: 0,
        last: TODAY
      }),
      later: card({
        due: TODAY + 9,
        interval: 0,
        missed: true
      })
    },
    newDay: 0,
    newCount: 0
  };

  it('lists only the not-remembered cards due on a day', () => {
    expect(missedCardIdsDueOn(store, TODAY + 1).sort()).toEqual(['tomorrow1', 'tomorrow2']);
  });

  it('moves the listed missed cards to today and keeps the rest of their schedule', () => {
    const next = reviewEarly(store, ['tomorrow1', 'tomorrow2', 'remembered', 'missing'], TODAY);

    expect(dueCardIds(next, TODAY).sort()).toEqual(['today', 'tomorrow1', 'tomorrow2']);
    expect(next.cards.tomorrow1).toEqual({
      ...store.cards.tomorrow1,
      due: TODAY,
      pulledOn: TODAY
    });
    expect(next.cards.later).toBe(store.cards.later);
    expect(next.cards.remembered).toBe(store.cards.remembered);
    expect(reviewEarly(store, ['today'], TODAY)).toBe(store);
  });
});

describe('packPools', () => {
  const T = 1000;
  // A missed card; spread `remembered` over it for one remembered before.
  const card = (due: number, last = due - 1): ReviewCard => ({
    due,
    interval: 0,
    ease: 2.5,
    reps: 0,
    lapses: 0,
    last,
    missed: true
  });
  const remembered = { missed: undefined };
  const groupOf = (id: string) => (id.startsWith('kanji:') ? 'kanji' : 'vocab');
  const countByDay = (store: ReviewStore, prefix: string) => {
    const days: Record<number, number> = {};

    for (const [id, c] of Object.entries(store.cards)) {
      if (id.startsWith(prefix)) {
        days[c.due] = (days[c.due] ?? 0) + 1;
      }
    }

    return days;
  };

  it('spreads 500 overdue cards into pools around cards already scheduled', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 500; i += 1) {
      cards[`${(i % 25) + 1}:${i}`] = {
        ...card(T - 1 - (i % 3)),
        interval: 8,
        reps: 2,
        ...remembered
      };
    }

    for (let i = 0; i < 30; i += 1) {
      cards[`later1:${i}`] = card(T + 1, T - 3);
    }

    for (let i = 0; i < 20; i += 1) {
      cards[`later2:${i}`] = card(T + 2, T - 3);
    }

    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 100,
      groupOf
    );

    expect(countByDay(packed, '')).toEqual({
      [T]: 100,
      [T + 1]: 100,
      [T + 2]: 100,
      [T + 3]: 100,
      [T + 4]: 100,
      [T + 5]: 50
    });
    // Cards already scheduled keep their day.
    expect(packed.cards['later1:0'].due).toBe(T + 1);
    expect(packed.cards['later2:0'].due).toBe(T + 2);
    // Today's pool mixes lessons.
    const lessons = new Set(
      Object.entries(packed.cards)
        .filter(([, c]) => c.due === T)
        .map(([id]) => id.split(':')[0])
    );
    expect(lessons.size).toBeGreaterThan(10);
  });

  it('keeps a separate pool per review page', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 150; i += 1) {
      cards[`1:${i}`] = card(T);
      cards[`kanji:n5:${i}`] = card(T);
    }

    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 100,
      groupOf
    );

    expect(countByDay(packed, 'kanji:')).toEqual({
      [T]: 100,
      [T + 1]: 50
    });
    expect(countByDay(packed, '1:')).toEqual({
      [T]: 100,
      [T + 1]: 50
    });
  });

  it('gives a card just graded "again" a place in the earliest pool', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 100; i += 1) {
      cards[`1:${i}`] = {
        ...card(T + 1, T - 5),
        interval: 8,
        reps: 2,
        ...remembered
      };
    }

    cards['2:0'] = card(T + 1, T);

    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 100,
      groupOf
    );

    expect(packed.cards['2:0'].due).toBe(T + 1);
    expect(countByDay(packed, '1:')).toEqual({
      [T + 1]: 99,
      [T + 2]: 1
    });
  });

  it('pushes a card just remembered out of a full day, not the ones already there', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 100; i += 1) {
      cards[`1:${i}`] = {
        ...card(T + 3, T - 5),
        interval: 8,
        reps: 2,
        ...remembered
      };
    }

    cards['2:0'] = {
      ...card(T + 3, T),
      interval: 3,
      reps: 1,
      ...remembered
    };

    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 100,
      groupOf
    );

    expect(packed.cards['2:0'].due).toBe(T + 4);
    expect(packed.cards['1:0'].due).toBe(T + 3);
  });

  it('is stable and leaves a packed store unchanged', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 250; i += 1) {
      cards[`3:${i}`] = card(T - 1);
    }

    const once = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 100,
      groupOf
    );

    expect(
      packPools(
        {
          ...EMPTY_REVIEW_STORE,
          cards
        },
        T,
        () => 100,
        groupOf
      )
    ).toEqual(once);
    expect(packPools(once, T, () => 100, groupOf)).toBe(once);
  });

  it('packs only the pages that set a size', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 150; i += 1) {
      cards[`1:${i}`] = card(T);
      cards[`kanji:n5:${i}`] = card(T);
    }

    const sizes: Record<string, number> = { kanji: 50 };
    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      (group) => sizes[group] ?? 0,
      groupOf
    );

    expect(countByDay(packed, 'kanji:')).toEqual({
      [T]: 50,
      [T + 1]: 50,
      [T + 2]: 50
    });
    expect(countByDay(packed, '1:')).toEqual({ [T]: 150 });
  });

  it('keeps only sizes on a 50-card step, with no limit by default', () => {
    expect(
      sanitizeReviewPoolSizes({
        vocab: 100,
        kanji: 7,
        grammar: 0,
        radical: '50',
        'kana-h': 350
      })
    ).toEqual({
      vocab: 100,
      'kana-h': 350
    });
    expect(sanitizeReviewPoolSizes(null)).toEqual({});
  });

  it('puts cards back on their own day when the limit is turned off', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 500; i += 1) {
      cards[`${(i % 25) + 1}:${i}`] = card(T);
    }

    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 100,
      groupOf
    );
    const moved = Object.entries(packed.cards).find(([, c]) => c.due > T);

    expect(moved?.[1].planned).toBe(T);
    // Grade 3 cards of today's pool: they get a new day of their own.
    const todays = Object.keys(packed.cards).filter((id) => packed.cards[id].due === T);
    const graded = todays.slice(0, 3).reduce((next, id) => applyGrade(next, id, 'good', T), packed);

    expect(graded.cards[todays[0]].planned).toBeUndefined();

    const released = releasePools(graded, 'vocab', groupOf);

    expect(countByDay(released, '')).toEqual({
      [T]: 497,
      [T + 3]: 3
    });
    expect(Object.values(released.cards).some((c) => c.planned !== undefined)).toBe(false);
    // A larger limit packs them again from their own day; the 3 graded today use part of today.
    expect(
      countByDay(
        packPools(released, T, () => 200, groupOf),
        ''
      )
    ).toEqual({
      [T]: 197,
      [T + 1]: 200,
      [T + 2]: 100,
      [T + 3]: 3
    });
  });

  it('adds nothing today when the size changes after a finished round', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 500; i += 1) {
      cards[`${(i % 25) + 1}:${i}`] = card(T - 5);
    }

    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 100,
      groupOf
    );
    const todays = Object.keys(packed.cards).filter((id) => packed.cards[id].due === T);
    // Finish today: 60 remembered, 40 not.
    const done = todays.reduce(
      (next, id, index) => applyGrade(next, id, index < 60 ? 'good' : 'again', T),
      packed
    );

    expect(countByDay(done, '')[T]).toBeUndefined();

    const resize = (size: number) =>
      countByDay(
        packPools(releasePools(done, 'vocab', groupOf), T, () => size, groupOf),
        ''
      )[T];

    expect(resize(50)).toBeUndefined();
    expect(resize(100)).toBeUndefined();
    // A larger limit only adds what is left of it: 200 - 100 graded.
    expect(resize(200)).toBe(100);

    // Turning the limit off still brings every waiting card back.
    expect(countByDay(releasePools(done, 'vocab', groupOf), '')[T - 5]).toBe(400);
  });

  it('still fills today with cards added today', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 80; i += 1) {
      cards[`1:${i}`] = {
        ...card(T, T),
        ...remembered
      };
    }

    expect(
      countByDay(
        packPools(
          {
            ...EMPTY_REVIEW_STORE,
            cards
          },
          T,
          () => 50,
          groupOf
        ),
        ''
      )
    ).toEqual({
      [T]: 50,
      [T + 1]: 30
    });
  });

  it('keeps the original day through sanitizing', () => {
    const store = sanitizeReviewStore({
      cards: {
        '1:0': {
          ...card(T + 2),
          planned: T
        },
        '1:1': {
          ...card(T + 2),
          planned: T + 5
        }
      }
    });

    expect(store.cards['1:0'].planned).toBe(T);
    expect(store.cards['1:1'].planned).toBeUndefined();
  });

  it('pulls the missed cards of tomorrow into today, leaving the rest of the pool', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 30; i += 1) {
      cards[`1:${i}`] = {
        ...card(T + 1, T),
        planned: T
      };
    }

    for (let i = 0; i < 70; i += 1) {
      cards[`2:${i}`] = {
        ...card(T + 1, T - 7),
        interval: 8,
        reps: 2,
        ...remembered
      };
    }

    const pack = (store: ReviewStore) => packPools(store, T, () => 100, groupOf);
    const early = pack(
      reviewEarly(
        {
          ...EMPTY_REVIEW_STORE,
          cards
        },
        missedCardIdsDueOn(
          pack({
            ...EMPTY_REVIEW_STORE,
            cards
          }),
          T + 1
        ),
        T
      )
    );

    expect(countByDay(early, '1:')).toEqual({ [T]: 30 });
    expect(countByDay(early, '2:')).toEqual({ [T + 1]: 70 });
    expect(early.cards['1:0'].planned).toBeUndefined();
  });

  it('puts an overdue missed card ahead of the remembered backlog', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    for (let i = 0; i < 300; i += 1) {
      cards[`1:${i}`] = {
        ...card(T - 2, T - 10),
        interval: 8,
        reps: 2,
        ...remembered
      };
    }

    cards['2:0'] = card(T - 3, T - 4);

    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 100,
      groupOf
    );

    expect(packed.cards['2:0'].due).toBe(T);
  });

  it('keeps every missed card pulled forward today, with nothing else added', () => {
    const cards: Record<string, ReturnType<typeof card>> = {};

    // Today's pool of 100 is done: 60 remembered, 40 missed (back tomorrow).
    for (let i = 0; i < 60; i += 1) {
      cards[`1:${i}`] = {
        ...card(T + 3, T),
        interval: 3,
        reps: 1,
        ...remembered
      };
    }

    for (let i = 0; i < 40; i += 1) {
      cards[`2:${i}`] = card(T + 1, T);
    }

    // Missed on earlier days, moved to tomorrow by the pool; and a backlog.
    for (let i = 0; i < 20; i += 1) {
      cards[`3:${i}`] = {
        ...card(T + 1, T - 4),
        planned: T - 3
      };
    }

    for (let i = 0; i < 200; i += 1) {
      cards[`4:${i}`] = {
        ...card(T + 2, T - 9),
        interval: 8,
        reps: 2,
        ...remembered,
        planned: T - 1
      };
    }

    const pack = (store: ReviewStore) => packPools(store, T, () => 100, groupOf);
    const before = pack({
      ...EMPTY_REVIEW_STORE,
      cards
    });
    const missed = missedCardIdsDueOn(before, T + 1);

    expect(missed).toHaveLength(60);

    const early = pack(reviewEarly(before, missed, T));

    expect(dueCardIds(early, T)).toHaveLength(60);
    expect(missedCardIdsDueOn(early, T + 1)).toEqual([]);
    expect(pack(early)).toBe(early);
  });

  it('does not count a card only added to the list as missed', () => {
    const added = addToReview(EMPTY_REVIEW_STORE, '1:0', T);
    const cards: Record<string, ReviewCard> = { '1:0': added.cards['1:0'] };

    for (let i = 0; i < 50; i += 1) {
      cards[`2:${i}`] = {
        ...card(T, T - 5),
        interval: 8,
        reps: 2,
        ...remembered
      };
    }

    const packed = packPools(
      {
        ...EMPTY_REVIEW_STORE,
        cards
      },
      T,
      () => 50,
      groupOf
    );

    expect(packed.cards['1:0'].due).toBe(T + 1);
    expect(missedCardIdsDueOn(packed, T + 1)).toEqual([]);
    // A quiz miss on it does count.
    expect(recordMiss(added, '1:0', T).cards['1:0'].missed).toBe(true);
  });

  it('puts pool moves back on a page with no limit', () => {
    const store = {
      ...EMPTY_REVIEW_STORE,
      cards: {
        '1:0': {
          ...card(T + 2),
          planned: T - 1
        },
        '1:1': card(T + 1)
      }
    };
    const unlimited = packPools(store, T, () => 0, groupOf);

    expect(unlimited.cards['1:0']).toEqual(card(T - 1, T + 1));
    expect(unlimited.cards['1:1']).toBe(store.cards['1:1']);
  });

  it('reads the missed and pulled marks from older stores', () => {
    const store = sanitizeReviewStore({
      cards: {
        missed: {
          ...card(T + 1, T),
          missed: undefined
        },
        added: {
          ...card(T, T),
          missed: undefined
        },
        movedAdded: {
          ...card(T + 2, T),
          missed: undefined,
          planned: T
        },
        pulled: {
          ...card(T, T),
          pulledOn: T
        },
        stale: {
          ...card(T + 1, T),
          pulledOn: T
        }
      }
    });

    expect(store.cards.missed.missed).toBe(true);
    expect(store.cards.added.missed).toBeUndefined();
    expect(store.cards.movedAdded.missed).toBeUndefined();
    expect(store.cards.pulled.pulledOn).toBe(T);
    expect(store.cards.stale.pulledOn).toBeUndefined();
  });

  it('does nothing without a limit', () => {
    const store = {
      ...EMPTY_REVIEW_STORE,
      cards: { '1:0': card(T - 4) }
    };

    expect(packPools(store, T, () => 0, groupOf)).toBe(store);
  });
});

describe('newGrammarSiblings', () => {
  const idsByPoint = [
    ['grammar:12:1', 'grammar:12:1:1', 'grammar:12:1:2'],
    ['grammar:12:2', 'grammar:12:2:1']
  ];

  it('adds the other cards of a point on the list, not those of other points', () => {
    const store = addToReview(EMPTY_REVIEW_STORE, 'grammar:12:1', TODAY);
    const { add, known } = newGrammarSiblings(store, idsByPoint, new Set(), TODAY);

    expect(add).toEqual([
      {
        id: 'grammar:12:1:1',
        due: TODAY
      },
      {
        id: 'grammar:12:1:2',
        due: TODAY
      }
    ]);
    expect(known).toEqual(['grammar:12:1', 'grammar:12:1:1', 'grammar:12:1:2']);
  });

  it('leaves off a card already offered, so one the learner removed stays off', () => {
    const store = addToReview(EMPTY_REVIEW_STORE, 'grammar:12:1:1', TODAY);
    const known = new Set(['grammar:12:1', 'grammar:12:1:1', 'grammar:12:1:2']);

    expect(newGrammarSiblings(store, idsByPoint, known, TODAY).add).toEqual([]);
  });

  it('makes a new card due today, even when the point card is due later', () => {
    const store: ReviewStore = {
      ...EMPTY_REVIEW_STORE,
      cards: {
        'grammar:12:2': {
          ...card({
            due: TODAY + 20,
            interval: 8
          }),
          planned: TODAY + 12
        }
      }
    };

    expect(newGrammarSiblings(store, idsByPoint, new Set(['grammar:12:2']), TODAY).add).toEqual([
      {
        id: 'grammar:12:2:1',
        due: TODAY
      }
    ]);
  });

  it('never dates a new card before today', () => {
    const store: ReviewStore = {
      ...EMPTY_REVIEW_STORE,
      cards: {
        'grammar:12:2': card({
          due: TODAY - 3,
          interval: 3
        })
      }
    };

    expect(newGrammarSiblings(store, idsByPoint, new Set(), TODAY).add).toEqual([
      {
        id: 'grammar:12:2:1',
        due: TODAY
      }
    ]);
  });
});

describe('packPools with a card added for a later day', () => {
  const groupOf = () => 'grammar';
  const waiting = addToReview(EMPTY_REVIEW_STORE, 'grammar:12:1:1', TODAY - 2, TODAY + 5);

  it('makes a card never reviewed due today, with no limit', () => {
    const packed = packPools(waiting, TODAY, () => 0, groupOf);
    const saved = sanitizeReviewStore(JSON.parse(JSON.stringify(packed)));

    expect(dueCardIds(saved, TODAY)).toEqual(['grammar:12:1:1']);
    expect(missedCardIdsDueOn(saved, TODAY)).toEqual([]);
  });

  it('makes it due today under a limit too, when today has room', () => {
    expect(
      dueCardIds(
        packPools(waiting, TODAY, () => 50, groupOf),
        TODAY
      )
    ).toEqual(['grammar:12:1:1']);
  });

  it('leaves a graded card on its day', () => {
    const graded = applyGrade(waiting, 'grammar:12:1:1', 'good', TODAY);

    expect(packPools(graded, TODAY, () => 0, groupOf)).toBe(graded);
  });
});

describe('addToReview on a later day', () => {
  it('is new and not missed, also after a save and read', () => {
    const store = addToReview(EMPTY_REVIEW_STORE, 'grammar:12:1:1', TODAY, TODAY + 5);
    const saved = sanitizeReviewStore(JSON.parse(JSON.stringify(store)));

    expect(saved.cards['grammar:12:1:1']).toMatchObject({
      due: TODAY + 5,
      interval: 0,
      reps: 0
    });
    expect(dueCardIds(saved, TODAY)).toEqual([]);
    expect(missedCardIdsDueOn(saved, TODAY + 5)).toEqual([]);
  });
});

describe('sanitizeReviewCard', () => {
  it('brings back a damaged day far ahead, which would hide the card or freeze the pools', () => {
    const today = dayNumber();
    const card = sanitizeReviewCard({
      due: 300_000_000,
      interval: 8,
      ease: 2.5,
      reps: 2,
      lapses: 0,
      last: today
    });

    expect(card?.due).toBe(today + 3650);
  });
});
