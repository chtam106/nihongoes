import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { describe, expect, it } from 'vitest';
import { allFlashcards, flashcardsByIds } from '@/constants/flashcards/catalog.ts';
import {
  createCollection,
  flashcardCard,
  deleteCollection,
  EMPTY_FLASHCARD_STORE,
  renameCollection,
  mergeFlashcardStores,
  resolveCollections,
  reviewKindOf,
  sanitizeCollectionFront,
  sanitizeFlashcardCollections,
  sanitizeFlashcardStore,
  setCardsInCollection,
  storeFromResolved,
  toggleCardInCollection,
  clipCard,
  replaceCustomCollections,
  type DefaultCollection
} from '@/constants/flashcards/collections.ts';
import { getCourse } from '@/constants/courses/index.ts';
import { getKanjiFlashcards } from '@/constants/flashcards/kanji-defaults.ts';
import {
  COMMON_RADICALS_COLLECTION_ID,
  getLightFlashcardDefaults,
  RADICALS_PER_FLASHCARD_COLLECTION
} from '@/constants/flashcards/light-defaults.ts';
import { COMMON_RADICAL_NUMBERS } from '@/constants/kanji/index.ts';

describe('sanitizeFlashcardCollections', () => {
  it('drops malformed entries and duplicate ids', () => {
    expect(
      sanitizeFlashcardCollections([
        {
          id: 'a',
          name: '  Verbs  ',
          cardIds: ['1:0', '1:0', 'nope', 3, '2:1']
        },
        {
          id: 'a',
          name: 'Again',
          cardIds: ['3:0']
        },
        {
          id: '',
          name: 'Blank',
          cardIds: []
        },
        { name: 'Missing id' },
        null
      ])
    ).toEqual([
      {
        id: 'a',
        name: 'Verbs',
        cards: [
          {
            id: '1:0',
            type: 'vocab'
          },
          {
            id: '2:1',
            type: 'vocab'
          }
        ]
      }
    ]);
  });

  it('keeps a typed card and derives type from an older id list', () => {
    expect(
      sanitizeFlashcardCollections([
        {
          id: 'mix',
          name: 'Mix',
          cards: [
            {
              id: 'kanji:一',
              type: 'vocab'
            },
            {
              id: 'radical:1',
              type: 'radical'
            },
            {
              id: '1:8',
              type: 'phrase'
            }
          ]
        },
        {
          id: 'old',
          name: 'Old',
          cardIds: ['kana:h:あ', '1:2']
        }
      ])
    ).toEqual([
      {
        id: 'mix',
        name: 'Mix',
        cards: [
          {
            id: 'kanji:一',
            type: 'kanji'
          },
          {
            id: 'radical:1',
            type: 'radical'
          },
          {
            id: '1:8',
            type: 'phrase'
          }
        ]
      },
      {
        id: 'old',
        name: 'Old',
        cards: [
          {
            id: 'kana:h:あ',
            type: 'kana'
          },
          {
            id: '1:2',
            type: 'vocab'
          }
        ]
      }
    ]);
  });

  it('returns an empty list for non-arrays', () => {
    expect(sanitizeFlashcardCollections({ id: 'a' })).toEqual([]);
  });
});

describe('collection edits', () => {
  const start = [
    {
      id: 'a',
      name: 'Verbs',
      cards: [
        {
          id: '1:0',
          type: 'vocab' as const
        }
      ]
    }
  ];

  it('toggles a card in and out', () => {
    const added = toggleCardInCollection(start, 'a', '1:1');

    expect(added[0]?.cards).toEqual([
      {
        id: '1:0',
        type: 'vocab'
      },
      {
        id: '1:1',
        type: 'vocab'
      }
    ]);
    expect(toggleCardInCollection(added, 'a', '1:0')[0]?.cards).toEqual([
      {
        id: '1:1',
        type: 'vocab'
      }
    ]);
  });

  it('ignores a card id that is not lesson:index', () => {
    expect(toggleCardInCollection(start, 'a', 'watashi')).toBe(start);
  });

  it('adds or removes a set of cards', () => {
    const cards = [
      {
        id: '1:1',
        type: 'vocab' as const
      },
      {
        id: '1:2',
        type: 'phrase' as const
      },
      {
        id: 'nope',
        type: 'vocab' as const
      }
    ];
    const added = setCardsInCollection(start, 'a', cards, true);

    expect(added[0]?.cards).toEqual([
      {
        id: '1:0',
        type: 'vocab'
      },
      {
        id: '1:1',
        type: 'vocab'
      },
      {
        id: '1:2',
        type: 'phrase'
      }
    ]);
    expect(setCardsInCollection(added, 'a', cards, true)).toBe(added);
    expect(setCardsInCollection(added, 'a', cards, false)[0]?.cards).toEqual([
      {
        id: '1:0',
        type: 'vocab'
      }
    ]);
    expect(
      setCardsInCollection(
        start,
        'a',
        [
          {
            id: 'nope',
            type: 'vocab'
          }
        ],
        true
      )
    ).toBe(start);
  });

  it('saves a highlighted phrase as one card and updates its meaning', () => {
    const card = clipCard('  猫  ', 'cat');
    const same = clipCard('猫', 'con mèo');

    expect(card?.id).toMatch(/^clip:[0-9a-f]{16}$/);
    expect(same?.id).toBe(card?.id);
    expect(card).toEqual({
      id: card?.id,
      type: 'phrase',
      text: '猫',
      meaning: 'cat'
    });
    expect(clipCard('猫', '   ')).toEqual({
      id: card?.id,
      type: 'phrase',
      text: '猫',
      meaning: '猫'
    });

    const stored = sanitizeFlashcardStore({
      overrides: [
        {
          id: 'mine',
          name: 'Mine',
          cards: [
            card,
            {
              id: 'clip:0123456789abcdef',
              type: 'phrase',
              text: '違う'
            }
          ]
        }
      ],
      hidden: []
    });

    expect(stored.overrides[0]?.cards).toEqual([card]);

    const added = setCardsInCollection(start, 'a', [card!], true);

    expect(added[0]?.cards).toEqual([
      {
        id: '1:0',
        type: 'vocab'
      },
      card
    ]);
    expect(setCardsInCollection(added, 'a', [card!], true)).toBe(added);

    const changed = setCardsInCollection(added, 'a', [same!], true);

    expect(changed[0]?.cards[1]).toEqual(same);
    expect(setCardsInCollection(changed, 'a', [same!], true)).toBe(changed);

    const withBuiltin = {
      overrides: [
        {
          id: 'default-hiragana',
          name: 'Hiragana',
          cards: [
            {
              id: 'kana:h:あ',
              type: 'kana' as const
            }
          ]
        },
        {
          id: 'mine',
          name: 'Mine',
          cards: []
        }
      ],
      hidden: ['default-hiragana']
    };
    const replaced = replaceCustomCollections(withBuiltin, [
      {
        id: 'mine',
        name: 'Mine',
        cards: [card!]
      }
    ]);

    expect(replaced.hidden).toEqual(['default-hiragana']);
    expect(replaced.overrides[1]).toEqual(withBuiltin.overrides[0]);
    expect(replaced.overrides[0]?.cards).toEqual([card]);
  });

  it('creates a collection with several cards', () => {
    const next = createCollection(start, 'Review', {
      id: 'b',
      cards: [
        {
          id: '2:0',
          type: 'vocab'
        },
        {
          id: '2:1',
          type: 'phrase'
        }
      ]
    });

    expect(next[0]?.cards).toEqual([
      {
        id: '2:0',
        type: 'vocab'
      },
      {
        id: '2:1',
        type: 'phrase'
      }
    ]);
  });

  it('creates a collection with the current card', () => {
    const next = createCollection(start, '  Food ', {
      id: 'b',
      cardId: '4:2'
    });

    expect(next[0]).toEqual({
      id: 'b',
      name: 'Food',
      cards: [
        {
          id: '4:2',
          type: 'vocab'
        }
      ]
    });
  });

  it('does not create a blank name', () => {
    expect(createCollection(start, '   ', { id: 'b' })).toBe(start);
  });

  it('renames and deletes', () => {
    expect(renameCollection(start, 'a', '  Nouns ')[0]?.name).toBe('Nouns');
    expect(renameCollection(start, 'a', '  ')).toBe(start);
    expect(renameCollection(start, 'default-n5', 'Renamed')).toBe(start);
    expect(deleteCollection(start, 'a')).toEqual([]);
  });
});

const hiraganaDefault: DefaultCollection = {
  id: 'default-hiragana',
  name: 'Bảng chữ cái Hiragana',
  cards: [
    {
      id: 'kana:h:あ',
      type: 'kana'
    },
    {
      id: 'kana:h:い',
      type: 'kana'
    }
  ]
};

describe('built-in collections', () => {
  it('seeds an empty untitled custom collection when the store has none', () => {
    expect(resolveCollections(EMPTY_FLASHCARD_STORE, [])).toEqual([
      {
        id: 'untitled',
        name: 'Untitled collection',
        cards: []
      }
    ]);
    expect(resolveCollections(EMPTY_FLASHCARD_STORE, [])[0]?.name).toBe('Untitled collection');
    expect(
      storeFromResolved(EMPTY_FLASHCARD_STORE, resolveCollections(EMPTY_FLASHCARD_STORE, []), [])
        .overrides
    ).toEqual([]);
  });

  it('shows defaults and ignores legacy hidden ids', () => {
    const resolvedVi = resolveCollections(EMPTY_FLASHCARD_STORE, [hiraganaDefault]);

    expect(resolvedVi[0]?.id).toBe('untitled');
    expect(resolvedVi.find((collection) => collection.id === 'default-hiragana')?.name).toBe(
      'Bảng chữ cái Hiragana'
    );

    expect(
      resolveCollections(
        {
          overrides: [],
          hidden: ['default-hiragana']
        },
        [hiraganaDefault]
      )
    ).toHaveLength(2);

    const resolved = resolveCollections(EMPTY_FLASHCARD_STORE, [hiraganaDefault]);
    const afterDelete = deleteCollection(resolved, 'default-hiragana');

    expect(afterDelete).toEqual(resolved);
  });

  it('remembers a removed card and still translates an unedited name', () => {
    const current = resolveCollections(EMPTY_FLASHCARD_STORE, [hiraganaDefault]);
    const toggled = toggleCardInCollection(current, 'default-hiragana', 'kana:h:あ');
    const stored = storeFromResolved(EMPTY_FLASHCARD_STORE, toggled, [hiraganaDefault]);

    expect(stored.overrides[0]).toEqual({
      id: 'default-hiragana',
      name: '',
      cards: [
        {
          id: 'kana:h:い',
          type: 'kana'
        }
      ]
    });
    expect(
      resolveCollections(stored, [hiraganaDefault]).find(
        (collection) => collection.id === 'default-hiragana'
      )?.name
    ).toBe('Bảng chữ cái Hiragana');
  });

  it('reads an older collection list as custom collections', () => {
    expect(
      sanitizeFlashcardStore([
        {
          id: 'a',
          name: 'Verbs',
          cardIds: ['1:0']
        }
      ])
    ).toEqual({
      overrides: [
        {
          id: 'a',
          name: 'Verbs',
          cards: [
            {
              id: '1:0',
              type: 'vocab'
            }
          ]
        }
      ],
      hidden: []
    });
  });

  it('seeds kana, per-lesson JLPT vocab, radicals, and per-lesson kanji tracks', () => {
    const light = getLightFlashcardDefaults('vi');
    const kanji = getKanjiFlashcards('vi');
    const n5Lessons = getCourse('n5', 'vi').lessons.length;
    const n4Lessons = getCourse('n4', 'vi').lessons.length;

    const hiragana = light.collections.find((collection) => collection.id === 'default-hiragana');
    const katakana = light.collections.find((collection) => collection.id === 'default-katakana');
    const radicalCollections = light.collections.filter((collection) =>
      /^default-radicals-\d+-\d+$/.test(collection.id)
    );
    const commonRadicals = light.collections.find(
      (collection) => collection.id === COMMON_RADICALS_COLLECTION_ID
    );
    const n5Lesson1 = light.collections.find(
      (collection) => collection.id === 'default-n5-lesson-1'
    );

    expect(hiragana?.cards.map((card) => card.id)).toContain('kana:h:あ');
    expect(hiragana?.cards.every((card) => card.type === 'kana')).toBe(true);
    expect(katakana?.cards.map((card) => card.id)).toContain('kana:k:ア');
    expect(
      light.collections.filter((collection) => collection.id.startsWith('default-n5-'))
    ).toHaveLength(n5Lessons);
    expect(
      light.collections.filter((collection) => collection.id.startsWith('default-n4-'))
    ).toHaveLength(n4Lessons);
    expect(n5Lesson1?.cards.some((card) => card.type === 'vocab')).toBe(true);
    // The common radicals come first, each with its variant cards (人, then 亻), all of them
    // also in their block of 20.
    expect(commonRadicals?.cards.filter((card) => /^radical:\d+$/.test(card.id))).toHaveLength(
      COMMON_RADICAL_NUMBERS.length
    );
    expect(commonRadicals?.cards.map((card) => card.id)).toEqual(
      expect.arrayContaining(['radical:9', 'radical:9:亻', 'radical:85'])
    );
    expect(
      light.collections.findIndex((collection) => collection.id === COMMON_RADICALS_COLLECTION_ID)
    ).toBeLessThan(
      light.collections.findIndex((collection) => collection.id === 'default-radicals-1-20')
    );
    expect(radicalCollections[0]?.id).toBe('default-radicals-1-20');
    expect(radicalCollections.at(-1)?.id).toBe('default-radicals-201-214');
    expect(radicalCollections).toHaveLength(Math.ceil(214 / RADICALS_PER_FLASHCARD_COLLECTION));
    // 214 radicals, plus one card per variant form (亻 after 人).
    const radicalCardIds = radicalCollections.flatMap((collection) =>
      collection.cards.map((card) => card.id)
    );
    expect(radicalCardIds.filter((id) => /^radical:\d+$/.test(id))).toHaveLength(214);
    expect(radicalCardIds.length).toBeGreaterThan(214);
    expect(
      radicalCollections.every((collection) =>
        collection.cards.every((card) => card.type === 'radical')
      )
    ).toBe(true);

    // One collection per unit that teaches something: 21 and 22 only sort known kanji.
    expect(kanji.collections).toHaveLength(48);
    expect(kanji.collections[0]).toMatchObject({
      id: 'default-kanji-n5-unit-1',
      name: 'Kanji N5 | Bài 1: Các thứ trong tuần'
    });
    expect(kanji.collections.at(-1)?.id).toBe('default-kanji-n4-unit-50');
    expect(kanji.collections.every((collection) => collection.cards.length > 0)).toBe(true);
  });
});

describe('mergeFlashcardStores', () => {
  it('keeps the local name and unions cards from both copies', () => {
    expect(
      mergeFlashcardStores(
        {
          overrides: [
            {
              id: 'mine',
              name: 'Local',
              cards: [
                {
                  id: '1:0',
                  type: 'vocab'
                }
              ]
            }
          ],
          hidden: ['default-a']
        },
        {
          overrides: [
            {
              id: 'mine',
              name: 'Drive',
              cards: [
                {
                  id: '1:1',
                  type: 'vocab'
                },
                {
                  id: '1:0',
                  type: 'phrase'
                }
              ]
            },
            {
              id: 'other',
              name: 'Only drive',
              cards: [
                {
                  id: '2:0',
                  type: 'vocab'
                }
              ]
            }
          ],
          hidden: ['default-b', 'default-a']
        }
      )
    ).toEqual({
      overrides: [
        {
          id: 'mine',
          name: 'Local',
          cards: [
            {
              id: '1:1',
              type: 'vocab'
            },
            {
              id: '1:0',
              type: 'vocab'
            }
          ]
        },
        {
          id: 'other',
          name: 'Only drive',
          cards: [
            {
              id: '2:0',
              type: 'vocab'
            }
          ]
        }
      ],
      hidden: ['default-a', 'default-b']
    });
  });

  it('uses the drive name when the local name is empty', () => {
    expect(
      mergeFlashcardStores(
        {
          overrides: [
            {
              id: 'default-n5-lesson-1',
              name: '   ',
              cards: []
            }
          ],
          hidden: []
        },
        {
          overrides: [
            {
              id: 'default-n5-lesson-1',
              name: 'Renamed',
              cards: [
                {
                  id: '1:0',
                  type: 'vocab'
                }
              ]
            }
          ],
          hidden: []
        }
      ).overrides[0]
    ).toMatchObject({
      name: 'Renamed',
      cards: [
        {
          id: '1:0',
          type: 'vocab'
        }
      ]
    });
  });
});

describe('sanitizeCollectionFront', () => {
  it('keeps one shared choice and reads the last per-collection value', () => {
    expect(sanitizeCollectionFront('meaning')).toBe('meaning');
    expect(sanitizeCollectionFront('ja')).toBe('ja');
    expect(
      sanitizeCollectionFront({
        'default-n5-lesson-5': 'meaning',
        'default-hiragana': 'ja',
        nope: 'vi'
      })
    ).toBe('ja');
    expect(sanitizeCollectionFront({ 'default-n5-lesson-5': 'meaning' })).toBe('meaning');
    expect(sanitizeCollectionFront(null)).toBe('meaning');
  });
});

describe('flashcard catalog', () => {
  it('gives every word a unique id: level, lesson and word', () => {
    const cards = allFlashcards(getAllCourseLessons('vi'));
    const first = cards[0];

    expect(cards.length).toBeGreaterThan(0);
    expect(first).toBeDefined();
    expect(new Set(cards.map((card) => card.id)).size).toBe(cards.length);
    expect(first!.id).toBe('n5:1:私');
    expect(first!.type).toBe('vocab');
    expect(cards.some((card) => card.type === 'phrase')).toBe(true);
    expect(flashcardsByIds([first!.id, first!.id, '999:0'])).toEqual([first]);
  });
});

describe('reviewKindOf', () => {
  it('splits the review list by kind', () => {
    expect(reviewKindOf('n5:16:飲みます')).toBe('vocab');
    expect(reviewKindOf('kana:h:あ')).toBe('hiragana');
    expect(reviewKindOf('kana:k:ア')).toBe('katakana');
    expect(reviewKindOf('clip:0123456789abcdef')).toBe('vocab');
    expect(reviewKindOf('kanji:水')).toBe('kanji');
    expect(reviewKindOf('radical:85')).toBe('radical');
    expect(reviewKindOf('radical:9:亻')).toBe('radical');
    expect(reviewKindOf('kanji:word:一月:いちがつ')).toBe('kanji');
    expect(reviewKindOf('grammar:n5:4:今日は休みですね。')).toBe('grammar');
  });
});

describe('Kanji N5 and N4 cards', () => {
  it.each(['vi', 'en'] as const)('gives every kanji and word of a unit a card (%s)', (locale) => {
    const { collections, cards, wordCards } = getKanjiFlashcards(locale);
    const byId = new Map([...cards, ...wordCards].map((card) => [card.id, card]));

    expect(byId.size).toBe(cards.length + wordCards.length);

    for (const { cards: refs } of collections) {
      expect(new Set(refs.map((card) => card.id)).size).toBe(refs.length);

      for (const ref of refs) {
        expect(flashcardCard(ref.id)).toEqual(ref);
        expect(reviewKindOf(ref.id)).toBe('kanji');
        expect(byId.get(ref.id)?.item.meaning).toBeTruthy();
        // Read aloud from its kana, so no kanji may be left in it.
        expect(byId.get(ref.id)?.item.kana).not.toMatch(/\p{Script=Han}/u);
      }
    }
  });

  it('shows a kanji that is a word on its own as that word only', () => {
    const { collections, wordCards } = getKanjiFlashcards('vi');
    const ids = collections[0].cards.map((card) => card.id);

    expect(ids).toContain('kanji:word:山:やま');
    expect(ids).not.toContain('kanji:山');
    expect(wordCards.find((card) => card.id === 'kanji:word:山:やま')?.item.meaning).toBe(
      '[Sơn] núi'
    );
  });
});

describe('the deleted Jōyō kanji', () => {
  const stored = {
    overrides: [
      {
        id: 'mine',
        name: 'Mine',
        cards: ['kanji:grade-1:一', 'n5:1:私', 'kanji-word:一月:いちがつ', 'kanji:学']
      },
      {
        id: 'default-grade-1-lesson-1',
        name: '',
        cards: ['kanji:kanken-pre-2:亜']
      }
    ]
  };

  it('leaves a stored collection, and its own collections go', () => {
    const { overrides } = sanitizeFlashcardStore(stored);

    expect(overrides.map((collection) => collection.id)).toEqual(['mine']);
    expect(overrides[0].cards.map((card) => card.id)).toEqual(['n5:1:私', 'kanji:学']);
  });

  it('stays in the copy of the account, so the sync sees it is gone here', () => {
    const kept = sanitizeFlashcardCollections(stored.overrides, { keepRemoved: true });

    expect(kept.map((collection) => collection.cards.length)).toEqual([4, 1]);
  });
});

describe('radical variant cards', () => {
  it('gives each variant form its own card in its radical block', () => {
    const { collections, cards } = getLightFlashcardDefaults('vi');
    const block = collections.find((collection) =>
      collection.cards.some((card) => card.id === 'radical:9')
    );
    const ids = block?.cards.map((card) => card.id) ?? [];
    const person = ids.indexOf('radical:9');

    expect(flashcardCard('radical:9:亻')).toEqual({
      id: 'radical:9:亻',
      type: 'radical'
    });
    expect(ids[person + 1]).toBe('radical:9:亻');
    expect(cards.find((card) => card.id === 'radical:9:亻')?.item).toMatchObject({
      kana: '亻',
      variantOf: '人'
    });
  });
});

describe('mergeFlashcardStores against the last sync', () => {
  const vocab = (id: string) => ({
    id,
    type: 'vocab' as const
  });
  const base = {
    overrides: [
      {
        id: 'a',
        name: 'A',
        cards: [vocab('1:0'), vocab('1:1')]
      },
      {
        id: 'b',
        name: 'B',
        cards: [vocab('2:0')]
      }
    ],
    hidden: ['default-x']
  };

  it('keeps a collection deleted on this device deleted', () => {
    const local = {
      overrides: [base.overrides[1]!],
      hidden: base.hidden
    };
    const remote = {
      overrides: [
        ...base.overrides,
        {
          id: 'c',
          name: 'C',
          cards: []
        }
      ],
      hidden: base.hidden
    };

    expect(mergeFlashcardStores(local, remote, base).overrides.map((item) => item.id)).toEqual([
      'b',
      'c'
    ]);
  });

  it('keeps a collection deleted on the other device deleted', () => {
    const local = {
      overrides: [
        ...base.overrides,
        {
          id: 'd',
          name: 'D',
          cards: []
        }
      ],
      hidden: base.hidden
    };
    const remote = {
      overrides: [base.overrides[0]!],
      hidden: base.hidden
    };

    expect(mergeFlashcardStores(local, remote, base).overrides.map((item) => item.id)).toEqual([
      'a',
      'd'
    ]);
  });

  it('keeps a collection deleted elsewhere when it was changed here since', () => {
    const changed = {
      id: 'b',
      name: 'B',
      cards: [vocab('2:0'), vocab('2:1')]
    };
    const local = {
      overrides: [base.overrides[0]!, changed],
      hidden: base.hidden
    };
    const remote = {
      overrides: [base.overrides[0]!],
      hidden: base.hidden
    };

    expect(mergeFlashcardStores(local, remote, base).overrides[1]).toEqual(changed);
  });

  it('applies card removals and additions from both sides, and a rename from either', () => {
    const local = {
      overrides: [
        {
          id: 'a',
          name: 'A',
          cards: [vocab('1:1'), vocab('1:2')]
        },
        base.overrides[1]!
      ],
      hidden: []
    };
    const remote = {
      overrides: [
        {
          id: 'a',
          name: 'Renamed',
          cards: [vocab('1:0'), vocab('1:1'), vocab('1:3')]
        }
      ],
      hidden: ['default-x', 'default-y']
    };

    expect(mergeFlashcardStores(local, remote, base)).toEqual({
      overrides: [
        {
          id: 'a',
          name: 'Renamed',
          cards: [vocab('1:1'), vocab('1:2'), vocab('1:3')]
        }
      ],
      hidden: ['default-y']
    });
  });
});
