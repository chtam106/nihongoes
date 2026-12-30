'use client';

import { useMemo, type ReactNode } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { SectionNav } from '@/components/section-nav';
import { ChoiceLine } from '@/features/kanji-n5/choice-line.tsx';
import { QuizResult, useQuizRound } from '@/features/kanji-n5/quiz-result.tsx';
import { Sheet, SheetHeader, SheetSection, WholeJapanese } from '@/features/kanji-n5/sheet.tsx';
import {
  DoctorSheet,
  fullWidth,
  KanjiQuiz,
  ReadingQuiz,
  Summary
} from '@/features/kanji-n5/unit-parts.tsx';
import { UsageSection } from '@/features/kanji-n5/usage-section.tsx';
import { WordGroups } from '@/features/kanji-n5/word-rows.tsx';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { KanjiN4Unit } from '@/constants/kanji-n4/index.ts';
import type { ReviewContent, ReviewPage, ReviewPart } from './review-content.ts';

/** The tables of parts share their columns, so they read as one. */
const PART_TABLE_WIDTHS = {
  xs: [17, 47, 36],
  sm: [12, 48, 40]
} as const;

type PartBlockProps = {
  part: ReviewPart;
};

/** A part, what it suggests and the known kanji that have it, then their words. */
function PartBlock({ part }: PartBlockProps) {
  const { t } = useTranslation();

  return (
    <Box sx={{ '& + &': { mt: 4 } }}>
      <Box
        sx={{
          display: 'flex',
          // On a phone the text may be three lines tall: the box stays level with the name.
          alignItems: {
            xs: 'flex-start',
            md: 'center'
          },
          gap: 2,
          mb: 1.5
        }}
      >
        <Box
          component="h4"
          lang="ja"
          sx={{
            m: 0,
            width: 56,
            height: 56,
            flexShrink: 0,
            display: 'grid',
            placeItems: 'center',
            border: 1,
            borderColor: 'text.primary',
            fontSize: '2rem',
            fontWeight: 400,
            lineHeight: 1
          }}
        >
          {part.glyph}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontWeight: 600 }}>
            <WholeJapanese text={part.sense} />
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 1
            }}
          >
            <span style={{ whiteSpace: 'nowrap' }}>{t('kanjiN4.partKanji')}</span>
            <Box
              component="span"
              lang="ja"
              sx={{
                color: 'text.primary',
                fontSize: '1.125rem',
                letterSpacing: 4,
                textWrap: 'balance'
              }}
            >
              {part.kanji}
            </Box>
          </Typography>
        </Box>
      </Box>
      <WordGroups
        even
        groups={[
          {
            words: part.words,
            notes: part.notes
          }
        ]}
      />
    </Box>
  );
}

type ReviewPageSheetProps = {
  /** `21-A` */
  label: string;
  page: ReviewPage;
};

/** One page of a review unit: its parts with their words, then sentences. */
function ReviewPageSheet({ label, page }: ReviewPageSheetProps) {
  const { t } = useTranslation();

  return (
    <Sheet id={label.toLowerCase()}>
      <SheetHeader label={label} title={page.title} />
      <SheetSection numeral="Ⅰ" title="{読|よ}み{方|かた}" meaning={t('kanjiN5.reading')}>
        {page.parts.map((part) => (
          <PartBlock key={part.glyph} part={part} />
        ))}
      </SheetSection>
      <UsageSection items={page.usage} numeral="Ⅱ" />
    </Sheet>
  );
}

type ReviewSheetsProps = {
  unit: KanjiN4Unit;
  /** The page in one language, picked by the server page. */
  content: ReviewContent;
  /** The unit's own opening picture. */
  picture: ReactNode;
};

/** A review unit: picture, one sheet per group of parts, tasks, quiz, table of parts. */
export function ReviewSheets({ unit, content, picture }: ReviewSheetsProps) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const { pages, tasks, readingQuiz, kanjiQuiz, partQuiz } = content;
  const { number } = unit;
  const quizIds = useMemo(
    () =>
      [readingQuiz, kanjiQuiz, partQuiz].flatMap((questions, part) =>
        questions.map((_, index) => `quiz-${part + 1}-${index + 1}`)
      ),
    [readingQuiz, kanjiQuiz, partQuiz]
  );
  const quiz = useQuizRound(quizIds);
  const sections = useMemo(
    () => [
      {
        id: 'opening',
        label: t('kanjiN5.opening')
      },
      ...pages.map(({ label }) => ({
        id: `${number}-${label.toLowerCase()}`,
        label: `${number}-${label}`
      })),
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
        label: t('kanjiN4.partsSummary')
      }
    ],
    [t, number, pages]
  );

  return (
    <>
      <Stack spacing={7}>
        <Sheet id="opening">{picture}</Sheet>

        {pages.map((page) => (
          <ReviewPageSheet key={page.label} label={`${number}-${page.label}`} page={page} />
        ))}

        <DoctorSheet number={number} tasks={tasks} />

        <Sheet id="quiz">
          <SheetHeader
            labelPrefix={`ユニット${fullWidth(number)}`}
            label="クイズ"
            title={t('kanjiN5.quiz')}
          />
          <ReadingQuiz quiz={quiz} questions={readingQuiz} />
          <KanjiQuiz quiz={quiz} questions={kanjiQuiz} />
          <SheetSection numeral="Ⅲ" title="{意|い}{味|み}" meaning={t('kanjiN4.partQuestion')}>
            {partQuiz.map(({ glyph, choices, answer, word, why }, index) => (
              <ChoiceLine
                key={quiz.questionKey(`quiz-3-${index + 1}`)}
                {...quiz.question(`quiz-3-${index + 1}`)}
                number={index + 1}
                choices={choices}
                answer={answer}
                choicesLang={locale}
                translation={why}
                solution={word}
              >
                <Box
                  lang="ja"
                  sx={{
                    fontSize: '1.75rem',
                    lineHeight: 1.4
                  }}
                >
                  {glyph}
                </Box>
              </ChoiceLine>
            ))}
          </SheetSection>
          <QuizResult {...quiz.result} />
        </Sheet>

        <Sheet id="lookup">
          <SheetHeader label="まとめ" title={t('kanjiN4.partsSummary')} />
          {pages.map(({ label, title, parts }) => (
            <Summary
              key={label}
              titleComponent="h3"
              widths={PART_TABLE_WIDTHS}
              table={{
                title,
                columns: [t('kanjiN4.part'), t('kanjiN4.partSense'), t('kanjiN4.partExamples')],
                rows: parts.map(({ glyph, sense, kanji }) => [
                  { ja: glyph },
                  sense,
                  { ja: [...kanji].join('、') }
                ])
              }}
            />
          ))}
        </Sheet>
      </Stack>
      <SectionNav items={sections} />
    </>
  );
}
