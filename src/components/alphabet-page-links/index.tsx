'use client';

import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined';
import TranslateOutlinedIcon from '@mui/icons-material/TranslateOutlined';
import { Stack } from '@mui/material';
import { LinkRow } from '@/components/link-row';
import { routes } from '@/constants/routes.ts';
import { useTranslation } from '@/i18n/use-translation.ts';

type AlphabetPageLinksProps = {
  page: 'hiragana' | 'katakana' | 'combined';
};

/**
 * Where to go after a kana chart: the next chart, then the exercises. Links in the page itself,
 * each with one line about its target, so a reader and a crawler need not go through the menu.
 */
export function AlphabetPageLinks({ page }: AlphabetPageLinksProps) {
  const { t } = useTranslation();

  return (
    <Stack spacing={1}>
      {page === 'hiragana' && (
        <LinkRow
          icon={<TranslateOutlinedIcon />}
          title={t('nav.katakana')}
          subtitle={t('alphabet.katakanaDescription')}
          to={routes.alphabet.katakana}
        />
      )}
      {page === 'katakana' && (
        <LinkRow
          icon={<GridViewOutlinedIcon />}
          title={t('nav.combined')}
          subtitle={t('alphabet.combinedDescription')}
          to={routes.alphabet.combined}
        />
      )}
      <LinkRow
        icon={<QuizOutlinedIcon />}
        title={t('nav.exercise')}
        subtitle={t('alphabet.exerciseDescription')}
        to={routes.alphabet.exercise.index}
      />
    </Stack>
  );
}
