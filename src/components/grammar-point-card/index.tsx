import { rubyParts, rubyPlain } from '@/utils/ruby-text.ts';
import { useState, type ReactNode } from 'react';
import { Box, Card, CardContent, Link, Stack, Typography } from '@mui/material';
import { Link as LocaleHref } from '@/i18n/navigation.tsx';
import type { GrammarExample, GrammarPoint } from '@/constants/courses/types.ts';
import { DIALOGUE_SPEAKER_COLORS } from '@/constants/dialogue-speaker-colors.ts';
import { miniDialogueVoice } from '@/constants/voicevox.ts';
import {
  DialogueLineLayout,
  dialogueJapaneseTypographySx
} from '@/components/dialogue-line-layout';
import { GrammarExampleSentence } from '@/components/grammar-example-sentence';
import { GrammarFormTables } from '@/components/grammar-form-table';
import { GrammarHighlightedText } from '@/components/grammar-highlighted-text';
import { SpeakerIconColumn } from '@/components/dialogue-speaker-icon';
import { isGrammarTitleRedundant, localizeGrammarPattern } from '@/utils/grammar-highlight.ts';
import { SectionHeaderWithTranslationToggle } from '@/components/section-header-with-translation';
import { SpeakableSurface } from '@/components/speakable-surface';
import { DialoguePlayButton, playingLineSx } from '@/components/dialogue-play-button';
import { useDialoguePlayer } from '@/utils/dialogue-player.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useDialogueVoiceOrder, useUserPreferences } from '@/utils/user-preferences.ts';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';

type ExampleSegment =
  | { kind: 'single'; example: GrammarExample }
  | { kind: 'dialogue'; examples: GrammarExample[] };

/** Standalone sentences first, then the dialogues, each kept in data order. */
function groupExamples(examples: GrammarExample[]): ExampleSegment[] {
  const singles: ExampleSegment[] = [];
  const dialogues: ExampleSegment[] = [];
  let index = 0;

  while (index < examples.length) {
    const example = examples[index];
    const groupId = example.dialogueGroup;

    if (!groupId) {
      singles.push({ kind: 'single', example });
      index += 1;
      continue;
    }

    const batch: GrammarExample[] = [];

    while (index < examples.length && examples[index].dialogueGroup === groupId) {
      batch.push(examples[index]);
      index += 1;
    }

    dialogues.push({ kind: 'dialogue', examples: batch });
  }

  return [...singles, ...dialogues];
}

type DialogueExampleGroupProps = {
  examples: GrammarExample[];
};

function DialogueExampleGroup({ examples }: DialogueExampleGroupProps) {
  const { t, locale } = useTranslation();
  const [preferences] = useUserPreferences();
  const [showTranslation, setShowTranslation] = useState(preferences.showTranslationsByDefault);
  const speakerLabels = [t('course.grammarDialogueSpeakerA'), t('course.grammarDialogueSpeakerB')];
  const revealTranslation = showTranslation;
  const mainVoices = useDialogueVoiceOrder();
  const player = useDialoguePlayer(
    examples.map((example, lineIndex) => ({
      text: formatJapaneseDisplay(rubyPlain(example.ja)),
      voice: miniDialogueVoice(lineIndex, mainVoices),
      speaker: String(lineIndex % speakerLabels.length)
    }))
  );

  return (
    <Box
      key={String(preferences.showTranslationsByDefault)}
      sx={[subtleSurfaceSx, { px: 1.5, py: 1.5 }]}
    >
      <SectionHeaderWithTranslationToggle
        showTranslation={showTranslation}
        onToggle={
          preferences.showTranslation
            ? () => setShowTranslation((previous) => !previous)
            : undefined
        }
        action={<DialoguePlayButton status={player.status} onToggle={player.toggle} />}
        title={
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
            {t('course.grammarMiniDialogue')}
          </Typography>
        }
      />
      <Stack spacing={1.5}>
        {examples.map((example, lineIndex) => {
          const speakerIndex = lineIndex % speakerLabels.length;
          const label = speakerLabels[speakerIndex] ?? String(lineIndex + 1);
          const sentence = rubyParts(example.ja);
          const hasRuby = Boolean(sentence.ruby);

          return (
            <DialogueLineLayout
              key={`${example.ja}-${lineIndex}`}
              icon={
                <SpeakerIconColumn
                  color={DIALOGUE_SPEAKER_COLORS[speakerIndex]}
                  label={label}
                  hasRuby={hasRuby}
                />
              }
              japanese={
                <SpeakableSurface
                  text={sentence.jp}
                  voice={miniDialogueVoice(lineIndex, mainVoices)}
                  sx={[
                    {
                      boxShadow: 'none',
                      bgcolor: 'transparent',
                      borderRadius: 1,
                      px: 0.5,
                      mx: -0.5
                    },
                    player.index === lineIndex && playingLineSx
                  ]}
                >
                  <GrammarHighlightedText
                    text={sentence.jp}
                    ruby={sentence.ruby}
                    variant="body1"
                    lang="ja"
                    sx={dialogueJapaneseTypographySx(hasRuby)}
                  />
                </SpeakableSurface>
              }
              translation={
                revealTranslation && (
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.35 }}>
                    {example.meaning[locale]}
                  </Typography>
                )
              }
            />
          );
        })}
      </Stack>
    </Box>
  );
}

type ExampleListProps = {
  examples: GrammarExample[];
};

/** Speakable list of example sentences, optionally grouped as mini-dialogues. */
function ExampleList({ examples }: ExampleListProps) {
  const segments = groupExamples(examples);

  return (
    <Stack spacing={2}>
      {segments.map((segment, index) => {
        if (segment.kind === 'single') {
          return <GrammarExampleSentence key={segment.example.ja} example={segment.example} />;
        }

        return (
          <DialogueExampleGroup
            key={`${segment.examples[0]?.dialogueGroup ?? 'dialogue'}-${index}`}
            examples={segment.examples}
          />
        );
      })}
    </Stack>
  );
}

type GrammarPointCardProps = {
  point: GrammarPoint;
  /** 1-based position of this grammar point within the lesson. Leave out to show no number. */
  index?: number;
  /** Shown right under the pattern and title (the modal's link to the lesson). */
  afterTitle?: ReactNode;
};

const GRAMMAR_SUBLABEL_SX = {
  m: 0,
  fontSize: '1.125rem',
  fontWeight: 500,
  lineHeight: 1.4
} as const;

/** A grammar point: numbered pattern, title, explanation, and speakable examples. */
export function GrammarPointCard({ point, index, afterTitle }: GrammarPointCardProps) {
  const { locale } = useTranslation();
  // Pattern, title and explanations carry their furigana as ruby markup.
  const pattern = rubyParts(point.pattern);
  const patternText = localizeGrammarPattern(pattern.jp, locale);
  const title = rubyParts(point.title[locale]);
  const explanation = rubyParts(point.explanation[locale]);
  const answersExplanation = point.answers?.explanation
    ? rubyParts(point.answers.explanation[locale])
    : undefined;
  const showTitle = !isGrammarTitleRedundant(patternText, title.jp);

  return (
    <Card elevation={0} sx={elevatedSurfaceSx}>
      <CardContent>
        <Box sx={{ mb: 1.5 }}>
          <Box
            component="h3"
            sx={[
              (theme) => ({
                ...theme.typography.h6,
                fontWeight: 600,
                lineHeight: 1.3
              }),
              {
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'nowrap',
                alignItems: 'baseline',
                gap: 0.5,
                maxWidth: '100%',
                mb: showTitle ? 0.25 : 0,
                m: 0
              }
            ]}
          >
            {index !== undefined && (
              <Box
                component="span"
                aria-hidden
                sx={{
                  flex: '0 0 auto',
                  font: 'inherit',
                  letterSpacing: 'inherit',
                  color: 'text.secondary',
                  fontVariantNumeric: 'tabular-nums'
                }}
              >
                {index}.
              </Box>
            )}
            <Box
              component="span"
              sx={{ flex: '1 1 0', minWidth: 0, font: 'inherit', letterSpacing: 'inherit' }}
            >
              <GrammarHighlightedText
                text={patternText}
                ruby={pattern.ruby}
                keepSpaces
                component="span"
                variant="inherit"
                lang="ja"
                sx={{
                  font: 'inherit',
                  letterSpacing: 'inherit',
                  m: 0,
                  color: 'text.primary',
                  overflowWrap: 'anywhere'
                }}
              />
            </Box>
          </Box>
          {showTitle && (
            <GrammarHighlightedText
              text={title.jp}
              ruby={title.ruby}
              keepSpaces
              component="p"
              variant="body2"
              color="text.secondary"
              sx={GRAMMAR_SUBLABEL_SX}
            />
          )}
          {afterTitle && <Box sx={{ mt: 0.5 }}>{afterTitle}</Box>}
        </Box>
        <GrammarHighlightedText
          text={explanation.jp}
          ruby={explanation.ruby}
          keepSpaces
          variant="body2"
          color="text.secondary"
          // `\n` in an explanation starts a new line (one line per word class).
          sx={{
            whiteSpace: 'pre-line',
            mb:
              point.examples.length > 0 || point.link || point.formTables || point.answers ? 1.5 : 0
          }}
        />
        {point.formTables && (
          <Box sx={{ mb: point.examples.length > 0 || point.link || point.answers ? 2.5 : 0 }}>
            <GrammarFormTables tables={point.formTables} />
          </Box>
        )}
        {point.link && (
          <Typography variant="body2" sx={{ mb: point.examples.length > 0 ? 1.5 : 0 }}>
            <Link component={LocaleHref} href={point.link.href} color="primary" underline="hover">
              {point.link.label[locale]} →
            </Link>
          </Typography>
        )}

        <ExampleList examples={point.examples} />

        {point.answers && (
          <Box sx={{ mt: point.examples.length > 0 ? 2 : 0 }}>
            {answersExplanation && (
              <GrammarHighlightedText
                text={answersExplanation.jp}
                ruby={answersExplanation.ruby}
                keepSpaces
                variant="body2"
                color="text.secondary"
                sx={{ mb: 1.5 }}
              />
            )}
            <ExampleList examples={point.answers.examples} />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
