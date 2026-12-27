'use client';

import LibraryBooksOutlinedIcon from '@mui/icons-material/LibraryBooksOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import { Box, Stack, Typography } from '@mui/material';
import type { N5ReferenceContent } from '@/constants/courses/n5/reference/index.ts';
import { coursePath } from '@/constants/courses/levels.ts';
import { Heading } from '@/components/heading';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { ReferenceArticleView } from '@/features/course/reference/reference-article';
import { ReferenceTableSectionView } from '@/features/course/reference/reference-table';
import { VerbGroupSection } from '@/features/course/reference/verb-tables';
import { useTranslation } from '@/i18n/use-translation.ts';

type N5ReferencePageProps = {
  /** In the language of the page. */
  content: N5ReferenceContent;
};

export function N5ReferencePage({ content }: N5ReferencePageProps) {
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

        <Box id="columns">
          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: 'center',
              mb: 2
            }}
          >
            <MenuBookOutlinedIcon color="primary" />
            <Heading component="h2">{t('course.referenceColumnsHeading')}</Heading>
          </Stack>
          <Stack spacing={4}>
            {content.columns.map((article) => (
              <ReferenceArticleView key={article.id} article={article} />
            ))}
          </Stack>
        </Box>

        <Box id="appendix">
          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: 'center',
              mb: 2
            }}
          >
            <LibraryBooksOutlinedIcon color="primary" />
            <Heading component="h2">{t('course.referenceAppendixHeading')}</Heading>
          </Stack>
          <Stack spacing={3}>
            {content.appendix.map((section) => (
              <ReferenceTableSectionView key={section.id} section={section} />
            ))}
          </Stack>
        </Box>

        <Box id="verbs">
          <Heading component="h2" sx={{ mb: 2 }}>
            {t('course.referenceVerbsHeading')}
          </Heading>
          <Stack spacing={4}>
            <VerbGroupSection
              groupId="group-1"
              group="1"
              masu={content.verbs.group1.masu}
              nai={content.verbs.group1.nai}
            />
            <VerbGroupSection
              groupId="group-2"
              group="2"
              masu={content.verbs.group2.masu}
              nai={content.verbs.group2.nai}
            />
            <VerbGroupSection
              groupId="group-3"
              group="3"
              masu={content.verbs.group3.masu}
              nai={content.verbs.group3.nai}
            />
          </Stack>
        </Box>
      </Stack>
    </PageContainer>
  );
}
