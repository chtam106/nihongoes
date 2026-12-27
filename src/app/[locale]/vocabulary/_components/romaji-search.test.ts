import { describe, expect, it } from 'vitest';
import { matchesRomaji, romajiKeys, romajiQuery } from './romaji-search.ts';

const finds = (kana: string, query: string) => matchesRomaji(romajiKeys(kana), romajiQuery(query));

describe('romaji search', () => {
  it('finds a word by Hepburn or Kunrei spelling', () => {
    expect(finds('しんぶん', 'shinbun')).toBe(true);
    expect(finds('しんぶん', 'sinbun')).toBe(true);
    expect(finds('しんぶん', 'shimbun')).toBe(true);
  });

  it('ignores how a long vowel is written', () => {
    for (const query of ['gakkō', 'gakkou', 'gakko', 'GAKKO']) {
      expect(finds('がっこう', query)).toBe(true);
    }
    expect(finds('コーヒー', 'kohi')).toBe(true);
  });

  it('reads は as wa or ha', () => {
    expect(finds('こんにちは', 'konnichiwa')).toBe(true);
    expect(finds('こんにちは', 'konnichiha')).toBe(true);
  });

  it('matches part of a word, and skips the na-adjective tag', () => {
    expect(finds('あいだ', 'aid')).toBe(true);
    expect(finds('すき [な]', 'suki')).toBe(true);
    expect(finds('あいだ', 'kuruma')).toBe(false);
  });

  it('never matches a query with no Latin letters', () => {
    expect(finds('あいだ', 'あい')).toBe(false);
  });
});
