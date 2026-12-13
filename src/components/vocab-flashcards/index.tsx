'use client';

import {
  memo,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode
} from 'react';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import MoreHorizOutlined from '@mui/icons-material/MoreHorizOutlined';
import TranslateOutlined from '@mui/icons-material/TranslateOutlined';
import { Box, Button, IconButton, Paper, Stack, Tooltip, Typography } from '@mui/material';
import {
  DEFAULT_COLLECTION_FRONT,
  FLASHCARD_AUTO_SPEAK_KEY,
  sanitizeAutoSpeak,
  type FlashcardCardType
} from '@/constants/flashcards/collections.ts';
import { type FlashcardItem, type GrammarFlashcardData } from '@/constants/flashcards/catalog.ts';
import { FuriganaText } from '@/components/furigana-text';
import { GrammarPatternChip } from '@/components/grammar-pattern-chip';
import { SaveableCard, type StudyMenuOptions } from '@/features/flashcards/save-card-gesture.tsx';
import { hasOpenDialog } from '@/features/flashcards/selection-save.tsx';
import {
  chatGptUrl,
  googleTranslateUrl,
  openOutsideUrl,
  openStudyMenu
} from '@/features/flashcards/study-menu.ts';
import { DeckProgress } from '@/components/deck-progress';
import { FlashcardAsideSection, FlashcardStudyLayout } from '@/components/flashcard-study-layout';
import { KeyboardShortcutList } from '@/components/keyboard-shortcut-list';
import { CopyButton } from '@/components/copy-button';
import { SpeakButton } from '@/components/speak-button';
import { VocabHeadword } from '@/components/vocab-headword';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FLASHCARD_MAX_WIDTH, FLASHCARD_MIN_HEIGHT } from '@/theme/flashcard.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import type { Locale } from '@/types/i18n.ts';
import { FONT_FAMILY_JP } from '@/theme/fonts.ts';
import { shuffle } from '@/utils/shuffle.ts';
import { speakJapanese } from '@/utils/speech.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';
import { hasTextSelection } from '@/utils/text-selection.ts';
import { useSwipe } from '@/utils/use-swipe.ts';
import type { FlashcardFront } from '@/types/course.ts';

const FLIP_MS = 480;
/** A press that moves further than this before the click is a drag to select text. */
const DRAG_SELECT_PX = 4;

// Both faces share one grid cell, so the card grows to fit the longer face
// instead of letting a long phrase spill out. Vertical padding clears the
// speaker and menu icons in the corner.
const faceSx = {
  gridArea: '1 / 1',
  minWidth: 0,
  px: 3,
  py: 6,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  bgcolor: 'background.paper',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  // Keep each face on its own layer: without it the browser drops the layer
  // when the flip ends and repaints the face, which nudges the text and icons.
  willChange: 'transform',
  transition: `transform ${FLIP_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
} as const;

export type VocabFlashcard = {
  id: string;
  type: FlashcardCardType;
  item: FlashcardItem;
  /** Set on a grammar card: its pattern. */
  grammar?: GrammarFlashcardData;
};

/** The word, or for a grammar card its fixed example sentence. */
function cardItem(card: VocabFlashcard): FlashcardItem {
  return card.item;
}

function isLargeCard(type: FlashcardCardType) {
  return type !== 'phrase' && type !== 'grammar';
}

/** Card types whose meaning is a translation of the Japanese (not a kana romaji or a kanji gloss). */
const MEANING_CHECK_TYPES = new Set<FlashcardCardType>(['vocab', 'phrase', 'grammar']);

const FLASHCARD_JA_FONT_SIZE = { xs: '2.5rem', md: '3.25rem' };
/** A grammar card shows a whole sentence, which would wrap badly at word size. */
const FLASHCARD_SENTENCE_FONT_SIZE = { xs: '1.75rem', md: '2rem' };
/** A radical is one small glyph (亻, 氵): drawn bigger so its strokes are easy to read. */
const FLASHCARD_RADICAL_FONT_SIZE = { xs: '4rem', md: '5rem' };

function japaneseFaceSx(type?: FlashcardCardType) {
  return {
    width: '100%',
    minWidth: 0,
    textAlign: 'center' as const,
    fontSize: type === 'radical' ? FLASHCARD_RADICAL_FONT_SIZE : FLASHCARD_JA_FONT_SIZE,
    lineHeight: 1.35
  };
}

type VocabFlashcardsProps = {
  cards: VocabFlashcard[];
  locale: Locale;
  front: FlashcardFront;
  /** Custom collection being studied, passed to each card's menu. */
  collectionId?: string;
  /** Swiping the card right on touch (e.g. add it to the review list). Left is Next card. */
  onSwipeRight?: (card: VocabFlashcard) => void;
  /** After the last card, reshuffle and start over instead of showing the end screen. */
  loop?: boolean;
  /** Set to show the swap-sides button in the card corner. */
  onFrontChange?: (front: FlashcardFront) => void;
  /** More side panel boxes, under the progress (wide screens only). */
  asideExtra?: ReactNode;
};

type FlashcardFaceProps = {
  item: FlashcardItem;
  locale: Locale;
  side: FlashcardFront;
  type: FlashcardCardType;
  /** Set on a grammar card: its pattern goes under the Japanese sentence. */
  grammar?: GrammarFlashcardData;
  /** Kanji review: the Japanese face has no furigana and the meaning face shows the reading. */
  readingOnMeaningFace?: boolean;
  /** The face shown first: only there does a grammar meaning keep its nuance note. */
  isFront?: boolean;
};

function FlashcardFace({
  item,
  locale,
  side,
  type,
  grammar,
  readingOnMeaningFace,
  isFront = false
}: FlashcardFaceProps) {
  const { t } = useTranslation();
  const large = isLargeCard(type);

  if (side === 'ja' && grammar) {
    return (
      <Stack spacing={1.5} sx={{ width: '100%', minWidth: 0, alignItems: 'center' }}>
        <Typography
          component="p"
          lang="ja"
          sx={{
            fontFamily: FONT_FAMILY_JP,
            fontSize: FLASHCARD_SENTENCE_FONT_SIZE,
            lineHeight: 1.6,
            textAlign: 'center'
          }}
        >
          <FuriganaText text={item.kana} ruby={item.ruby} />
        </Typography>
        {/* The pattern as a label, not another sentence; it opens the whole grammar point. */}
        <GrammarPatternChip grammar={grammar} />
      </Stack>
    );
  }

  if (side === 'ja') {
    const headword = (
      <VocabHeadword
        item={item}
        variant="h5"
        sx={japaneseFaceSx(type)}
        hideFurigana={readingOnMeaningFace}
      />
    );

    // A radical variant (亻) says it is a variant form, without naming the radical.
    if (item.variantOf) {
      return (
        <Stack spacing={1} sx={{ width: '100%', minWidth: 0, alignItems: 'center' }}>
          {headword}
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.radicalVariant')}
          </Typography>
        </Stack>
      );
    }

    return headword;
  }

  // A grammar sentence may end in a note on its nuance, "(...)". It helps recall the Japanese, so it shows
  // only when the meaning is the front face, on its own quieter line; as the answer the sentence stands alone.
  const noteMatch = grammar ? /^(.*\S)\s+\(([^()]+)\)$/.exec(item.meaning[locale]) : null;
  const showNote = Boolean(noteMatch) && isFront;
  const sentence = (
    <Typography
      variant="h5"
      component="p"
      sx={(theme) => ({
        width: '100%',
        minWidth: 0,
        fontWeight: 600,
        textAlign: 'center',
        // A notch bigger from md, with the card.
        fontSize: large
          ? {
              xs: `calc(${theme.typography.h5.fontSize} * 1.2)`,
              md: `calc(${theme.typography.h5.fontSize} * 1.5)`
            }
          : { md: `calc(${theme.typography.h5.fontSize} * 1.2)` }
      })}
    >
      {noteMatch ? noteMatch[1] : item.meaning[locale]}
    </Typography>
  );
  const meaning = showNote ? (
    <Stack spacing={1} sx={{ width: '100%', minWidth: 0, alignItems: 'center' }}>
      {sentence}
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ textAlign: 'center', fontSize: { xs: '1.125rem', md: '1.25rem' } }}
      >
        ({noteMatch?.[2]})
      </Typography>
    </Stack>
  ) : (
    sentence
  );

  // A radical variant names the radical it is a form of, above the meaning.
  if (item.variantOf) {
    return (
      <Stack spacing={1} sx={{ width: '100%', minWidth: 0, alignItems: 'center' }}>
        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center' }}>
          {t('flashcards.radicalVariantOf', { char: item.variantOf })}
        </Typography>
        {meaning}
      </Stack>
    );
  }

  // The reading sits above the meaning, so the learner can check how the kanji is read.
  if (readingOnMeaningFace && item.kana) {
    return (
      <Stack spacing={1} sx={{ width: '100%', minWidth: 0, alignItems: 'center' }}>
        <Typography
          component="p"
          lang="ja"
          color="text.secondary"
          sx={{
            fontFamily: FONT_FAMILY_JP,
            fontSize: '1.5rem',
            textAlign: 'center'
          }}
        >
          {item.kana}
        </Typography>
        {meaning}
      </Stack>
    );
  }

  return meaning;
}

type FlashcardSession = {
  deck: VocabFlashcard[];
  index: number;
  /** Cards shown so far, across rounds: keys the slide-in of each new card. */
  step: number;
};

function startSession(cards: VocabFlashcard[], step = 0): FlashcardSession {
  return { deck: shuffle(cards), index: 0, step };
}

type FlipCardProps = {
  item: FlashcardItem;
  locale: Locale;
  front: FlashcardFront;
  type: FlashcardCardType;
  /** Set on a grammar card. */
  grammar?: GrammarFlashcardData;
  /** Set to control the side from outside (keyboard shortcuts). */
  flipped?: boolean;
  onFlip?: (flipped: boolean) => void;
  readingOnMeaningFace?: boolean;
};

export function FlipCard({
  item,
  locale,
  front,
  type,
  grammar,
  readingOnMeaningFace,
  flipped: controlledFlipped,
  onFlip
}: FlipCardProps) {
  const { t } = useTranslation();
  const [ownFlipped, setOwnFlipped] = useState(false);
  const flipped = controlledFlipped ?? ownFlipped;
  const back: FlashcardFront = front === 'ja' ? 'meaning' : 'ja';

  // The face showing takes the mouse so its text can be selected; the hidden one stays out of the way.
  const shownFace = flipped ? 'back' : 'front';
  const faceSelectSx = (face: 'front' | 'back') =>
    shownFace === face
      ? {
          pointerEvents: 'auto',
          cursor: 'text',
          // Touch keeps the long press for the card menu.
          '@media (pointer: fine)': { userSelect: 'text', WebkitUserSelect: 'text' }
        }
      : { pointerEvents: 'none' };

  const pressRef = useRef<{ x: number; y: number; hadSelection: boolean } | null>(null);

  const handleFlip = (event?: MouseEvent<HTMLElement>) => {
    const selection = window.getSelection();
    const selectedHere = Boolean(
      event &&
      hasTextSelection() &&
      selection?.anchorNode &&
      event.currentTarget.contains(selection.anchorNode)
    );
    const press = pressRef.current;
    const dragged =
      event && press
        ? Math.hypot(event.clientX - press.x, event.clientY - press.y) > DRAG_SELECT_PX
        : false;

    // A drag that highlighted text on the card selects it; it does not flip the card.
    if (selectedHere && dragged) {
      return;
    }

    // A click while text on the card was highlighted only drops the highlight (the
    // browser may already have collapsed it by now); the next click flips the card.
    if (selectedHere || (event && press?.hadSelection)) {
      selection?.removeAllRanges();
      return;
    }

    setOwnFlipped(!flipped);
    onFlip?.(!flipped);
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleFlip();
    }
  };

  return (
    <Box
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={t('course.vocabIndexFlashcardsHint')}
      onClick={handleFlip}
      // Flipping back and forth fast is a double or triple click, which would select the
      // word or the whole face. A single press still starts a drag selection.
      onMouseDown={(event) => {
        const selection = window.getSelection();
        pressRef.current = {
          x: event.clientX,
          y: event.clientY,
          hadSelection: Boolean(
            hasTextSelection() &&
            selection?.anchorNode &&
            event.currentTarget.contains(selection.anchorNode)
          )
        };

        if (event.detail > 1) {
          event.preventDefault();
        }
      }}
      onKeyDown={handleCardKeyDown}
      sx={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        minHeight: FLASHCARD_MIN_HEIGHT,
        transformStyle: 'preserve-3d',
        cursor: 'pointer',
        // A tap or swipe flips or moves the card; a mouse can select the text of the face showing.
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        WebkitTapHighlightColor: 'transparent',
        // No focus ring on the card itself (the user's choice).
        '&:focus, &:focus-visible': { outline: 'none' }
      }}
    >
      <Paper
        elevation={0}
        sx={[
          elevatedSurfaceSx,
          faceSx,
          {
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            zIndex: flipped ? 0 : 1
          },
          faceSelectSx('front')
        ]}
      >
        <FlashcardFace
          item={item}
          locale={locale}
          side={front}
          type={type}
          grammar={grammar}
          readingOnMeaningFace={readingOnMeaningFace}
          isFront
        />
      </Paper>
      <Paper
        elevation={0}
        sx={[
          elevatedSurfaceSx,
          faceSx,
          {
            transform: flipped ? 'rotateY(0deg)' : 'rotateY(-180deg)',
            zIndex: flipped ? 1 : 0
          },
          faceSelectSx('back')
        ]}
      >
        <FlashcardFace
          item={item}
          locale={locale}
          side={back}
          type={type}
          grammar={grammar}
          readingOnMeaningFace={readingOnMeaningFace}
        />
      </Paper>
    </Box>
  );
}

/** Moving to another card: the old one slides out left as the new one slides in. */
const CARD_SLIDE = '750ms cubic-bezier(0.4, 0, 0.2, 1) both';

type ShownCard = {
  position: number;
  card: VocabFlashcard;
  front: FlashcardFront;
  flipped: boolean;
};

type FlashcardSizerProps = {
  deck: VocabFlashcard[];
  locale: Locale;
  front: FlashcardFront;
  readingOnMeaningFace?: boolean;
};

/**
 * Every face of every card in the session, stacked out of sight in the card's own grid
 * cell: the cell takes the height of the tallest face, so every card in the session is
 * that tall and the card no longer jumps in height from one card to the next. It is CSS
 * sizing, not a measurement, so it follows the screen width as it changes.
 */
const FlashcardSizer = memo(
  function FlashcardSizer({ deck, locale, front, readingOnMeaningFace }: FlashcardSizerProps) {
    const back: FlashcardFront = front === 'ja' ? 'meaning' : 'ja';

    return (
      <Box
        aria-hidden
        inert
        sx={{
          gridArea: '1 / 1',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr)',
          visibility: 'hidden',
          pointerEvents: 'none'
        }}
      >
        {deck.map((card, index) =>
          [front, back].map((side) => (
            <Box key={`${index}-${card.id}-${side}`} sx={{ ...faceSx, willChange: 'auto' }}>
              <FlashcardFace
                item={cardItem(card)}
                locale={locale}
                side={side}
                type={card.type}
                grammar={card.grammar}
                readingOnMeaningFace={readingOnMeaningFace}
                isFront={side === front}
              />
            </Box>
          ))
        )}
      </Box>
    );
  },
  // The collection page rebuilds its deck array on every render: compare the cards, not the array.
  (previous, next) =>
    previous.locale === next.locale &&
    previous.front === next.front &&
    previous.readingOnMeaningFace === next.readingOnMeaningFace &&
    previous.deck.length === next.deck.length &&
    previous.deck.every((card, index) => card.id === next.deck[index].id)
);

type FlashcardStageProps = {
  card: VocabFlashcard;
  /** Every card of the session: each card is as tall as the tallest of them. */
  deck?: VocabFlashcard[];
  /** Changes with every new card, so the card slides in and starts unflipped. */
  position: number;
  locale: Locale;
  front: FlashcardFront;
  flipped: boolean;
  onFlip: (flipped: boolean) => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  /** Custom collection being studied: the card menu can remove the card from it. */
  collectionId?: string;
  /** Set to show the swap-sides button in the card corner (shared by every card). */
  onFrontChange?: (front: FlashcardFront) => void;
  /** The page's own default face: Swap sides shows its check only while the front differs. */
  defaultFront?: FlashcardFront;
  /** Kanji review: the Japanese face has no furigana and the meaning face shows the reading. */
  readingOnMeaningFace?: boolean;
};

/** True when a key press belongs to a field or a focused control, not to the card. */
export function isOwnKeyTarget(target: EventTarget | null, key: string) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
    return true;
  }

  // Space and Enter press a focused button themselves.
  return (key === ' ' || key === 'Enter') && Boolean(target.closest('button, a, [role="button"]'));
}

/**
 * One flashcard as shown in a study session: flip on tap, a speaker in the bottom
 * right corner, swipe left or right on touch, and a short slide-in for each new card.
 */
export function FlashcardStage({
  card,
  deck,
  position,
  locale,
  front,
  flipped,
  onFlip,
  onSwipeLeft,
  onSwipeRight,
  collectionId,
  onFrontChange,
  defaultFront = DEFAULT_COLLECTION_FRONT,
  readingOnMeaningFace
}: FlashcardStageProps) {
  const { t } = useTranslation();
  const swipe = useSwipe({ onSwipeLeft, onSwipeRight });
  const item = cardItem(card);
  const speech = item.speech ?? item.kana;
  const showing = `${position}:${card.id}`;
  const [autoSpeak, setAutoSpeak] = usePersistentState(
    FLASHCARD_AUTO_SPEAK_KEY,
    false,
    sanitizeAutoSpeak
  );
  // The card that was showing stays a moment and slides out to the left while the
  // new card slides in. Kept from the last render, so it leaves on the face it showed.
  // Going back (undo lowers the position) runs the other way.
  const [lastShown, setLastShown] = useState<ShownCard>({ position, card, front, flipped });
  const [leaving, setLeaving] = useState<ShownCard | null>(null);
  const [backward, setBackward] = useState(false);
  if (lastShown.position !== position) {
    setLeaving(lastShown);
    setBackward(position < lastShown.position);
    setLastShown({ position, card, front, flipped });
  } else if (
    lastShown.card !== card ||
    lastShown.front !== front ||
    lastShown.flipped !== flipped
  ) {
    setLastShown({ position, card, front, flipped });
  }

  // The card showing on the reading face, until it flips away again.
  const spokenRef = useRef<string | null>(null);

  // Every flip to the face that teaches the reading reads it out: the Japanese face,
  // or on kanji review the meaning face (which shows the reading).
  const spokenFace: FlashcardFront = readingOnMeaningFace ? 'meaning' : 'ja';
  const flippedFace: FlashcardFront = front === 'ja' ? 'meaning' : 'ja';
  const onSpokenFace = flipped && flippedFace === spokenFace;

  useEffect(() => {
    if (!onSpokenFace) {
      spokenRef.current = null;
      return;
    }

    // Only on the flip itself: not again when the setting is turned on mid-card.
    if (spokenRef.current === showing) {
      return;
    }

    spokenRef.current = showing;

    if (autoSpeak) {
      speakJapanese(speech);
    }
  }, [onSpokenFace, showing, speech, autoSpeak]);

  // D reads the card aloud, like the speaker; C and G open ChatGPT and Google Translate, like their buttons.
  const askText = item.kanji ?? item.kana;
  // Words, phrases and grammar sentences have an authored meaning for ChatGPT to check the Japanese against.
  const askMeaning = MEANING_CHECK_TYPES.has(card.type) ? item.meaning[locale] : undefined;

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const key = event.key.toLowerCase();

      if (key !== 'd' && key !== 'c' && key !== 'g') {
        return;
      }

      if (
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.repeat ||
        event.isComposing ||
        event.defaultPrevented ||
        isOwnKeyTarget(event.target, event.key) ||
        hasOpenDialog()
      ) {
        return;
      }

      event.preventDefault();

      if (key === 'c') {
        openOutsideUrl(chatGptUrl(askText, locale, askMeaning));
        return;
      }

      if (key === 'g') {
        openOutsideUrl(googleTranslateUrl(askText, locale));
        return;
      }

      speakJapanese(speech);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [speech, askText, askMeaning, locale]);

  // The ⋯ button, a right-click and a long press all offer these.
  const menuOptions: StudyMenuOptions = {
    swapSides: onFrontChange && {
      on: front !== defaultFront,
      // The face that ticking it puts on the front, named in the label.
      face: defaultFront === 'meaning' ? 'ja' : 'meaning',
      toggle: () => onFrontChange(front === 'meaning' ? 'ja' : 'meaning')
    },
    autoSpeak: { on: autoSpeak, toggle: () => setAutoSpeak(!autoSpeak) },
    outsideOnCard: true
  };

  return (
    <SaveableCard
      cardId={card.id}
      menuOptions={menuOptions}
      cardType={card.type}
      askText={item.kanji ?? item.kana}
      collectionId={collectionId}
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: FLASHCARD_MAX_WIDTH,
        mx: 'auto',
        // The card and the sizer share one cell, so the card is as tall as the tallest card.
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        // The card's own window: the 3D flip, which bulges toward the viewer, stays
        // inside it. The margin keeps the shadow.
        overflow: 'clip',
        overflowClipMargin: '8px',
        // Moving to another card, the card itself stands still: it holds the white and
        // the shadow, and only the content slides through it, clipped at its edges.
        ...(leaving && {
          ...elevatedSurfaceSx,
          bgcolor: 'background.paper',
          overflowClipMargin: '0px',
          '& .MuiPaper-root': { boxShadow: 'none' }
        })
      }}
    >
      {deck && (
        <FlashcardSizer
          deck={deck}
          locale={locale}
          front={front}
          readingOnMeaningFace={readingOnMeaningFace}
        />
      )}
      {leaving && (
        <Box
          key={`leaving-${leaving.position}`}
          aria-hidden
          inert
          onAnimationEnd={() => setLeaving(null)}
          sx={{
            position: 'absolute',
            inset: 0,
            // Stretches its card to the full height, like the card showing.
            display: 'grid',
            perspective: 1600,
            pointerEvents: 'none',
            animation: `${backward ? 'flashcardOutRight' : 'flashcardOutLeft'} ${CARD_SLIDE}`,
            '@keyframes flashcardOutLeft': {
              from: { transform: 'none' },
              to: { transform: 'translateX(-100%)' }
            },
            '@keyframes flashcardOutRight': {
              from: { transform: 'none' },
              to: { transform: 'translateX(100%)' }
            },
            // Over at once, but still ends, so the card goes back to normal.
            '@media (prefers-reduced-motion: reduce)': { animationDuration: '1ms' }
          }}
        >
          <FlipCard
            item={cardItem(leaving.card)}
            locale={locale}
            front={leaving.front}
            type={leaving.card.type}
            grammar={leaving.card.grammar}
            flipped={leaving.flipped}
            readingOnMeaningFace={readingOnMeaningFace}
          />
        </Box>
      )}
      <Box
        key={position}
        onPointerDown={swipe.onPointerDown}
        onPointerUp={swipe.onPointerUp}
        onClickCapture={swipe.onClickCapture}
        sx={{
          ...swipe.style,
          position: 'relative',
          gridArea: '1 / 1',
          // Stretches the card to the height of the cell.
          display: 'grid',
          perspective: 1600,
          animation: `${backward ? 'flashcardInLeft' : 'flashcardInRight'} ${CARD_SLIDE}`,
          '@keyframes flashcardInRight': {
            from: { transform: 'translateX(100%)' },
            to: { transform: 'none' }
          },
          '@keyframes flashcardInLeft': {
            from: { transform: 'translateX(-100%)' },
            to: { transform: 'none' }
          },
          '@media (prefers-reduced-motion: reduce)': { animationDuration: '1ms' }
        }}
      >
        <FlipCard
          item={item}
          locale={locale}
          front={front}
          type={card.type}
          grammar={card.grammar}
          flipped={flipped}
          onFlip={onFlip}
          readingOnMeaningFace={readingOnMeaningFace}
        />
      </Box>
      {/* Above both faces, and outside the sliding content so they stand still with the
          card when it moves to another card; their own keys and clicks must not flip it. */}
      <Box
        onKeyDown={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
        sx={{
          position: 'absolute',
          bottom: 8,
          right: 8,
          zIndex: 2,
          display: 'flex',
          // A finger needs about 44px; a mouse is fine with the compact buttons.
          '@media (pointer: coarse)': {
            bottom: 4,
            right: 4,
            '& .MuiIconButton-root': { width: 44, height: 44, fontSize: '1.5rem' }
          }
        }}
      >
        <IconButton
          size="small"
          aria-label={t('flashcards.cardMenu')}
          aria-haspopup="menu"
          onClick={(event) => {
            // Same menu as a right-click or long press, under the button.
            event.stopPropagation();
            const rect = event.currentTarget.getBoundingClientRect();
            openStudyMenu({
              x: rect.left,
              y: rect.bottom,
              askText: item.kanji ?? item.kana,
              card: { id: card.id, type: card.type },
              collectionId,
              ...menuOptions
            });
          }}
        >
          <MoreHorizOutlined fontSize="inherit" />
        </IconButton>
        <CopyButton text={item.kanji ?? item.kana} />
        <Tooltip title={t('flashcards.contextGoogleTranslate')}>
          <IconButton
            size="small"
            aria-label={t('flashcards.contextGoogleTranslate')}
            onClick={(event) => {
              event.stopPropagation();
              openOutsideUrl(googleTranslateUrl(askText, locale));
            }}
          >
            <TranslateOutlined fontSize="inherit" />
          </IconButton>
        </Tooltip>
        <Tooltip title={t('flashcards.contextChatGpt')}>
          <IconButton
            size="small"
            aria-label={t('flashcards.contextChatGpt')}
            onClick={(event) => {
              event.stopPropagation();
              openOutsideUrl(chatGptUrl(askText, locale, askMeaning));
            }}
          >
            <AutoAwesomeOutlined fontSize="inherit" />
          </IconButton>
        </Tooltip>
        <SpeakButton text={speech} />
      </Box>
    </SaveableCard>
  );
}

export function VocabFlashcards({
  cards,
  locale,
  front,
  collectionId,
  onSwipeRight,
  loop = false,
  onFrontChange,
  asideExtra
}: VocabFlashcardsProps) {
  const { t } = useTranslation();
  const [session, setSession] = useState(() => startSession(cards));
  const [flipped, setFlipped] = useState(false);
  // A card removed from the collection mid-session drops out of the deck; the
  // session keeps its place instead of reshuffling.
  const present = new Set(cards.map((item) => item.id));
  const deck = session.deck.filter((item) => present.has(item.id));
  const index = session.deck.slice(0, session.index).filter((item) => present.has(item.id)).length;
  const finished = index >= deck.length;
  const card = deck[index];

  const handleNext = () => {
    setFlipped(false);
    setSession((previous) => {
      const at = card ? previous.deck.indexOf(card) : previous.index;

      return loop && index + 1 >= deck.length
        ? startSession(cards, previous.step + 1)
        : { ...previous, index: at + 1, step: previous.step + 1 };
    });
  };

  const handleRestart = () => {
    setFlipped(false);
    setSession((previous) => startSession(cards, previous.step + 1));
  };

  // Space flips, the right arrow goes to the next card.
  useEffect(() => {
    if (finished) {
      return;
    }

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (isOwnKeyTarget(event.target, event.key)) {
        return;
      }

      if (event.key === ' ') {
        event.preventDefault();
        setFlipped((previous) => !previous);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const aside = !finished && (
    <>
      <FlashcardAsideSection>
        <DeckProgress current={index + 1} total={deck.length} />
      </FlashcardAsideSection>
      {asideExtra}
      <FlashcardAsideSection title={t('flashcards.studyShortcuts')}>
        <KeyboardShortcutList
          shortcuts={[
            { keys: t('flashcards.shortcutSpace'), label: t('flashcards.shortcutFlip') },
            { keys: '→', label: t('flashcards.shortcutNext') },
            { keys: 'D', label: t('flashcards.shortcutSpeak') },
            { keys: 'C', label: t('flashcards.contextChatGpt') },
            { keys: 'G', label: t('flashcards.contextGoogleTranslate') }
          ]}
        />
      </FlashcardAsideSection>
    </>
  );

  return (
    <FlashcardStudyLayout aside={aside}>
      <Stack
        spacing={2}
        useFlexGap
        sx={{
          width: '100%',
          alignItems: 'center'
        }}
      >
        {finished && (
          <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center' }}>
            {t('course.vocabIndexFlashcardsDone', { count: deck.length })}
          </Typography>
        )}
        {/* From lg the progress sits in the side panel. */}
        {!finished && (
          <Box
            sx={{ width: '100%', display: { xs: 'flex', lg: 'none' }, justifyContent: 'center' }}
          >
            <DeckProgress current={index + 1} total={deck.length} />
          </Box>
        )}

        {finished && (
          <Button
            variant="contained"
            onClick={handleRestart}
            sx={{ width: 'auto', px: 2.5, alignSelf: 'center' }}
          >
            {t('course.retry')}
          </Button>
        )}

        {!finished && card && (
          <>
            <FlashcardStage
              card={card}
              deck={deck}
              position={session.step}
              locale={locale}
              front={front}
              flipped={flipped}
              onFlip={setFlipped}
              onSwipeLeft={handleNext}
              onSwipeRight={onSwipeRight && (() => onSwipeRight(card))}
              collectionId={collectionId}
              onFrontChange={onFrontChange}
            />
            <Stack
              spacing={1}
              sx={{
                // 32px above, with the 16px gap.
                '&&': { mt: 2 },
                alignItems: 'center',
                width: '100%',
                maxWidth: FLASHCARD_MAX_WIDTH
              }}
            >
              <Button
                variant="contained"
                onClick={handleNext}
                fullWidth
                aria-keyshortcuts="ArrowRight"
                sx={{
                  px: 2.5,
                  minHeight: 48,
                  textTransform: 'none',
                  fontWeight: 600
                }}
              >
                {t('course.vocabIndexFlashcardsNext')}
              </Button>
            </Stack>
          </>
        )}
      </Stack>
    </FlashcardStudyLayout>
  );
}
