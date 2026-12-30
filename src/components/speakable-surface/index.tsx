'use client';

import { useCallback, type ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material';
import { Box, Paper } from '@mui/material';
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
import { visuallyHidden } from '@/theme/visually-hidden.ts';
import { askDataAttributes, type AskContext } from '@/features/flashcards/study-menu.ts';

/** The hidden play button, for the focus ring of the surface around it. */
const PLAY_CLASS = 'speakable-play';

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
  /** What a screen reader calls the play button; defaults to the play label with the text. */
  label?: string;
  /**
   * What a click does in place of reading `text` (a dialogue line plays the whole dialogue). The
   * play button that does the same stands beside it, so the surface adds no hidden one.
   */
  onSpeak?: () => void;
  children: ReactNode;
};

/**
 * A card surface whose entire area plays the given Japanese text on a click. Falls back to a plain
 * elevated surface when speech is unsupported. Pair with a `<SpeakButton>` inside for a visible
 * affordance. The keyboard and screen readers use the hidden button at its end: the surface itself
 * is no button, since that hid the word and its meaning, and it holds buttons of its own.
 */
export function SpeakableSurface({
  text,
  sx,
  askText,
  askContext,
  voice,
  label,
  onSpeak,
  children
}: SpeakableSurfaceProps) {
  const { t } = useTranslation();
  const speechEnabled = useSpeechEnabled();
  const canSpeak = speechEnabled && text !== null;
  const spokenText = formatJapaneseDisplay(text ?? '');
  const sxOverrides = Array.isArray(sx) ? sx : [sx];
  const handleSpeak = useCallback(() => speakJapanese(spokenText, voice), [spokenText, voice]);
  const speechClick = useSpeechClickHandler(onSpeak ?? handleSpeak);
  const preloadRef = usePreloadJapaneseAudio<HTMLDivElement>(spokenText, voice);

  return (
    <Paper
      ref={text === null ? undefined : preloadRef}
      elevation={0}
      {...askDataAttributes(askText, askContext)}
      onPointerDown={canSpeak ? speechClick.onPointerDown : undefined}
      onClick={canSpeak ? speechClick.onClick : undefined}
      sx={[
        elevatedSurfaceSx,
        {
          position: 'relative',
          cursor: canSpeak ? 'pointer' : undefined
        },
        (theme) => ({ [`&:has(> .${PLAY_CLASS}:focus-visible)`]: focusVisibleSx(theme) }),
        ...sxOverrides
      ]}
    >
      {children}
      {canSpeak && !onSpeak && (
        <Box
          component="button"
          type="button"
          className={PLAY_CLASS}
          aria-label={label ?? `${t('common.playAudio')}: ${spokenText}`}
          onClick={(event) => {
            event.stopPropagation();
            handleSpeak();
          }}
          sx={visuallyHidden}
        />
      )}
    </Paper>
  );
}
