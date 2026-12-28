'use client';

import { Fragment, useMemo, type ReactNode } from 'react';
import { Box, Stack } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { SectionNav } from '@/components/section-nav';
import { Blank } from './blank.tsx';
import { ChoiceLine } from './choice-line.tsx';
import { KanjiLookup } from './kanji-lookup.tsx';
import { QuizResult, useQuizRound } from './quiz-result.tsx';
import {
  Sheet,
  SheetHeader,
  SheetHint,
  SheetKanjiBox,
  SheetNote,
  SheetSection,
  WholeJapanese
} from './sheet.tsx';
import { StrokeTable } from './stroke-table.tsx';
import { TargetLine } from './target-line.tsx';
import { UsageSection } from './usage-section.tsx';
import { WordGroupTitle, WordGroups } from './word-rows.tsx';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { rubyTextParts } from '@/utils/ruby-text.ts';
import type { KanjiN5Unit } from '@/constants/kanji-n5/index.ts';
import type { SummaryCell, SummaryTable, UnitContent, UnitPart } from './unit-content.ts';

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
  table: SummaryTable;
};

/** A small table that sums up the words of a page. */
function Summary({ table }: SummaryProps) {
  const furigana = table.rows.some((row) =>
    row.some((cell) => typeof cell !== 'string' && cell.ja.includes('{'))
  );

  return (
    <>
      <WordGroupTitle sx={{ mt: 4 }}>{table.title}</WordGroupTitle>
      <Box sx={{ overflowX: 'auto' }}>
        <Box
          component="table"
          sx={{
            ...TABLE_SX,
            // The note belongs to the table: no extra space between them.
            ...(table.notes && { mb: 0 }),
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

type PartSheetProps = {
  /** `4-A` */
  label: string;
  part: UnitPart;
  lookup: UnitContent['lookup'];
  firstNumber: number;
};

/** Page A or B of a unit: reading, writing, use. */
function PartSheet({ label, part, lookup, firstNumber }: PartSheetProps) {
  const { t } = useTranslation();

  return (
    <Sheet id={label.toLowerCase()}>
      <SheetHeader label={label} kanji={lookup} firstNumber={firstNumber} />
      <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.reading')}>
        <WordGroups groups={part.groups} />
        {part.tables?.map((table) => (
          <Summary key={table.title} table={table} />
        ))}
      </SheetSection>
      <SheetSection numeral="Ⅱ" title="{書|か}き{方|かた}" meaning={t('kanjiN5.writing')}>
        <StrokeTable kanji={part.kanji} />
        <SheetNote lines={part.lookAlikes} />
      </SheetSection>
      <UsageSection items={part.usage} />
    </Sheet>
  );
}

const FULL_WIDTH_ZERO = '０'.charCodeAt(0);

/** `12` -> `１２`, for the Japanese labels. */
function fullWidth(number: number): string {
  return String(number).replace(/\d/g, (digit) =>
    String.fromCharCode(FULL_WIDTH_ZERO + Number(digit))
  );
}

type UnitSheetsProps = {
  unit: KanjiN5Unit;
  /** The page in one language, picked by the server page. */
  content: UnitContent;
  /** The unit's own opening picture. */
  picture: ReactNode;
  /** Draws a figure that a task names. */
  renderFigure?: (name: string) => ReactNode;
};

/** A unit laid out like the workbook: picture, page A, page B, tasks, quiz, reference. */
export function UnitSheets({ unit, content, picture, renderFigure }: UnitSheetsProps) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const { partA, partB, tasks, readingQuiz, kanjiQuiz, meaningQuiz, lookup } = content;
  const { number, firstNumber } = unit;
  const kanjiInA = partA.kanji.length;
  const quizIds = useMemo(
    () =>
      [readingQuiz, kanjiQuiz, meaningQuiz].flatMap((questions, part) =>
        questions.map((_, index) => `quiz-${part + 1}-${index + 1}`)
      ),
    [readingQuiz, kanjiQuiz, meaningQuiz]
  );
  const quiz = useQuizRound(quizIds);
  const sections = useMemo(
    () => [
      {
        id: 'opening',
        label: t('kanjiN5.opening')
      },
      {
        id: `${number}-a`,
        label: `${number}-A`
      },
      {
        id: `${number}-b`,
        label: `${number}-B`
      },
      {
        id: 'doctor',
        label: t('kanjiN5.doctor')
      },
      {
        id: 'quiz',
        label: t('kanjiN5.quiz')
      },
      {
        id: 'lookup',
        label: t('kanjiN5.lookup')
      }
    ],
    [t, number]
  );

  return (
    <>
      <Stack spacing={7}>
        <Sheet id="opening">
          <SheetKanjiBox kanji={unit.kanji} />
          {picture}
        </Sheet>

        <PartSheet
          label={`${number}-A`}
          part={partA}
          lookup={lookup.slice(0, kanjiInA)}
          firstNumber={firstNumber}
        />
        <PartSheet
          label={`${number}-B`}
          part={partB}
          lookup={lookup.slice(kanjiInA)}
          firstNumber={firstNumber + kanjiInA}
        />

        <Sheet id="doctor">
          <SheetHeader
            labelPrefix={fullWidth(number)}
            label="{漢|かん}{字|じ}{博士|はかせ}"
            title={t('kanjiN5.doctor')}
          />
          {tasks.map(({ title, hint, figure, questions }, taskIndex) => (
            <SheetSection
              key={title}
              numeral={TASK_NUMERALS[taskIndex]}
              title="タスク"
              meaning={title}
            >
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

        <Sheet id="quiz">
          <SheetHeader
            labelPrefix={`ユニット${fullWidth(number)}`}
            label="クイズ"
            title={t('kanjiN5.quiz')}
          />
          <SheetSection
            numeral="Ⅰ"
            title="{読|よ}み{方|かた}"
            meaning={t('kanjiN5.readingQuestion')}
          >
            {readingQuiz.map(({ ja, meaning, choices, answer, word }, index) => (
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
          <SheetSection numeral="Ⅱ" title="{漢|かん}{字|じ}" meaning={t('kanjiN5.kanjiQuestion')}>
            {kanjiQuiz.map(({ reading, after, choices, answer, word }, index) => (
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
          <SheetSection numeral="Ⅲ" title="{意|い}{味|み}" meaning={t('kanjiN5.meaningQuestion')}>
            {meaningQuiz.map(({ kanji, choices, answer, word }, index) => (
              <ChoiceLine
                key={quiz.questionKey(`quiz-3-${index + 1}`)}
                {...quiz.question(`quiz-3-${index + 1}`)}
                number={index + 1}
                choices={choices}
                answer={answer}
                choicesLang={locale}
                translation={`${kanji}: ${answer}`}
                solution={word}
              >
                <Box
                  lang="ja"
                  sx={{
                    fontSize: '1.75rem',
                    lineHeight: 1.4
                  }}
                >
                  {kanji}
                </Box>
              </ChoiceLine>
            ))}
          </SheetSection>
          <QuizResult {...quiz.result} />
        </Sheet>

        <Sheet id="lookup">
          <SheetHeader label="{漢|かん}{字|じ}" title={t('kanjiN5.lookup')} />
          <SheetNote lines={[t('kanjiN5.extraWords')]} />
          <KanjiLookup entries={lookup} firstNumber={firstNumber} />
        </Sheet>
      </Stack>
      <SectionNav items={sections} />
    </>
  );
}
