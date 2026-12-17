'use client';

import { useState } from 'react';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import {
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  Popover,
  Radio,
  RadioGroup,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import { READING_VOICES, type ReadingVoice } from '@/constants/voicevox.ts';
import { hoverFillNoneSx } from '@/theme/hover.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { cancelSpeech, speakJapanese, useSpeechSupported } from '@/utils/speech.ts';

/** Read by the play button next to each voice (an N5 lesson 1 phrase). */
const VOICE_SAMPLE_TEXT = 'はじめまして。';

const CHECKBOX_LABEL_SX = {
  mx: 0,
  ml: 0,
  pl: 0,
  my: 0,
  width: '100%',
  alignItems: 'center',
  justifyContent: 'flex-start',
  '& .MuiCheckbox-root': {
    py: 0.25,
    ml: '-9px'
  }
} as const;

export function AppSettings() {
  const { t } = useTranslation();
  const [preferences, setPreferences] = useUserPreferences();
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
        <Stack spacing={2} sx={{ p: 2, width: 280 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {t('settings.title')}
          </Typography>

          <Stack spacing={0.5} sx={{ alignItems: 'flex-start', width: '100%' }}>
            {speechSupported && (
              <FormControlLabel
                sx={CHECKBOX_LABEL_SX}
                control={
                  <Checkbox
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
            )}
            <FormControlLabel
              sx={CHECKBOX_LABEL_SX}
              control={
                <Checkbox
                  size="small"
                  checked={preferences.showTranslation}
                  onChange={(_event, checked) =>
                    setPreferences({ ...preferences, showTranslation: checked })
                  }
                />
              }
              label={t('settings.showTranslation')}
            />
            <FormControlLabel
              sx={CHECKBOX_LABEL_SX}
              control={
                <Checkbox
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
              sx={CHECKBOX_LABEL_SX}
              control={
                <Checkbox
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
              sx={CHECKBOX_LABEL_SX}
              control={
                <Checkbox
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
              sx={CHECKBOX_LABEL_SX}
              control={
                <Checkbox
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
              sx={CHECKBOX_LABEL_SX}
              control={
                <Checkbox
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

          {speechSupported && preferences.allowTts && (
            <>
              <Divider />
              <FormControl>
                <FormLabel
                  id="app-settings-voice-label"
                  sx={{ color: 'text.primary', '&.Mui-focused': { color: 'text.primary' } }}
                >
                  {t('settings.readingVoice')}
                </FormLabel>
                <RadioGroup
                  aria-labelledby="app-settings-voice-label"
                  value={preferences.readingVoice}
                  onChange={(_event, value) =>
                    setPreferences({ ...preferences, readingVoice: value as ReadingVoice })
                  }
                >
                  {(Object.keys(READING_VOICES) as ReadingVoice[]).map((voice) => {
                    const name = t(
                      voice === 'female'
                        ? 'settings.readingVoiceFemale'
                        : 'settings.readingVoiceMale'
                    );
                    const sampleLabel = t('settings.readingVoiceSample', {
                      voice: name.toLowerCase()
                    });

                    return (
                      <Stack
                        key={voice}
                        direction="row"
                        sx={{ alignItems: 'center', justifyContent: 'space-between' }}
                      >
                        <FormControlLabel
                          value={voice}
                          sx={{ my: 0, ml: 0, mr: 0 }}
                          control={<Radio size="small" sx={{ py: 0.25, ml: '-9px' }} />}
                          label={name}
                        />
                        <Tooltip title={sampleLabel}>
                          <IconButton
                            size="small"
                            sx={{ p: 0.5, mr: -0.5 }}
                            color="primary"
                            aria-label={sampleLabel}
                            onClick={() => speakJapanese(VOICE_SAMPLE_TEXT, READING_VOICES[voice])}
                          >
                            <PlayCircleOutlined />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    );
                  })}
                </RadioGroup>
              </FormControl>
            </>
          )}
        </Stack>
      </Popover>
    </>
  );
}
