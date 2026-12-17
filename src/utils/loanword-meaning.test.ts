import { describe, expect, it } from 'vitest';

import { withoutSourceWord } from './loanword-meaning';

describe('withoutSourceWord', () => {
  it('drops the English source word of a katakana loanword', () => {
    expect(withoutSourceWord('カード', 'card - thẻ (ngân hàng)')).toBe('thẻ (ngân hàng)');
    expect(withoutSourceWord('インスタントラーメン', 'instant ramen - mì ăn liền, mì gói')).toBe(
      'mì ăn liền, mì gói'
    );
    expect(withoutSourceWord('フランス', 'France - Pháp')).toBe('Pháp');
  });

  it('keeps meanings without that prefix', () => {
    expect(withoutSourceWord('パン', 'bánh mì')).toBe('bánh mì');
    expect(withoutSourceWord('カード', 'card')).toBe('card');
  });

  it('leaves words that are not katakana only alone', () => {
    expect(withoutSourceWord('き', 'mộc - cây')).toBe('mộc - cây');
    expect(withoutSourceWord('けしゴム', 'eraser - cục tẩy')).toBe('eraser - cục tẩy');
  });
});
