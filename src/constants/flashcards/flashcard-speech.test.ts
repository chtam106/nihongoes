import { describe, expect, it } from 'vitest';
import { flashcardSpeech } from '@/constants/flashcards/catalog.ts';
import { getKanjiGradeFlashcards } from '@/constants/flashcards/kanji-defaults.ts';
import { standaloneKanjiReading } from '@/constants/kanji/index.ts';
import { getLightFlashcardDefaults } from '@/constants/flashcards/light-defaults.ts';

const kanjiCard = (char: string) =>
  getKanjiGradeFlashcards('vi').cards.find((card) => card.id === `kanji:grade-1:${char}`)!;

describe('flashcardSpeech', () => {
  it('keeps every radical card silent', () => {
    const radicals = getLightFlashcardDefaults('vi').cards.filter(
      (card) => card.type === 'radical'
    );

    expect(radicals.length).toBeGreaterThan(0);
    expect(radicals.every((card) => flashcardSpeech(card) === null)).toBe(true);
  });

  it('never reads a kanji that is no word on its own with its on/kun reading', () => {
    expect(flashcardSpeech(kanjiCard('学'))).toBeNull();
  });

  it('reads a kanji that is a word as that word', () => {
    expect(flashcardSpeech(kanjiCard('山'))).toBe('やま');
    expect(flashcardSpeech(kanjiCard('本'))).toBe('ほん');
  });

  it('still reads example words and kana', () => {
    const { wordCards } = getKanjiGradeFlashcards('vi');
    const kana = getLightFlashcardDefaults('vi').cards.find((card) => card.type === 'kana')!;

    expect(wordCards.every((card) => flashcardSpeech(card) === card.item.kana)).toBe(true);
    expect(flashcardSpeech(kana)).toBe(kana.item.kana);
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
