'use client';

import { useState } from 'react';
import RestartAltOutlined from '@mui/icons-material/RestartAltOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import {
  Button,
  Divider,
  FormControlLabel,
  IconButton,
  Popover,
  Stack,
  Switch,
  Typography
} from '@mui/material';
import { hoverFillNoneSx } from '@/theme/hover.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  DEFAULT_USER_PREFERENCES,
  type UserPreferences,
  useUserPreferences
} from '@/utils/user-preferences.ts';
import { cancelSpeech, useSpeechSupported } from '@/utils/speech.ts';
import { SWITCH_LABEL_SX } from '@/theme/switch-row.ts';

export function AppSettings() {
  const locale = usePageLocale();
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
        aria-haspopup="dialog"
        aria-expanded={Boolean(anchorEl)}
        color="primary"
        sx={hoverFillNoneSx}
      >
        <SettingsOutlinedIcon />
      </IconButton>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        slotProps={{
          paper: {
            role: 'dialog',
            'aria-label': t('settings.title')
          }
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        <Stack
          spacing={2}
          sx={{
            p: 2,
            width: 304
          }}
        >
          {/* The title, with the reset button on the same line (per the user's choice). */}
          <Stack
            direction="row"
            sx={{
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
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

          <Stack
            spacing={0.5}
            sx={{
              alignItems: 'flex-start',
              width: '100%'
            }}
          >
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              control={
                <Switch
                  size="small"
                  checked={preferences.showTranslation}
                  onChange={(_event, checked) =>
                    setPreferences({
                      ...preferences,
                      showTranslation: checked
                    })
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
                    setPreferences({
                      ...preferences,
                      showTranslationsByDefault: checked
                    })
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
                    setPreferences({
                      ...preferences,
                      showFurigana: checked
                    })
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
                    setPreferences({
                      ...preferences,
                      colorFurigana: checked
                    })
                  }
                />
              }
              label={t('settings.colorFurigana')}
            />
            {/* English pages have no Hán-Việt to show. */}
            {locale === 'vi' && (
              <FormControlLabel
                sx={SWITCH_LABEL_SX}
                labelPlacement="start"
                control={
                  <Switch
                    size="small"
                    checked={preferences.showHanViet}
                    onChange={(_event, checked) =>
                      setPreferences({
                        ...preferences,
                        showHanViet: checked
                      })
                    }
                  />
                }
                label={t('settings.showHanViet')}
              />
            )}
          </Stack>

          <Divider />

          <Stack
            spacing={0.5}
            sx={{
              alignItems: 'flex-start',
              width: '100%'
            }}
          >
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              control={
                <Switch
                  size="small"
                  checked={preferences.showScrollToTop}
                  onChange={(_event, checked) =>
                    setPreferences({
                      ...preferences,
                      showScrollToTop: checked
                    })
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
                    setPreferences({
                      ...preferences,
                      showSectionNav: checked
                    })
                  }
                />
              }
              label={t('settings.showSectionNav')}
            />
          </Stack>

          <Divider />

          <Stack
            spacing={0.5}
            sx={{
              alignItems: 'flex-start',
              width: '100%'
            }}
          >
            <FormControlLabel
              sx={SWITCH_LABEL_SX}
              labelPlacement="start"
              control={
                <Switch
                  size="small"
                  checked={preferences.showReviewReminder}
                  onChange={(_event, checked) =>
                    setPreferences({
                      ...preferences,
                      showReviewReminder: checked
                    })
                  }
                />
              }
              label={t('settings.showReviewReminder')}
            />
          </Stack>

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
                        setPreferences({
                          ...preferences,
                          allowTts: checked
                        });
                      }}
                    />
                  }
                  label={t('settings.allowTts')}
                />
              </Stack>
            </>
          )}
        </Stack>
      </Popover>
    </>
  );
}
