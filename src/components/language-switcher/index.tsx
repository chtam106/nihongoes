import { FormControlLabel, Radio, RadioGroup, Stack, Typography } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { Locale } from '@/i18n/translations.ts';

const locales: { code: Locale; labelKey: 'language.en' | 'language.vi' }[] = [
  { code: 'en', labelKey: 'language.en' },
  { code: 'vi', labelKey: 'language.vi' }
];

/**
 * The site language, as a group of the settings menu: the label `Ngôn ngữ` on
 * its own line, then English and Tiếng Việt as radios on one line under it (moved
 * out of the header, per the user's choice).
 */
export function LanguageSwitcher() {
  const { locale, setLocale, t } = useTranslation();

  return (
    <Stack sx={{ width: '100%' }}>
      <Typography id="settings-language-label" variant="body1" sx={{ whiteSpace: 'nowrap' }}>
        {t('language.label')}
      </Typography>
      <RadioGroup
        row
        value={locale}
        aria-labelledby="settings-language-label"
        onChange={(event) => {
          const next = event.target.value as Locale;

          if (next !== locale) {
            setLocale(next);
          }
        }}
      >
        {locales.map(({ code, labelKey }) => (
          <FormControlLabel
            key={code}
            value={code}
            label={t(labelKey)}
            control={
              <Radio
                size="small"
                sx={{ color: 'primary.main', '&:hover': { backgroundColor: 'transparent' } }}
              />
            }
            sx={{ mx: 0, ml: -1, mr: 2 }}
          />
        ))}
      </RadioGroup>
    </Stack>
  );
}
