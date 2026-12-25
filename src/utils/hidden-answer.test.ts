import { describe, expect, it } from 'vitest';

import { withoutAnswer } from './hidden-answer';

describe('withoutAnswer', () => {
  it('shows the word itself as ～', () => {
    expect(withoutAnswer('すぐ', undefined, 'ngay (すぐ 行きます: tôi đi ngay)')).toBe(
      'ngay (～ 行きます: tôi đi ngay)'
    );
    expect(withoutAnswer('どうも。', undefined, 'Cảm ơn. (rút gọn của どうもありがとう)')).toBe(
      'Cảm ơn. (rút gọn của ～ありがとう)'
    );
    expect(withoutAnswer('もう～', undefined, 'thêm ~ nữa (もう一つ)')).toBe('thêm ~ nữa (～一つ)');
    expect(withoutAnswer('～かた', '～方', 'cách ~ (使います → 使い方)')).toBe(
      'cách ~ (使います → 使い～)'
    );
  });

  it('hides a verb in its other forms', () => {
    expect(withoutAnswer('しります', '知ります', 'biết (知っています / 知りません)')).toBe(
      'biết (～ / ～)'
    );
    expect(withoutAnswer('つかれます', '疲れます', 'mệt (疲れました)')).toBe('mệt (～)');
  });

  it('hides the parts of a set phrase, in other forms too', () => {
    expect(
      withoutAnswer(
        'のどがかわきます。',
        'のどが渇きます。',
        'Khát nước. (のど: cổ họng. Đang khát thì nói のどが 渇きました)'
      )
    ).toBe('Khát nước. (～: cổ họng. Đang khát thì nói ～)');
    expect(
      withoutAnswer(
        '～がいたいです。',
        '～が痛いです。',
        'Đau ~. (のどが 痛いです: đau họng, 痛い là tính từ い)'
      )
    ).toBe('Đau ~. (のどが ～: đau họng, ～ là tính từ い)');
    expect(
      withoutAnswer(
        'しんごうをみぎへまがってください。',
        '信号を右へ曲がってください。',
        'Rẽ phải. (信号: đèn tín hiệu, 曲がります: rẽ)'
      )
    ).toBe('Rẽ phải. (～: đèn tín hiệu, ～: rẽ)');
    expect(withoutAnswer('～でございます。', undefined, '1,680円で ございます')).toBe(
      '1,680円で ～'
    );
  });

  it('hides a word without its polite お', () => {
    expect(withoutAnswer('おしごと', 'お仕事', 'công việc (của mình thì nói しごと)')).toBe(
      'công việc (của mình thì nói ～)'
    );
    expect(withoutAnswer('おきます', '置きます', 'đặt (khác 起きます)')).toBe(
      'đặt (khác 起きます)'
    );
  });

  it('leaves other words, particles and Latin alone', () => {
    expect(withoutAnswer('せ', '背', 'chiều cao (背が 高い: cao)')).toBe(
      'chiều cao (～が 高い: cao)'
    );
    expect(withoutAnswer('うたいます', '歌います', 'hát (歌を～)')).toBe('hát (歌を～)');
    expect(withoutAnswer('シーディー', 'CD', 'đĩa CD')).toBe('đĩa CD');
    expect(withoutAnswer('え', '絵', 'tranh (かんがえ)')).toBe('tranh (かんがえ)');
  });
});
