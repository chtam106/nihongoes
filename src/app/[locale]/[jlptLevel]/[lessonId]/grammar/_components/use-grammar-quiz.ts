import { useEffect, useRef, useState } from 'react';
import type { CourseLevel, Lesson } from '@/constants/courses/index.ts';
import { QUIZ_ADVANCE_DELAY_MS } from '@/constants/quiz.ts';
import type { Locale } from '@/i18n/translations.ts';
import type { QuizSegmentResult } from '@/components/quiz-progress-bar';
import type { QuizMiss } from '@/components/quiz-miss-list';
import { grammarCardId } from '@/constants/flashcards/collections.ts';
import { useReviewMissedCards } from '@/features/flashcards/use-review-missed-cards.ts';
import { createGrammarSession, type GrammarQuestion, type GrammarSession } from './grammar-quiz.ts';

function grammarChoice(question: GrammarQuestion, optionId: string) {
  const option = question.options.find((item) => item.id === optionId);

  return {
    text: option?.label ?? '',
    ruby: option?.ruby,
    japanese: true
  };
}

function grammarMiss(
  question: GrammarQuestion,
  questionNumber: number,
  lessonNumber: number
): QuizMiss {
  return {
    id: `${questionNumber}:${question.correctId}`,
    prompt: [
      { text: question.before, ruby: question.beforeRuby, japanese: true },
      { text: '', blank: true },
      { text: question.after, ruby: question.afterRuby, japanese: true }
    ],
    note: question.meaning,
    answer: grammarChoice(question, question.correctId),
    card: { id: grammarCardId(lessonNumber, question.pointIndex), type: 'grammar' }
  };
}

/** A session over a fixed list, for a round of only the missed questions. */
function fixedSession(questions: GrammarQuestion[]): GrammarSession {
  let at = 0;

  return { total: questions.length, next: () => questions[Math.min(at++, questions.length - 1)] };
}

type UseGrammarQuizOptions = {
  lesson: Lesson;
  level: CourseLevel;
  locale: Locale;
};

// Preference/locale changes remount via `key`. Retry rebuilds the session in place.
export function useGrammarQuiz({ lesson, level, locale }: UseGrammarQuizOptions) {
  const [initial] = useState(() => {
    const session = createGrammarSession(lesson, locale, level);

    return { session, question: session.next() };
  });
  const sessionRef = useRef<GrammarSession>(initial.session);
  const [total, setTotal] = useState(initial.session.total);
  const [missed, setMissed] = useState<GrammarQuestion[]>([]);
  const [question, setQuestion] = useState<GrammarQuestion>(initial.question);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<QuizSegmentResult[]>([]);
  const [misses, setMisses] = useState<QuizMiss[]>([]);
  const [finished, setFinished] = useState(false);

  const isLast = total > 0 && questionNumber >= total - 1;

  useReviewMissedCards(misses);

  const handleSelect = (optionId: string) => {
    if (finished || answeredCorrectly || wrongIds.includes(optionId)) {
      return;
    }

    if (optionId === question.correctId) {
      const firstTry = wrongIds.length === 0;
      setAnsweredCorrectly(true);
      setResults((previous) => [...previous, firstTry ? 'correct' : 'incorrect']);

      if (firstTry) {
        setScore((previous) => previous + 1);
      } else {
        setMisses((previous) => [
          ...previous,
          grammarMiss(question, questionNumber, lesson.number)
        ]);
        setMissed((previous) => [...previous, question]);
      }
    } else {
      setWrongIds((previous) => [...previous, optionId]);
    }
  };

  const startRound = (session: GrammarSession) => {
    sessionRef.current = session;
    setTotal(session.total);
    setQuestion(session.next());
    setMissed([]);
    setQuestionNumber(0);
    setWrongIds([]);
    setAnsweredCorrectly(false);
    setScore(0);
    setResults([]);
    setMisses([]);
    setFinished(false);
  };

  const handleRetry = () => startRound(createGrammarSession(lesson, locale, level));
  const handleRetryMisses = () => startRound(fixedSession(missed));

  useEffect(() => {
    if (!answeredCorrectly) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (isLast) {
        setFinished(true);
        return;
      }

      setQuestion(sessionRef.current.next());
      setQuestionNumber((previous) => previous + 1);
      setWrongIds([]);
      setAnsweredCorrectly(false);
    }, QUIZ_ADVANCE_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [answeredCorrectly, isLast]);

  return {
    question,
    questionNumber,
    total,
    score,
    results,
    misses,
    finished,
    wrongIds,
    answeredCorrectly,
    handleSelect,
    handleRetry,
    handleRetryMisses
  };
}
