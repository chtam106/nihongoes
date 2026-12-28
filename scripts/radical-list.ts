/**
 * Writes the radicals of `/kanji/radicals` in page order, with both languages and the kanji of the
 * site that carry each one, so the `radical-expert` agent reads what the learner sees without
 * walking the 3,000 lines of `radicals.ts` (see .claude/agents/radical-expert.md).
 *
 *   pnpm radicals:list --from 1 --to 50     (the page's #1 to #50)
 *   pnpm radicals:list                      (all 214)
 *
 * `#N` is the number on the card (stroke order), not the Kangxi number. Writes
 * tmp/radicals/list-NNN-NNN.md (ignored by git).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { RADICAL_COUNT, radicalsInStrokeOrder } from '@/constants/kanji/radicals';
import { kanjiByRadical, kanjiTracksIn } from '@/constants/kanji/tracks';

const OUT_DIR = join('tmp', 'radicals');

const { values } = parseArgs({
  options: {
    from: { type: 'string' },
    to: { type: 'string' }
  }
});
const from = Number(values.from ?? 1);
const to = Number(values.to ?? RADICAL_COUNT);

if (
  !Number.isInteger(from) ||
  !Number.isInteger(to) ||
  from < 1 ||
  to > RADICAL_COUNT ||
  from > to
) {
  throw new Error(`--from and --to take a card number from 1 to ${RADICAL_COUNT}`);
}

const vietnamese = radicalsInStrokeOrder('vi');
const english = radicalsInStrokeOrder('en');

/** Kanji filed under each radical (by Kangxi number), and kanji that hold a glyph as another part. */
const headedBy = kanjiByRadical();
const otherPartOf = new Map<string, string[]>();

for (const track of kanjiTracksIn('vi')) {
  for (const lesson of track.lessons) {
    for (const kanji of lesson.kanji) {
      for (const part of kanji.parts) {
        if (part.role !== 'radical') {
          const list = otherPartOf.get(part.char) ?? [];

          if (!list.includes(kanji.char)) {
            list.push(kanji.char);
          }
          otherPartOf.set(part.char, list);
        }
      }
    }
  }
}

const blocks = vietnamese.slice(from - 1, to).map((radical, offset) => {
  const index = from + offset;
  const en = english[index - 1];
  const glyphs = [radical.char, ...(radical.variants ?? [])];
  const headed = headedBy[radical.number] ?? [];
  const other = [...new Set(glyphs.flatMap((glyph) => otherPartOf.get(glyph) ?? []))].filter(
    (char) => !headed.includes(char)
  );
  const notes = Object.entries(radical.variantNotes ?? {}).map(
    ([glyph, note]) => `${glyph}: ${note} / ${en.variantNotes?.[glyph] ?? '-'}`
  );

  return [
    `## #${index} ${radical.char} (Kangxi ${radical.number}, ${radical.strokes} nét)`,
    `- Biến thể: ${radical.variants?.join(' ') ?? '-'}`,
    ...(notes.length > 0 ? [`- Ghi chú biến thể: ${notes.join(' | ')}`] : []),
    `- Âm Hán Việt: ${radical.hanViet}`,
    `- Nghĩa (vi): ${radical.meaning}`,
    `- Nghĩa (en): ${en.meaning}`,
    `- Khi ghép chữ (vi): ${radical.componentMeaning ?? '-'}`,
    `- Khi ghép chữ (en): ${en.componentMeaning ?? '-'}`,
    `- Là bộ thủ chính của ${headed.length} kanji: ${headed.join('') || '-'}`,
    `- Là thành phần khác trong ${other.length} kanji: ${other.join('') || '-'}`
  ].join('\n');
});

const pad = (value: number) => String(value).padStart(3, '0');
const file = join(OUT_DIR, `list-${pad(from)}-${pad(to)}.md`);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(
  file,
  [
    `# Bộ thủ #${from} đến #${to} (theo số trên thẻ ở /kanji/radicals)`,
    '',
    'Nguồn: `src/constants/kanji/radicals.ts`, kanji lấy từ `src/constants/kanji/lessons.ts`.',
    '',
    blocks.join('\n\n'),
    ''
  ].join('\n')
);

console.log(`${file}: ${blocks.length} radicals`);
