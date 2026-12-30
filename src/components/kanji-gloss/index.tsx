'use client';

import {
  createContext,
  useContext,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent
} from 'react';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import { Box, Dialog, IconButton, Tooltip, Typography } from '@mui/material';
import { type SxProps, type Theme } from '@mui/material/styles';
import {
  capitalizeHanViet,
  formatKanjiMeaning,
  isSingleKanjiWord,
  type KanjiExampleKanji,
  type KanjiGlossMap
} from '@/constants/kanji/index.ts';
import { Heading } from '@/components/heading';
import { useTranslation } from '@/i18n/use-translation.ts';
import { focusVisibleSx } from '@/theme/focus.ts';

/** A glyph followed by its Hán-Việt, as plain inline text. */
export const GLYPH_TEXT_SX = {
  display: 'inline-flex',
  alignItems: 'baseline',
  gap: 0.5
} as const;

/** The white card look of a details tooltip (instead of MUI's small dark one). */
export const DETAILS_TOOLTIP_SX = {
  bgcolor: 'background.paper',
  color: 'text.primary',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.08)',
  borderRadius: 2,
  p: 1.5,
  maxWidth: 320
} as const;

/** A tooltip that holds a whole card. */
const WIDE_TOOLTIP_SX = {
  // The card's text size, not the tooltip's small one.
  typography: 'body1',
  p: 2,
  width: 520,
  maxWidth: 'calc(100vw - 32px)'
} as const;

type DetailsTriggerProps = {
  /** The hover tooltip's content (a mouse only; touch opens the modal instead). */
  title: ReactNode;
  onOpen: () => void;
  /** Room for a whole card in the tooltip. */
  wide?: boolean;
  sx?: SxProps<Theme>;
  children: ReactNode;
};

/**
 * Plain inline text that shows details: a white tooltip on mouse hover, and a
 * modal on a click, tap, Enter or Space (no link). It stops the event so the
 * card around it does not speak or open its own menu.
 */
export function DetailsTrigger({ title, onOpen, wide = false, sx, children }: DetailsTriggerProps) {
  const open = (event: MouseEvent | KeyboardEvent) => {
    if ('key' in event && event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    onOpen();
  };

  return (
    <Tooltip
      title={title}
      disableTouchListener
      placement="bottom-start"
      slotProps={{ tooltip: { sx: [DETAILS_TOOLTIP_SX, wide && WIDE_TOOLTIP_SX] } }}
    >
      <Box
        component="span"
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        onClick={open}
        onKeyDown={open}
        sx={[
          GLYPH_TEXT_SX,
          (theme: Theme) => ({
            cursor: 'pointer',
            // Big enough to tap in a line of small text.
            minHeight: 24,
            '&:focus-visible': focusVisibleSx(theme)
          }),
          ...(Array.isArray(sx) ? sx : [sx])
        ]}
      >
        {children}
      </Box>
    </Tooltip>
  );
}

type DetailsDialogProps = {
  open: boolean;
  onClose: () => void;
  label?: string;
  /**
   * A heading for a long list: it and the close button stay put while the content scrolls under
   * them, and the modal is wider from `sm`.
   */
  title?: string;
  /** Room for a whole card: wider from `sm`, with no gutter beside the close button. */
  wide?: boolean;
  children: ReactNode;
};

function stopPropagation(event: SyntheticEvent) {
  event.stopPropagation();
}

/** The small modal a `DetailsTrigger` opens, with a close button top-right. */
export function DetailsDialog({
  open,
  onClose,
  label,
  title,
  wide = false,
  children
}: DetailsDialogProps) {
  const { t } = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={title || wide ? 'sm' : 'xs'}
      fullWidth
      // A portal still bubbles React events to the card around the trigger:
      // without this, a click or key in the modal (closing it too) speaks the word.
      onClick={stopPropagation}
      onPointerDown={stopPropagation}
      onKeyDown={stopPropagation}
      onContextMenu={stopPropagation}
      slotProps={{
        paper: {
          'aria-label': title ?? label,
          sx: {
            borderRadius: 4,
            p: title ? 0 : 3,
            pr: title ? 0 : wide ? 3 : 7,
            position: 'relative'
          }
        }
      }}
    >
      {title && (
        <>
          <Heading
            scale="card"
            component="h2"
            sx={{
              p: 3,
              pb: 2,
              pr: 7
            }}
          >
            {title}
          </Heading>
          {/* Focusable, so the arrow and page keys scroll it. */}
          <Box
            tabIndex={0}
            sx={(theme) => ({
              overflowY: 'auto',
              px: 3,
              pb: 3,
              '&:focus-visible': focusVisibleSx(theme)
            })}
          >
            {children}
          </Box>
        </>
      )}
      {!title && children}
      <IconButton
        aria-label={t('kanji.radicalDetailsClose')}
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: 12,
          right: 12
        }}
      >
        <CloseOutlined />
      </IconButton>
    </Dialog>
  );
}

/** A kanji's meaning: `[Hiệu] trường học` . */
function glossMeaning(kanji: KanjiExampleKanji): string | null {
  if (kanji.meaning) {
    return formatKanjiMeaning(kanji.meaning);
  }

  return kanji.hanViet ? `[${capitalizeHanViet(kanji.hanViet)}]` : null;
}

type KanjiGlossDetailsProps = {
  char: string;
  meaning: string;
  /** The modal's roomier version. */
  large?: boolean;
};

/** A kanji's glyph and meaning (hover tooltip and modal). */
function KanjiGlossDetails({ char, meaning, large = false }: KanjiGlossDetailsProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: large ? 2.5 : 1.5,
        alignItems: 'center'
      }}
    >
      <Typography
        lang="ja"
        sx={{
          flexShrink: 0,
          minWidth: large ? 72 : 44,
          textAlign: 'center',
          fontWeight: 600,
          fontSize: large ? 64 : 36,
          lineHeight: 1.1
        }}
      >
        {char}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          minWidth: 0,
          fontWeight: 600
        }}
      >
        {meaning}
      </Typography>
    </Box>
  );
}

/** The items join the caller's own flex row. */
const INLINE_SX = { display: 'contents' } as const;

/** On a phone each kanji in a line is 32px tall: easier to tap, with the lines still close. */
const INLINE_TRIGGER_SX = {
  py: {
    xs: 0.5,
    md: 0
  }
} as const;

type KanjiGlossListProps = {
  kanji: KanjiExampleKanji[];
  /** On a flashcard's answer face: centered, with no dashed line (per the user's choice). */
  flashcard?: boolean;
  /**
   * Inside a line of text the caller lays out (the kanji of a radical card): the kanji alone, at
   * the text's own size, with no box, line or margin of their own.
   */
  inline?: boolean;
  /**
   * The word card's padding. The list pulls the card's bottom edge up to 8px under the kanji, the
   * same gap as between the dashed line and the kanji (per the user's choice).
   */
  cardPadding?: ResponsiveSpacing;
};

/** A spacing value, or one per breakpoint (`{ xs: 1.5, md: 2 }`). */
type ResponsiveSpacing = number | Readonly<Record<string, number>>;

/** The negative bottom margin that leaves a gap of 1 (8px) under the list instead of the padding. */
function pullToGap(padding: ResponsiveSpacing): ResponsiveSpacing {
  return typeof padding === 'number'
    ? 1 - padding
    : Object.fromEntries(Object.entries(padding).map(([key, value]) => [key, 1 - value]));
}

/**
 * The kanji of a word, each as its glyph and, in VI, its Hán-Việt, under a thin
 * dashed line that keeps them apart from the word's meaning above. On a word card it sits at
 * the card's foot (`mt: 'auto'`, the card being a flex column), so the lists of a grid row line up. Hover shows a
 * kanji's own card meaning (not the word's); a click or tap opens it in a modal,
 * without speaking the word.
 */
export function KanjiGlossList({
  kanji,
  flashcard = false,
  inline = false,
  cardPadding = 1.5
}: KanjiGlossListProps) {
  const [open, setOpen] = useState<{ char: string; meaning: string } | null>(null);

  if (kanji.length === 0) {
    return null;
  }

  return (
    // On a word card the outer box takes the free room above (`mt: 'auto'`) and keeps at least
    // the old gap (`pt: 1`) between the meaning and the dashed line.
    <Box
      sx={
        inline
          ? INLINE_SX
          : flashcard
            ? { mt: 1.5 }
            : {
                mt: 'auto',
                pt: 1,
                mb: pullToGap(cardPadding)
              }
      }
    >
      <Box
        sx={[
          {
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: flashcard ? 'center' : 'flex-start',
            columnGap: 2,
            rowGap: 0.5,
            pt: flashcard ? 0 : 1,
            // On a word card the list is 13px, under the 16px floor (per the user's choice); a flashcard
            // keeps its size.
            fontSize: flashcard || inline ? undefined : '0.8125rem',
            borderTopWidth: flashcard ? 0 : 1,
            borderTopStyle: 'dashed',
            borderColor: 'divider'
          },
          inline && INLINE_SX
        ]}
      >
        {kanji.map((item) => {
          const meaning = glossMeaning(item);
          const label = item.hanViet ? capitalizeHanViet(item.hanViet) : null;
          const content = (
            <>
              <Box component="span" lang="ja" sx={{ fontWeight: 600 }}>
                {item.char}
              </Box>
              {label && (
                <Box component="span" sx={{ color: 'text.secondary' }}>
                  {label}
                </Box>
              )}
            </>
          );

          if (!meaning) {
            return (
              <Box component="span" key={item.char} sx={GLYPH_TEXT_SX}>
                {content}
              </Box>
            );
          }

          return (
            <DetailsTrigger
              key={item.char}
              title={<KanjiGlossDetails char={item.char} meaning={meaning} />}
              sx={inline ? INLINE_TRIGGER_SX : undefined}
              onOpen={() =>
                setOpen({
                  char: item.char,
                  meaning
                })
              }
            >
              {content}
            </DetailsTrigger>
          );
        })}
        <DetailsDialog
          open={open !== null}
          onClose={() => setOpen(null)}
          label={open ? `${open.char} ${open.meaning}` : undefined}
        >
          {open && <KanjiGlossDetails char={open.char} meaning={open.meaning} large />}
        </DetailsDialog>
      </Box>
    </Box>
  );
}

const KanjiGlossContext = createContext<KanjiGlossMap | null>(null);

type KanjiGlossProviderProps = {
  /** Hán-Việt and card meaning of the kanji the page's words use (from `kanjiGlossesFor`, server-side). */
  glosses: KanjiGlossMap;
  children: ReactNode;
};

/** Gives `WordKanjiGlossList` the kanji data, passed down from a server page. */
export function KanjiGlossProvider({ glosses, children }: KanjiGlossProviderProps) {
  return <KanjiGlossContext.Provider value={glosses}>{children}</KanjiGlossContext.Provider>;
}

/**
 * True when `WordKanjiGlossList` shows every kanji of the word with its Hán-Việt: inside a
 * `KanjiGlossProvider`, and no kanji of the word lacks one (a kanji with no card shows its glyph alone).
 */
export function useKanjiListHasHanViet(word: string | undefined): boolean {
  const glosses = useContext(KanjiGlossContext);

  if (!glosses || !word) {
    return false;
  }

  return [...word]
    .filter((char) => char !== '々' && /\p{Script=Han}/u.test(char))
    .every((char) => Boolean(glosses[char]?.hanViet));
}

const HAN = /\p{Script=Han}/u;

type WordKanjiGlossListProps = {
  /** The word's kanji spelling (`先生`); kana is skipped. */
  word: string | undefined;
  flashcard?: boolean;
  cardPadding?: ResponsiveSpacing;
};

/**
 * Every kanji of a course word (先 and 生 in 先生), in order without repeats,
 * looked up in the page's `KanjiGlossProvider`. A kanji it does not know shows as
 * its glyph alone, so the list is never missing one. Renders nothing without a provider.
 */
/**
 * The Hán-Việt of a word that is one kanji (店 -> `điếm`), from the page's `KanjiGlossProvider`
 * (the first reading when the kanji has several), else undefined. Such a word shows it with its
 * meaning, `[Điếm] cửa hàng`, and no kanji list on a flashcard (per the user's choice).
 */
export function useSingleKanjiHanViet(): (word: string | undefined) => string | undefined {
  const glosses = useContext(KanjiGlossContext);

  return (word) =>
    glosses && word && isSingleKanjiWord(word)
      ? glosses[word]?.hanViet?.split(/[/,]/)[0].trim() || undefined
      : undefined;
}

export function WordKanjiGlossList({ word, flashcard, cardPadding }: WordKanjiGlossListProps) {
  const glosses = useContext(KanjiGlossContext);

  if (!glosses) {
    return null;
  }

  const chars = [...new Set([...(word ?? '')].filter((char) => char !== '々' && HAN.test(char)))];

  return (
    <KanjiGlossList
      kanji={chars.map((char) => glosses[char] ?? { char })}
      flashcard={flashcard}
      cardPadding={cardPadding}
    />
  );
}
