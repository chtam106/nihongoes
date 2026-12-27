import { describe, expect, it } from 'vitest';
import { pageFirstTitle } from '@/i18n/seo-meta.ts';

describe('pageFirstTitle', () => {
  it('puts the page first and the site name last', () => {
    expect(pageFirstTitle('Nihongoes | JLPT N5 | Minna no Nihongo | Bài 5: Bạn đi đâu?')).toBe(
      'Bài 5: Bạn đi đâu? | Minna no Nihongo | JLPT N5 | Nihongoes'
    );
  });

  it('keeps a title with one part after the site name', () => {
    expect(pageFirstTitle('Nihongoes | Flashcards')).toBe('Flashcards | Nihongoes');
  });
});
