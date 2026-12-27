'use client';

import type { ReactNode } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { HintText } from '@/components/hint-text';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { routes } from '@/constants/routes.ts';
import { SEGMENT_BUTTON_CONTROLS_GAP } from '@/features/alphabet/exercise/control-styles.ts';
import { ExerciseScopeHint } from '@/features/alphabet/exercise/exercise-scope-hint.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';

export type ExerciseKind = 'romaji' | 'character' | 'scriptPair' | 'writing' | 'sentence';

type ExerciseText = {
  titleKey: string;
  subtitleKey: string;
};

const EXERCISE_TEXT: Record<ExerciseKind, ExerciseText> = {
  romaji: {
    titleKey: 'exercise.guessRomaji',
    subtitleKey: 'exercise.romajiDescription'
  },
  character: {
    titleKey: 'exercise.chooseCharacter',
    subtitleKey: 'exercise.characterDescription'
  },
  scriptPair: {
    titleKey: 'exercise.scriptPair',
    subtitleKey: 'exercise.scriptPairDescription'
  },
  writing: {
    titleKey: 'exercise.writing',
    subtitleKey: 'exercise.writingDescription'
  },
  sentence: {
    titleKey: 'exercise.sentenceTitle',
    subtitleKey: 'exercise.sentenceDescription'
  }
};

type ExerciseNoteProps = {
  kind: ExerciseKind;
};

function ExerciseNote({ kind }: ExerciseNoteProps) {
  const { t } = useTranslation();

  if (kind === 'writing') {
    return <HintText>{t('exercise.strokeOrderNote')}</HintText>;
  }

  if (kind === 'sentence') {
    return (
      <Stack spacing={0.5}>
        <HintText>{t('exercise.sentenceHint1')}</HintText>
        <HintText>{t('exercise.sentenceHint2')}</HintText>
        <HintText>{t('exercise.sentenceHint3')}</HintText>
      </Stack>
    );
  }

  return <ExerciseScopeHint />;
}

type ExercisePageLayoutProps = {
  kind: ExerciseKind;
  controls?: ReactNode;
  children?: ReactNode;
};

/**
 * The frame of a kana exercise page: breadcrumb, heading, intro and note, then the exercise.
 * Without `controls` and `children` it is the `ClientOnly` fallback of the page, so the server
 * HTML has the heading and the intro while the exercise itself is drawn in the browser.
 */
export function ExercisePageLayout({ kind, controls, children }: ExercisePageLayoutProps) {
  const { t } = useTranslation();
  const { titleKey, subtitleKey } = EXERCISE_TEXT[kind];

  return (
    <PageContainer>
      <Box sx={{ mb: 1 }}>
        <PageBreadcrumb
          items={[
            {
              label: t('alphabet.title'),
              to: routes.alphabet.index
            },
            {
              label: t('exercise.title'),
              to: routes.alphabet.exercise.index
            }
          ]}
          title={t(titleKey)}
        />
      </Box>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
        {t(subtitleKey)}
      </Typography>

      <Box sx={{ mb: 3 }}>
        <ExerciseNote kind={kind} />
      </Box>

      {controls && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(4, minmax(0, 1fr))'
            },
            gap: SEGMENT_BUTTON_CONTROLS_GAP,
            mb: 4
          }}
        >
          {controls}
        </Box>
      )}

      {children}
    </PageContainer>
  );
}
