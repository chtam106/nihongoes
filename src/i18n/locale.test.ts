import { describe, expect, it } from 'vitest';
import { pathInLocale, splitLocale } from '@/i18n/locale.ts';

describe('language of an address', () => {
  it.each([
    ['/', '/vi'],
    ['/n5/lesson-1', '/vi/n5/lesson-1'],
    ['/?a=1', '/vi?a=1'],
    ['/#top', '/vi#top'],
    ['/review?x=1#y', '/vi/review?x=1#y']
  ])('puts %s under /vi and back', (path, address) => {
    expect(pathInLocale(path, 'vi')).toBe(address);
    expect(splitLocale(address)).toEqual({
      locale: 'vi',
      path
    });
    expect(splitLocale(path)).toEqual({
      locale: 'en',
      path
    });
  });

  it('drops the /en of an English page while it is built', () => {
    expect(splitLocale('/en/n5')).toEqual({
      locale: 'en',
      path: '/n5'
    });
    expect(splitLocale('/en')).toEqual({
      locale: 'en',
      path: '/'
    });
  });

  it('does not take a path that only starts with the letters vi for Vietnamese', () => {
    expect(splitLocale('/vietnam')).toEqual({
      locale: 'en',
      path: '/vietnam'
    });
  });
});
