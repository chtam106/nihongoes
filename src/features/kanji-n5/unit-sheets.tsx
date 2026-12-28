'use client';

import { useMemo, type ReactNode } from 'react';
import { Box, Stack } from '@mui/material';
import { SectionNav } from '@/components/section-nav';
import { ChoiceLine } from './choice-line.tsx';
import { KanjiLookup } from './kanji-lookup.tsx';
import { QuizResult, useQuizRound } from './quiz-result.tsx';
import { Sheet, SheetHeader, SheetKanjiBox, SheetNote, SheetSection } from './sheet.tsx';
import { StrokeTable } from './stroke-table.tsx';
import { DoctorSheet, fullWidth, KanjiQuiz, ReadingQuiz, Summary } from './unit-parts.tsx';
import { UsageSection } from './usage-section.tsx';
import { WordGroups } from './word-rows.tsx';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { UnitContent, UnitPart } from './unit-content.ts';

/** A unit of Kanji N5 or Kanji N4. */
export type SheetUnit = {
  number: number;
  kanji: string;
  /** Left out when the unit teaches only kanji that are known: no numbers, no writing table. */
  firstNumber?: number;
};

type PartSheetProps = {
  /** `4-A` */
  label: string;
  part: UnitPart;
  lookup: UnitContent['lookup'];
  firstNumber?: number;
  strokes?: Readonly<Record<string, readonly string[]>>;
};

/** Page A or B of a unit: reading, writing, use. */
function PartSheet({ label, part, lookup, firstNumber, strokes }: PartSheetProps) {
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
      {firstNumber === undefined && <SheetNote lines={part.lookAlikes} />}
      {firstNumber !== undefined && (
        <SheetSection numeral="Ⅱ" title="{書|か}き{方|かた}" meaning={t('kanjiN5.writing')}>
          <StrokeTable kanji={part.kanji} strokes={strokes} />
          <SheetNote lines={part.lookAlikes} />
        </SheetSection>
      )}
      <UsageSection items={part.usage} numeral={firstNumber === undefined ? 'Ⅱ' : 'Ⅲ'} />
    </Sheet>
  );
}

type UnitSheetsProps = {
  unit: SheetUnit;
  /** The strokes of the unit's kanji, when they are not of Kanji N5. */
  strokes?: Readonly<Record<string, readonly string[]>>;
  /** The page in one language, picked by the server page. */
  content: UnitContent;
  /** The unit's own opening picture. */
  picture: ReactNode;
  /** Draws a figure that a task names. */
  renderFigure?: (name: string) => ReactNode;
};

/** A unit laid out like the workbook: picture, page A, page B, tasks, quiz, reference. */
export function UnitSheets({ unit, strokes, content, picture, renderFigure }: UnitSheetsProps) {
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
          strokes={strokes}
        />
        <PartSheet
          label={`${number}-B`}
          part={partB}
          lookup={lookup.slice(kanjiInA)}
          firstNumber={firstNumber && firstNumber + kanjiInA}
          strokes={strokes}
        />

        <DoctorSheet number={number} tasks={tasks} renderFigure={renderFigure} />

        <Sheet id="quiz">
          <SheetHeader
            labelPrefix={`ユニット${fullWidth(number)}`}
            label="クイズ"
            title={t('kanjiN5.quiz')}
          />
          <ReadingQuiz quiz={quiz} questions={readingQuiz} />
          <KanjiQuiz quiz={quiz} questions={kanjiQuiz} />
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
