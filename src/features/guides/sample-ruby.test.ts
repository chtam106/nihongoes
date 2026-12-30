import { describe, expect, it } from 'vitest';
import { rubySegmentsIn, withoutRuby, withTiedWaveDash } from './sample-ruby.ts';

describe('sample word furigana', () => {
  it('lists the segments of the sample words once', () => {
    expect(rubySegmentsIn(['{書|か}きます', '{食|た}べます', 'します', '{書|か}く'])).toEqual([
      '{書|か}',
      '{食|た}'
    ]);
  });

  it('takes those segments off everywhere and leaves the other words alone', () => {
    const content = {
      form: '{書|か}かない',
      notes: ['{書|か}いて, {読|よ}んで', '{来|き}ます → {来|こ}ない'],
      lesson: 17
    };

    expect(withoutRuby(content, ['{書|か}', '{食|た}'])).toEqual({
      form: '書かない',
      notes: ['書いて, {読|よ}んで', '{来|き}ます → {来|こ}ない'],
      lesson: 17
    });
  });

  it('ties a wave dash to the word after it, and to nothing else', () => {
    expect(withTiedWaveDash({ note: 'Các mẫu 〜たい, 〜に {行|い}きます và A 〜 B' })).toEqual({
      note: 'Các mẫu 〜\u2060たい, 〜\u2060に {行|い}きます và A 〜 B'
    });
  });
});
