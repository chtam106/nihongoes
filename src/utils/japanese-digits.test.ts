import { describe, expect, it } from 'vitest';

import { flashcardCardId } from '@/constants/flashcards/collections.ts';
import { voicevoxAudioPath } from '@/constants/voicevox.ts';

import { halfwidthDigits } from './japanese-digits.ts';

describe('halfwidthDigits', () => {
  it('turns only the full-width digits', () => {
    expect(halfwidthDigits('１,２００円の本を２冊、3日')).toBe('1,200円の本を2冊、3日');
  });

  it('keeps clip names and card ids the same for both widths', () => {
    expect(voicevoxAudioPath('２日です。')).toBe(voicevoxAudioPath('2日です。'));
    expect(flashcardCardId('n5', 5, '{２日|ふつか}')).toBe('n5:5:2日');
  });
});
