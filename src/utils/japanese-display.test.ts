import { describe, expect, it } from 'vitest';
import { formatJapaneseDisplay, shownJapanese, spokenJapanese } from '@/utils/japanese-display.ts';

describe('formatJapaneseDisplay', () => {
  it('removes spaces between Japanese words in examples', () => {
    expect(formatJapaneseDisplay('この かばんは わたしのです。')).toBe(
      'このかばんはわたしのです。'
    );
    expect(formatJapaneseDisplay('これは ほんです。')).toBe('これはほんです。');
  });

  it('removes spaces next to digits, 々, brackets and ～ too', () => {
    expect(formatJapaneseDisplay('毎朝 6時に 起きます。')).toBe('毎朝6時に起きます。');
    expect(formatJapaneseDisplay('わたしは 1999年に 生まれました。')).toBe(
      'わたしは1999年に生まれました。'
    );
    expect(formatJapaneseDisplay('時々 お茶を 飲みます。')).toBe('時々お茶を飲みます。');
    expect(formatJapaneseDisplay('先生は 「はい」 と 言いました。')).toBe(
      '先生は「はい」と言いました。'
    );
    expect(formatJapaneseDisplay('iPS 細胞')).toBe('iPS細胞');
  });

  it('keeps a space between two Latin letters', () => {
    expect(formatJapaneseDisplay('New York に 行きます。')).toBe('New Yorkに行きます。');
  });

  it('keeps the spacing of prose with Japanese in it, but joins Japanese words', () => {
    expect(
      formatJapaneseDisplay(
        'Thể thường + んです giải thích lý do. Khi nói dùng んです (×私は ミラーなんです).'
      )
    ).toBe('Thể thường + んです giải thích lý do. Khi nói dùng んです (×私はミラーなんです).');
    expect(formatJapaneseDisplay('Plain form + んです explains a reason (行く んです).')).toBe(
      'Plain form + んです explains a reason (行くんです).'
    );
  });

  it('passes through text without Japanese', () => {
    expect(formatJapaneseDisplay('hello world')).toBe('hello world');
  });
});

describe('shownJapanese', () => {
  it('shows か？ as か。 and keeps the ？ of a question without か', () => {
    expect(shownJapanese('学生ですか？……はい。')).toBe('学生ですか。……はい。');
    expect(shownJapanese('お名前は？')).toBe('お名前は？');
  });

  it('leaves the spoken text alone', () => {
    expect(spokenJapanese('学生ですか？')).toBe('学生ですか？');
  });
});

describe('spokenJapanese', () => {
  it('drops the na-adjective tag so TTS does not say な', () => {
    expect(spokenJapanese('すき [な]')).toBe('すき');
    expect(spokenJapanese('じょうぶ[な]')).toBe('じょうぶ');
    expect(formatJapaneseDisplay('すき [な]')).toBe('すき [な]');
  });

  it('drops every other square-bracket note too', () => {
    expect(spokenJapanese('カレー[ライス]')).toBe('カレー');
    expect(spokenJapanese('[どうも] すみません。')).toBe('すみません。');
    expect(spokenJapanese('おおい [ひとが～]')).toBe('おおい');
    expect(spokenJapanese('めざまし[どけい]')).toBe('めざまし');
  });
});
