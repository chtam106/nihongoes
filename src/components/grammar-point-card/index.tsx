import { rubyParts, rubyPlain } from '@/utils/ruby-text.ts';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import type { ReactNode } from 'react';
import {
  Box,
  Card,
  CardContent,
  IconButton,
  Link,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import { AppLink } from '@/components/app-link';
import { useNewTabOnDesktop } from '@/components/app-link/use-new-tab.ts';
import type { GrammarExample, GrammarPoint } from '@/constants/courses/types.ts';
import { DIALOGUE_SPEAKER_COLORS } from '@/constants/dialogue-speaker-colors.ts';
import { miniDialogueVoices } from '@/constants/voicevox.ts';
import {
  DialogueLineLayout,
  dialogueJapaneseTypographySx
} from '@/components/dialogue-line-layout';
import { GrammarExampleSentence } from '@/components/grammar-example-sentence';
import { GrammarExplanation } from '@/components/grammar-explanation';
import { GrammarFormTables } from '@/components/grammar-form-table';
import { GrammarHighlightedText } from '@/components/grammar-highlighted-text';
import { SpeakerIconColumn } from '@/components/dialogue-speaker-icon';
import { hasJapanese } from '@/utils/japanese-text.tsx';
import { isGrammarTitleRedundant, localizeGrammarPattern } from '@/utils/grammar-pattern.ts';
import { ExampleBlock } from '@/components/example-block';
import { SpeakableSurface } from '@/components/speakable-surface';
import { DialoguePlayButton } from '@/components/dialogue-play-button';
import { useDialoguePlayer } from '@/utils/dialogue-player.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { openChatGptGrammarPoint } from '@/features/flashcards/study-menu.ts';
import { useTranslationShown, useUserPreferences } from '@/utils/user-preferences.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';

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
      singles.push({
        kind: 'single',
        example
      });
      index += 1;
      continue;
    }

    const batch: GrammarExample[] = [];

    while (index < examples.length && examples[index].dialogueGroup === groupId) {
      batch.push(examples[index]);
      index += 1;
    }

    dialogues.push({
      kind: 'dialogue',
      examples: batch
    });
  }

  return [...singles, ...dialogues];
}

type DialogueExampleGroupProps = {
  examples: GrammarExample[];
};

/** A mini dialogue: a click on any line reads the whole of it, like the play button. */
function DialogueExampleGroup({ examples }: DialogueExampleGroupProps) {
  const [preferences] = useUserPreferences();
  const [showTranslation, setShowTranslation] = useTranslationShown();
  const names = examples.map((example) => example.speaker?.name ?? '');
  const speakerNames = [...new Set(names)];
  const revealTranslation = showTranslation;
  const voices = miniDialogueVoices(examples);
  const player = useDialoguePlayer(
    examples.map((example, lineIndex) => ({
      text: example.ja,
      voice: voices[lineIndex],
      speaker: names[lineIndex]
    }))
  );

  return (
    <ExampleBlock
      showTranslation={showTranslation}
      onToggle={
        preferences.showTranslation ? () => setShowTranslation((previous) => !previous) : undefined
      }
      action={<DialoguePlayButton status={player.status} onToggle={player.toggle} />}
      vertical
    >
      <Stack spacing={1.5}>
        {examples.map((example, lineIndex) => {
          const speakerIndex = speakerNames.indexOf(names[lineIndex]);
          const sentence = rubyParts(example.ja);
          const hasRuby = Boolean(sentence.ruby);

          return (
            <DialogueLineLayout
              key={`${example.ja}-${lineIndex}`}
              icon={
                <SpeakerIconColumn
                  color={DIALOGUE_SPEAKER_COLORS[speakerIndex]}
                  label={names[lineIndex]}
                />
              }
              japanese={
                <SpeakableSurface
                  text={example.ja}
                  voice={voices[lineIndex]}
                  onSpeak={player.toggle}
                  sx={{
                    boxShadow: 'none',
                    bgcolor: 'transparent',
                    borderRadius: 1,
                    px: 0.5,
                    mx: -0.5
                  }}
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
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.35 }}>
                  {example.meaning}
                </Typography>
              }
              translationHidden={!revealTranslation}
            />
          );
        })}
      </Stack>
    </ExampleBlock>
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
  /** The point's number in its lesson (`3`, or `3.2` for a part of a split point). Leave out to show none. */
  number?: string;
  /** Shown right under the pattern and title (the modal's link to the lesson). */
  afterTitle?: ReactNode;
};

const GRAMMAR_SUBLABEL_SX = {
  m: 0,
  fontSize: '1.125rem',
  fontWeight: 500,
  lineHeight: 1.4
} as const;

/** Plain text of a title or explanation for ChatGPT: no furigana markup, a link keeps only its label. */
function askPlain(markup: string) {
  return rubyPlain(markup).replace(/\[([^\]]+)\]\((?:[^()]|\([^()]*\))*\)/g, '$1');
}

/** A grammar point: numbered pattern, title, explanation, and speakable examples. */
export function GrammarPointCard({ point, number, afterTitle }: GrammarPointCardProps) {
  // Pattern, title and explanations carry their furigana as ruby markup.
  const pattern = rubyParts(point.pattern);
  const newTab = useNewTabOnDesktop();
  const locale = usePageLocale();
  const { t } = useTranslation();
  const patternText = localizeGrammarPattern(pattern.jp, locale);
  const title = point.title ? rubyParts(point.title) : undefined;
  const showTitle = title !== undefined && !isGrammarTitleRedundant(patternText, title.jp);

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
            {number !== undefined && (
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
                {number.includes('.') ? number : `${number}.`}
              </Box>
            )}
            <Box
              component="span"
              sx={{
                flex: '1 1 0',
                minWidth: 0,
                font: 'inherit',
                letterSpacing: 'inherit'
              }}
            >
              <GrammarHighlightedText
                text={patternText}
                ruby={pattern.ruby}
                keepSpaces
                component="span"
                variant="inherit"
                // A few patterns are only a name in the language of the page: `Particle omission`.
                lang={hasJapanese(patternText) ? 'ja' : undefined}
                sx={{
                  font: 'inherit',
                  letterSpacing: 'inherit',
                  m: 0,
                  color: 'text.primary',
                  overflowWrap: 'anywhere'
                }}
              />
            </Box>
            <Tooltip title={t('flashcards.chatGptHint')}>
              <IconButton
                size="small"
                aria-label={t('flashcards.contextChatGpt')}
                onClick={() =>
                  openChatGptGrammarPoint(
                    {
                      pattern: patternText,
                      title: title?.jp,
                      explanation: askPlain(point.explanation)
                    },
                    locale
                  )
                }
                sx={{
                  flex: '0 0 auto',
                  alignSelf: 'center',
                  my: -0.5
                }}
              >
                <AutoAwesomeOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
          {showTitle && title && (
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
        <GrammarExplanation
          text={point.explanation}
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
            <Link
              component={AppLink}
              to={point.link.href}
              {...newTab(point.link.href)}
              color="primary"
              underline="hover"
            >
              {point.link.label} →
            </Link>
          </Typography>
        )}

        <ExampleList examples={point.examples} />

        {point.answers && (
          <Box sx={{ mt: point.examples.length > 0 ? 2 : 0 }}>
            {point.answers.explanation && (
              <GrammarExplanation
                text={point.answers.explanation}
                variant="body2"
                color="text.secondary"
                sx={{
                  whiteSpace: 'pre-line',
                  mb: 1.5
                }}
              />
            )}
            <ExampleList examples={point.answers.examples} />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
