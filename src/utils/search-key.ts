import { halfwidthDigits } from '@/utils/japanese-digits.ts';

/**
 * A text folded for searching: lower case, no Vietnamese diacritics (đ -> d), full-width digits
 * as ASCII. Fold both the query and the text it is looked for in.
 */
export function searchKey(text: string): string {
  return halfwidthDigits(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}
