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
import { WordCard } from '@/features/kanji-n5/word-card.tsx';
import { WordColumns, WordGroupTitle, WordGroups } from '@/features/kanji-n5/word-rows.tsx';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { rubyTextParts } from '@/utils/ruby-text.ts';
import type { Unit2Content } from './content.ts';
import { Unit2Picture } from './picture.tsx';

type Unit2Props = {
  /** The page in one language, picked by the server page. */
  content: Unit2Content;
};

/** Unit 2 laid out like the workbook: picture, page A, page B, tasks, quiz, reference. */
export function Unit2({ content }: Unit2Props) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const {
    labels,
    menu,
    notice,
    coins,
    columnsA,
    notesA,
    usageA,
    groupsB,
    lookAlikes,
    usageB,
    placeTables,
    dateQuestions,
    menuQuestions,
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
        id: '2-a',
        label: '2-A'
      },
      {
        id: '2-b',
        label: '2-B'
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
      <Stack
        spacing={7}
        sx={{
          maxWidth: 820,
          width: '100%',
          mx: 'auto'
        }}
      >
        <Sheet id="opening">
          <SheetKanjiBox kanji="一二三四五六七八九十百千万円" />
          <Unit2Picture labels={labels} menu={menu} notice={notice} coins={coins} />
        </Sheet>

        <Sheet id="2-a">
          <SheetHeader label="2-A" kanji={lookup.slice(0, 7)} />
          <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.reading')}>
            <WordColumns columns={columnsA} phoneWidths="0.8fr 1fr 1.3fr" />
            <SheetNote lines={notesA} />
          </SheetSection>
          <SheetSection numeral="Ⅱ" title="{書|か}き{方|かた}" meaning={t('kanjiN5.writing')}>
            <StrokeTable kanji="一二三四五六七" />
          </SheetSection>
          <UsageSection items={usageA} />
        </Sheet>

        <Sheet id="2-b">
          <SheetHeader label="2-B" kanji={lookup.slice(7)} />
          <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.reading')}>
            <WordGroups groups={groupsB} />
            <WordGroupTitle sx={{ mt: 4 }}>{labels.summary}</WordGroupTitle>
            <SheetNote lines={[labels.summaryHint]} />
            {placeTables.map(({ rows, total }) => (
              <Box key={total.word} sx={{ '& + &': { mt: 4 } }}>
                <Box sx={{ overflowX: 'auto' }}>
                  <Box
                    component="table"
                    sx={{
                      borderCollapse: 'collapse',
                      // The two tables are a pair: one width for both.
                      width: '100%',
                      maxWidth: 420,
                      mb: 2,
                      '& th, & td': {
                        border: 1,
                        borderColor: 'grey.700',
                        px: {
                          xs: 0.75,
                          sm: 1.5
                        },
                        py: 0.75,
                        fontSize: '1.125rem',
                        fontWeight: 400,
                        whiteSpace: 'nowrap'
                      },
                      '& thead th': {
                        fontSize: '1rem',
                        color: 'text.secondary'
                      },
                      '& td:first-of-type': {
                        textAlign: 'right',
                        fontVariantNumeric: 'tabular-nums'
                      }
                    }}
                  >
                    <thead>
                      <tr>
                        {labels.placeColumns.map((column) => (
                          <th key={column} scope="col">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map(({ place, digits, kanji, reading }) => (
                        <tr key={place}>
                          <th scope="row" lang="ja">
                            {place}
                          </th>
                          <td>{digits}</td>
                          <td lang="ja">{kanji || '-'}</td>
                          <td lang="ja">{reading || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Box>
                </Box>
                <Box sx={{ maxWidth: 420 }}>
                  <WordCard {...total} compact />
                </Box>
              </Box>
            ))}
          </SheetSection>
          <SheetSection numeral="Ⅱ" title="{書|か}き{方|かた}" meaning={t('kanjiN5.writing')}>
            <StrokeTable kanji="八九十百千万円" />
            <SheetNote lines={lookAlikes} />
          </SheetSection>
          <UsageSection items={usageB} />
        </Sheet>

        <Sheet id="doctor">
          <SheetHeader
            labelPrefix="２"
            label="{漢|かん}{字|じ}{博士|はかせ}"
            title={t('kanjiN5.doctor')}
          />
          <SheetSection numeral="Ⅰ" title="タスク" meaning={labels.dateTask}>
            <SheetHint parts={labels.dateHint} />
            {dateQuestions.map(({ ja, meaning, choices, answer, word }, index) => (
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
          <SheetSection numeral="Ⅱ" title="タスク：いくらですか" meaning={labels.menuTask}>
            <SheetHint parts={labels.menuHint} />
            <Box
              component="table"
              sx={{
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
                // The name and the price are what the learner reads: never cut in two.
                '& th, & td:last-of-type': { whiteSpace: 'nowrap' }
              }}
            >
              <tbody>
                {menu.map(({ name, meaning, price }) => (
                  <tr key={name}>
                    <th scope="row" lang="ja">
                      {name}
                    </th>
                    <td>{meaning}</td>
                    <td lang="ja">{price}</td>
                  </tr>
                ))}
              </tbody>
            </Box>
            {menuQuestions.map(({ ja, meaning, choices, answer, word }, index) => (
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
        </Sheet>

        <Sheet id="quiz">
          <SheetHeader labelPrefix="ユニット２" label="クイズ" title={t('kanjiN5.quiz')} />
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
          <KanjiLookup entries={lookup} />
        </Sheet>
      </Stack>
      <SectionNav items={sections} />
    </>
  );
}
