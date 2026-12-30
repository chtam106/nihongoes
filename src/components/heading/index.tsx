import { RubyProse } from '@/components/ruby-prose';
import { Typography, type TypographyProps } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';

export type HeadingScale = 'display' | 'page' | 'section' | 'subsection' | 'collapse' | 'card';
type SemanticHeading = 'h1' | 'h2' | 'h3';

const HEADING_VARIANT: Record<HeadingScale, 'h3' | 'h4' | 'h5' | 'h6'> = {
  display: 'h3',
  page: 'h4',
  section: 'h5',
  subsection: 'h6',
  collapse: 'h6',
  card: 'h6'
};

const HEADING_SX: Record<HeadingScale, SxProps<Theme>> = {
  display: {
    fontWeight: 600,
    lineHeight: 1.2
  },
  page: {
    fontWeight: 600,
    lineHeight: 1.25
  },
  section: {
    fontWeight: 600,
    lineHeight: 1.3
  },
  subsection: {
    fontWeight: 600,
    lineHeight: 1.35
  },
  // The title of a collapsible section: 18px, bold (per the user's choice).
  collapse: {
    fontSize: '1.125rem',
    fontWeight: 600,
    lineHeight: 1.35
  },
  // The title of a card: 18px (per the user's choice), one step under a subsection's 20px.
  card: {
    fontSize: '1.125rem',
    fontWeight: 600,
    lineHeight: 1.35
  }
};

const SCALE_FROM_COMPONENT: Record<SemanticHeading, HeadingScale> = {
  h1: 'page',
  h2: 'section',
  h3: 'card'
};

export type HeadingProps = Omit<TypographyProps, 'variant'> & {
  scale?: HeadingScale;
};

export function Heading({ scale, sx, component, children, ...props }: HeadingProps) {
  const content = typeof children === 'string' ? <RubyProse text={children} /> : children;
  const inferredScale =
    typeof component === 'string' && component in SCALE_FROM_COMPONENT
      ? SCALE_FROM_COMPONENT[component as SemanticHeading]
      : undefined;
  const resolvedScale = scale ?? inferredScale ?? 'page';
  const mergedSx = sx
    ? ([HEADING_SX[resolvedScale], ...(Array.isArray(sx) ? sx : [sx])] as SxProps<Theme>)
    : HEADING_SX[resolvedScale];

  if (component) {
    return (
      <Typography
        component={component}
        variant={HEADING_VARIANT[resolvedScale]}
        sx={mergedSx}
        {...props}
      >
        {content}
      </Typography>
    );
  }

  return (
    <Typography variant={HEADING_VARIANT[resolvedScale]} sx={mergedSx} {...props}>
      {content}
    </Typography>
  );
}
