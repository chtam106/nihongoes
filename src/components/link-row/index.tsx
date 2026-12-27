'use client';

import type { ReactNode } from 'react';
import ArrowForwardOutlined from '@mui/icons-material/ArrowForwardOutlined';
import { Box, Card, CardActionArea, Typography } from '@mui/material';
import { AppLink as RouterLink } from '@/components/app-link';
import {
  HIGHLIGHT_ICON_COLOR,
  HIGHLIGHT_TEXT_COLOR,
  highlightSurfaceSx,
  interactiveSurfaceSx
} from '@/theme/surfaces.ts';

type LinkRowProps = {
  /** An MUI icon. */
  icon: ReactNode;
  title: ReactNode;
  /** Follows the title on the same line. Leave it out for a title-only row. */
  subtitle?: ReactNode;
  /** An app path without its language, query and hash allowed (goes through `AppLink`). */
  to: string;
  onClick?: () => void;
  /** Light pink fill with a bright pink icon and title so the row stands out. */
  highlight?: boolean;
  /** Bold title with the subtitle on its own line, for a list whose details must not be cut. */
  stacked?: boolean;
};

/**
 * One compact clickable row (icon, one line of text, forward arrow) used for the
 * shortcuts at the top of the home page, a course page and `/review`. Text that
 * does not fit ends with an ellipsis, unless the row is `stacked`. The whole row is the link.
 */
export function LinkRow({
  icon,
  title,
  subtitle,
  to,
  onClick,
  highlight = false,
  stacked = false
}: LinkRowProps) {
  const titleColor = highlight ? HIGHLIGHT_TEXT_COLOR : undefined;
  const subtitleColor = highlight ? 'text.primary' : 'text.secondary';

  return (
    <Card
      component="section"
      elevation={0}
      sx={highlight ? highlightSurfaceSx : interactiveSurfaceSx}
    >
      <CardActionArea component={RouterLink} to={to} onClick={onClick}>
        <Box
          sx={{
            px: 2,
            py: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5
          }}
        >
          <Box
            aria-hidden
            sx={{
              display: 'flex',
              flexShrink: 0,
              color: highlight ? HIGHLIGHT_ICON_COLOR : 'primary.main'
            }}
          >
            {icon}
          </Box>
          {stacked && (
            <Box
              sx={{
                flex: 1,
                minWidth: 0
              }}
            >
              <Typography
                component="h2"
                variant="body1"
                sx={{
                  fontWeight: 600,
                  color: titleColor
                }}
              >
                {title}
              </Typography>
              {subtitle && (
                <Typography variant="body1" sx={{ color: subtitleColor }}>
                  {subtitle}
                </Typography>
              )}
            </Box>
          )}
          {!stacked && (
            <Typography
              component="h2"
              variant="body1"
              noWrap
              sx={{
                flex: 1,
                minWidth: 0,
                color: titleColor,
                fontSize: '1.125rem'
              }}
            >
              {title}
              {subtitle && <>: {subtitle}</>}
            </Typography>
          )}
          <ArrowForwardOutlined
            aria-hidden
            sx={{
              flexShrink: 0,
              fontSize: 18,
              color: highlight ? HIGHLIGHT_ICON_COLOR : 'primary.main'
            }}
          />
        </Box>
      </CardActionArea>
    </Card>
  );
}
