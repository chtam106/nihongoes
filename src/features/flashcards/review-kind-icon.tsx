'use client';

import type { ReactNode } from 'react';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import BrushOutlined from '@mui/icons-material/BrushOutlined';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import { Box } from '@mui/material';
import type { ReviewKind } from '@/constants/flashcards/collections.ts';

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

/**
 * The icon of one review page: vocabulary a book, kanji a brush, grammar a
 * tree, and a glyph for radicals (亻), hiragana (あ) and katakana (ア).
 */
export function ReviewKindIcon({ kind, glyphSize = 32 }: ReviewKindIconProps): ReactNode {
  switch (kind) {
    case 'vocab':
      return <MenuBookOutlined />;
    case 'kanji':
      return <BrushOutlined />;
    case 'grammar':
      return <AccountTreeOutlined />;
    case 'radical':
      return <KanaGlyph char="亻" size={glyphSize} />;
    case 'hiragana':
      return <KanaGlyph char="あ" size={glyphSize} />;
    case 'katakana':
      return <KanaGlyph char="ア" size={glyphSize} />;
  }
}
