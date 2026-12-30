/**
 * Writes what the lessons before a given one teach, one line per word and per grammar point, so
 * lesson-qa can compare a new lesson with all of them without opening each lesson file (see "Nối
 * tiếp các bài trước" in .claude/agents/lesson-qa.md). Every level counts: they are one course.
 *
 *   pnpm lesson:taught --before 27     (lessons 1 to 26)
 *   pnpm lesson:taught                 (every lesson)
 *
 * Writes tu-vung.txt and ngu-phap.txt in .learners/giao-vien (ignored by git).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { getCourse } from '@/constants/courses';
import { COURSE_LEVELS } from '@/constants/courses/levels';
import type { GrammarPoint, VocabItem } from '@/types/course';
import { localizeGrammarPattern } from '@/utils/grammar-pattern';
import { rubyPlain, vocabKana } from '@/utils/ruby-text';

const OUT_DIR = join('.learners', 'giao-vien');

const { values } = parseArgs({ options: { before: { type: 'string' } } });
const before = values.before === undefined ? Infinity : Number(values.before);

if (Number.isNaN(before)) {
  throw new Error('--before takes a lesson number');
}

const lessons = COURSE_LEVELS.flatMap((level) => getCourse(level, 'vi').lessons)
  .filter((lesson) => lesson.number < before)
  .sort((a, b) => a.number - b.number);

function wordLine(number: number, kind: string, item: VocabItem) {
  const plain = rubyPlain(item.word);
  const kana = vocabKana(item);
  const word = kana === plain ? plain : `${plain} (${kana})`;

  return `${number} | ${kind} | ${word} | ${item.partOfSpeech} | ${item.meaning}`;
}

/** The first two sentences say what the point is for; the rest is forms and notes. */
function pointLine(number: number, index: number, point: GrammarPoint) {
  const example = point.examples[0] ?? point.answers?.examples[0];
  const explanation = rubyPlain(point.explanation ?? '')
    .split('\n')[0]
    .split(/(?<=\.) /)
    .slice(0, 2)
    .join(' ');

  return [
    `${number}.${index + 1}`,
    rubyPlain(localizeGrammarPattern(point.pattern)),
    rubyPlain(point.title ?? ''),
    explanation,
    example ? rubyPlain(example.ja) : '-'
  ].join(' | ');
}

const words = lessons.flatMap(({ number, vocab, phrases, reference }) => [
  ...vocab.map((item) => wordLine(number, 'từ', item)),
  ...(phrases ?? []).map((item) => wordLine(number, 'mẫu câu', item)),
  ...(reference ?? []).flatMap((block) =>
    block.kind === 'vocab' ? block.items.map((item) => wordLine(number, 'tham khảo', item)) : []
  )
]);
const points = lessons.flatMap(({ number, grammar }) =>
  grammar.map((point, index) => pointLine(number, index, point))
);

mkdirSync(OUT_DIR, { recursive: true });

for (const [name, head, lines] of [
  ['tu-vung.txt', 'bài | loại | từ (cách đọc) | từ loại | nghĩa', words],
  ['ngu-phap.txt', 'bài.điểm | mẫu | tên | giải thích (hai câu đầu) | ví dụ', points]
] as const) {
  const path = join(OUT_DIR, name);

  writeFileSync(path, `${[head, ...lines].join('\n')}\n`);
  console.log(`${path}: ${lines.length} lines, ${lessons.length} lessons`);
}
