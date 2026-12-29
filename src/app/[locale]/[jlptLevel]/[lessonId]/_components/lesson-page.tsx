'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { vocabFlashcardItem } from '@/constants/flashcards/catalog.ts';
import { rubyPlain, vocabHeadwordParts } from '@/utils/ruby-text.ts';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { AppLink as RouterLink } from '@/components/app-link';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import CreateOutlinedIcon from '@mui/icons-material/CreateOutlined';
import FitnessCenterOutlinedIcon from '@mui/icons-material/FitnessCenterOutlined';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import ImportContactsOutlinedIcon from '@mui/icons-material/ImportContactsOutlined';
import LibraryBooksOutlinedIcon from '@mui/icons-material/LibraryBooksOutlined';
import { ReferenceBlockView } from '@/components/reference-block';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import StyleOutlinedIcon from '@mui/icons-material/StyleOutlined';
import TranslateOutlinedIcon from '@mui/icons-material/TranslateOutlined';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import {
  vocabularyPath,
  coursePath,
  flashcardCollectionPath,
  getCourse,
  getLesson,
  lessonGrammarPath,
  lessonHasReading,
  grammarPointAnchor,
  lessonPath,
  lessonReadingPath,
  lessonSentencesPath,
  lessonVocabularyPath,
  type CourseLevel,
  type Lesson,
  type ConversationScene,
  type ConversationSpeaker
} from '@/constants/courses/index.ts';
import { kanjiN4UnitPath, kanjiN4Units } from '@/constants/kanji-n4/index.ts';
import { DIALOGUE_SPEAKER_COLORS } from '@/constants/dialogue-speaker-colors.ts';
import { ConversationTurnGroup, groupConversationTurns } from '@/components/conversation-line-card';
import { TranslationToggleActions } from '@/components/section-header-with-translation';
import { AudioTransport } from '@/components/audio-transport';
import { CollapsibleSection } from '@/components/collapsible-section';
import { MarqueeText } from '@/components/marquee-text';
import {
  CONVERSATION_PAUSES,
  useDialoguePlayer,
  usePreloadLines
} from '@/utils/dialogue-player.ts';
import { useSpeechEnabled } from '@/utils/speech.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import { GrammarPointCard } from '@/components/grammar-point-card';
import { Heading } from '@/components/heading';
import { LinkRow } from '@/components/link-row';
import { LessonPager } from '@/components/lesson-pager';
import { LessonSectionNav } from '@/components/lesson-section-nav';
import { PageContainer } from '@/components/page-container';
import { SpeakableSurface } from '@/components/speakable-surface';
import { useTranslation } from '@/i18n/use-translation.ts';
import { TrackCurrentLesson } from '@/features/course/current-lesson';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { VocabCardGrid } from '@/components/vocab-card-grid';
import { KanjiGlossProvider, WordKanjiGlossList } from '@/components/kanji-gloss';
import type { KanjiGlossMap } from '@/constants/kanji/index.ts';
import {
  flashcardCardId,
  lessonCollectionId,
  type DefaultCollection
} from '@/constants/flashcards/collections.ts';
import { SaveableCard, SaveCardScope } from '@/features/flashcards/save-card-gesture.tsx';
import { VocabHeadword } from '@/components/vocab-headword';
import { elevatedSurfaceSx, tonalSurfaceSx } from '@/theme/surfaces.ts';
import { LessonNotFound } from '@/features/course/shared';
import { WORD_VOICE } from '@/constants/voicevox.ts';
import { WORD_CARD_JA_FONT_SIZE } from '@/theme/word-card.ts';

// Offset anchored sections below the fixed app bar when scrolled to.
const SECTION_ANCHOR_SX = {
  scrollMarginTop: {
    xs: 72,
    md: 88
  }
} as const;
// A grammar point opened from a link (the flashcard modal) lands with more room under the header.
const GRAMMAR_POINT_ANCHOR_SX = {
  scrollMarginTop: {
    xs: 88,
    md: 120
  }
} as const;

type VocabularySectionProps = {
  level: CourseLevel;
  lesson: Lesson;
};

function VocabularySection({ level, lesson }: VocabularySectionProps) {
  const { t } = useTranslation();

  return (
    <Box id="vocab" sx={SECTION_ANCHOR_SX}>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          mb: 1.5
        }}
      >
        <MenuBookOutlinedIcon color="primary" />
        <Heading component="h2">
          {t('course.vocabularyCount', { count: lesson.vocab.length })}
        </Heading>
      </Stack>

      <VocabCardGrid
        cards={lesson.vocab.map((item) => ({
          id: flashcardCardId(level, lesson.number, item.word),
          type: 'vocab',
          item: vocabFlashcardItem(item)
        }))}
      />
    </Box>
  );
}

type PhrasesSectionProps = {
  level: CourseLevel;
  lesson: Lesson;
};

function PhrasesSection({ level, lesson }: PhrasesSectionProps) {
  const { t } = useTranslation();

  if (!lesson.phrases || lesson.phrases.length === 0) {
    return null;
  }

  return (
    <Box id="phrases" sx={SECTION_ANCHOR_SX}>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          mb: 1.5
        }}
      >
        <ChatOutlinedIcon color="primary" />
        <Heading component="h2">{t('course.phrasesHeading')}</Heading>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'repeat(2, 1fr)'
          },
          gap: 1.5
        }}
      >
        {lesson.phrases.map((phrase, index) => {
          const headword = vocabHeadwordParts(phrase);

          return (
            <SaveableCard
              key={`phrase-${index}-${headword.kana}`}
              cardId={flashcardCardId(level, lesson.number, phrase.word)}
              cardType="phrase"
              askText={headword.kanji ?? headword.kana}
              askContext={{ meaning: phrase.meaning }}
            >
              <SpeakableSurface
                text={phrase.speech ?? headword.kana}
                voice={WORD_VOICE}
                sx={{
                  p: 1.5,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <VocabHeadword item={headword} sx={{ fontSize: WORD_CARD_JA_FONT_SIZE }} />
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  {phrase.meaning}
                </Typography>
                <WordKanjiGlossList word={headword.kanji} />
              </SpeakableSurface>
            </SaveableCard>
          );
        })}
      </Box>
    </Box>
  );
}

type ConversationSectionProps = {
  lesson: Lesson;
};

function buildSpeakerColorMap(speakers: ConversationSpeaker[]): Map<string, string> {
  return new Map(
    speakers.map((speaker, index) => [
      speaker.id,
      DIALOGUE_SPEAKER_COLORS[index % DIALOGUE_SPEAKER_COLORS.length]
    ])
  );
}

type ConversationSceneBlockProps = {
  scene: ConversationScene;

  colorMap: Map<string, string>;
  showTranslation: boolean;
  onToggleTranslation: () => void;
};

/**
 * One conversation: its title, the player (play / pause, 5 seconds back or forward, the progress
 * bar), then the transcript in a collapsed section, so the learner can listen first and read after
 * (per the user's choice).
 */
function ConversationSceneBlock({
  scene,

  colorMap,
  showTranslation,
  onToggleTranslation
}: ConversationSceneBlockProps) {
  const { t } = useTranslation();
  const [preferences] = useUserPreferences();
  const canSpeak = useSpeechEnabled();
  const speakerById = new Map(scene.speakers.map((speaker) => [speaker.id, speaker]));
  const turns = groupConversationTurns(
    scene.lines,
    speakerById,
    colorMap,
    DIALOGUE_SPEAKER_COLORS[0]
  );
  const revealTranslation = showTranslation;
  const playLines = turns.flatMap((turn) =>
    turn.lines.map((line) => ({
      line,
      voice: turn.voice,
      speaker: turn.speakerId
    }))
  );
  const spoken = playLines.map(({ line, voice, speaker }) => ({
    text: formatJapaneseDisplay(rubyPlain(line.ja)),
    voice,
    speaker
  }));
  const player = useDialoguePlayer(spoken, 1, CONVERSATION_PAUSES);
  // Every clip of the scene is fetched together from the first press of play, not when the page
  // opens (per the user's choice).
  usePreloadLines(spoken, canSpeak && player.last !== null);
  const playingLine = player.index === null ? undefined : playLines[player.index]?.line;
  const playing = player.status === 'playing';
  const done = player.status === 'idle' && player.last !== null;
  const mainLabel = playing
    ? t('course.pauseDialogue')
    : player.status === 'paused'
      ? t('course.resumeDialogue')
      : done
        ? t('course.restartDialogue')
        : t('course.playDialogue');

  /* `scene.summary` stays in the data but is not shown for now (per the user's choice). */
  const title = (
    <MarqueeText>
      {/* Regular weight, not the card title's 600 (per the user's choice). */}
      <Heading
        scale="card"
        component="h3"
        sx={{
          mb: 0,
          fontWeight: 400
        }}
      >
        {scene.title}
      </Heading>
    </MarqueeText>
  );

  return (
    <Stack spacing={1}>
      {/* The title shares the row with the buttons, the progress bar under them (per the user's
          choice); without reading, the title stands alone. */}
      {!canSpeak && title}
      {canSpeak && (
        <AudioTransport
          leading={title}
          playing={playing}
          main={{
            label: mainLabel,
            onClick: done ? () => player.playFrom(0) : player.toggle
          }}
          times={player.times}
          onSeek={player.seek}
          unknownTotal=""
          compact
        />
      )}
      <CollapsibleSection
        plain
        title={t('course.transcriptHeading')}
        actions={
          preferences.showTranslation && (
            <TranslationToggleActions
              showTranslation={showTranslation}
              onToggle={onToggleTranslation}
            />
          )
        }
      >
        <Stack spacing={2} sx={{ pt: 0.5 }}>
          {turns.map((turn, index) => (
            <ConversationTurnGroup
              key={`${scene.id}-${turn.speakerId}-${index}`}
              turn={turn}
              showTranslation={revealTranslation}
              playingLine={playingLine}
            />
          ))}
        </Stack>
      </CollapsibleSection>
    </Stack>
  );
}

function ConversationSection({ lesson }: ConversationSectionProps) {
  const { t } = useTranslation();
  const [preferences] = useUserPreferences();
  const [showTranslationsByScene, setShowTranslationsByScene] = useState<Record<string, boolean>>(
    {}
  );

  if (!lesson.conversation || lesson.conversation.length === 0) {
    return null;
  }

  const toggleSceneTranslation = (sceneId: string) => {
    setShowTranslationsByScene((previous) => {
      const current = previous[sceneId] ?? preferences.showTranslationsByDefault;

      return {
        ...previous,
        [sceneId]: !current
      };
    });
  };

  return (
    <Box id="conversation" sx={SECTION_ANCHOR_SX}>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          mb: 1.5
        }}
      >
        <ForumOutlinedIcon color="primary" />
        <Heading component="h2">{t('course.conversationHeading')}</Heading>
      </Stack>

      <Stack spacing={2} key={String(preferences.showTranslationsByDefault)}>
        {lesson.conversation.map((scene) => {
          const colorMap = buildSpeakerColorMap(scene.speakers);

          return (
            <Paper
              key={scene.id}
              elevation={0}
              sx={[
                elevatedSurfaceSx,
                {
                  p: {
                    xs: 1.5,
                    md: 2.5
                  }
                }
              ]}
            >
              <ConversationSceneBlock
                scene={scene}
                colorMap={colorMap}
                showTranslation={
                  showTranslationsByScene[scene.id] ?? preferences.showTranslationsByDefault
                }
                onToggleTranslation={() => toggleSceneTranslation(scene.id)}
              />
            </Paper>
          );
        })}
      </Stack>
    </Box>
  );
}

type ReferenceSectionProps = {
  lesson: Lesson;
};

function ReferenceSection({ lesson }: ReferenceSectionProps) {
  const { t } = useTranslation();

  if (!lesson.reference || lesson.reference.length === 0) {
    return null;
  }

  return (
    <Box id="reference" sx={SECTION_ANCHOR_SX}>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          mb: 1.5
        }}
      >
        <LibraryBooksOutlinedIcon color="primary" />
        <Heading component="h2">{t('course.referenceHeading')}</Heading>
      </Stack>

      <Stack spacing={3}>
        {lesson.reference.map((block, index) => (
          <ReferenceBlockView
            key={`${block.kind}-${block.title}-${index}`}
            block={block}
            hideTitle={lesson.reference?.length === 1}
          />
        ))}
      </Stack>
    </Box>
  );
}

type GrammarSectionProps = {
  lesson: Lesson;
};

function GrammarSection({ lesson }: GrammarSectionProps) {
  const { t } = useTranslation();

  if (lesson.grammar.length === 0) {
    return null;
  }

  return (
    <Box id="grammar" sx={SECTION_ANCHOR_SX}>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          mb: 1.5
        }}
      >
        <TranslateOutlinedIcon color="primary" />
        <Heading component="h2">{t('course.grammar')}</Heading>
      </Stack>

      <Stack spacing={2}>
        {lesson.grammar.map((point, index) => (
          <Box key={point.pattern} id={grammarPointAnchor(index)} sx={GRAMMAR_POINT_ANCHOR_SX}>
            <GrammarPointCard point={point} index={index + 1} />
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

type PracticePanelProps = {
  level: CourseLevel;
  lesson: Lesson;
};

function PracticePanel({ level, lesson }: PracticePanelProps) {
  const { t } = useTranslation();
  const hasReading = lessonHasReading(lesson);
  const hasGrammar = lesson.grammar.length > 0;

  const actions = [
    {
      key: 'exercise',
      to: lessonVocabularyPath(level, lesson.id),
      icon: <FitnessCenterOutlinedIcon />,
      label: t('course.startExercise')
    },
    ...(hasGrammar
      ? [
          {
            key: 'grammar',
            to: lessonGrammarPath(level, lesson.id),
            icon: <TranslateOutlinedIcon />,
            label: t('course.startGrammar')
          }
        ]
      : []),
    {
      key: 'sentences',
      to: lessonSentencesPath(level, lesson.id),
      icon: <CreateOutlinedIcon />,
      label: t('course.startSentences')
    },
    ...(hasReading
      ? [
          {
            key: 'reading',
            to: lessonReadingPath(level, lesson.id),
            icon: <ImportContactsOutlinedIcon />,
            label: t('course.startReading')
          }
        ]
      : []),
    {
      key: 'flashcards',
      to: flashcardCollectionPath(lessonCollectionId(level, lesson.id)),
      icon: <StyleOutlinedIcon />,
      label: t('flashcards.title')
    }
  ];

  return (
    <Paper
      className="no-print"
      id="practice"
      elevation={0}
      sx={[
        tonalSurfaceSx,
        SECTION_ANCHOR_SX,
        {
          p: {
            xs: 2.5,
            md: 3
          }
        }
      ]}
    >
      <Box sx={{ mb: 2 }}>
        <Heading scale="subsection" component="h2">
          {t('course.practiceHeading')}
        </Heading>
        <Typography variant="body2" color="text.secondary">
          {t('course.exerciseSubtitle')}
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5
        }}
      >
        {actions.map((action) => (
          <Button
            key={action.key}
            component={RouterLink}
            to={action.to}
            variant="outlined"
            startIcon={action.icon}
          >
            {action.label}
          </Button>
        ))}
      </Box>
    </Paper>
  );
}

type LessonPageProps = {
  level: CourseLevel;
  /** Built-in flashcard collections. */
  defaults: readonly DefaultCollection[];
  /** Hán-Việt and meaning of the kanji in this lesson's vocabulary (server-built). */
  kanjiGlosses: KanjiGlossMap;
};

function LessonPage({ level, defaults, kanjiGlosses }: LessonPageProps) {
  const { lessonId } = useParams<{ lessonId: string }>();
  const locale = usePageLocale();
  const { t } = useTranslation();

  const lesson = lessonId ? getLesson(level, lessonId, locale) : undefined;

  if (!lesson) {
    return <LessonNotFound level={level} />;
  }

  const course = getCourse(level, locale);
  const lessons = course.lessons;
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const previousLesson = lessons[index - 1];
  const nextLesson = lessons[index + 1];
  // From Unit 26 on, a unit of Kanji N4 has the number of the N4 lesson it follows.
  const kanjiUnit =
    level === 'n4' && kanjiN4Units.find((unit) => unit.afterLesson === lesson.number);

  return (
    <SaveCardScope defaults={defaults}>
      <KanjiGlossProvider glosses={kanjiGlosses}>
        <TrackCurrentLesson
          trackKey={level}
          course={`JLPT ${course.code}`}
          lessonId={lesson.id}
          number={lesson.number}
          title={lesson.title}
          path={lessonPath(level, lesson.id)}
        />
        <PageContainer>
          <Stack spacing={4}>
            <Box>
              <PageBreadcrumb
                title={lesson.title}
                pageName={`${t('course.lessonLabel', { number: lesson.number })}: ${lesson.title}`}
                items={[
                  {
                    label: `JLPT ${course.code}`,
                    to: coursePath(level)
                  },
                  { label: t('course.lessonLabel', { number: lesson.number }) }
                ]}
              />

              <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                {lesson.focus}
              </Typography>
            </Box>

            <VocabularySection level={level} lesson={lesson} />
            <PhrasesSection level={level} lesson={lesson} />
            <GrammarSection lesson={lesson} />
            <ConversationSection lesson={lesson} />

            <PracticePanel level={level} lesson={lesson} />

            <ReferenceSection lesson={lesson} />

            {kanjiUnit && (
              <LinkRow
                icon={<TranslateOutlinedIcon />}
                title={t('kanjiN5.nextSeries', { number: kanjiUnit.number })}
                to={kanjiN4UnitPath(kanjiUnit.id)}
              />
            )}

            <LessonPager
              previous={
                previousLesson && {
                  label: t('course.lessonLabel', { number: previousLesson.number }),
                  to: lessonPath(level, previousLesson.id)
                }
              }
              next={
                nextLesson
                  ? {
                      label: t('course.lessonLabel', { number: nextLesson.number }),
                      to: lessonPath(level, nextLesson.id)
                    }
                  : {
                      label: t('course.vocabIndexHeading'),
                      to: vocabularyPath(level)
                    }
              }
            />
          </Stack>

          <LessonSectionNav lesson={lesson} />
        </PageContainer>
      </KanjiGlossProvider>
    </SaveCardScope>
  );
}

export default LessonPage;
