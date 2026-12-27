'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { Box, Stack } from '@mui/material';
import { PageContainer } from '@/components/page-container';
import { getLesson } from '@/constants/courses/index.ts';
import type { CourseLevel, Lesson, LessonSentenceWriting } from '@/types/course.ts';
import { LessonNotFound, LessonQuizHeader } from '@/features/course/shared';
import { SentenceWritingPrompt } from './sentence-writing-prompt.tsx';

type SentenceWritingExerciseProps = {
  level: CourseLevel;
  lesson: Lesson;
  writing: LessonSentenceWriting;
};

/** Every sentence of the lesson at once, one card each: grammar items in lesson order, then phrases. */
function SentenceWritingExercise({ level, lesson, writing }: SentenceWritingExerciseProps) {
  const items = useMemo(() => {
    // Match on plain text: a group may carry more or less ruby than its point.
    const byPattern = new Map(writing.grammar.map((group) => [rubyPlain(group.pattern), group]));
    const grammarItems = lesson.grammar.flatMap(
      (point) => byPattern.get(rubyPlain(point.pattern))?.items ?? []
    );

    return [...grammarItems, ...writing.phrases];
  }, [lesson, writing]);

  return (
    <PageContainer>
      <Stack spacing={3}>
        <LessonQuizHeader level={level} lesson={lesson} section="sentences" />
        {items.length > 0 && (
          <Box
            component="ol"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
              listStyle: 'none',
              m: 0,
              p: 0
            }}
          >
            {items.map((item, index) => (
              <SentenceWritingPrompt key={`item-${index}`} item={item} number={index + 1} />
            ))}
          </Box>
        )}
      </Stack>
    </PageContainer>
  );
}

type SentenceWritingPageProps = {
  level: CourseLevel;
  writing?: LessonSentenceWriting;
};

function SentenceWritingPage({ level, writing }: SentenceWritingPageProps) {
  const { lessonId } = useParams<{ lessonId: string }>();
  const locale = usePageLocale();
  const lesson = lessonId ? getLesson(level, lessonId, locale) : undefined;

  if (!lesson || !writing) {
    return <LessonNotFound level={level} />;
  }

  return (
    <SentenceWritingExercise
      key={`${level}:${lesson.id}`}
      level={level}
      lesson={lesson}
      writing={writing}
    />
  );
}

export default SentenceWritingPage;
