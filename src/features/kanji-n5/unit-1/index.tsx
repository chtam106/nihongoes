'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useMemo } from 'react';
import { Box, Stack } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { SectionNav } from '@/components/section-nav';
import { ChoiceLine } from '@/features/kanji-n5/choice-line.tsx';
import { KanjiLookup } from '@/features/kanji-n5/kanji-lookup.tsx';
import { QuizResult, useQuizRound } from '@/features/kanji-n5/quiz-result.tsx';
import {
  Sheet,
  SheetHeader,
  SheetKanjiBox,
  SheetLink,
  SheetNote,
  SheetSection
} from '@/features/kanji-n5/sheet.tsx';
import { StrokeTable } from '@/features/kanji-n5/stroke-table.tsx';
import { TargetLine } from '@/features/kanji-n5/target-line.tsx';
import { UsageSection } from '@/features/kanji-n5/usage-section.tsx';
import { WordRows } from '@/features/kanji-n5/word-rows.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import { rubyTextParts } from '@/utils/ruby-text.ts';
import type { Unit1Content } from './content.ts';
import { Unit1Picture } from './picture.tsx';

type BlankProps = {
  /** Reading printed above the box. */
  reading?: string;
  /** Number of boxes, one per kanji. */
  size?: number;
  /** The kanji to write in, once the question is solved. */
  filled?: string;
};

/** Empty writing boxes, with the reading above them. */
function Blank({ reading, size = 1, filled }: BlankProps) {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        verticalAlign: 'bottom',
        textAlign: 'center',
        mx: 0.5
      }}
    >
      {reading && (
        <Box
          component="span"
          lang="ja"
          sx={{
            display: 'block',
            fontSize: '0.75em',
            lineHeight: 1.3
          }}
        >
          {reading}
        </Box>
      )}
      <Box
        component="span"
        sx={{
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        {Array.from({ length: size }, (_, index) => (
          <Box
            key={index}
            component="span"
            lang="ja"
            sx={{
              width: 32,
              height: 32,
              border: 1,
              borderColor: 'text.primary',
              lineHeight: '30px'
            }}
          >
            {filled?.[index]}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

type Unit1Props = {
  /** The page in one language, picked by the server page. */
  content: Unit1Content;
};

/** Unit 1 laid out like the workbook: picture, page A, page B, tasks, quiz, reference. */
export function Unit1({ content }: Unit1Props) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const {
    labels,
    readingNotes,
    wordsA,
    notesA,
    usageA,
    wordsB,
    notesB,
    usageB,
    nameReadings,
    week,
    dayWords,
    weekQuestions,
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
        id: '1-a',
        label: '1-A'
      },
      {
        id: '1-b',
        label: '1-B'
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
          <SheetKanjiBox kanji="日月火水木金土山川田" />
          <Unit1Picture labels={labels} />
        </Sheet>

        <Sheet id="1-a">
          <SheetHeader label="1-A" kanji={lookup.slice(0, 5)} firstNumber={1} />
          <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.reading')}>
            <SheetNote lines={readingNotes} />
            <WordRows rows={wordsA} />
            <SheetNote lines={notesA} />
          </SheetSection>
          <SheetSection numeral="Ⅱ" title="{書|か}き{方|かた}" meaning={t('kanjiN5.writing')}>
            <StrokeTable kanji="日月火水木" />
          </SheetSection>
          <UsageSection items={usageA} />
        </Sheet>

        <Sheet id="1-b">
          <SheetHeader label="1-B" kanji={lookup.slice(5)} firstNumber={6} />
          <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.reading')}>
            <WordRows rows={wordsB} />
            <SheetNote lines={notesB} />
          </SheetSection>
          <SheetSection numeral="Ⅱ" title="{書|か}き{方|かた}" meaning={t('kanjiN5.writing')}>
            <StrokeTable kanji="金土山川田" />
          </SheetSection>
          <UsageSection items={usageB} />
        </Sheet>

        <Sheet id="doctor">
          <SheetHeader
            labelPrefix="1"
            label="{漢|かん}{字|じ}{博士|はかせ}"
            title={t('kanjiN5.doctor')}
          />
          <SheetSection numeral="Ⅰ" title="タスク" meaning={labels.nameTask}>
            <SheetNote
              lines={[
                <>
                  {labels.nameTaskHint.before}
                  <SheetLink to="1-b">{labels.nameTaskHint.link}</SheetLink>
                  {labels.nameTaskHint.after}
                </>
              ]}
            />
            {nameReadings.map(({ before, target, after, choices, answer, word, why }, index) => (
              <ChoiceLine
                key={index}
                number={index + 1}
                choices={choices}
                answer={answer}
                solution={word}
                translation={why}
              >
                <Box
                  lang="ja"
                  sx={{
                    fontSize: '1.25rem',
                    lineHeight: 1.9
                  }}
                >
                  {before && <FuriganaText {...rubyTextParts(before)} />}
                  <Box component="span" sx={{ borderBottom: 1 }}>
                    {target}
                  </Box>
                  <FuriganaText {...rubyTextParts(after)} />
                </Box>
              </ChoiceLine>
            ))}
          </SheetSection>
          <SheetSection
            numeral="Ⅱ"
            title="タスク：{山|やま}{川|かわ}さんの{予|よ}{定|てい}"
            meaning={labels.scheduleTask}
          >
            <SheetNote lines={[labels.scheduleHint]} />
            <Box
              component="table"
              sx={{
                borderCollapse: 'collapse',
                mb: 2.5,
                '& th, & td': {
                  border: 1,
                  borderColor: 'grey.700',
                  px: 1.5,
                  py: 0.5
                },
                '& th': {
                  fontSize: '1.25rem',
                  fontWeight: 400
                },
                '& td': {
                  minWidth: 160,
                  pt: 1,
                  fontSize: '1.125rem'
                }
              }}
            >
              <tbody>
                {week.map(({ day, place }) => (
                  <tr key={day}>
                    <th scope="row" lang="ja">
                      {day}
                    </th>
                    <td lang="ja">{place && <FuriganaText {...rubyTextParts(place)} />}</td>
                  </tr>
                ))}
              </tbody>
            </Box>
            {weekQuestions.map(({ ja, meaning, choices, answer }, index) => (
              <ChoiceLine
                key={ja}
                number={index + 1}
                choices={choices}
                answer={answer}
                translation={meaning}
                solution={dayWords[answer]}
              >
                <TargetLine ja={ja} />
              </ChoiceLine>
            ))}
          </SheetSection>
        </Sheet>

        <Sheet id="quiz">
          <SheetHeader labelPrefix="ユニット１" label="クイズ" title={t('kanjiN5.quiz')} />
          <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={labels.readingQuestion}>
            {readingQuiz.map(({ ja, meaning, choices, answer }, index) => (
              <ChoiceLine
                key={quiz.questionKey(`quiz-1-${index + 1}`)}
                {...quiz.question(`quiz-1-${index + 1}`)}
                number={index + 1}
                choices={choices}
                answer={answer}
                translation={meaning}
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
                    <Blank
                      reading={reading}
                      size={answer.length}
                      filled={solved ? answer : undefined}
                    />
                    <FuriganaText {...rubyTextParts(after)} />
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
          <KanjiLookup entries={lookup} firstNumber={1} />
        </Sheet>
      </Stack>
      <SectionNav items={sections} />
    </>
  );
}
