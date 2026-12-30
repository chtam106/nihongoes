import type { Bilingual } from '@/i18n/bilingual.ts';
import type { RubyText } from '@/utils/ruby-text.ts';
import type { VerbMode } from './verbs.ts';

/**
 * The lines of the guide with kanji in them, in ruby markup (`{食|た}べます`). They are not UI
 * messages: ICU reads `{` as a placeholder.
 */
export const GROUP1_TE_EXCEPTION: Bilingual = {
  vi: 'Ngoại lệ duy nhất: {行|い}きます → {行|い}って (không phải {行|い}いて).',
  en: 'The only exception: {行|い}きます → {行|い}って (not {行|い}いて).'
};

/** A verb in a list of the guide, with what it means where that tells it from another verb. */
export type GuideVerb<T = string> = {
  ja: RubyText;
  meaning?: T;
};

/** The N5 verbs with an い-row sound before ます that are still Group 2. */
export const GROUP2_EXCEPTIONS: GuideVerb<Bilingual>[] = [
  {
    ja: 'います',
    meaning: {
      vi: 'có, ở',
      en: 'to be, to exist'
    }
  },
  {
    ja: 'みます',
    meaning: {
      vi: 'xem, nhìn',
      en: 'to look, to watch'
    }
  },
  {
    ja: 'おきます',
    meaning: {
      vi: 'thức dậy',
      en: 'to get up'
    }
  },
  {
    ja: 'かります',
    meaning: {
      vi: 'mượn, thuê',
      en: 'to borrow, to rent'
    }
  },
  {
    ja: 'できます',
    meaning: {
      vi: 'có thể, làm được',
      en: 'can, to be able to'
    }
  },
  {
    ja: 'あびます',
    meaning: {
      vi: 'tắm vòi sen',
      en: 'to take a shower'
    }
  },
  {
    ja: 'おります',
    meaning: {
      vi: 'xuống xe',
      en: 'to get off'
    }
  },
  {
    ja: 'きます',
    meaning: {
      vi: 'mặc',
      en: 'to wear'
    }
  },
  {
    ja: 'たります',
    meaning: {
      vi: 'đủ',
      en: 'to be enough'
    }
  }
];

/**
 * After the list of Group 2 verbs with an い-row sound: the ones N4 adds, then how to tell the
 * other い-row verbs. Not a UI message, since it holds furigana.
 */
export const GROUP2_EXCEPTIONS_NOTE: Bilingual = {
  vi: 'Các bài N4 có thêm {煮|に}ます, {過|す}ぎます, {落|お}ちます, ... cũng là nhóm 2. Các động từ N5 khác có âm hàng い đều là nhóm 1, trừ các động từ nhóm 3 (します, {来|き}ます và các từ ghép với chúng). Phải đúng cả từ, không phải chỉ giống phần đuôi: みます là nhóm 2, còn よみます, やすみます là nhóm 1. Một số từ đọc giống nhau nhưng là từ khác nhau: おきます (thức dậy) là nhóm 2, おきます (đặt, để) là nhóm 1; きます (mặc) là nhóm 2, きます (đến) là nhóm 3.',
  en: 'The N4 lessons add more, such as {煮|に}ます, {過|す}ぎます and {落|お}ちます, which are also Group 2. Every other N5 verb with an い-row sound is Group 1, except the Group 3 verbs (します, {来|き}ます and the verbs built on them). The whole word has to match, not just its ending: みます is Group 2, but よみます and やすみます are Group 1. Some verbs sound the same but are different words: おきます (to get up) is Group 2, おきます (to put) is Group 1; きます (to wear) is Group 2, きます (to come) is Group 3.'
};

/** How to spot a Group 3 verb. */
export const GROUP3_IDENTIFY_MAIN: Bilingual = {
  vi: 'Chỉ có します, {来|き}ます, các từ có đuôi {来|き}ます như {持|も}って{来|き}ます, {連|つ}れて{来|き}ます và các từ dạng "danh từ + します" như {勉|べん}{強|きょう}します, {電|でん}{話|わ}します.',
  en: 'Only します, {来|き}ます, words ending in {来|き}ます such as {持|も}って{来|き}ます and {連|つ}れて{来|き}ます, and "noun + します" verbs such as {勉|べん}{強|きょう}します and {電|でん}{話|わ}します.'
};

/** Before the list of します verbs that are Group 1. */
export const GROUP3_SHIMASU_LEAD: Bilingual = {
  vi: 'Cẩn thận: 12 động từ sau có đuôi します nhưng là nhóm 1',
  en: 'Careful: these 12 verbs end in します but are Group 1'
};

/** The verbs that end in します but are Group 1. */
export const GROUP3_SHIMASU_GROUP1: GuideVerb<Bilingual>[] = [
  { ja: '{話|はな}します' },
  { ja: '{貸|か}します' },
  { ja: '{返|かえ}します' },
  { ja: '{出|だ}します' },
  { ja: '{思|おも}い{出|だ}します' },
  { ja: '{無|な}くします' },
  { ja: '{消|け}します' },
  { ja: '{押|お}します' },
  { ja: '{下|お}ろします' },
  { ja: '{直|なお}します' },
  { ja: '{探|さが}します' },
  { ja: '{回|まわ}します' }
];

/** After the list: where the list stops, and the verbs that come later. */
export const GROUP3_SHIMASU_NOTE: Bilingual = {
  vi: 'Danh sách này tính đến hết bài 28, mọi động từ đuôi します khác trong các bài đó đều là nhóm 3. Từ bài 29 có thêm {落|お}とします, {戻|もど}します, {壊|こわ}します, {渡|わた}します, ... cũng là nhóm 1.',
  en: 'This list covers lessons 1 to 28, where every other します verb is Group 3. From Lesson 29 on there are more Group 1 verbs, such as {落|お}とします, {戻|もど}します, {壊|こわ}します and {渡|わた}します.'
};

/** `lead: verb (meaning), verb.`: a list of verbs as one sentence. */
export function verbListSentence(lead: string, verbs: GuideVerb[]): string {
  const items = verbs.map(({ ja, meaning }) => (meaning ? `${ja} (${meaning})` : ja));

  return `${lead}: ${items.join(', ')}.`;
}

/** The guide of the て form does not list them: that lesson comes before those verbs. */
export const LISTS_SHIMASU_GROUP1: Record<VerbMode, boolean> = {
  te: false,
  nai: true,
  dictionary: true
};

export const GROUP3_RULES: Record<VerbMode, Bilingual> = {
  te: {
    vi: 'Giống nhóm 2: bỏ ます, thêm て.',
    en: 'Same as Group 2: drop ます and add て.'
  },
  nai: {
    vi: 'します: bỏ ます, thêm ない. Riêng {来|き}ます phải đổi cách đọc: きます → こない ({持|も}って{来|き}ます → もってこない).',
    en: 'します: drop ます and add ない. {来|き}ます is the odd one: the reading changes, きます → こない ({持|も}って{来|き}ます → もってこない).'
  },
  dictionary: {
    vi: 'します → する. Riêng {来|き}ます phải đổi cách đọc: きます → くる ({持|も}って{来|き}ます → もってくる).',
    en: 'します → する. {来|き}ます changes its reading: きます → くる ({持|も}って{来|き}ます → もってくる).'
  }
};

export const GROUP2_EXAMPLES: Record<VerbMode, string[]> = {
  te: ['{食|た}べます → {食|た}べて', '{見|み}ます → {見|み}て'],
  nai: ['{食|た}べます → {食|た}べない', '{見|み}ます → {見|み}ない'],
  dictionary: ['{食|た}べます → {食|た}べる', '{見|み}ます → {見|み}る']
};

export const GROUP3_EXAMPLES: Record<VerbMode, string[]> = {
  te: [
    'します → して',
    '{来|き}ます → {来|き}て',
    '{勉|べん}{強|きょう}します → {勉|べん}{強|きょう}して'
  ],
  nai: [
    'します → しない',
    '{来|き}ます → {来|こ}ない',
    '{勉|べん}{強|きょう}します → {勉|べん}{強|きょう}しない'
  ],
  dictionary: [
    'します → する',
    '{来|き}ます → {来|く}る',
    '{勉|べん}{強|きょう}します → {勉|べん}{強|きょう}する'
  ]
};
