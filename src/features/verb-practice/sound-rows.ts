/** The five rows of the kana chart a Group 1 verb moves through. */
export type SoundRowName = 'あ' | 'い' | 'う' | 'え' | 'お';

/**
 * The sound before ます of a Group 1 verb, in each of the five rows: one column a sound, in the
 * order of the い row. The あ row of い is わ, not あ (かいます → かわない).
 */
export const GROUP1_SOUND_ROWS: Record<SoundRowName, readonly string[]> = {
  あ: ['わ', 'か', 'が', 'さ', 'た', 'な', 'ば', 'ま', 'ら'],
  い: ['い', 'き', 'ぎ', 'し', 'ち', 'に', 'び', 'み', 'り'],
  う: ['う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む', 'る'],
  え: ['え', 'け', 'げ', 'せ', 'て', 'ね', 'べ', 'め', 'れ'],
  お: ['お', 'こ', 'ご', 'そ', 'と', 'の', 'ぼ', 'も', 'ろ']
};

export const SOUND_ROW_NAMES = Object.keys(GROUP1_SOUND_ROWS) as SoundRowName[];

/** Each い-row sound next to its sound in another row: `[['い', 'わ'], ['き', 'か'], ...]`. */
export function soundShifts(row: SoundRowName): [string, string][] {
  return GROUP1_SOUND_ROWS.い.map((from, index) => [from, GROUP1_SOUND_ROWS[row][index]]);
}
