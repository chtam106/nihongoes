'use client';

import { Box, Stack, Typography } from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import type { ReferenceArticle } from '@/constants/courses/n5/reference/types.ts';
import { GrammarExampleList } from '@/components/grammar-example-sentence';
import { Heading } from '@/components/heading';

type ReferenceArticleViewProps = {
  article: ReferenceArticle;
  /** The article's title: h3 under an h2 of the page, h2 right under the page title. */
  titleComponent?: 'h2' | 'h3';
};

export function ReferenceArticleView({
  article,
  titleComponent = 'h3'
}: ReferenceArticleViewProps) {
  const subtitleComponent = titleComponent === 'h2' ? 'h3' : 'h4';

  return (
    <Box id={article.id}>
      <Heading scale="subsection" component={titleComponent} sx={{ mb: 1.5 }}>
        {article.title}
      </Heading>

      {article.intro && (
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
          <RubyProse text={article.intro} />
        </Typography>
      )}

      <Stack spacing={2.5}>
        {article.paragraphs.map((paragraph, index) => (
          <Typography key={index} variant="body1">
            <RubyProse text={paragraph} />
          </Typography>
        ))}

        {article.subsections?.map((subsection) => (
          <Box key={subsection.title}>
            <Heading component={subtitleComponent} scale="card" sx={{ mb: 1 }}>
              {subsection.title}
            </Heading>
            <Stack spacing={1.25} sx={{ mb: subsection.examples?.length ? 1.5 : 0 }}>
              {subsection.paragraphs.map((paragraph, index) => (
                <Typography key={index} variant="body1">
                  <RubyProse text={paragraph} />
                </Typography>
              ))}
            </Stack>
            {subsection.examples && <GrammarExampleList examples={subsection.examples} />}
          </Box>
        ))}

        {article.examples && <GrammarExampleList examples={article.examples} />}
      </Stack>
    </Box>
  );
}
