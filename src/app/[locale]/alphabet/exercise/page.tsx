import { getTranslations } from 'next-intl/server';
import { Typography } from '@mui/material';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { NavCardGrid, type NavCardItem } from '@/components/nav-card';
import { PageContainer } from '@/components/page-container';
import { routes } from '@/constants/routes.ts';
import { pageParams, type PageProps } from '@/i18n/route-helpers.ts';
import { createMetadata } from '@/i18n/seo-meta.ts';

export const generateMetadata = createMetadata('/alphabet/exercise');

export default async function Page({ params }: PageProps) {
  await pageParams(params);
  const t = await getTranslations();

  const cards: NavCardItem[] = [
    {
      to: routes.alphabet.exercise.romaji,
      title: t('exercise.guessRomaji'),
      description: t('exercise.romajiDescription'),
      iconKey: 'translate'
    },
    {
      to: routes.alphabet.exercise.character,
      title: t('exercise.chooseCharacter'),
      description: t('exercise.characterDescription'),
      iconKey: 'spellcheck'
    },
    {
      to: routes.alphabet.exercise.scriptPair,
      title: t('exercise.scriptPair'),
      description: t('exercise.scriptPairDescription'),
      iconKey: 'swap'
    },
    {
      to: routes.alphabet.exercise.writing,
      title: t('exercise.writing'),
      description: t('exercise.writingDescription'),
      iconKey: 'draw'
    },
    {
      to: routes.alphabet.exercise.sentence,
      title: t('exercise.sentence'),
      description: t('exercise.sentenceDescription'),
      iconKey: 'notes'
    }
  ];

  return (
    <PageContainer>
      <PageBreadcrumb
        items={[
          {
            label: t('alphabet.title'),
            to: routes.alphabet.index
          }
        ]}
        title={t('exercise.title')}
      />
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{
          mt: 1,
          mb: 3
        }}
      >
        {t('exercise.hubSubtitle')}
      </Typography>

      <NavCardGrid items={cards} />
    </PageContainer>
  );
}
