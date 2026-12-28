'use client';

import { useMemo } from 'react';
import { Box, Stack } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { SectionNav } from '@/components/section-nav';
import { Blank } from '@/features/kanji-n5/blank.tsx';
import { ChoiceLine } from '@/features/kanji-n5/choice-line.tsx';
import { KanjiLookup } from '@/features/kanji-n5/kanji-lookup.tsx';
import { QuizResult, useQuizRound } from '@/features/kanji-n5/quiz-result.tsx';
import {
  HintLine,
  Sheet,
  SheetHeader,
  SheetHint,
  SheetKanjiBox,
  SheetNote,
  SheetSection
} from '@/features/kanji-n5/sheet.tsx';
import { StrokeTable } from '@/features/kanji-n5/stroke-table.tsx';
import { TargetLine } from '@/features/kanji-n5/target-line.tsx';
import { UsageSection } from '@/features/kanji-n5/usage-section.tsx';
import { WordGroupTitle, WordGroups } from '@/features/kanji-n5/word-rows.tsx';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { rubyPlain, rubyTextParts } from '@/utils/ruby-text.ts';
import type { Unit3Content } from './content.ts';
import { Unit3Picture } from './picture.tsx';

const TABLE_SX = {
  borderCollapse: 'collapse',
  mb: 2.5,
  '& th, & td': {
    border: 1,
    borderColor: 'grey.700',
    px: {
      xs: 1,
      sm: 1.5
    },
    py: 0.5,
    fontSize: '1.125rem',
    fontWeight: 400,
    textAlign: 'left'
  },
  // A Vietnamese or English cell is as big as the notes around it.
  '& td:not([lang])': { fontSize: '1rem' },
  '& thead th': {
    fontSize: '1rem',
    color: 'text.secondary'
  }
} as const;

type Unit3Props = {
  /** The page in one language, picked by the server page. */
  content: Unit3Content;
};

/** Unit 3 laid out like the workbook: picture, page A, page B, tasks, quiz, reference. */
export function Unit3({ content }: Unit3Props) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const {
    labels,
    people,
    groupsA,
    lookAlikesA,
    usageA,
    groupsB,
    readingTable,
    peopleNote,
    lookAlikesB,
    sameReadingNote,
    usageB,
    peopleQuestions,
    readingChoices,
    readingQuiz,
    kanjiQuiz,
    meaningQuiz,
    lookup
  } = content;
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
        id: '3-a',
        label: '3-A'
      },
      {
        id: '3-b',
        label: '3-B'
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
    [t]
  );

  return (
    <>
      <Stack spacing={7}>
        <Sheet id="opening">
          <SheetKanjiBox kanji="学生先会社員医者本中国人" />
          <Unit3Picture labels={labels} people={people} />
        </Sheet>

        <Sheet id="3-a">
          <SheetHeader label="3-A" kanji={lookup.slice(0, 6)} firstNumber={25} />
          <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.reading')}>
            <WordGroups groups={groupsA} />
          </SheetSection>
          <SheetSection numeral="Ⅱ" title="{書|か}き{方|かた}" meaning={t('kanjiN5.writing')}>
            <StrokeTable kanji="学生先会社員" />
            <SheetNote lines={lookAlikesA} />
          </SheetSection>
          <UsageSection items={usageA} />
        </Sheet>

        <Sheet id="3-b">
          <SheetHeader label="3-B" kanji={lookup.slice(6)} firstNumber={31} />
          <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.reading')}>
            <WordGroups groups={groupsB} />
            <WordGroupTitle sx={{ mt: 4 }}>{labels.readingTableTitle}</WordGroupTitle>
            <Box
              component="table"
              sx={{
                ...TABLE_SX,
                width: '100%',
                maxWidth: 560
              }}
            >
              <thead>
                <tr>
                  {labels.readingColumns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {readingTable.map(({ kanji, where, reading, example }, index) => (
                  <tr key={reading}>
                    {kanji !== readingTable[index - 1]?.kanji && (
                      <th
                        scope="rowgroup"
                        rowSpan={readingTable.filter((row) => row.kanji === kanji).length}
                        lang="ja"
                      >
                        {kanji}
                      </th>
                    )}
                    <td>{where}</td>
                    <td lang="ja">{reading}</td>
                    <Box component="td" lang="ja" sx={{ whiteSpace: 'nowrap' }}>
                      {rubyPlain(example)}
                    </Box>
                  </tr>
                ))}
              </tbody>
            </Box>
            <SheetNote lines={[peopleNote]} />
          </SheetSection>
          <SheetSection numeral="Ⅱ" title="{書|か}き{方|かた}" meaning={t('kanjiN5.writing')}>
            <StrokeTable kanji="医者本中国人" />
            <SheetNote
              lines={[...lookAlikesB, <HintLine key="same-reading" parts={sameReadingNote} />]}
            />
          </SheetSection>
          <UsageSection items={usageB} />
        </Sheet>

        <Sheet id="doctor">
          <SheetHeader
            labelPrefix="３"
            label="{漢|かん}{字|じ}{博士|はかせ}"
            title={t('kanjiN5.doctor')}
          />
          <SheetSection numeral="Ⅰ" title="タスク" meaning={labels.peopleTask}>
            <SheetHint parts={labels.peopleHint} />
            <Box sx={{ overflowX: 'auto' }}>
              <Box
                component="table"
                sx={{
                  ...TABLE_SX,
                  '& th, & td': {
                    ...TABLE_SX['& th, & td'],
                    whiteSpace: 'nowrap'
                  }
                }}
              >
                <thead>
                  <tr>
                    {labels.peopleColumns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {people.map(({ name, job, country }) => (
                    <tr key={name}>
                      <th scope="row" lang="ja">
                        {rubyPlain(name)}
                      </th>
                      <td lang="ja">{rubyPlain(job)}</td>
                      <td lang="ja">{rubyPlain(country)}</td>
                    </tr>
                  ))}
                </tbody>
              </Box>
            </Box>
            {peopleQuestions.map(({ ja, meaning, choices, answer, word }, index) => (
              <ChoiceLine
                key={ja}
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
          <SheetSection numeral="Ⅱ" title="タスク" meaning={labels.readingTask}>
            <SheetHint parts={labels.readingHint} />
            {readingChoices.map(({ before, target, after, choices, answer, word, why }, index) => (
              <ChoiceLine
                key={index}
                number={index + 1}
                choices={choices}
                answer={answer}
                solution={word}
                translation={why}
              >
                <TargetLine ja={`${before}__${target}__${after}`} />
              </ChoiceLine>
            ))}
          </SheetSection>
        </Sheet>

        <Sheet id="quiz">
          <SheetHeader labelPrefix="ユニット３" label="クイズ" title={t('kanjiN5.quiz')} />
          <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={labels.readingQuestion}>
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
          <SheetSection numeral="Ⅱ" title="{漢|かん}{字|じ}" meaning={labels.kanjiQuestion}>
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
          <SheetSection numeral="Ⅲ" title="{意|い}{味|み}" meaning={labels.meaningQuestion}>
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
          <SheetNote lines={[labels.extraWords]} />
          <KanjiLookup entries={lookup} firstNumber={25} />
        </Sheet>
      </Stack>
      <SectionNav items={sections} />
    </>
  );
}
