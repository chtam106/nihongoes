/**
 * Full-width digits as half-width ones (`２日` -> `2日`). Japanese text is written with full-width
 * digits; what must not depend on their width (clip names, card ids, search, a typed answer) goes
 * through this first.
 */
export function halfwidthDigits(text: string): string {
  return text.replace(/[０-９]/g, (digit) => String.fromCharCode(digit.charCodeAt(0) - 0xfee0));
}
