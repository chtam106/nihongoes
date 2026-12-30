'use client';

import { useCallback, type KeyboardEvent, type ReactNode } from 'react';
import { Box } from '@mui/material';
import type { SpeechVoice } from '@/constants/voicevox.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import {
  speakJapanese,
  usePreloadJapaneseAudio,
  useSpeechClickHandler,
  useSpeechEnabled
} from '@/utils/speech.ts';

type SpeakableTableTextProps = {
  text: string;
  /** Voice of the clip (WORD_VOICE for a word); defaults to READING_VOICE. */
  voice?: SpeechVoice;
  /** What a screen reader calls the text; defaults to the general play label. */
  label?: string;
  children: ReactNode;
};

/** Clickable Japanese text for table cells - no card/button chrome. */
export function SpeakableTableText({ text, voice, label, children }: SpeakableTableTextProps) {
  const { t } = useTranslation();
  const canSpeak = useSpeechEnabled();
  const spokenText = formatJapaneseDisplay(text);
  const handleSpeak = useCallback(() => speakJapanese(spokenText, voice), [spokenText, voice]);
  const speechClick = useSpeechClickHandler(handleSpeak);
  const preloadRef = usePreloadJapaneseAudio<HTMLDivElement>(spokenText, voice);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      speakJapanese(spokenText, voice);
    }
  };

  return (
    <Box
      ref={preloadRef}
      role={canSpeak ? 'button' : undefined}
      tabIndex={canSpeak ? 0 : undefined}
      aria-label={canSpeak ? (label ?? `${t('common.playAudio')}: ${spokenText}`) : undefined}
      onPointerDown={canSpeak ? speechClick.onPointerDown : undefined}
      onClick={canSpeak ? speechClick.onClick : undefined}
      onKeyDown={canSpeak ? handleKeyDown : undefined}
      sx={{ cursor: canSpeak ? 'pointer' : undefined }}
    >
      {children}
    </Box>
  );
}
