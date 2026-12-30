'use client';

import type { ReactNode } from 'react';
import ArrowForwardOutlined from '@mui/icons-material/ArrowForwardOutlined';
import { Box, Card, CardActionArea, Typography } from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import { AppLink as RouterLink } from '@/components/app-link';
import {
  HIGHLIGHT_ICON_COLOR,
  HIGHLIGHT_TEXT_COLOR,
  highlightSurfaceSx,
  interactiveSurfaceSx
} from '@/theme/surfaces.ts';

/** `pre` keeps the space the ending starts with. */
const ONE_LINE_SX = {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'pre'
} as const;

type LinkRowProps = {
  /** An MUI icon. */
  icon: ReactNode;
  title: ReactNode;
  /** Follows the title on the same line. Leave it out for a title-only row. */
  subtitle?: ReactNode;
  /** The end of the line, never cut: a long title before it is shortened instead. Not for a `stacked` row. */
  ending?: string;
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
 * does not fit is cut with an ellipsis (before the `ending`, if any), unless the row is `stacked`. The whole row is the link.
 */
export function LinkRow({
  icon,
  title,
  subtitle,
  ending,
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
                {typeof title === 'string' ? <RubyProse text={title} /> : title}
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
              sx={{
                display: 'flex',
                flex: 1,
                minWidth: 0,
                color: titleColor,
                fontSize: '1.125rem'
              }}
            >
              <Box
                component="span"
                sx={{
                  ...ONE_LINE_SX,
                  minWidth: 0
                }}
              >
                {typeof title === 'string' ? <RubyProse text={title} /> : title}
                {subtitle && <>: {subtitle}</>}
              </Box>
              {ending && (
                <Box
                  component="span"
                  sx={{
                    ...ONE_LINE_SX,
                    flexShrink: 0,
                    maxWidth: '75%'
                  }}
                >
                  {ending}
                </Box>
              )}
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
