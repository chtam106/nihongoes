'use client';

import type { MouseEvent } from 'react';
import GraphicEqIcon from '@mui/icons-material/GraphicEqRounded';
import { IconButton } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { RubyText } from '@/utils/ruby-text.ts';
import type { SpeechVoice } from '@/constants/voicevox.ts';
import { speakJapanese, usePreloadJapaneseAudio, useSpeechEnabled } from '@/utils/speech.ts';

type SpeakButtonProps = {
  /** Japanese with its furigana (`{降|お}ります`): the clip is named after both. */
  text: RubyText;
  size?: 'small' | 'medium';
  /** Voice of the clip (WORD_VOICE for a word); defaults to READING_VOICE. */
  voice?: SpeechVoice;
  /** Shown but off: there is nothing to read aloud (a kanji that is no word on its own). */
  disabled?: boolean;
};

export function SpeakButton({ text, size = 'small', voice, disabled = false }: SpeakButtonProps) {
  const { t } = useTranslation();
  const speechEnabled = useSpeechEnabled();
  const preloadRef = usePreloadJapaneseAudio<HTMLButtonElement>(text, voice);

  if (!speechEnabled) {
    return null;
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    speakJapanese(text, voice);
  };

  return (
    <IconButton
      ref={disabled ? undefined : preloadRef}
      className="no-print"
      onClick={handleClick}
      size={size}
      disabled={disabled}
      aria-label={t('common.playAudio')}
    >
      <GraphicEqIcon fontSize="inherit" />
    </IconButton>
  );
}
