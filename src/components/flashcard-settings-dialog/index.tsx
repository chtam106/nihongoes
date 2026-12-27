'use client';

import { useId, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import {
  Dialog,
  Divider,
  FormControlLabel,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Typography
} from '@mui/material';
import {
  BUTTON_ROW_POSITIONS,
  DEFAULT_FLASHCARD_LAYOUT,
  FLASHCARD_LAYOUT_KEY,
  GRADE_LAYOUTS,
  sanitizeFlashcardLayout,
  type FlashcardButtonRowPosition,
  type FlashcardGradeLayout,
  type FlashcardLayout
} from '@/constants/flashcards/layout.ts';
import type { FlashcardFront } from '@/types/course.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { SWITCH_LABEL_SX } from '@/theme/switch-row.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';

const BUTTON_ROW_LABEL_KEYS: Record<FlashcardButtonRowPosition, string> = {
  left: 'flashcards.layoutButtonRowLeft',
  center: 'flashcards.layoutButtonRowCenter',
  right: 'flashcards.layoutButtonRowRight'
};

const GRADE_LAYOUT_LABEL_KEYS: Record<FlashcardGradeLayout, string> = {
  row: 'flashcards.layoutGradeRow',
  column: 'flashcards.layoutGradeColumn'
};

/** The learner's flashcard layout (button row position, grade buttons), shared by every flashcard page. */
export function useFlashcardLayout() {
  return usePersistentState<FlashcardLayout>(
    FLASHCARD_LAYOUT_KEY,
    DEFAULT_FLASHCARD_LAYOUT,
    sanitizeFlashcardLayout
  );
}

type LayoutRadioGroupProps<T extends string> = {
  legend: string;
  value: T;
  options: readonly T[];
  labelKeys: Record<T, string>;
  onChange: (value: T) => void;
};

/** One layout choice: a bold legend, then its options as radios on one line. */
function LayoutRadioGroup<T extends string>({
  legend,
  value,
  options,
  labelKeys,
  onChange
}: LayoutRadioGroupProps<T>) {
  const { t } = useTranslation();
  const legendId = useId();

  return (
    <Stack>
      <Typography id={legendId} sx={{ fontWeight: 600 }}>
        {legend}
      </Typography>
      <RadioGroup
        row
        value={value}
        aria-labelledby={legendId}
        onChange={(event) => onChange(event.target.value as T)}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option}
            value={option}
            label={t(labelKeys[option])}
            control={<Radio size="small" />}
            sx={{
              mx: 0,
              ml: -1,
              mr: 2
            }}
          />
        ))}
      </RadioGroup>
    </Stack>
  );
}

type FlashcardSettingsDialogProps = {
  open: boolean;
  onClose: () => void;
  /** Absent where the page has no front choice. */
  swapSides?: { on: boolean; face: FlashcardFront; toggle: () => void };
  autoSpeak: { on: boolean; toggle: () => void };
};

// The dialog sits inside the card in the React tree: its events still bubble
// through the portal, and must not flip the card or reach its gestures.
function stop(event: MouseEvent | PointerEvent | KeyboardEvent) {
  event.stopPropagation();
}

/**
 * Every flashcard setting in one modal, opened from the card's settings button:
 * which face shows first, reading aloud on flip, the lesson label, the order and place of the
 * card's button row, and how the two grade buttons are laid out. Each change applies at once.
 */
export function FlashcardSettingsDialog({
  open,
  onClose,
  swapSides,
  autoSpeak
}: FlashcardSettingsDialogProps) {
  const { t } = useTranslation();
  const [layout, setLayout] = useFlashcardLayout();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      onClick={stop}
      onPointerDown={stop}
      onKeyDown={stop}
      onContextMenu={stop}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          elevation: 0,
          sx: [
            elevatedSurfaceSx,
            {
              m: 2,
              px: 3,
              py: 3
            }
          ]
        }
      }}
    >
      <Typography
        component="h2"
        variant="h6"
        sx={{
          fontWeight: 600,
          pr: 5,
          mb: 2
        }}
      >
        {t('flashcards.cardSettings')}
      </Typography>
      <IconButton
        aria-label={t('flashcards.cardSettingsClose')}
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: 12,
          right: 12
        }}
      >
        <CloseOutlined />
      </IconButton>

      <Stack spacing={1}>
        {swapSides && (
          <FormControlLabel
            labelPlacement="start"
            sx={SWITCH_LABEL_SX}
            control={<Switch size="small" checked={swapSides.on} onChange={swapSides.toggle} />}
            label={
              swapSides.face === 'ja' ? t('flashcards.frontJapanese') : t('flashcards.frontMeaning')
            }
          />
        )}
        <FormControlLabel
          labelPlacement="start"
          sx={SWITCH_LABEL_SX}
          control={<Switch size="small" checked={autoSpeak.on} onChange={autoSpeak.toggle} />}
          label={t('flashcards.autoSpeak')}
        />
        <FormControlLabel
          labelPlacement="start"
          sx={SWITCH_LABEL_SX}
          control={
            <Switch
              size="small"
              checked={layout.showLessonLabel}
              onChange={() =>
                setLayout({
                  ...layout,
                  showLessonLabel: !layout.showLessonLabel
                })
              }
            />
          }
          label={t('flashcards.layoutShowLessonLabel')}
        />
        <FormControlLabel
          labelPlacement="start"
          sx={SWITCH_LABEL_SX}
          control={
            <Switch
              size="small"
              checked={layout.reverseButtonRow}
              onChange={() =>
                setLayout({
                  ...layout,
                  reverseButtonRow: !layout.reverseButtonRow
                })
              }
            />
          }
          label={t('flashcards.layoutReverseButtonRow')}
        />
      </Stack>

      <Divider sx={{ my: 2.5 }} />

      <Stack spacing={1.5}>
        <LayoutRadioGroup
          legend={t('flashcards.layoutButtonRow')}
          value={layout.buttonRow}
          options={BUTTON_ROW_POSITIONS}
          labelKeys={BUTTON_ROW_LABEL_KEYS}
          onChange={(buttonRow) =>
            setLayout({
              ...layout,
              buttonRow
            })
          }
        />
        <LayoutRadioGroup
          legend={t('flashcards.layoutGradeButtons')}
          value={layout.gradeButtons}
          options={GRADE_LAYOUTS}
          labelKeys={GRADE_LAYOUT_LABEL_KEYS}
          onChange={(gradeButtons) =>
            setLayout({
              ...layout,
              gradeButtons
            })
          }
        />
      </Stack>
    </Dialog>
  );
}
