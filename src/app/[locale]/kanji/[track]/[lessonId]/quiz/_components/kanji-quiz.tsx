'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { Box, Paper, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { ResultScore } from '@/components/result-score';
import { Heading } from '@/components/heading';
import { storageKey } from '@/constants/site.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import { KanjiPracticeHeader } from '@/app/[locale]/kanji/[track]/[lessonId]/_components/kanji-practice-header';
import { QuizMissList, type QuizMiss } from '@/components/quiz-miss-list';
import { ResultNavLinks, ResultRetryButtons } from '@/features/course/result-actions';
import { QuizProgressBar, type QuizSegmentResult } from '@/components/quiz-progress-bar';
import { QUIZ_ADVANCE_DELAY_MS } from '@/constants/quiz.ts';
import { PageContainer } from '@/components/page-container';
import { useTranslation } from '@/i18n/use-translation.ts';
import { kanjiLessonPath, splitKanjiMeaning, type KanjiLesson } from '@/constants/kanji/index.ts';
import { kanjiWordCardId, type FlashcardCardType } from '@/constants/flashcards/collections.ts';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import { ChoiceButton } from '@/features/course/choice-button';
import { SaveableCard } from '@/features/flashcards/save-card-gesture.tsx';

type KanjiQuizDirection = 'meaning' | 'character';

/** The quiz direction last picked, for every kanji lesson (synced with the settings). */
const KANJI_QUIZ_DIRECTION_KEY = storageKey('KANJI_QUIZ_DIRECTION');

function sanitizeKanjiQuizDirection(value: unknown): KanjiQuizDirection {
  return value === 'character' ? 'character' : 'meaning';
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
}

type QuizChoice = {
  id: string;
  label: string;
  japanese: boolean;
};

/** The meaning prompt and the Japanese answers share one size. */
const QUIZ_TEXT_FONT_SIZE = '1.75rem';
/** The Japanese prompt (a kanji or a word to read), the same size for both. */
const JAPANESE_PROMPT_FONT_SIZE = '4rem';

/** The question above the prompt, by item kind and direction. */
const PROMPT_LABEL_KEYS = {
  kanji: {
    meaning: 'kanji.quizMeaningPrompt',
    character: 'kanji.quizCharacterPrompt'
  },
  word: {
    meaning: 'kanji.quizWordMeaningPrompt',
    character: 'kanji.quizWordCharacterPrompt'
  }
} as const;

/** A kanji of the lesson, or one of its example words: they are asked in one round, mixed. */
type QuizItemKind = 'kanji' | 'word';

type QuizItem = {
  kind: QuizItemKind;
  /** The flashcard this item is (`kanji:grade-1:学` or `kanji-word:学校:がっこう`). */
  cardId: string;
  cardType: FlashcardCardType;
  text: string;
  meaning: string;
};

type QuizQuestion = {
  id: string;
  kind: QuizItemKind;
  cardId: string;
  cardType: FlashcardCardType;
  promptText: string;
  promptJapanese: boolean;
  choices: QuizChoice[];
  correctId: string;
};

function kanjiChoice(question: QuizQuestion, choiceId: string) {
  const choice = question.choices.find((item) => item.id === choiceId);

  return {
    text: choice?.label ?? '',
    japanese: Boolean(choice?.japanese)
  };
}

function kanjiMiss(question: QuizQuestion, index: number): QuizMiss {
  return {
    id: `${index}:${question.id}`,
    prompt: [
      {
        text: question.promptText,
        japanese: question.promptJapanese
      }
    ],
    answer: kanjiChoice(question, question.correctId),
    card: {
      id: question.cardId,
      type: question.cardType
    }
  };
}

/**
 * The lesson's kanji, then each example word once. Meanings carry no Hán-Việt: it
 * would give the answer away (the Hán-Việt of 空気 is "không khí").
 */
function quizItems(trackSlug: string, lesson: KanjiLesson): QuizItem[] {
  const items: QuizItem[] = lesson.kanji.map((entry) => ({
    kind: 'kanji',
    cardId: `kanji:${trackSlug}:${entry.char}`,
    cardType: 'kanji',
    text: entry.char,
    meaning: splitKanjiMeaning(entry.meaning).meaning
  }));
  const seen = new Set(items.map((item) => item.text));

  for (const entry of lesson.kanji) {
    for (const example of entry.examples) {
      const word = example.parts.map((part) => part.text).join('');

      if (seen.has(word)) {
        continue;
      }

      seen.add(word);
      items.push({
        kind: 'word',
        cardId: kanjiWordCardId(word, example.parts.map((part) => part.reading).join('')),
        cardType: 'vocab',
        text: word,
        meaning: example.meaning
      });
    }
  }

  return items;
}

const HAN = /\p{Script=Han}/u;

/** The kanji a word is written with (々 and kana left out). */
function kanjiOf(text: string): Set<string> {
  return new Set([...text].filter((char) => HAN.test(char)));
}

/**
 * Three wrong answers of the same kind. A word's distractors are first the words that
 * share one of its kanji (学生 -> 学校, 先生), so the learner must read the whole word,
 * then any other word of the lesson to fill up.
 */
function pickDistractors(item: QuizItem, all: QuizItem[]): QuizItem[] {
  const candidates = shuffle(
    all.filter(
      (other) =>
        other.kind === item.kind && other.text !== item.text && other.meaning !== item.meaning
    )
  );

  if (item.kind === 'kanji') {
    return candidates.slice(0, 3);
  }

  const own = kanjiOf(item.text);
  const sharesKanji = (other: QuizItem) => [...kanjiOf(other.text)].some((char) => own.has(char));

  return [
    ...candidates.filter(sharesKanji),
    ...candidates.filter((other) => !sharesKanji(other))
  ].slice(0, 3);
}

function buildQuestions(
  trackSlug: string,
  lesson: KanjiLesson,
  direction: KanjiQuizDirection
): QuizQuestion[] {
  const all = quizItems(trackSlug, lesson);

  return shuffle(all).map((item) => {
    // Kanji are asked against kanji, words against words.
    const distractors = pickDistractors(item, all);
    const options = shuffle([item, ...distractors]);
    const base = {
      id: item.text,
      kind: item.kind,
      cardId: item.cardId,
      cardType: item.cardType
    };

    if (direction === 'meaning') {
      return {
        ...base,
        promptText: item.text,
        promptJapanese: true,
        choices: options.map((option) => ({
          id: option.text,
          label: option.meaning,
          japanese: false
        })),
        correctId: item.text
      };
    }

    return {
      ...base,
      promptText: item.meaning,
      promptJapanese: false,
      choices: options.map((option) => ({
        id: option.text,
        label: option.text,
        japanese: true
      })),
      correctId: item.text
    };
  });
}

type KanjiQuizProps = {
  trackSlug: string;
  lesson: KanjiLesson;
  direction: KanjiQuizDirection;
};

/** The quiz body (progress, prompt, choices, result). Remount via key to reset. */
function KanjiQuiz({ trackSlug, lesson, direction }: KanjiQuizProps) {
  const { t } = useTranslation();

  const [questions, setQuestions] = useState(() => buildQuestions(trackSlug, lesson, direction));
  const [index, setIndex] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [correctPicked, setCorrectPicked] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<QuizSegmentResult[]>([]);
  const [misses, setMisses] = useState<QuizMiss[]>([]);
  const [missedQuestions, setMissedQuestions] = useState<typeof questions>([]);
  const [finished, setFinished] = useState(false);

  const total = questions.length;
  const question = questions[index];
  const isLast = index === total - 1;

  useEffect(() => {
    if (!correctPicked) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (isLast) {
        setFinished(true);
        return;
      }

      setIndex((previous) => previous + 1);
      setWrongIds([]);
      setCorrectPicked(false);
    }, QUIZ_ADVANCE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [correctPicked, isLast]);

  const handleSelect = (choiceId: string) => {
    if (!question || correctPicked || wrongIds.includes(choiceId)) {
      return;
    }

    if (choiceId === question.correctId) {
      const firstTry = wrongIds.length === 0;
      setCorrectPicked(true);
      setResults((previous) => [...previous, firstTry ? 'correct' : 'incorrect']);

      if (firstTry) {
        setScore((previous) => previous + 1);
      } else {
        setMisses((previous) => [...previous, kanjiMiss(question, index)]);
        setMissedQuestions((previous) => [...previous, question]);
      }
    } else {
      setWrongIds((previous) => [...previous, choiceId]);
    }
  };

  const startRound = (next: typeof questions) => {
    setQuestions(next);
    setMissedQuestions([]);
    setIndex(0);
    setWrongIds([]);
    setCorrectPicked(false);
    setScore(0);
    setResults([]);
    setMisses([]);
    setFinished(false);
  };
  const handleRetry = () => startRound(buildQuestions(trackSlug, lesson, direction));
  const handleRetryMisses = () => startRound(missedQuestions);

  const ratio = total === 0 ? 0 : score / total;
  const resultMessage =
    ratio >= 0.8
      ? t('course.resultGreat')
      : ratio >= 0.5
        ? t('course.resultGood')
        : t('course.resultKeepGoing');

  if (finished) {
    return (
      <Paper
        elevation={0}
        sx={[
          elevatedSurfaceSx,
          {
            p: {
              xs: 3,
              md: 4
            },
            textAlign: 'center'
          }
        ]}
      >
        <Heading scale="page" component="h2" gutterBottom>
          {t('course.resultTitle')}
        </Heading>
        <ResultScore score={score} total={total} />
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {resultMessage}
        </Typography>
        <ResultRetryButtons
          onRetry={handleRetry}
          onRetryMisses={handleRetryMisses}
          hasMisses={score < total}
        />
        {misses.length > 0 && <Box sx={{ mt: 3 }} />}
        <QuizMissList misses={misses} />
        <ResultNavLinks
          review={{
            to: kanjiLessonPath(trackSlug, lesson.id),
            label: t('kanji.reviewLesson')
          }}
        />
      </Paper>
    );
  }

  if (!question) {
    return null;
  }

  return (
    <>
      <Box>
        <QuizProgressBar
          total={total}
          current={index}
          results={results}
          label={t('course.questionProgress', {
            current: index + 1,
            total
          })}
        />
      </Box>

      <Box>
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{
            display: 'block',
            textAlign: 'center',
            lineHeight: 1.5,
            mb: 1
          }}
        >
          {t(PROMPT_LABEL_KEYS[question.kind][direction])}
        </Typography>
        <SaveableCard cardId={question.cardId} cardType={question.cardType}>
          <Paper
            elevation={0}
            sx={[
              subtleSurfaceSx,
              {
                p: {
                  xs: 2.5,
                  md: 3
                },
                textAlign: 'center'
              }
            ]}
          >
            {question.promptJapanese && (
              <Typography
                lang="ja"
                sx={{
                  fontWeight: 600,
                  fontSize: JAPANESE_PROMPT_FONT_SIZE,
                  lineHeight: 1.2
                }}
              >
                {question.promptText}
              </Typography>
            )}
            {!question.promptJapanese && (
              <Typography
                component="p"
                // The meaning to recall, as prominent as the Japanese prompt of the other direction.
                sx={{
                  fontWeight: 600,
                  fontSize: QUIZ_TEXT_FONT_SIZE,
                  lineHeight: 1.3
                }}
              >
                {question.promptText}
              </Typography>
            )}
          </Paper>
        </SaveableCard>
      </Box>

      <Box
        sx={{
          display: 'grid',
          // One answer per row on a phone, two side by side from sm.
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)'
          },
          gap: 1.5
        }}
      >
        {question.choices.map((choice) => {
          const isCorrectChoice = choice.id === question.correctId;
          const showCorrect = correctPicked && isCorrectChoice;
          const showWrong = wrongIds.includes(choice.id);
          const locked = correctPicked || showWrong;

          return (
            <ChoiceButton
              key={`${index}-${choice.id}`}
              onClick={() => handleSelect(choice.id)}
              dimmed={locked}
              state={showCorrect ? 'correct' : showWrong ? 'wrong' : 'default'}
              lang={choice.japanese ? 'ja' : undefined}
            >
              {choice.japanese && (
                <Box
                  component="span"
                  sx={{
                    fontSize: QUIZ_TEXT_FONT_SIZE,
                    fontWeight: 600,
                    lineHeight: 1.2
                  }}
                >
                  {choice.label}
                </Box>
              )}
              {!choice.japanese && choice.label}
            </ChoiceButton>
          );
        })}
      </Box>
    </>
  );
}

type KanjiQuizPageProps = {
  trackSlug: string;
  trackName: string;
  lesson: KanjiLesson;
};

function KanjiQuizPage({ trackSlug, trackName, lesson }: KanjiQuizPageProps) {
  const { t } = useTranslation();
  const [direction, setDirection] = usePersistentState<KanjiQuizDirection>(
    KANJI_QUIZ_DIRECTION_KEY,
    'meaning',
    sanitizeKanjiQuizDirection
  );

  const handleDirectionChange = (
    _event: MouseEvent<HTMLElement>,
    value: KanjiQuizDirection | null
  ) => {
    if (value) {
      setDirection(value);
    }
  };

  return (
    <PageContainer>
      <Stack spacing={3}>
        <KanjiPracticeHeader
          trackSlug={trackSlug}
          trackName={trackName}
          lesson={lesson}
          practice={t('kanji.quizTitle')}
        />

        <ToggleButtonGroup
          exclusive
          fullWidth
          color="primary"
          value={direction}
          onChange={handleDirectionChange}
          aria-label={t('kanji.quizTitle')}
        >
          <ToggleButton value="meaning">{t('kanji.quizMeaning')}</ToggleButton>
          <ToggleButton value="character">{t('kanji.quizCharacter')}</ToggleButton>
        </ToggleButtonGroup>

        <KanjiQuiz
          key={`${trackSlug}:${lesson.id}:${direction}`}
          trackSlug={trackSlug}
          lesson={lesson}
          direction={direction}
        />
      </Stack>
    </PageContainer>
  );
}

export default KanjiQuizPage;
