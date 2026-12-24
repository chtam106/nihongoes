import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { getSentenceWriting } from '@/constants/courses/sentence-writing.ts';
import type { CourseLevel, Lesson, VocabItem } from '@/types/course.ts';
import { rubyPlain, type RubyText } from '@/utils/ruby-text.ts';
import { sentenceReading, wordReading } from '@/utils/spoken-reading.ts';

/**
 * Lessons moved to the writing rules of `.claude/rules/japanese-punctuation.md`. Add a lesson here
 * once it is converted.
 */
const CONVERTED: Partial<Record<CourseLevel, readonly number[]>> = { n5: [1, 2, 3, 4] };

/** Kana and full-width Japanese punctuation: what the furigana of a spoken text must spell. */
const SPOKEN_KANA = /^[ぁ-ゖァ-ヺー、。？！・「」…]+$/u;

type Spoken = { text: RubyText; reading: string };

const word = (item: VocabItem): Spoken => ({ text: item.word, reading: wordReading(item) });
const line = ({ ja }: { ja: RubyText }): Spoken => ({ text: ja, reading: sentenceReading(ja) });

/** Every text of a lesson the site reads aloud. */
function spokenOf(lesson: Lesson): Spoken[] {
  return [
    ...[...lesson.vocab, ...(lesson.phrases ?? [])].map(word),
    ...(lesson.conversation ?? []).flatMap((scene) => scene.lines.map(line)),
    ...lesson.grammar.flatMap((point) => [
      ...[
        ...point.examples,
        ...(point.answers?.examples ?? []),
        ...(point.flashcardSentences ?? [])
      ].map(line),
      ...(point.formTables ?? []).flatMap((table) =>
        table.rows.flatMap((row) => [line(row.polite), line(row.plain)])
      )
    ]),
    ...(lesson.reading ?? []).flatMap((passage) => passage.lines.map(line)),
    ...(lesson.reference ?? []).flatMap((block) => {
      if (block.kind === 'vocab') {
        return block.items.map(word);
      }

      if (block.kind === 'list') {
        return block.rows.flatMap(({ ja, number }) => (ja && !number ? [line({ ja })] : []));
      }

      if (block.kind === 'table') {
        return block.rows.flatMap((row) =>
          [row.country, row.person, ...row.languages].map((cell) => ({
            text: cell.ja,
            reading: cell.speech ?? sentenceReading(cell.ja)
          }))
        );
      }

      return [];
    })
  ];
}

/** Sentences that are shown but not read aloud. */
function silentOf(level: CourseLevel, lesson: Lesson): RubyText[] {
  const writing = getSentenceWriting(level, lesson.id);

  return [
    ...lesson.grammar.flatMap((point) =>
      (point.clozes ?? []).flatMap(({ before, answer, after, distractors }) => [
        `${before}${answer}${after}`,
        ...distractors
      ])
    ),
    ...(lesson.reading ?? []).flatMap((passage) =>
      passage.questions.flatMap(({ ja, choices }) => [ja, ...choices.map((choice) => choice.ja)])
    ),
    ...(writing?.grammar ?? []).flatMap((group) => group.items.map((item) => item.ja)),
    ...(writing?.phrases ?? []).map((item) => item.ja)
  ].filter((text): text is RubyText => Boolean(text));
}

const LEVELS: CourseLevel[] = ['n5', 'n4'];
const lessons = LEVELS.flatMap((level) =>
  getCourse(level).lessons.map((lesson) => ({ level, number: lesson.number, lesson }))
);
const converted = lessons.filter(({ level, number }) => CONVERTED[level]?.includes(number));

describe('spoken text', () => {
  it('has the converted lessons to check', () => {
    expect(converted).toHaveLength(Object.values(CONVERTED).flat().length);
  });

  describe.each(converted)('$level lesson $number', ({ level, lesson }) => {
    const spoken = spokenOf(lesson);
    const texts = [...spoken.map(({ text }) => text), ...silentOf(level, lesson)];

    it('spells everything read aloud in kana from its furigana', () => {
      expect(spoken.filter(({ reading }) => !SPOKEN_KANA.test(reading))).toEqual([]);
    });

    it('has no space between words', () => {
      expect(
        texts.filter((text) => /[ \u3000](?!\[)/.test(text.replace(/（\u3000+）/g, '')))
      ).toEqual([]);
    });

    it('ends a question with か？', () => {
      expect(texts.filter((text) => /(?<!そうです)か。/.test(rubyPlain(text)))).toEqual([]);
    });

    it('gives every digit its reading', () => {
      expect(texts.filter((text) => /\d/.test(text.replace(/\{[^{}]*\}/g, '')))).toEqual([]);
    });
  });
});
