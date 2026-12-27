/**
 * Grades sentences against the answers of the sentence writing page (which itself no longer checks
 * typed answers), so lesson-qa (and the author, for the learner agent) can try the sentences a
 * learner is likely to write from the prompt alone.
 *
 *   pnpm lesson:grade 26              (lists the prompts, without the answers)
 *   pnpm lesson:grade 26 --stdin      (reads lines of `number | sentence`, several per prompt)
 */
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { isSentenceCorrect } from '@/app/[locale]/[jlptLevel]/[lessonId]/sentences/_components/sentence-answer';
import { getSentenceWriting } from '@/constants/courses/sentence-writing';
import { rubyPlain, rubySegments } from '@/utils/ruby-text';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    stdin: {
      type: 'boolean',
      default: false
    }
  }
});
const number = Number(positionals[0]);
const writing = getSentenceWriting(number > 25 ? 'n4' : 'n5', `lesson-${number}`, 'vi');

if (!writing) {
  throw new Error('Usage: pnpm lesson:grade <lesson number> [--stdin]');
}

const items = [...writing.grammar.flatMap((group) => group.items), ...(writing.phrases ?? [])];

if (!values.stdin) {
  console.log(items.map(({ prompt }, index) => `${index + 1} | ${prompt}`).join('\n'));
} else {
  for (const line of readFileSync(0, 'utf8').split('\n')) {
    const [, id, sentence] = /^\s*(\d+)\s*\|\s*(.+?)\s*$/.exec(line) ?? [];
    const item = items[Number(id) - 1];

    if (!item) {
      continue;
    }

    const answer = rubyPlain(item.ja);
    const right = isSentenceCorrect(sentence, answer, rubySegments(item.ja), item.prompt);

    console.log(
      `${right ? 'ĐÚNG' : 'SAI '} ${id} | ${sentence}${right ? '' : ` | đáp án: ${answer}`}`
    );
  }
}
