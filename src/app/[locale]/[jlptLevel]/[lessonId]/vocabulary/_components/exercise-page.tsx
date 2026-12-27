'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { type ChangeEvent, type MouseEvent } from 'react';
import { useParams } from 'next/navigation';
import { Checkbox, FormControlLabel, Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';
import {
  getLesson,
  lessonHasReferenceQuizVocab,
  type CourseLevel,
  type Lesson
} from '@/constants/courses/index.ts';
import { PageContainer } from '@/components/page-container';
import type { DefaultCollection } from '@/constants/flashcards/collections.ts';
import { SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import { LessonNotFound, LessonQuizHeader } from '@/features/course/shared';
import { SEGMENT_BUTTON_STACK_SPACING } from '@/features/alphabet/exercise/control-styles.ts';
import { useVocabExercisePreferences } from './use-vocab-exercise-preferences.ts';
import VocabMatchPanel from './vocab-match-panel.tsx';
import VocabMcqPanel from './vocab-mcq-panel.tsx';
import type { VocabExerciseFormat, VocabMode } from './vocab-quiz.ts';

type VocabExerciseProps = {
  lesson: Lesson;
  level: CourseLevel;
  defaults?: readonly DefaultCollection[];
};

function VocabExercise({ lesson, level, defaults }: VocabExerciseProps) {
  const { t } = useTranslation();
  const { prefs, setExerciseFormat, setMode, setIncludeReference } = useVocabExercisePreferences();
  const showReferenceToggle = lessonHasReferenceQuizVocab(lesson);

  const handleFormatChange = (
    _event: MouseEvent<HTMLElement>,
    value: VocabExerciseFormat | null
  ) => {
    if (value) {
      setExerciseFormat(value);
    }
  };

  const handleModeChange = (_event: MouseEvent<HTMLElement>, value: VocabMode | null) => {
    if (value) {
      setMode(value);
    }
  };

  const handleReferenceChange = (_event: ChangeEvent<HTMLInputElement>, checked: boolean) => {
    setIncludeReference(checked);
  };

  const panelKey = `${prefs.exerciseFormat}:${prefs.mode}:${prefs.includeReference}`;

  return (
    <SaveCardScope defaults={defaults}>
      <PageContainer>
        <Stack spacing={3}>
          <LessonQuizHeader level={level} lesson={lesson} section="vocabulary" />

          <Stack spacing={SEGMENT_BUTTON_STACK_SPACING}>
            <ToggleButtonGroup
              exclusive
              fullWidth
              color="primary"
              value={prefs.exerciseFormat}
              onChange={handleFormatChange}
              aria-label={t('course.vocabExerciseFormat')}
            >
              <ToggleButton value="match">{t('course.vocabExerciseMatch')}</ToggleButton>
              <ToggleButton value="mcq">{t('course.vocabExerciseMcq')}</ToggleButton>
            </ToggleButtonGroup>

            {prefs.exerciseFormat === 'mcq' && (
              <ToggleButtonGroup
                exclusive
                fullWidth
                color="primary"
                value={prefs.mode}
                onChange={handleModeChange}
                aria-label={t('course.vocabulary')}
              >
                <ToggleButton value="word-meaning">{t('course.vocabWordToMeaning')}</ToggleButton>
                <ToggleButton value="meaning-word">{t('course.vocabMeaningToWord')}</ToggleButton>
              </ToggleButtonGroup>
            )}

            {showReferenceToggle && (
              <FormControlLabel
                sx={{
                  mx: 0,
                  ml: 0,
                  pl: 0,
                  my: 0,
                  alignItems: 'center'
                }}
                control={
                  <Checkbox
                    size="small"
                    checked={prefs.includeReference}
                    onChange={handleReferenceChange}
                    aria-label={t('course.vocabIncludeReference')}
                  />
                }
                label={t('course.vocabIncludeReference')}
              />
            )}
          </Stack>

          {prefs.exerciseFormat === 'match' && (
            <VocabMatchPanel
              key={panelKey}
              lesson={lesson}
              level={level}
              includeReference={prefs.includeReference}
            />
          )}

          {prefs.exerciseFormat === 'mcq' && (
            <VocabMcqPanel
              key={panelKey}
              lesson={lesson}
              level={level}
              mode={prefs.mode}
              includeReference={prefs.includeReference}
            />
          )}
        </Stack>
      </PageContainer>
    </SaveCardScope>
  );
}

type ExercisePageProps = {
  level: CourseLevel;
  /** Built-in flashcard collections. */
  defaults: readonly DefaultCollection[];
};

function ExercisePage({ level, defaults }: ExercisePageProps) {
  const { lessonId } = useParams<{ lessonId: string }>();
  const locale = usePageLocale();
  const lesson = lessonId ? getLesson(level, lessonId, locale) : undefined;

  if (!lesson) {
    return <LessonNotFound level={level} />;
  }

  return (
    <VocabExercise
      key={`${level}:${lesson.id}`}
      lesson={lesson}
      level={level}
      defaults={defaults}
    />
  );
}

export default ExercisePage;
