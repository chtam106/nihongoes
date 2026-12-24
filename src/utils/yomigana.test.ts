import { describe, expect, it } from 'vitest';
import { phraseSsml, wordYomigana, yomiganaSsml } from '@/utils/yomigana.ts';

describe('wordYomigana', () => {
  it('spells a final particle は as わ, and only that', () => {
    expect(wordYomigana('じつは')).toBe('じつわ');
    expect(wordYomigana('はは')).toBe('はは');
    expect(wordYomigana('りゅうは')).toBe('りゅうは');
  });

  it('drops spaces and punctuation', () => {
    expect(wordYomigana('コーヒー を のみます。')).toBe('コーヒーをのみます');
  });
});

describe('phraseSsml', () => {
  it('spells out the kanji words and leaves the particles', () => {
    expect(phraseSsml('お{名|な}{前|まえ}は{何|なん}ですか？')).toBe(
      '<speak>お<phoneme alphabet="yomigana" ph="なまえ">名前</phoneme>は<phoneme alphabet="yomigana" ph="なん">何</phoneme>ですか？</speak>'
    );
  });
});

describe('yomiganaSsml', () => {
  it('escapes the text', () => {
    expect(yomiganaSsml('A&B', 'えーびー')).toBe(
      '<speak><phoneme alphabet="yomigana" ph="えーびー">A&#38;B</phoneme></speak>'
    );
  });
});
