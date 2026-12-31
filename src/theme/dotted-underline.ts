import { alpha, type Theme } from '@mui/material/styles';

/**
 * A row of light, widely spaced dots under a link's text instead of an underline (per the user's
 * choice): the grammar links of a lesson and the form names of the verb forms guide. It follows
 * the text onto every line it breaks over.
 */
export const dottedUnderlineSx = {
  backgroundImage: (theme: Theme) =>
    `radial-gradient(circle, ${alpha(theme.palette.text.primary, 0.35)} 1px, transparent 1.5px)`,
  backgroundSize: '6px 3px',
  backgroundRepeat: 'repeat-x',
  backgroundPosition: '0 100%',
  boxDecorationBreak: 'clone',
  WebkitBoxDecorationBreak: 'clone'
} as const;
