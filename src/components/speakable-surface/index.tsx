'use client';

import { useCallback, type ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material';
import { Paper } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import {
  speakJapanese,
  usePreloadJapaneseAudio,
  useSpeechClickHandler,
  useSpeechEnabled
} from '@/utils/speech.ts';
import type { SpeechVoice } from '@/constants/voicevox.ts';
import { focusVisibleSx } from '@/theme/focus.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { askDataAttributes, type AskContext } from '@/features/flashcards/study-menu.ts';

type SpeakableSurfaceProps = {
  /** Japanese text spoken when the whole surface is activated; null leaves a plain, silent surface. */
  text: string | null;
  sx?: SxProps<Theme>;
  /** Text the study menu (ChatGPT, Google Translate) asks about when opened on this surface. */
  askText?: string;
  /** What the surface says about askText (meaning, Hán-Việt), for ChatGPT to compare. */
  askContext?: AskContext;
  /** Voice of the clip (a dialogue speaker, WORD_VOICE for a word); defaults to READING_VOICE. */
  voice?: SpeechVoice;
  /** What a screen reader calls the surface; defaults to the general play label. */
  label?: string;
  children: ReactNode;
};

/**
 * A card surface whose entire area plays the given Japanese text (click or
 * Enter/Space). Falls back to a plain elevated surface when speech is
 * unsupported. Pair with a `<SpeakButton>` inside for a visible affordance.
 */
export function SpeakableSurface({
  text,
  sx,
  askText,
  askContext,
  voice,
  label,
  children
}: SpeakableSurfaceProps) {
  const { t } = useTranslation();
  const speechEnabled = useSpeechEnabled();
  const canSpeak = speechEnabled && text !== null;
  const spokenText = formatJapaneseDisplay(text ?? '');
  const sxOverrides = Array.isArray(sx) ? sx : [sx];
  const handleSpeak = useCallback(() => speakJapanese(spokenText, voice), [spokenText, voice]);
  const speechClick = useSpeechClickHandler(handleSpeak);
  const preloadRef = usePreloadJapaneseAudio<HTMLDivElement>(spokenText, voice);

  return (
    <Paper
      ref={text === null ? undefined : preloadRef}
      elevation={0}
      {...askDataAttributes(askText, askContext)}
      role={canSpeak ? 'button' : undefined}
      tabIndex={canSpeak ? 0 : undefined}
      aria-label={canSpeak ? (label ?? t('common.playAudio')) : undefined}
      onPointerDown={canSpeak ? speechClick.onPointerDown : undefined}
      onClick={canSpeak ? speechClick.onClick : undefined}
      onKeyDown={
        canSpeak
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                speakJapanese(spokenText, voice);
              }
            }
          : undefined
      }
      sx={[
        elevatedSurfaceSx,
        { cursor: canSpeak ? 'pointer' : undefined },
        (theme) => ({ '&:focus-visible': focusVisibleSx(theme) }),
        ...sxOverrides
      ]}
    >
      {children}
    </Paper>
  );
}
