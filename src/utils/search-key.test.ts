import { describe, expect, it } from 'vitest';
import { searchKey } from './search-key.ts';

describe('searchKey', () => {
  it('folds case, Vietnamese diacritics and full-width digits', () => {
    expect(searchKey('Thủy')).toBe('thuy');
    expect(searchKey('Đất, gò đất')).toBe('dat, go dat');
    expect(searchKey('１２')).toBe('12');
    expect(searchKey('水')).toBe('水');
  });
});
