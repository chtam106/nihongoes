import { describe, expect, it } from 'vitest';
import { flashcardSpeech } from '@/constants/flashcards/catalog.ts';
import { getKanjiFlashcards } from '@/constants/flashcards/kanji-defaults.ts';
import { standaloneKanjiReading } from '@/constants/kanji/index.ts';
import { rubyReading } from '@/utils/ruby-text.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';

const kanjiCard = (id: string) => {
  const { cards, wordCards } = getKanjiFlashcards('vi');

  return [...cards, ...wordCards].find((card) => card.id === id)!;
};

describe('flashcardSpeech', () => {
  it('keeps every radical card silent', () => {
    const radicals = getLightFlashcardDefaults('vi').cards.filter(
      (card) => card.type === 'radical'
    );

    expect(radicals.length).toBeGreaterThan(0);
    expect(radicals.every((card) => flashcardSpeech(card) === null)).toBe(true);
  });

  it('never reads a kanji that is no word on its own with its on/kun reading', () => {
    expect(flashcardSpeech(kanjiCard('kanji:学'))).toBeNull();
  });

  it('reads a kanji that is a word as that word', () => {
    expect(flashcardSpeech(kanjiCard('kanji:word:山:やま'))).toBe('{山|やま}');
    expect(flashcardSpeech(kanjiCard('kanji:word:本:ほん'))).toBe('{本|ほん}');
  });

  it('still reads example words and kana', () => {
    const { wordCards } = getKanjiFlashcards('vi');
    const kana = getLightFlashcardDefaults('vi').cards.find((card) => card.type === 'kana')!;

    expect(wordCards.every((card) => rubyReading(flashcardSpeech(card)!) === card.item.kana)).toBe(
      true
    );
    expect(flashcardSpeech(kana)).toBe(kana.item.kana);
  });

  it('reads a saved phrase that holds a brace or a bar', () => {
    expect(
      flashcardSpeech({
        type: 'phrase',
        item: {
          kana: 'これ{は|本',
          meaning: ''
        }
      })
    ).toBe('これは本');
  });
});

describe('standaloneKanjiReading', () => {
  it('gives the word reading, or null for a kanji that is no word on its own', () => {
    const example = (text: string, reading: string) => ({
      parts: [
        {
          text,
          reading
        }
      ],
      meaning: ''
    });

    expect(
      standaloneKanjiReading({
        char: '本',
        examples: [example('本', 'ほん')]
      })
    ).toBe('ほん');
    expect(
      standaloneKanjiReading({
        char: '学',
        examples: [example('学校', 'がっこう')]
      })
    ).toBeNull();
  });
});
