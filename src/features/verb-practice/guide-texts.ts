import type { Bilingual } from '@/i18n/bilingual.ts';
import type { VerbMode } from './verbs.ts';

/**
 * The lines of the guide with kanji in them, in ruby markup (`{食|た}べます`). They are not UI
 * messages: ICU reads `{` as a placeholder.
 */
export const GROUP1_TE_EXCEPTION: Bilingual = {
  vi: 'Ngoại lệ duy nhất: {行|い}きます → {行|い}って (không phải {行|い}いて).',
  en: 'The only exception: {行|い}きます → {行|い}って (not {行|い}いて).'
};

const GROUP3_IDENTIFY: Bilingual = {
  vi: 'Chỉ có します, {来|き}ます, các từ có đuôi {来|き}ます như {持|も}って{来|き}ます, {連|つ}れて{来|き}ます và các từ dạng “danh từ + します” như {勉|べん}{強|きょう}します, {電|でん}{話|わ}します. Cẩn thận: 12 động từ sau có đuôi します nhưng là nhóm 1: {話|はな}します, {貸|か}します, {返|かえ}します, {出|だ}します, {思|おも}い{出|だ}します, {無|な}くします, {消|け}します, {押|お}します, {下|お}ろします, {直|なお}します, {探|さが}します, {回|まわ}します. Các động từ đuôi します khác từ bài 1 đến bài 28 đều là nhóm 3.',
  en: 'Only します, {来|き}ます, words ending in {来|き}ます such as {持|も}って{来|き}ます and {連|つ}れて{来|き}ます, and “noun + します” verbs such as {勉|べん}{強|きょう}します and {電|でん}{話|わ}します. Careful: these 12 verbs end in します but are Group 1: {話|はな}します, {貸|か}します, {返|かえ}します, {出|だ}します, {思|おも}い{出|だ}します, {無|な}くします, {消|け}します, {押|お}します, {下|お}ろします, {直|なお}します, {探|さが}します, {回|まわ}します. Every other します verb in lessons 1 to 28 is Group 3.'
};

export const GROUP3_IDENTIFY_TEXTS: Record<VerbMode, Bilingual> = {
  te: {
    vi: 'Chỉ có します, {来|き}ます, các từ có đuôi {来|き}ます như {持|も}って{来|き}ます, {連|つ}れて{来|き}ます và các từ dạng “danh từ + します” như {勉|べん}{強|きょう}します, {電|でん}{話|わ}します.',
    en: 'Only します, {来|き}ます, words ending in {来|き}ます such as {持|も}って{来|き}ます and {連|つ}れて{来|き}ます, and “noun + します” verbs such as {勉|べん}{強|きょう}します and {電|でん}{話|わ}します.'
  },
  nai: GROUP3_IDENTIFY,
  dictionary: GROUP3_IDENTIFY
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
