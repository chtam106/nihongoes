import { rubyPlain, type RubyText } from '@/utils/ruby-text.ts';

/** In lowercase, unlike the names under single kanji (per the user's choice). The usual Hán-Việt of every kanji found in a word of two kanji or more. */
const HAN_VIET: Record<string, string> = {
  日: 'nhật',
  月: 'nguyệt',
  火: 'hỏa',
  水: 'thủy',
  木: 'mộc',
  金: 'kim',
  土: 'thổ',
  山: 'sơn',
  一: 'nhất',
  二: 'nhị',
  三: 'tam',
  四: 'tứ',
  五: 'ngũ',
  六: 'lục',
  七: 'thất',
  八: 'bát',
  九: 'cửu',
  十: 'thập',
  百: 'bách',
  千: 'thiên',
  万: 'vạn',
  円: 'viên',
  学: 'học',
  生: 'sinh',
  先: 'tiên',
  会: 'hội',
  社: 'xã',
  員: 'viên',
  医: 'y',
  者: 'giả',
  本: 'bản',
  中: 'trung',
  国: 'quốc',
  人: 'nhân',
  今: 'kim',
  朝: 'triêu',
  晩: 'vãn',
  時: 'thời',
  分: 'phân',
  半: 'bán',
  午: 'ngọ',
  前: 'tiền',
  後: 'hậu',
  毎: 'mỗi',
  何: 'hà',
  行: 'hành',
  来: 'lai',
  校: 'hiệu',
  週: 'chu',
  去: 'khứ',
  年: 'niên',
  駅: 'dịch',
  電: 'điện',
  車: 'xa',
  自: 'tự',
  転: 'chuyển',
  高: 'cao',
  大: 'đại',
  小: 'tiểu',
  新: 'tân',
  古: 'cổ',
  上: 'thượng',
  下: 'hạ',
  手: 'thủ',
  主: 'chủ',
  食: 'thực',
  物: 'vật',
  近: 'cận',
  間: 'gian',
  右: 'hữu',
  左: 'tả',
  外: 'ngoại',
  女: 'nữ',
  書: 'thư',
  聞: 'văn',
  見: 'kiến',
  話: 'thoại',
  友: 'hữu',
  達: 'đạt',
  茶: 'trà',
  写: 'tả',
  真: 'chân',
  紙: 'chỉ',
  映: 'ánh',
  画: 'họa',
  店: 'điếm',
  英: 'anh',
  語: 'ngữ',
  切: 'thiết',
  旅: 'lữ',
  教: 'giáo',
  勉: 'miễn',
  強: 'cường',
  花: 'hoa',
  雨: 'vũ',
  出: 'xuất',
  売: 'mại',
  使: 'sử',
  暗: 'ám',
  広: 'quảng',
  長: 'trường',
  便: 'tiện',
  利: 'lợi',
  元: 'nguyên',
  気: 'khí',
  親: 'thân',
  有: 'hữu',
  名: 'danh',
  地: 'địa',
  鉄: 'thiết',
  仕: 'sĩ',
  事: 'sự',
  東: 'đông',
  西: 'tây',
  北: 'bắc',
  京: 'kinh',
  料: 'liệu',
  理: 'lý',
  口: 'khẩu',
  曜: 'diệu',
  言: 'ngôn',
  動: 'động',
  漢: 'hán',
  字: 'tự',
  図: 'đồ',
  館: 'quán',
  銀: 'ngân',
  住: 'trú',
  度: 'độ',
  着: 'trước',
  音: 'âm',
  楽: 'lạc',
  道: 'đạo',
  堂: 'đường',
  建: 'kiến',
  病: 'bệnh',
  院: 'viện',
  運: 'vận',
  家: 'gia',
  内: 'nội',
  族: 'tộc',
  兄: 'huynh',
  弟: 'đệ',
  海: 'hải',
  計: 'kế',
  部: 'bộ',
  屋: 'ốc',
  室: 'thất',
  歌: 'ca',
  意: 'ý',
  味: 'vị',
  天: 'thiên',
  泳: 'vịnh',
  研: 'nghiên',
  究: 'cứu',
  韓: 'hàn',
  飛: 'phi',
  機: 'cơ',
  販: 'phiến',
  幹: 'cán',
  線: 'tuyến',
  荷: 'hà',
  彼: 'bỉ',
  辞: 'từ',
  紅: 'hồng',
  喫: 'khiết',
  符: 'phù',
  師: 'sư',
  証: 'chứng',
  番: 'phiên',
  号: 'hiệu',
  島: 'đảo',
  両: 'lưỡng',
  郵: 'bưu',
  局: 'cục',
  用: 'dụng',
  都: 'đô',
  葉: 'diệp',
  美: 'mỹ',
  術: 'thuật',
  所: 'sở',
  議: 'nghị',
  和: 'hòa',
  舞: 'vũ',
  伎: 'kỹ',
  趣: 'thú'
};

/** Words where a kanji takes another of its Hán-Việt. */
const HAN_VIET_WORDS: Record<string, string> = {
  勉強: 'miễn cưỡng',
  銀行: 'ngân hàng',
  銀行員: 'ngân hàng viên',
  社長: 'xã trưởng',
  部長: 'bộ trưởng',
  音楽: 'âm nhạc',
  計画: 'kế hoạch',
  大使館: 'đại sứ quán'
};

/** A word written with two kanji or more and nothing else. */
const KANJI_WORD = /^[\u3400-\u9fff々]{2,}$/;

/**
 * The Hán-Việt of a whole word (per the user's choice): 銀行 -> `ngân hàng`. Nothing for a word with
 * kana or of a single kanji. A test fails when a kanji of a word is missing here.
 */
export function wordHanViet(word: RubyText): string | undefined {
  const plain = rubyPlain(word);

  if (!KANJI_WORD.test(plain)) {
    return undefined;
  }

  // 々 repeats the kanji before it: 時々.
  const names = [...plain].map(
    (char, index, all) => HAN_VIET[char === '々' ? all[index - 1] : char]
  );

  return HAN_VIET_WORDS[plain] ?? (names.every(Boolean) ? names.join(' ') : undefined);
}

/**
 * What a card shows before the meaning: nothing when the meaning already is the Hán-Việt
 * (per the user's choice), as in 銀行 `ngân hàng`.
 */
export function shownHanViet(word: RubyText, meaning: string): string | undefined {
  const hanViet = wordHanViet(word);
  const senses = meaning
    .replace(/\([^)]*\)/g, '')
    .split(/[,;]/)
    .map((sense) => sense.trim().toLowerCase());

  return hanViet && !senses.includes(hanViet) ? hanViet : undefined;
}
