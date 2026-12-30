import type { VerbMasuRow } from '@/constants/courses/n5/reference/types.ts';
import { spokenWord, type RubyText } from '@/utils/ruby-text.ts';

/**
 * What a cell of the verb tables reads aloud. The cell shows kana only (きって), but the voice needs
 * the verb's kanji to say it right: 切って, not 切手 (a stamp). The kanji comes from the ます form of the
 * row (切ります, きります); a form that starts another way (くる of 来ます) stays in kana.
 */
export function verbSpeech(
  { surface, reading }: Pick<VerbMasuRow, 'surface' | 'reading'>,
  form = `${reading}ます`
): RubyText {
  const kana = `${reading}ます`;
  let shared = 0;

  while (
    shared < surface.length &&
    shared < kana.length &&
    surface[surface.length - 1 - shared] === kana[kana.length - 1 - shared]
  ) {
    shared++;
  }

  const stem = kana.slice(0, kana.length - shared);
  const written = surface.slice(0, surface.length - shared);

  return spokenWord({
    kana: form,
    kanji: form.startsWith(stem) ? `${written}${form.slice(stem.length)}` : form
  });
}
