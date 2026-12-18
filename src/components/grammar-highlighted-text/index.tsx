import { Typography, type TypographyProps } from '@mui/material';
import { renderJapaneseText } from '@/utils/japanese-text.tsx';
import type { RubySegment } from '@/types/course.ts';
import { FONT_FAMILY_JP } from '@/theme/fonts.ts';

type GrammarHighlightedTextProps = {
  text: string;
  ruby?: RubySegment[];
  /** Show the text with its spaces (grammar patterns and explanations). */
  keepSpaces?: boolean;
} & TypographyProps;

/** Renders grammar text without special highlight styling. */
export function GrammarHighlightedText({
  text,
  ruby,
  keepSpaces = false,
  sx,
  ...typographyProps
}: GrammarHighlightedTextProps) {
  // Always through renderJapaneseText, so a sentence with no ruby drops its learner spaces too.
  const displayText = renderJapaneseText(text, ruby, { keepSpaces });

  return (
    <Typography
      {...typographyProps}
      sx={[
        typographyProps.lang === 'ja' && { fontFamily: FONT_FAMILY_JP },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      {displayText}
    </Typography>
  );
}
