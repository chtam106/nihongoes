'use client';

import { Fragment, type ReactNode } from 'react';
import { Box } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { Blank } from './blank.tsx';
import { ChoiceLine } from './choice-line.tsx';
import type { useQuizRound } from './quiz-result.tsx';
import { Sheet, SheetHeader, SheetHint, SheetNote, SheetSection, WholeJapanese } from './sheet.tsx';
import { TargetLine } from './target-line.tsx';
import { WordGroupTitle } from './word-rows.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import { rubyTextParts } from '@/utils/ruby-text.ts';
import type { KanjiQuestion } from './questions.ts';
import type { SummaryCell, SummaryTable, UnitTask, WordQuestion } from './unit-content.ts';

const TABLE_SX = {
  borderCollapse: 'collapse',
  mb: 2.5,
  '& th, & td': {
    border: 1,
    borderColor: 'grey.700',
    px: {
      xs: 0.5,
      sm: 1.5
    },
    py: 0.5,
    fontSize: '1.125rem',
    fontWeight: 400,
    textAlign: 'left',
    // The first lines of a row stand level when one cell wraps.
    verticalAlign: 'baseline'
  },
  // A Vietnamese or English cell is as big as the notes around it.
  '& tbody :is(th, td):not([lang])': { fontSize: '1rem' },
  '& thead th': {
    fontSize: '1rem',
    color: 'text.secondary'
  }
} as const;

const TASK_NUMERALS = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ'];

type CellProps = {
  cell: SummaryCell;
  /** A head of a column or a row; a plain cell without it. */
  scope?: 'col' | 'row';
};

function Cell({ cell, scope }: CellProps) {
  const japanese = typeof cell !== 'string';

  return (
    <Box component={scope ? 'th' : 'td'} scope={scope} lang={japanese ? 'ja' : undefined}>
      {japanese &&
        cell.ja.split('、').map((word, index, all) => (
          // A list breaks between its words, never inside one.
          <Fragment key={index}>
            <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
              <FuriganaText {...rubyTextParts(word)} />
              {index < all.length - 1 && '、'}
            </Box>
            <wbr />
          </Fragment>
        ))}
      {!japanese && <WholeJapanese text={cell} />}
    </Box>
  );
}

type SummaryProps = {
  titleComponent?: 'h3' | 'h4';
  table: SummaryTable;
  /** Widths of the columns in percent, for tables that share one shape; by default as wide as the text. */
  widths?: Readonly<Record<'xs' | 'sm', readonly number[]>>;
};

/** A small table that sums up the words of a page. */
export function Summary({ titleComponent, table, widths }: SummaryProps) {
  const furigana = table.rows.some((row) =>
    row.some((cell) => typeof cell !== 'string' && cell.ja.includes('{'))
  );

  return (
    <>
      <WordGroupTitle component={titleComponent} sx={{ mt: 4 }}>
        {table.title}
      </WordGroupTitle>
      <Box sx={{ overflowX: 'auto' }}>
        <Box
          component="table"
          sx={{
            ...TABLE_SX,
            // The note belongs to the table: no extra space between them.
            ...(table.notes && { mb: 0 }),
            ...(widths && {
              width: '100%',
              tableLayout: 'fixed',
              ...Object.fromEntries(
                widths.xs.map((width, index) => [
                  `& thead th:nth-of-type(${index + 1})`,
                  {
                    width: {
                      xs: `${width}%`,
                      sm: `${widths.sm[index]}%`
                    }
                  }
                ])
              )
            }),
            // Room for the furigana above the words.
            ...(furigana && {
              '& tbody [lang]': {
                pt: 2.75,
                pb: 0.5
              }
            })
          }}
        >
          <thead>
            <tr>
              {table.columns.map((cell, index) => (
                <Cell key={index} cell={cell} scope="col" />
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, index) => (
              <tr key={index}>
                {row.map((cell, column) => (
                  <Cell key={column} cell={cell} scope={column === 0 ? 'row' : undefined} />
                ))}
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
      {table.notes && <SheetNote lines={table.notes} />}
    </>
  );
}

const FULL_WIDTH_ZERO = '０'.charCodeAt(0);

/** `12` -> `１２`, for the Japanese labels. */
export function fullWidth(number: number): string {
  return String(number).replace(/\d/g, (digit) =>
    String.fromCharCode(FULL_WIDTH_ZERO + Number(digit))
  );
}

type DoctorSheetProps = {
  /** Number of the unit. */
  number: number;
  tasks: readonly UnitTask[];
  /** Draws a figure that a task names. */
  renderFigure?: (name: string) => ReactNode;
};

/** The `漢字博士` page: the tasks of a unit. */
export function DoctorSheet({ number, tasks, renderFigure }: DoctorSheetProps) {
  const { t } = useTranslation();

  return (
    <Sheet id="doctor">
      <SheetHeader
        labelPrefix={fullWidth(number)}
        label="{漢|かん}{字|じ}{博士|はかせ}"
        title={t('kanjiN5.doctor')}
      />
      {tasks.map(({ title, hint, figure, questions }, taskIndex) => (
        <SheetSection key={title} numeral={TASK_NUMERALS[taskIndex]} title="タスク" meaning={title}>
          <SheetHint parts={hint} />
          {figure && <Box sx={{ mb: 2.5 }}>{renderFigure?.(figure)}</Box>}
          {questions.map((question, index) => (
            <ChoiceLine
              key={index}
              number={index + 1}
              choices={question.choices}
              answer={question.answer}
              translation={question.why}
              solution={question.word}
            >
              {question.figure && (
                <Box sx={{ display: 'flex' }}>
                  {/* An empty line of text, so the question number stands at the top. */}
                  <span aria-hidden>{'\u200b'}</span>
                  {renderFigure?.(question.figure)}
                </Box>
              )}
              {question.ja && <TargetLine ja={question.ja} />}
            </ChoiceLine>
          ))}
        </SheetSection>
      ))}
    </Sheet>
  );
}

type Quiz = ReturnType<typeof useQuizRound>;

type ReadingQuizProps = {
  quiz: Quiz;
  questions: readonly WordQuestion[];
};

/** `Ⅰ` of a unit quiz: how the underlined word is read. Its questions are `quiz-1-N`. */
export function ReadingQuiz({ quiz, questions }: ReadingQuizProps) {
  const { t } = useTranslation();

  return (
    <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.readingQuestion')}>
      {questions.map(({ ja, meaning, choices, answer, word }, index) => (
        <ChoiceLine
          key={quiz.questionKey(`quiz-1-${index + 1}`)}
          {...quiz.question(`quiz-1-${index + 1}`)}
          number={index + 1}
          choices={choices}
          answer={answer}
          translation={meaning}
          solution={word}
        >
          <TargetLine ja={ja} />
        </ChoiceLine>
      ))}
    </SheetSection>
  );
}

type KanjiQuizProps = {
  quiz: Quiz;
  questions: readonly KanjiQuestion[];
};

/** `Ⅱ` of a unit quiz: the kanji for a reading. Its questions are `quiz-2-N`. */
export function KanjiQuiz({ quiz, questions }: KanjiQuizProps) {
  const { t } = useTranslation();

  return (
    <SheetSection numeral="Ⅱ" title="{漢|かん}{字|じ}" meaning={t('kanjiN5.kanjiQuestion')}>
      {questions.map(({ reading, after, choices, answer, word }, index) => (
        <ChoiceLine
          key={quiz.questionKey(`quiz-2-${index + 1}`)}
          {...quiz.question(`quiz-2-${index + 1}`)}
          number={index + 1}
          choices={choices}
          answer={answer}
          solution={word}
        >
          {(solved) => (
            <Box
              lang="ja"
              sx={{
                fontSize: '1.25rem',
                lineHeight: 1.7
              }}
            >
              <Blank reading={reading} filled={solved ? answer : undefined} />
              {after && <FuriganaText {...rubyTextParts(after)} />}
            </Box>
          )}
        </ChoiceLine>
      ))}
    </SheetSection>
  );
}
