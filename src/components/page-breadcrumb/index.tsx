'use client';

import { Box, Breadcrumbs, Typography } from '@mui/material';
import { Heading } from '@/components/heading';
import { AppLink } from '@/components/app-link';
import { JsonLd } from '@/components/json-ld';
import { SITE_URL } from '@/constants/site.ts';
import { pathInLocale } from '@/i18n/locale.ts';
import { useBarePathname, usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { focusVisibleSx } from '@/theme/focus.ts';

type PageBreadcrumbItem = {
  label: string;
  to?: string;
};

type PageBreadcrumbProps = {
  items: readonly PageBreadcrumbItem[];
  title: string;
  /** The page's name in the structured data, when the h1 alone does not say which page it is. */
  pageName?: string;
};

type BreadcrumbCrumbProps = {
  label: string;
  to?: string;
};

function BreadcrumbCrumb({ label, to }: BreadcrumbCrumbProps) {
  if (!to) {
    return (
      <Typography variant="body1" component="span">
        {label}
      </Typography>
    );
  }

  return (
    <Typography
      component={AppLink}
      to={to}
      variant="body1"
      sx={(theme) => ({
        color: 'primary.main',
        textDecoration: 'none',
        '@media (hover: hover)': {
          '&:hover': { textDecoration: 'underline' }
        },
        '&:focus-visible': focusVisibleSx(theme)
      })}
    >
      {label}
    </Typography>
  );
}

/**
 * A normal-size breadcrumb above the page heading. Items are links; `title` is the h1.
 */
export function PageBreadcrumb({ items, title, pageName }: PageBreadcrumbProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const pathname = useBarePathname();
  const url = (path: string) => `${SITE_URL}${pathInLocale(path, locale)}`;
  // The same trail as on screen, then the page itself. An item without a link has no address to
  // give, so it is left out.
  const trail = [
    ...items.flatMap((item) =>
      item.to
        ? [
            {
              name: item.label,
              item: url(item.to)
            }
          ]
        : []
    ),
    {
      name: pageName ?? title,
      item: url(pathname)
    }
  ];

  return (
    <Box>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: trail.map((entry, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            ...entry
          }))
        }}
      />
      <Breadcrumbs aria-label={t('common.breadcrumb')} sx={{ mb: 1 }}>
        {items.map((item, index) => (
          <BreadcrumbCrumb key={`${index}-${item.label}`} label={item.label} to={item.to} />
        ))}
      </Breadcrumbs>
      {/* A collection may have one long word for a name. */}
      <Heading component="h1" sx={{ overflowWrap: 'anywhere' }}>
        {title}
      </Heading>
    </Box>
  );
}
