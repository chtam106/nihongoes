import { describe, expect, it } from 'vitest';
import { getCourse } from '@/constants/courses/index.ts';
import { getSentenceWriting } from '@/constants/courses/sentence-writing.ts';
import type { CourseLevel, Lesson, TtsText, VocabItem } from '@/types/course.ts';
import { rubyPlain, type RubyText } from '@/utils/ruby-text.ts';
import { isTtsText, ttsOfSentence, ttsOfWord } from '@/utils/tts-text.ts';

/**
 * Lessons moved to the writing rules of `.claude/rules/japanese-punctuation.md` and given a `tts`
 * on everything read aloud. Add a lesson here once it is converted.
 */
const CONVERTED: Partial<Record<CourseLevel, readonly number[]>> = { n5: [4] };

type Spoken = { text: RubyText; tts?: TtsText; expected: string };

const word = (item: VocabItem): Spoken => ({
  text: item.word,
  tts: item.tts,
  expected: ttsOfWord(item)
});
const line = ({ ja, tts }: { ja: RubyText; tts?: TtsText }): Spoken => ({
  text: ja,
  tts,
  expected: ttsOfSentence(ja)
});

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
        return block.rows.flatMap(({ ja, tts, number }) =>
          ja && !number ? [line({ ja, tts })] : []
        );
      }

      if (block.kind === 'table') {
        return block.rows.flatMap((row) =>
          [row.country, row.person, ...row.languages].map((cell) => ({
            ...line(cell),
            expected: cell.speech ?? ttsOfSentence(cell.ja)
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

describe('tts', () => {
  it('matches the furigana wherever it is written', () => {
    const wrong = lessons.flatMap(({ level, number, lesson }) =>
      spokenOf(lesson)
        .filter(({ tts, expected }) => tts !== undefined && tts !== expected)
        .map(({ text, tts, expected }) => `${level}:${number} ${text}: ${tts} -> ${expected}`)
    );

    expect(wrong).toEqual([]);
  });

  it('has the converted lessons to check', () => {
    expect(converted).toHaveLength(Object.values(CONVERTED).flat().length);
  });

  describe.each(converted)('$level lesson $number', ({ level, lesson }) => {
    const spoken = spokenOf(lesson);
    const texts = [...spoken.map(({ text }) => text), ...silentOf(level, lesson)];

    it('has a kana tts on everything read aloud', () => {
      expect(spoken.filter(({ tts }) => !tts || !isTtsText(tts))).toEqual([]);
    });

    it('has no space between words', () => {
      expect(texts.filter((text) => /[ \u3000](?!\[)/.test(text))).toEqual([]);
    });

    it('ends a question with か？', () => {
      expect(texts.filter((text) => /(?<!そうです)か。/.test(rubyPlain(text)))).toEqual([]);
    });

    it('gives every digit its reading', () => {
      expect(texts.filter((text) => /\d/.test(text.replace(/\{[^{}]*\}/g, '')))).toEqual([]);
    });
  });
});
