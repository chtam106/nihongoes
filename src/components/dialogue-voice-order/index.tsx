'use client';

import { useRef, useState, type PointerEvent } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import DragIndicator from '@mui/icons-material/DragIndicator';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { HintText } from '@/components/hint-text';
import { type DialogueVoiceOrder, type Gender, VOICE_NAMES } from '@/constants/voicevox.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { speakJapanese } from '@/utils/speech.ts';

/** Read by each row's play button (an N5 lesson 1 phrase). */
export const VOICE_SAMPLE_TEXT = 'はじめまして。';

const GENDER_HEADING_KEYS: Record<Gender, string> = {
  female: 'settings.dialogueVoiceFemale',
  male: 'settings.dialogueVoiceMale'
};

/** `order` with the voice at `from` moved to `to`. */
function moved(order: readonly number[], from: number, to: number): number[] {
  const next = [...order];
  const [voice] = next.splice(from, 1);

  next.splice(to, 0, voice);

  return next;
}

type VoiceOrderListProps = {
  gender: Gender;
  order: readonly number[];
  onChange: (order: number[]) => void;
};

/**
 * One gender's voices, top first: drag a row by its handle (mouse or touch) or move it with the
 * up / down buttons (per the user's choice).
 */
function VoiceOrderList({ gender, order, onChange }: VoiceOrderListProps) {
  const { t } = useTranslation();
  const listRef = useRef<HTMLOListElement>(null);
  const [dragging, setDragging] = useState<number | null>(null);

  const move = (from: number, to: number) => {
    if (to >= 0 && to < order.length && to !== from) {
      onChange(moved(order, from, to));
    }
  };

  // The row under the pointer takes the dragged voice; rows share one height, so after the swap the
  // pointer sits on the dragged row again and nothing flickers.
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rows = listRef.current ? [...listRef.current.children] : [];

    if (dragging === null || rows.length === 0) {
      return;
    }

    const index = rows.findIndex((row) => event.clientY < row.getBoundingClientRect().bottom);

    move(order.indexOf(dragging), index === -1 ? rows.length - 1 : index);
  };

  const endDrag = () => setDragging(null);

  return (
    <Box>
      <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
        {t(GENDER_HEADING_KEYS[gender])}
      </Typography>
      <Box component="ol" ref={listRef} sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {order.map((voice, index) => {
          const label = VOICE_NAMES[voice];

          return (
            <Box
              component="li"
              key={voice}
              sx={[
                {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  py: 0.25,
                  borderBottom: 1,
                  borderColor: 'divider'
                },
                index === order.length - 1 && { borderBottom: 0 },
                dragging === voice && {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08)
                }
              ]}
            >
              <Box
                // The buttons do the same for keyboard and screen readers.
                aria-hidden
                title={t('settings.dragVoice')}
                onPointerDown={(event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setDragging(voice);
                }}
                onPointerMove={handlePointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 40,
                  height: 40,
                  color: 'action.active',
                  cursor: dragging === voice ? 'grabbing' : 'grab',
                  // A touch drag moves the row, not the page.
                  touchAction: 'none'
                }}
              >
                <DragIndicator />
              </Box>
              <Typography sx={{ flex: 1, minWidth: 0, fontWeight: index === 0 ? 600 : 400 }}>
                {label}
              </Typography>
              <Tooltip title={t('settings.moveVoiceUp')}>
                <span>
                  <IconButton
                    disabled={index === 0}
                    aria-label={`${t('settings.moveVoiceUp')}: ${label}`}
                    onClick={() => move(index, index - 1)}
                  >
                    <KeyboardArrowUp />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title={t('settings.moveVoiceDown')}>
                <span>
                  <IconButton
                    disabled={index === order.length - 1}
                    aria-label={`${t('settings.moveVoiceDown')}: ${label}`}
                    onClick={() => move(index, index + 1)}
                  >
                    <KeyboardArrowDown />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title={t('settings.voiceSample')}>
                <IconButton
                  color="primary"
                  aria-label={`${t('settings.voiceSample')}: ${label}`}
                  onClick={() => speakJapanese(VOICE_SAMPLE_TEXT, voice)}
                >
                  <PlayCircleOutlined />
                </IconButton>
              </Tooltip>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

type DialogueVoiceOrderDialogProps = {
  open: boolean;
  order: DialogueVoiceOrder;
  onChange: (order: DialogueVoiceOrder) => void;
  onClose: () => void;
};

/** Which voice the 1st, 2nd... woman and man of a dialogue get; every move is saved at once. */
export function DialogueVoiceOrderDialog({
  open,
  order,
  onChange,
  onClose
}: DialogueVoiceOrderDialogProps) {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ pr: 7, fontWeight: 600 }}>{t('settings.dialogueVoiceOrder')}</DialogTitle>
      <IconButton
        aria-label={t('settings.close')}
        onClick={onClose}
        sx={{ position: 'absolute', top: 12, right: 12 }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent sx={{ pt: 0 }}>
        <HintText sx={{ mb: 2 }}>{t('settings.dialogueVoiceOrderLead')}</HintText>
        <Stack spacing={2}>
          {(['female', 'male'] as const).map((gender) => (
            <VoiceOrderList
              key={gender}
              gender={gender}
              order={order[gender]}
              onChange={(next) => onChange({ ...order, [gender]: next })}
            />
          ))}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
