import type { ComponentType } from 'react';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import type { SvgIconProps } from '@mui/material';
import type { ReviewKind } from '@/constants/flashcards/collections.ts';

/** An icon, or a glyph standing in for one. */
type ReviewKindMarker = {
  icon?: ComponentType<SvgIconProps>;
  symbol?: string;
};

/** The marker of each review page, the same in the menu, on the hub and on the page itself. */
export const REVIEW_KIND_MARKERS: Record<ReviewKind, ReviewKindMarker> = {
  vocab: { icon: MenuBookOutlined },
  grammar: { icon: AccountTreeOutlined },
  kanji: { symbol: '漢' },
  radical: { symbol: '部' },
  katakana: { symbol: 'ア' },
  hiragana: { symbol: 'あ' }
};
