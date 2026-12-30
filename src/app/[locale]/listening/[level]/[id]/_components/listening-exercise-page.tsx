'use client';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SubtitlesOffOutlined from '@mui/icons-material/SubtitlesOffOutlined';
import SubtitlesOutlined from '@mui/icons-material/SubtitlesOutlined';
import { useCallback, useRef, useState } from 'react';
import { Box, Button, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { AudioTransport } from '@/components/audio-transport';
import { BottomBar } from '@/components/bottom-bar';
import { CollapsibleSection } from '@/components/collapsible-section';
import { Heading } from '@/components/heading';
import { HintText } from '@/components/hint-text';
import { AppLink as RouterLink } from '@/components/app-link';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { SpeedButton } from '@/components/speed-button';
import { SectionHeaderWithTranslationToggle } from '@/components/section-header-with-translation';
import {
  LISTENING_PATH,
  listeningLevelName,
  type ListeningLevel
} from '@/constants/listening/paths.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { DEFAULT_LISTENING_SPEED, type ListeningSpeed } from '@/constants/listening/speed.ts';
import type { ListeningExercise } from '@/types/listening.ts';
import { useDialoguePlayer, usePreloadLines } from '@/utils/dialogue-player.ts';
import type { MoraTime } from '@/utils/kana-timing.ts';
import { useSpeechEnabled } from '@/utils/speech.ts';
import { useTranslationShown, useUserPreferences } from '@/utils/user-preferences.ts';
import { ListeningDrillQuestions } from './listening-drill-questions.tsx';
import { ListeningQuestions } from './listening-questions.tsx';
import { TranscriptLine, TranscriptTicker } from './transcript-line.tsx';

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

type ExerciseHeaderProps = Pick<ListeningExercisePageProps, 'exercise' | 'level' | 'number'>;

/** Breadcrumb, heading and the scene of the exercise. */
function ExerciseHeader({ exercise, level, number }: ExerciseHeaderProps) {
  const { t } = useTranslation();

  return (
    <>
      <PageBreadcrumb
        items={[
          {
            label: t('listening.hubTitle'),
            to: LISTENING_PATH
          },
          { label: `${listeningLevelName(level)} / ${number}` }
        ]}
        title={exercise.title}
        pageName={`${listeningLevelName(level)}: ${exercise.title}`}
      />
      <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5 }}>
        {exercise.intro}
      </Typography>
    </>
  );
}

const ignore = () => {};

type ListeningExerciseFallbackProps = Pick<
  ListeningExercisePageProps,
  'exercise' | 'level' | 'number' | 'spoken'
>;

/**
 * The page as it opens, without the player: what the server HTML holds while `ClientOnly` waits
 * for the browser (`seo.md`). The heading, the scene, the questions and, in the closed section,
 * the transcript. A JLPT question type has no transcript here: the page shows it with the results.
 */
export function ListeningExerciseFallback({
  exercise,
  level,
  number,
  spoken
}: ListeningExerciseFallbackProps) {
  const { t } = useTranslation();
  const drill = exercise.drill;

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Box>
          <ExerciseHeader exercise={exercise} level={level} number={number} />
        </Box>

        <Box component="section">
          <Heading component="h2" scale="section" sx={{ mb: 1.5 }}>
            {t('listening.questionsHeading')}
          </Heading>
          {drill && (
            <ListeningDrillQuestions
              drill={drill}
              questions={exercise.questions}
              finished={false}
              showResults={false}
              onShowResults={ignore}
              onRetake={ignore}
            />
          )}
          {!drill && <ListeningQuestions questions={exercise.questions} />}
        </Box>

        {!drill && (
          <CollapsibleSection title={t('listening.transcriptHeading')}>
            <Stack spacing={2}>
              {exercise.lines.map((line, index) => (
                <TranscriptLine
                  key={index}
                  exercise={exercise}
                  line={line}
                  spoken={spoken[index]}
                  timings={undefined}
                  active={false}
                  showTranslation={false}
                  showIcon={index === 0 || exercise.lines[index - 1].speakerId !== line.speakerId}
                />
              ))}
            </Stack>
          </CollapsibleSection>
        )}
      </Stack>
    </PageContainer>
  );
}

/**
 * One listening exercise: the scene, the questions, then the transcript, which marks each character
 * as the voice reaches it. The player sits in a bar fixed to the bottom of the screen.
 */
export function ListeningExercisePage({
  exercise,
  level,
  number,
  timings,
  spoken,
  previousPath,
  nextPath
}: ListeningExercisePageProps) {
  const { t } = useTranslation();
  const [preferences] = useUserPreferences();
  const canSpeak = useSpeechEnabled();
  const [showTranslation, setShowTranslation] = useTranslationShown();
  const [speed, setSpeed] = useState<ListeningSpeed>(DEFAULT_LISTENING_SPEED);
  const player = useDialoguePlayer(
    spoken.map((line, index) => ({
      ...line,
      speaker: exercise.lines[index].speakerId,
      pauseAfterMs: exercise.lines[index].pauseAfterMs
    })),
    speed
  );
  usePreloadLines(spoken, canSpeak);
  // Only a JLPT question type has parts to move between; a long exercise is heard straight through.
  const drill = exercise.drill;
  const parts = drill?.partStarts;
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
  // Off on every visit, so the first listen is by ear.
  const [tickerOn, setTickerOn] = useState(false);
  const tickerLabel = tickerOn ? t('listening.hideTicker') : t('listening.showTicker');
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const transcriptRef = useRef<HTMLDivElement>(null);
  /** The player's button opened the transcript: go to it once it has its full height. */
  const goToTranscript = useRef(false);
  const showTranscript = () => {
    if (transcriptOpen) {
      transcriptRef.current?.scrollIntoView();

      return;
    }

    goToTranscript.current = true;
    setTranscriptOpen(true);
  };
  const [showResults, setShowResults] = useState(false);
  const openResults = useCallback(() => setShowResults(true), []);
  const questionsRef = useRef<HTMLDivElement>(null);
  const { rewind } = player;
  /** A new attempt like the first: the tape at its start, the page at the first question. */
  const retake = useCallback(() => {
    rewind();
    setShowResults(false);
    questionsRef.current?.scrollIntoView();
  }, [rewind]);
  // The real test has no script: a JLPT question type shows it with the results.
  const showScript = !drill || showResults;
  const part = parts?.findLastIndex((start) => start <= (at ?? 0)) ?? 0;
  // What the instruction or example answer being read says, in place of the part's name.
  const guideLine =
    at !== null && !done && exercise.lines[at].guide ? exercise.lines[at] : undefined;
  const caption = preferences.showTranslation ? guideLine?.translation : undefined;
  const partLabel =
    part === 0 ? t('listening.instructionPart') : part === 1 ? 'れい' : `${part - 1}ばん`;

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Box>
          <ExerciseHeader exercise={exercise} level={level} number={number} />
          {!canSpeak && <HintText sx={{ mt: 1 }}>{t('listening.speechOff')}</HintText>}
        </Box>

        <Box
          component="section"
          ref={questionsRef}
          sx={{
            scrollMarginTop: {
              xs: 72,
              md: 88
            }
          }}
        >
          <Heading component="h2" scale="section" sx={{ mb: 1.5 }}>
            {t('listening.questionsHeading')}
          </Heading>
          {drill && (
            <ListeningDrillQuestions
              drill={drill}
              questions={exercise.questions}
              finished={player.ended}
              showResults={showResults}
              onShowResults={openResults}
              onRetake={retake}
            />
          )}
          {!drill && <ListeningQuestions questions={exercise.questions} />}
        </Box>

        {showScript && (
          <Box
            ref={transcriptRef}
            sx={{
              scrollMarginTop: {
                xs: 72,
                md: 88
              }
            }}
          >
            <CollapsibleSection
              title={t('listening.transcriptHeading')}
              open={transcriptOpen}
              onOpenChange={setTranscriptOpen}
              onOpened={() => {
                if (goToTranscript.current) {
                  goToTranscript.current = false;
                  transcriptRef.current?.scrollIntoView();
                }
              }}
            >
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
                  />
                ))}
              </Stack>
            </CollapsibleSection>
          </Box>
        )}

        <Stack
          className="no-print"
          direction="row"
          spacing={1.5}
          sx={{ justifyContent: 'space-between' }}
        >
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'flex-start'
            }}
          >
            {previousPath && (
              <Button
                component={RouterLink}
                to={previousPath}
                startIcon={<ArrowBackIcon />}
                variant="text"
                sx={{
                  px: 0,
                  textTransform: 'none'
                }}
              >
                {t('listening.previousExercise')}
              </Button>
            )}
          </Box>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'flex-end'
            }}
          >
            {nextPath && (
              <Button
                component={RouterLink}
                to={nextPath}
                endIcon={<ArrowForwardIcon />}
                variant="text"
                sx={{
                  px: 0,
                  textTransform: 'none'
                }}
              >
                {t('listening.nextExercise')}
              </Button>
            )}
          </Box>
        </Stack>
      </Stack>

      {canSpeak && (
        <BottomBar>
          <Box
            sx={{
              flex: 1,
              minWidth: 0
            }}
          >
            <AudioTransport
              playing={playing}
              main={{
                label: mainLabel,
                onClick: done ? () => player.playFrom(0) : player.toggle
              }}
              previous={
                parts && {
                  label: t('listening.previousPart'),
                  onClick: () => player.playFrom(parts[part - 1]),
                  disabled: ready || part === 0
                }
              }
              next={
                parts && {
                  label: t('listening.nextPart'),
                  onClick: () => player.playFrom(parts[part + 1]),
                  disabled: ready || part >= parts.length - 1
                }
              }
              replay={
                parts && {
                  label: t('listening.replayPart'),
                  onClick: () => player.playFrom(parts[part]),
                  disabled: ready
                }
              }
              extra={
                <>
                  <SpeedButton speed={speed} onChange={setSpeed} />
                  {showScript && (
                    <Tooltip title={tickerLabel}>
                      <IconButton
                        aria-label={tickerLabel}
                        aria-pressed={tickerOn}
                        onClick={() => setTickerOn((previous) => !previous)}
                        sx={{
                          display: {
                            xs: 'none',
                            md: 'inline-flex'
                          },
                          color: tickerOn ? 'primary.main' : 'text.secondary'
                        }}
                      >
                        {tickerOn && <SubtitlesOutlined />}
                        {!tickerOn && <SubtitlesOffOutlined />}
                      </IconButton>
                    </Tooltip>
                  )}
                </>
              }
              transcript={
                showScript
                  ? {
                      label: t('listening.openTranscript'),
                      onClick: showTranscript
                    }
                  : undefined
              }
              aside={
                showScript &&
                tickerOn &&
                player.index !== null && (
                  <TranscriptTicker
                    key={player.index}
                    line={exercise.lines[player.index]}
                    spoken={spoken[player.index]}
                    timings={timings[player.index]}
                  />
                )
              }
              times={player.times}
              onSeek={player.seek}
              caption={
                caption && !(showScript && tickerOn)
                  ? {
                      text: caption,
                      progress: player.lineProgress
                    }
                  : undefined
              }
              status={parts && !ready && !done && !caption ? partLabel : undefined}
            />
          </Box>
        </BottomBar>
      )}
    </PageContainer>
  );
}
