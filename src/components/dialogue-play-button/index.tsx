'use client';

import PauseCircleOutlined from '@mui/icons-material/PauseCircleOutlined';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import { alpha, IconButton, Tooltip, type Theme } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { DialoguePlayerStatus } from '@/utils/dialogue-player.ts';
import { useSpeechEnabled } from '@/utils/speech.ts';

type DialoguePlayButtonProps = {
  status: DialoguePlayerStatus;
  onToggle: () => void;
};

/** Reads a whole dialogue, pauses it, or goes on from the pause. Hidden while reading is off. */
export function DialoguePlayButton({ status, onToggle }: DialoguePlayButtonProps) {
  const { t } = useTranslation();
  const canSpeak = useSpeechEnabled();

  if (!canSpeak) {
    return null;
  }

  const label =
    status === 'playing'
      ? t('course.pauseDialogue')
      : status === 'paused'
        ? t('course.resumeDialogue')
        : t('course.playDialogue');

  return (
    <Tooltip title={label}>
      <IconButton color="primary" aria-label={label} onClick={onToggle}>
        {status === 'playing' && <PauseCircleOutlined />}
        {status !== 'playing' && <PlayCircleOutlined />}
      </IconButton>
    </Tooltip>
  );
}

/**
 * The line of a lesson conversation being read aloud: a light sakura tint behind its text only, not
 * the whole row (the box shrinks to the text; a wrapped line still fills the width it wraps at; per
 * the user's choice). Mini dialogues, example sentences and the Kanji N5 `使い方` blocks show no
 * tint (per the user's choice).
 */
export const playingLineSx = {
  bgcolor: (theme: Theme) => alpha(theme.palette.primary.main, 0.08),
  width: 'fit-content',
  maxWidth: '100%'
};
