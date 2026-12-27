import { useEffect, useRef, useState } from 'react';
import type { CourseLevel, Lesson } from '@/constants/courses/index.ts';
import { QUIZ_ADVANCE_DELAY_MS } from '@/constants/quiz.ts';
import type { QuizSegmentResult } from '@/components/quiz-progress-bar';
import type { QuizMiss } from '@/components/quiz-miss-list';
import { grammarCardId } from '@/constants/flashcards/collections.ts';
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
  level: CourseLevel,
  lesson: Lesson
): QuizMiss {
  // The point's first card stands for it: saving that one brings its other cards along.
  const sentence = lesson.grammar[question.pointIndex]?.flashcardSentences?.[0];

  return {
    id: `${questionNumber}:${question.correctId}`,
    prompt: [
      {
        text: question.before,
        ruby: question.beforeRuby,
        japanese: true
      },
      {
        text: '',
        blank: true
      },
      {
        text: question.after,
        ruby: question.afterRuby,
        japanese: true
      }
    ],
    note: question.meaning,
    answer: grammarChoice(question, question.correctId),
    ...(sentence && {
      card: {
        id: grammarCardId(level, lesson.number, sentence.ja),
        type: 'grammar' as const
      }
    })
  };
}

/** A session over a fixed list, for a round of only the missed questions. */
function fixedSession(questions: GrammarQuestion[]): GrammarSession {
  let at = 0;

  return {
    total: questions.length,
    next: () => questions[Math.min(at++, questions.length - 1)]
  };
}

type UseGrammarQuizOptions = {
  lesson: Lesson;
  level: CourseLevel;
};

// Preference changes remount via `key`. Retry rebuilds the session in place.
export function useGrammarQuiz({ lesson, level }: UseGrammarQuizOptions) {
  const [initial] = useState(() => {
    const session = createGrammarSession(lesson);

    return {
      session,
      question: session.next()
    };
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
          grammarMiss(question, questionNumber, level, lesson)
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

  const handleRetry = () => startRound(createGrammarSession(lesson));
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
