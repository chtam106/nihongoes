'use client';

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Button, Stack, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import type { N5IntroContent } from '@/constants/courses/n5/intro.ts';
import { coursePath, lessonPath } from '@/constants/courses/levels.ts';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { ReferenceArticleView } from '@/features/course/reference/reference-article';
import { useTranslation } from '@/i18n/use-translation.ts';

type N5IntroPageProps = {
  /** In the language of the page. */
  content: N5IntroContent;
};

export function N5IntroPage({ content }: N5IntroPageProps) {
  const { t } = useTranslation();

  return (
    <PageContainer bottomGutter>
      <Stack spacing={4}>
        <Box>
          <PageBreadcrumb
            title={content.title}
            items={[
              {
                label: 'JLPT N5',
                to: coursePath('n5')
              }
            ]}
          />
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {content.intro}
          </Typography>
        </Box>

        <Stack spacing={4}>
          {content.articles.map((article) => (
            <ReferenceArticleView key={article.id} article={article} titleComponent="h2" />
          ))}
        </Stack>

        <Box>
          <Button
            component={RouterLink}
            to={lessonPath('n5', 'lesson-1')}
            variant="contained"
            endIcon={<ArrowForwardIcon />}
          >
            {t('course.introStartLesson1')}
          </Button>
        </Box>
      </Stack>
    </PageContainer>
  );
}
