'use client';

import type { ReactNode } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { PageContainer } from '@/components/page-container';
import { RubyProse } from '@/components/ruby-prose';
import { SectionNav, type SectionNavItem } from '@/components/section-nav';
import { useTranslation } from '@/i18n/use-translation.ts';

/** Room for the header above a section or a card reached by a link. */
export const GUIDE_ANCHOR_SX = {
  scrollMarginTop: {
    xs: 72,
    md: 88
  }
} as const;

/**
 * A Japanese word in a sentence stays in one piece: no line break between two kana or kanji,
 * unless the word alone is wider than the line.
 */
const GUIDE_PROSE_SX = {
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere'
} as const;

type GuidePageProps = {
  title: string;
  /** What the page gives the reader; may hold ruby markup. */
  lead: string;
  /** The sections of the page, for the floating contents button. Keep the same array between renders. */
  sections: readonly SectionNavItem[];
  children: ReactNode;
};

/** The frame of a guide page: breadcrumb, heading, lead, its sections and the contents button. */
export function GuidePage({ title, lead, sections, children }: GuidePageProps) {
  const { t } = useTranslation();

  return (
    <PageContainer bottomGutter>
      <PageBreadcrumb items={[{ label: t('guides.title') }]} title={title} />
      <Typography
        variant="body1"
        sx={[
          GUIDE_PROSE_SX,
          {
            mt: 1,
            color: 'text.secondary'
          }
        ]}
      >
        <RubyProse text={lead} />
      </Typography>
      <Stack
        spacing={{
          xs: 4,
          md: 5
        }}
        sx={[GUIDE_PROSE_SX, { mt: 4 }]}
      >
        {children}
      </Stack>
      <SectionNav items={sections} />
    </PageContainer>
  );
}

type GuideSectionProps = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

/** One section of a guide page: its heading, an optional intro, then its content. */
export function GuideSection({ id, title, intro, children }: GuideSectionProps) {
  return (
    <Box component="section" id={id} sx={GUIDE_ANCHOR_SX}>
      <Heading component="h2" gutterBottom>
        {title}
      </Heading>
      {intro && (
        <Typography variant="body1" sx={{ mb: 2 }}>
          <RubyProse text={intro} />
        </Typography>
      )}
      {children}
    </Box>
  );
}
