'use client';

import { useState } from 'react';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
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
import {
  effectiveOtherVoice,
  GENDER_VOICE_OPTIONS,
  otherVoiceGender,
  READING_VOICE_OPTIONS,
  READING_VOICES,
  type ReadingVoice
} from '@/constants/voicevox.ts';
import { hoverFillNoneSx } from '@/theme/hover.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  DEFAULT_USER_PREFERENCES,
  type UserPreferences,
  useUserPreferences
} from '@/utils/user-preferences.ts';
import { cancelSpeech, speakJapanese, useSpeechSupported } from '@/utils/speech.ts';

/**
 * Settings text is 14px, an allowed exception to the 16px floor (per the user's choice): every
 * label, the select and its menu items.
 */
const SETTINGS_FONT_SX = {
  '& .MuiTypography-root, & .MuiInputBase-root, & .MuiInputLabel-root, & .MuiMenuItem-root, & .MuiButton-root':
    {
      fontSize: '0.875rem'
    }
};

/** Read when a voice is picked and by the play button next to it (an N5 lesson 1 phrase). */
const VOICE_SAMPLE_TEXT = 'はじめまして。';

const VOICE_LABEL_KEYS: Record<ReadingVoice, string> = {
  female: 'settings.readingVoiceFemale',
  female2: 'settings.readingVoiceFemale2',
  male: 'settings.readingVoiceMale',
  male2: 'settings.readingVoiceMale2'
};

/** A setting row: its label on the left, its switch at the right edge (per the user's choice). */
const SWITCH_LABEL_SX = {
  mx: 0,
  my: 0,
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  '& .MuiSwitch-root': {
    mr: '-6px'
  }
} as const;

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
        // The voice menu opens in its own popover, outside the settings box.
        slotProps={{ select: { MenuProps: { sx: SETTINGS_FONT_SX } } }}
        value={value}
        onChange={(event) => {
          const voice = event.target.value as ReadingVoice;

          onChange(voice);
          speakJapanese(VOICE_SAMPLE_TEXT, READING_VOICES[voice]);
        }}
      >
        {options.map((voice) => (
          <MenuItem key={voice} value={voice}>
            {t(VOICE_LABEL_KEYS[voice])}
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
  const otherGender = otherVoiceGender(preferences.readingVoice);
  const otherVoice = effectiveOtherVoice(preferences.readingVoice, preferences.otherVoice);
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
        <Stack spacing={2} sx={[{ p: 2, width: 280 }, SETTINGS_FONT_SX]}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {t('settings.title')}
          </Typography>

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
                  onChange={(voice) => setPreferences({ ...preferences, readingVoice: voice })}
                />
                {/* The other gender's main voice, for dialogues (per the user's choice). */}
                <VoiceSelect
                  label={t(
                    otherGender === 'male'
                      ? 'settings.dialogueVoiceMale'
                      : 'settings.dialogueVoiceFemale'
                  )}
                  value={otherVoice}
                  options={GENDER_VOICE_OPTIONS[otherGender]}
                  disabled={!preferences.allowTts}
                  onChange={(voice) => setPreferences({ ...preferences, otherVoice: voice })}
                />
              </Stack>
            </>
          )}

          <Divider />
          {/* Back to the defaults; off while nothing differs from them. */}
          <Button
            startIcon={<RestartAltOutlined />}
            disabled={(Object.keys(DEFAULT_USER_PREFERENCES) as (keyof UserPreferences)[]).every(
              (key) => preferences[key] === DEFAULT_USER_PREFERENCES[key]
            )}
            onClick={() => {
              if (!DEFAULT_USER_PREFERENCES.allowTts) {
                cancelSpeech();
              }

              setPreferences(DEFAULT_USER_PREFERENCES);
            }}
            sx={{ alignSelf: 'flex-start', ml: -1 }}
          >
            {t('settings.resetDefaults')}
          </Button>
        </Stack>
      </Popover>
    </>
  );
}
