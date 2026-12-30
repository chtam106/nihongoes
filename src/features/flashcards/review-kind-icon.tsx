'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import type { ReviewKind } from '@/constants/flashcards/collections.ts';
import { REVIEW_KIND_MARKERS } from '@/constants/flashcards/review-kind-markers.ts';

type KanaGlyphProps = {
  char: string;
  size: number;
};

type ReviewKindIconProps = {
  kind: ReviewKind;
  /** Font size of a glyph icon (radical, kana), in px, to match the SVG icons around it. */
  glyphSize?: number;
};

/** A kana or radical glyph standing in for an icon. */
function KanaGlyph({ char, size }: KanaGlyphProps) {
  return (
    <Box
      component="span"
      lang="ja"
      sx={{
        fontSize: size,
        fontWeight: 700,
        lineHeight: 1
      }}
    >
      {char}
    </Box>
  );
}

/** The icon of one review page: a book, a tree, or a glyph (`REVIEW_KIND_MARKERS`). */
export function ReviewKindIcon({ kind, glyphSize = 32 }: ReviewKindIconProps): ReactNode {
  const { icon: Icon, symbol } = REVIEW_KIND_MARKERS[kind];

  if (Icon) {
    return <Icon />;
  }

  return <KanaGlyph char={symbol ?? ''} size={glyphSize} />;
}
