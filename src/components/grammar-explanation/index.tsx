import { Fragment } from 'react';
import { Link, Typography, type TypographyProps } from '@mui/material';
import { AppLink } from '@/components/app-link';
import { useNewTabOnDesktop } from '@/components/app-link/use-new-tab.ts';
import { dottedUnderlineSx } from '@/theme/dotted-underline.ts';
import { splitGrammarLinks } from '@/utils/grammar-links.ts';
import { renderJapaneseText } from '@/utils/japanese-text.tsx';
import { rubyParts } from '@/utils/ruby-text.ts';

type GrammarExplanationProps = {
  /** Explanation with ruby markup and resolved `[label](/path#anchor)` links. */
  text: string;
} & TypographyProps;

const LINK_SX = {
  ...dottedUnderlineSx,
  '&:hover': { color: 'primary.main' }
} as const;

/**
 * A grammar explanation: ruby, spaces kept, and each mention of another grammar point as a
 * link to it, marked by a row of light dots under it (text color, pink on hover).
 */
export function GrammarExplanation({ text, ...typographyProps }: GrammarExplanationProps) {
  const newTab = useNewTabOnDesktop();

  return (
    <Typography {...typographyProps}>
      {splitGrammarLinks(text).map((part, index) => {
        const { jp, ruby } = rubyParts(part.text);
        const content = renderJapaneseText(jp, ruby, { keepSpaces: true });

        return (
          <Fragment key={`part-${index}`}>
            {part.href && (
              <Link
                component={AppLink}
                to={part.href}
                {...newTab(part.href)}
                color="inherit"
                underline="none"
                sx={LINK_SX}
              >
                {content}
              </Link>
            )}
            {!part.href && content}
          </Fragment>
        );
      })}
    </Typography>
  );
}
