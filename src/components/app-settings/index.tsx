'use client';

import { useState } from 'react';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import RecordVoiceOverOutlined from '@mui/icons-material/RecordVoiceOverOutlined';
import RestartAltOutlined from '@mui/icons-material/RestartAltOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import {
  Button,
  Divider,
  FormControlLabel,
  IconButton,
  MenuItem,
  Popover,
  Stack,
  Switch,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import { LanguageSwitcher } from '@/components/language-switcher';
import { DialogueVoiceOrderDialog, VOICE_SAMPLE_TEXT } from '@/components/dialogue-voice-order';
import {
  READING_VOICE_GENDER,
  READING_VOICE_OPTIONS,
  READING_VOICES,
  type ReadingVoice,
  VOICE_NAMES,
  withVoiceFirst
} from '@/constants/voicevox.ts';
import { hoverFillNoneSx } from '@/theme/hover.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  DEFAULT_USER_PREFERENCES,
  type UserPreferences,
  useUserPreferences
} from '@/utils/user-preferences.ts';
import { cancelSpeech, speakJapanese, useSpeechSupported } from '@/utils/speech.ts';
import { SWITCH_LABEL_SX } from '@/theme/switch-row.ts';

/** A setting row: its label on the left, its switch at the right edge (per the user's choice). */
type VoiceSelectProps = {
  label: string;
  value: ReadingVoice;
  options: readonly ReadingVoice[];
  disabled: boolean;
  onChange: (voice: ReadingVoice) => void;
};

/**
 * An outlined voice select (label on the border) with a play button to its right; picking a voice
 * reads the sample in it at once (per the user's choice).
 */
function VoiceSelect({ label, value, options, disabled, onChange }: VoiceSelectProps) {
  const { t } = useTranslation();

  return (
    <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', pt: 1 }}>
      <TextField
        select
        disabled={disabled}
        size="small"
        fullWidth
        label={label}
        value={value}
        onChange={(event) => {
          const voice = event.target.value as ReadingVoice;

          onChange(voice);
          speakJapanese(VOICE_SAMPLE_TEXT, READING_VOICES[voice]);
        }}
      >
        {options.map((voice) => (
          <MenuItem key={voice} value={voice}>
            {VOICE_NAMES[READING_VOICES[voice]]}
          </MenuItem>
        ))}
      </TextField>
      <Tooltip title={t('settings.readingVoiceSample')}>
        {/* A disabled button fires no events, so the tooltip listens on this span. */}
        <span>
          <IconButton
            disabled={disabled}
            color="primary"
            aria-label={t('settings.readingVoiceSample')}
            onClick={() => speakJapanese(VOICE_SAMPLE_TEXT, READING_VOICES[value])}
            // The play circle ends where the switch tracks above do.
            sx={{ mr: '-9px' }}
          >
            <PlayCircleOutlined />
          </IconButton>
        </span>
      </Tooltip>
    </Stack>
  );
}

export function AppSettings() {
  const { t } = useTranslation();
  const [preferences, setPreferences] = useUserPreferences();
  const [orderOpen, setOrderOpen] = useState(false);
  const speechSupported = useSpeechSupported();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const handleClose = () => {
    setAnchorEl(null);
    cancelSpeech();
  };

  return (
    <>
      <IconButton
        onClick={(event) => setAnchorEl(event.currentTarget)}
        aria-label={t('settings.title')}
        color="primary"
        sx={hoverFillNoneSx}
      >
        <SettingsOutlinedIcon />
      </IconButton>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Stack spacing={2} sx={{ p: 2, width: 304 }}>
          {/* The title, with the reset button on the same line (per the user's choice). */}
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {t('settings.title')}
            </Typography>
            {/* Back to the defaults; off while nothing differs from them. */}
            <Button
              startIcon={<RestartAltOutlined />}
              disabled={(Object.keys(DEFAULT_USER_PREFERENCES) as (keyof UserPreferences)[]).every(
                (key) =>
                  JSON.stringify(preferences[key]) === JSON.stringify(DEFAULT_USER_PREFERENCES[key])
              )}
              onClick={() => {
                if (!DEFAULT_USER_PREFERENCES.allowTts) {
                  cancelSpeech();
                }

                setPreferences(DEFAULT_USER_PREFERENCES);
              }}
              sx={{ mr: -1 }}
            >
              {t('settings.resetDefaults')}
            </Button>
          </Stack>

          <LanguageSwitcher />
          <Divider />

          <Stack spacing={0.5} sx={{ alignItems: 'flex-start', width: '100%' }}>
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              control={
                <Switch
                  size="small"
                  checked={preferences.showTranslation}
                  onChange={(_event, checked) =>
                    setPreferences({ ...preferences, showTranslation: checked })
                  }
                />
              }
              label={t('settings.showTranslation')}
            />
            {/* Only means something while the translation toggles are shown: disabled, not hidden, so
                the menu does not shift (per the user's choice). */}
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              disabled={!preferences.showTranslation}
              control={
                <Switch
                  size="small"
                  checked={preferences.showTranslationsByDefault}
                  onChange={(_event, checked) =>
                    setPreferences({ ...preferences, showTranslationsByDefault: checked })
                  }
                />
              }
              label={t('settings.showTranslationsByDefault')}
            />
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              control={
                <Switch
                  size="small"
                  checked={preferences.showFurigana}
                  onChange={(_event, checked) =>
                    setPreferences({ ...preferences, showFurigana: checked })
                  }
                />
              }
              label={t('settings.showFurigana')}
            />
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              disabled={!preferences.showFurigana}
              control={
                <Switch
                  size="small"
                  checked={preferences.colorFurigana}
                  onChange={(_event, checked) =>
                    setPreferences({ ...preferences, colorFurigana: checked })
                  }
                />
              }
              label={t('settings.colorFurigana')}
            />
          </Stack>

          <Divider />

          <Stack spacing={0.5} sx={{ alignItems: 'flex-start', width: '100%' }}>
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              control={
                <Switch
                  size="small"
                  checked={preferences.showScrollToTop}
                  onChange={(_event, checked) =>
                    setPreferences({ ...preferences, showScrollToTop: checked })
                  }
                />
              }
              label={t('settings.showScrollToTop')}
            />
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              control={
                <Switch
                  size="small"
                  checked={preferences.showSectionNav}
                  onChange={(_event, checked) =>
                    setPreferences({ ...preferences, showSectionNav: checked })
                  }
                />
              }
              label={t('settings.showSectionNav')}
            />
          </Stack>

          <Divider />

          <Stack spacing={0.5} sx={{ alignItems: 'flex-start', width: '100%' }}>
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              control={
                <Switch
                  size="small"
                  checked={preferences.showReviewReminder}
                  onChange={(_event, checked) =>
                    setPreferences({ ...preferences, showReviewReminder: checked })
                  }
                />
              }
              label={t('settings.showReviewReminder')}
            />
          </Stack>

          {/* Sound settings together: reading aloud, then the voice while it is on (per the user's choice). */}
          {speechSupported && (
            <>
              <Divider />
              <Stack spacing={1} sx={{ width: '100%' }}>
                <FormControlLabel
                  sx={SWITCH_LABEL_SX}
                  labelPlacement="start"
                  control={
                    <Switch
                      size="small"
                      checked={preferences.allowTts}
                      onChange={(_event, checked) => {
                        if (!checked) {
                          cancelSpeech();
                        }
                        setPreferences({ ...preferences, allowTts: checked });
                      }}
                    />
                  }
                  label={t('settings.allowTts')}
                />
                {/* Disabled, not hidden, while reading aloud is off, so the menu does not shift. */}
                <VoiceSelect
                  label={t('settings.readingVoice')}
                  value={preferences.readingVoice}
                  options={READING_VOICE_OPTIONS}
                  disabled={!preferences.allowTts}
                  // The picked voice also leads its gender in dialogues (mini dialogues use it).
                  onChange={(voice) => {
                    const gender = READING_VOICE_GENDER[voice];

                    setPreferences({
                      ...preferences,
                      readingVoice: voice,
                      dialogueVoiceOrder: {
                        ...preferences.dialogueVoiceOrder,
                        [gender]: withVoiceFirst(
                          preferences.dialogueVoiceOrder[gender],
                          READING_VOICES[voice]
                        )
                      }
                    });
                  }}
                />
                <Button
                  startIcon={<RecordVoiceOverOutlined />}
                  disabled={!preferences.allowTts}
                  onClick={() => setOrderOpen(true)}
                  sx={{ alignSelf: 'flex-start', ml: -1 }}
                >
                  {t('settings.dialogueVoiceOrder')}
                </Button>
                <DialogueVoiceOrderDialog
                  open={orderOpen}
                  order={preferences.dialogueVoiceOrder}
                  onChange={(order) =>
                    setPreferences({ ...preferences, dialogueVoiceOrder: order })
                  }
                  onClose={() => setOrderOpen(false)}
                />
              </Stack>
            </>
          )}
        </Stack>
      </Popover>
    </>
  );
}
