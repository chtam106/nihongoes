'use client';

import { useState } from 'react';
import SubtitlesOffOutlined from '@mui/icons-material/SubtitlesOffOutlined';
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { DialogueLineLayout } from '@/components/dialogue-line-layout';
import { DialoguePlayButton, playingLineSx } from '@/components/dialogue-play-button';
import { SpeakerIconColumn } from '@/components/dialogue-speaker-icon';
import { ExampleBlock } from '@/components/example-block';
import { HintText } from '@/components/hint-text';
import { SpeakableSurface } from '@/components/speakable-surface';
import { DIALOGUE_SPEAKER_COLORS } from '@/constants/dialogue-speaker-colors.ts';
import { miniDialogueVoices } from '@/constants/voicevox.ts';
import type { DialogueSpeaker } from '@/types/course.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useDialoguePlayer } from '@/utils/dialogue-player.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { ReadingIcon } from './reading-icon.tsx';
import { SheetSection } from './sheet.tsx';
import { TargetLine } from './target-line.tsx';
import { withoutTargets } from './target-text.ts';

export type UsageLine<T = string> = {
  /** Who says it, in a dialogue: a woman and a man, so that their voices differ. */
  speaker?: DialogueSpeaker;
  /** Ruby markup with this unit's words between `__`. */
  ja: string;
  meaning: T;
};

const LINE_SURFACE_SX = {
  boxShadow: 'none',
  bgcolor: 'transparent',
  borderRadius: 1,
  px: 0.5,
  mx: -0.5
} as const;

/**
 * Tall lines: the underline of one line stays clear of the furigana of the next.
 * The margin takes back the space below the last line, so the block is even and
 * a speaker icon sits on the text.
 */
const SENTENCE_SX = {
  lineHeight: 2.5,
  mb: '-0.575em'
} as const;

const HINT_ICON_SX = {
  fontSize: '1.25rem',
  verticalAlign: 'middle'
} as const;

type UsageBlockProps = {
  lines: readonly UsageLine[];
};

/** One item in the look of the course's example sentence, or of its mini dialogue. */
function UsageBlock({ lines }: UsageBlockProps) {
  const { t } = useTranslation();
  const [preferences] = useUserPreferences();
  const [showReading, setShowReading] = useState(false);
  const [showTranslation, setShowTranslation] = useState(preferences.showTranslationsByDefault);
  const readingLabel = showReading ? t('kanjiN5.hideReading') : t('kanjiN5.showReading');
  const spoken = lines.map(({ ja }) => rubyPlain(withoutTargets(ja)));
  const voices = miniDialogueVoices(lines);
  const player = useDialoguePlayer(
    lines.map(({ speaker }, index) => ({
      text: formatJapaneseDisplay(spoken[index]),
      voice: voices[index],
      speaker: speaker?.name ?? 'example'
    }))
  );

  return (
    <ExampleBlock
      showTranslation={showTranslation}
      onToggle={
        preferences.showTranslation ? () => setShowTranslation((value) => !value) : undefined
      }
      action={
        <>
          <DialoguePlayButton status={player.status} onToggle={player.toggle} />
          <Tooltip title={readingLabel}>
            <IconButton
              aria-label={readingLabel}
              aria-pressed={showReading}
              onClick={() => setShowReading((value) => !value)}
              sx={{ color: showReading ? 'secondary.main' : 'text.secondary' }}
            >
              <ReadingIcon off={!showReading} />
            </IconButton>
          </Tooltip>
        </>
      }
    >
      <Stack spacing={1.5}>
        {lines.map(({ speaker, ja, meaning }, index) => {
          const hasRuby = ja.replace(/__.+?__/g, '').includes('{') || showReading;
          const japanese = (
            <SpeakableSurface
              text={spoken[index]}
              voice={voices[index]}
              sx={[LINE_SURFACE_SX, player.index === index && playingLineSx]}
            >
              <Typography component="div" variant="body1" sx={SENTENCE_SX}>
                <TargetLine ja={ja} showReading={showReading} inherit />
              </Typography>
            </SpeakableSurface>
          );
          // Always in the page, hidden until asked for: see `translationHidden` in DialogueLineLayout.
          const translation = (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                display: showTranslation ? 'block' : 'none',
                mt: 0.5,
                lineHeight: 1.35
              }}
            >
              {meaning}
            </Typography>
          );

          return (
            <Box key={ja}>
              {speaker && (
                <DialogueLineLayout
                  icon={
                    <SpeakerIconColumn
                      color={
                        DIALOGUE_SPEAKER_COLORS[speaker.name === lines[0].speaker?.name ? 0 : 1]
                      }
                      label={speaker.name}
                      hasRuby={hasRuby}
                    />
                  }
                  japanese={japanese}
                  translation={translation}
                  translationHidden={!showTranslation}
                />
              )}
              {!speaker && (
                <>
                  {japanese}
                  {translation}
                </>
              )}
            </Box>
          );
        })}
      </Stack>
    </ExampleBlock>
  );
}

type UsageSectionProps = {
  /** One block each: a short text or a two-line exchange. */
  items: readonly (readonly UsageLine[])[];
  /** Its place on the page; a review unit has no `書き方` before it. */
  numeral?: string;
};

/** `Ⅲ. 使い方`: sentences to read, each showing its own readings on demand. */
export function UsageSection({ items, numeral = 'Ⅲ' }: UsageSectionProps) {
  const { t } = useTranslation();
  const [preferences] = useUserPreferences();

  return (
    <SheetSection numeral={numeral} title="{使|つか}い{方|かた}" meaning={t('kanjiN5.usage')}>
      <HintText sx={{ mb: 1.5 }}>
        {t('kanjiN5.usageHint')} <ReadingIcon off sx={HINT_ICON_SX} />{' '}
        {t('kanjiN5.usageHintReading')}
        {preferences.showTranslation && (
          <>
            , <SubtitlesOffOutlined sx={HINT_ICON_SX} /> {t('kanjiN5.usageHintTranslation')}
          </>
        )}
        .
      </HintText>
      <Stack spacing={2}>
        {items.map((lines) => (
          <UsageBlock
            key={`${lines[0].ja}-${String(preferences.showTranslationsByDefault)}`}
            lines={lines}
          />
        ))}
      </Stack>
    </SheetSection>
  );
}
