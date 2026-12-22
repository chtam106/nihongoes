'use client';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useState } from 'react';
import { Box, Button, Chip, Stack, Tooltip, Typography } from '@mui/material';
import { AudioTransport } from '@/components/audio-transport';
import { BottomBar } from '@/components/bottom-bar';
import { CollapsibleSection } from '@/components/collapsible-section';
import { Heading } from '@/components/heading';
import { HintText } from '@/components/hint-text';
import { LocaleLink as RouterLink } from '@/components/locale-link';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { SectionHeaderWithTranslationToggle } from '@/components/section-header-with-translation';
import {
  LISTENING_PATH,
  listeningLevelName,
  type ListeningLevel
} from '@/constants/listening/paths.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  DEFAULT_LISTENING_SPEED,
  formatListeningSpeed,
  type ListeningSpeed,
  nextListeningSpeed
} from '@/constants/listening/speed.ts';
import type { ListeningExercise } from '@/types/listening.ts';
import { useDialoguePlayer } from '@/utils/dialogue-player.ts';
import { usePlayedShare } from '@/utils/played-share.ts';
import type { MoraTime } from '@/utils/kana-timing.ts';
import { useSpeechEnabled } from '@/utils/speech.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { ListeningQuestions } from './listening-questions.tsx';
import { TranscriptLine } from './transcript-line.tsx';

type SpokenLine = {
  text: string;
  voice: number;
};

type ListeningExercisePageProps = {
  exercise: ListeningExercise;
  level: ListeningLevel;
  number: number;
  /** Mora timings of each line's clip (none for a line whose clip is not made yet). */
  timings: (MoraTime[] | undefined)[];
  /** What each line passes to `speakJapanese`, in its speaker's fixed voice. */
  spoken: SpokenLine[];
  previousPath?: string;
  nextPath?: string;
};

/**
 * One listening exercise: the scene, the questions, then the transcript, which marks each character
 * as the voice reaches it. The player sits in a bar fixed to the bottom of the screen.
 */
export function ListeningExercisePage(props: ListeningExercisePageProps) {
  const [preferences] = useUserPreferences();

  // The translation default applies afresh when the setting changes.
  return <ExercisePage key={String(preferences.showTranslationsByDefault)} {...props} />;
}

function ExercisePage({
  exercise,
  level,
  number,
  timings,
  spoken,
  previousPath,
  nextPath
}: ListeningExercisePageProps) {
  const { t, locale } = useTranslation();
  const [preferences] = useUserPreferences();
  const canSpeak = useSpeechEnabled();
  const [showTranslation, setShowTranslation] = useState(preferences.showTranslationsByDefault);
  const [speed, setSpeed] = useState<ListeningSpeed>(DEFAULT_LISTENING_SPEED);
  const player = useDialoguePlayer(
    spoken.map((line, index) => ({ ...line, speaker: exercise.lines[index].speakerId })),
    speed
  );
  const speedLabel = t('listening.speed', { speed: formatListeningSpeed(speed) });
  const total = exercise.lines.length;
  const at = player.index ?? player.last;
  const ready = at === null;
  const done = !ready && player.status === 'idle';
  const playing = player.status === 'playing';
  const mainLabel = playing
    ? t('listening.pause')
    : ready
      ? t('listening.play')
      : done
        ? t('listening.restart')
        : t('listening.resume');
  const current = at ?? 0;
  const lineShare = usePlayedShare(playing, at, spoken[current]);

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Box>
          <PageBreadcrumb
            items={[
              { label: t('listening.hubTitle'), to: LISTENING_PATH },
              { label: `${listeningLevelName(level)} / ${number}` }
            ]}
            title={exercise.title[locale]}
          />
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mt: 1 }}>
            <Chip
              size="small"
              variant="outlined"
              color="primary"
              label={t(`listening.kinds.${exercise.kind}`)}
            />
          </Box>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5 }}>
            {exercise.intro[locale]}
          </Typography>
          {!canSpeak && <HintText sx={{ mt: 1 }}>{t('listening.speechOff')}</HintText>}
        </Box>

        <Box component="section">
          <Heading component="h2" scale="section" sx={{ mb: 1.5 }}>
            {t('listening.questionsHeading')}
          </Heading>
          <ListeningQuestions questions={exercise.questions} />
        </Box>

        <CollapsibleSection title={t('listening.transcriptHeading')}>
          {preferences.showTranslation && (
            <SectionHeaderWithTranslationToggle
              showTranslation={showTranslation}
              onToggle={() => setShowTranslation((previous) => !previous)}
              title={null}
            />
          )}
          <Stack spacing={2}>
            {exercise.lines.map((line, index) => (
              <TranscriptLine
                key={index}
                exercise={exercise}
                line={line}
                spoken={spoken[index]}
                timings={timings[index]}
                active={player.index === index}
                showTranslation={showTranslation && preferences.showTranslation}
                showIcon={index === 0 || exercise.lines[index - 1].speakerId !== line.speakerId}
                onPlay={() => player.playFrom(index)}
              />
            ))}
          </Stack>
        </CollapsibleSection>

        <Stack
          className="no-print"
          direction="row"
          spacing={1.5}
          sx={{ justifyContent: 'space-between' }}
        >
          <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
            {previousPath && (
              <Button
                component={RouterLink}
                to={previousPath}
                startIcon={<ArrowBackIcon />}
                variant="text"
                sx={{ px: 0, textTransform: 'none' }}
              >
                {t('listening.previousExercise')}
              </Button>
            )}
          </Box>
          <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
            {nextPath && (
              <Button
                component={RouterLink}
                to={nextPath}
                endIcon={<ArrowForwardIcon />}
                variant="text"
                sx={{ px: 0, textTransform: 'none' }}
              >
                {t('listening.nextExercise')}
              </Button>
            )}
          </Box>
        </Stack>
      </Stack>

      {canSpeak && (
        <BottomBar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <AudioTransport
              playing={playing}
              main={{ label: mainLabel, onClick: done ? () => player.playFrom(0) : player.toggle }}
              previous={{
                label: t('listening.previousLine'),
                onClick: () => player.playFrom(current - 1),
                disabled: ready || current === 0
              }}
              next={{
                label: t('listening.nextLine'),
                onClick: () => player.playFrom(current + 1),
                disabled: ready || current >= total - 1
              }}
              replay={{
                label: t('listening.replayLine'),
                onClick: () => player.playFrom(current),
                disabled: ready
              }}
              extra={
                <Tooltip title={speedLabel}>
                  <Button
                    aria-label={speedLabel}
                    onClick={() => setSpeed(nextListeningSpeed(speed))}
                    sx={{
                      minWidth: 56,
                      px: 1,
                      fontWeight: 700,
                      fontVariantNumeric: 'tabular-nums'
                    }}
                  >
                    {formatListeningSpeed(speed)}
                  </Button>
                </Tooltip>
              }
              progress={ready ? 0 : done ? 100 : ((current + lineShare) / total) * 100}
              status={
                <>
                  {ready && t('listening.ready')}
                  {done && t('listening.done')}
                </>
              }
            />
          </Box>
        </BottomBar>
      )}
    </PageContainer>
  );
}
