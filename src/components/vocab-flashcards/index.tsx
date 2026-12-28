'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import type { FlashcardButtonRowPosition } from '@/constants/flashcards/layout.ts';
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode
} from 'react';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import TranslateOutlined from '@mui/icons-material/TranslateOutlined';
import TuneOutlined from '@mui/icons-material/TuneOutlined';
import { Box, IconButton, Paper, Stack, Tooltip, Typography } from '@mui/material';
import {
  DEFAULT_COLLECTION_FRONT,
  FLASHCARD_AUTO_SPEAK_KEY,
  isKanjiWordCardId,
  sanitizeAutoSpeak,
  type FlashcardCardType
} from '@/constants/flashcards/collections.ts';
import {
  flashcardSpeech,
  type FlashcardItem,
  type FlashcardLesson,
  type GrammarFlashcardData
} from '@/constants/flashcards/catalog.ts';
import { FuriganaText } from '@/components/furigana-text';
import { GrammarDetailsDialog } from '@/components/grammar-details-dialog';
import { hasOpenDialog } from '@/features/flashcards/card-menu.tsx';
import {
  openChatGpt,
  type AskContext,
  googleTranslateUrl,
  openOutsideUrl
} from '@/features/flashcards/study-menu.ts';
import { CopyButton } from '@/components/copy-button';
import {
  FlashcardSettingsDialog,
  useFlashcardLayout
} from '@/components/flashcard-settings-dialog';
import { AppLink } from '@/components/app-link';
import { RadicalInfoLines } from '@/components/radical-info-lines';
import { SpeakButton } from '@/components/speak-button';
import { VocabHeadword } from '@/components/vocab-headword';
import { useTranslation } from '@/i18n/use-translation.ts';
import { FLASHCARD_MAX_WIDTH, FLASHCARD_MIN_HEIGHT } from '@/theme/flashcard.ts';
import {
  useKanjiListHasHanViet,
  useSingleKanjiHanViet,
  WordKanjiGlossList
} from '@/components/kanji-gloss';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { FONT_FAMILY_JP, preloadFontsFor } from '@/theme/fonts.ts';
import { shownJapanese } from '@/utils/japanese-display.ts';
import { cardVoice } from '@/constants/voicevox.ts';
import { speakJapanese } from '@/utils/speech.ts';
import {
  formatExampleMeaning,
  getRadicalByNumber,
  isSingleKanjiWord
} from '@/constants/kanji/index.ts';
import { withoutAnswer } from '@/utils/hidden-answer';
import { sourceWordOf, withoutSourceWord } from '@/utils/loanword-meaning';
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
  transition: `transform ${FLIP_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
  // The card text is large, so its furigana is smaller than the site-wide 0.85em.
  '& rt': { fontSize: '0.65em' }
} as const;

export type VocabFlashcard = {
  id: string;
  type: FlashcardCardType;
  item: FlashcardItem;
  /** Set on a grammar card: its pattern. */
  grammar?: GrammarFlashcardData;
  /** Set on a course vocab or phrase card: its lesson, shown in the bottom-left corner. */
  lesson?: FlashcardLesson;
};

/** The word, or for a grammar card its fixed example sentence. */
function cardItem(card: VocabFlashcard): FlashcardItem {
  return card.item;
}

/** Card types whose meaning is a translation of the Japanese (not a kana romaji or a kanji gloss). */
const MEANING_CHECK_TYPES = new Set<FlashcardCardType>([
  'vocab',
  'phrase',
  'grammar',
  'kanji',
  'radical'
]);

/** Words, phrases and kana: 36px, 44px from md. */
const FLASHCARD_JA_FONT_SIZE = {
  xs: '2.25rem',
  md: '2.75rem'
};
/** A grammar card's sentence: 24px, 32px from md (a whole sentence, so smaller than a word). */
const FLASHCARD_SENTENCE_FONT_SIZE = {
  xs: '1.5rem',
  md: '2rem'
};
/** The meaning face of every card: 22px, 28px from md. */
const FLASHCARD_MEANING_FONT_SIZE = {
  xs: '1.375rem',
  md: '1.75rem'
};
/** A radical is one small glyph (亻, 氵): drawn bigger so its strokes are easy to read. */
const FLASHCARD_RADICAL_FONT_SIZE = {
  xs: '4rem',
  md: '5rem'
};
/** The words of Kanji N5 and N4 (`kanji:word:` cards): 36px, 48px from md. */
const FLASHCARD_KANJI_WORD_FONT_SIZE = {
  xs: '2.25rem',
  md: '3rem'
};
/** A lone kanji: 48px, 72px from md. */
const FLASHCARD_KANJI_FONT_SIZE = {
  xs: '3rem',
  md: '4.5rem'
};
/** The lines of a radical's meaning face: 18px, 20px from md (the radical list keeps 16px). */
const FLASHCARD_RADICAL_INFO_FONT_SIZE = {
  xs: '1.125rem',
  md: '1.25rem'
};

const JAPANESE_FONT_SIZES: Partial<Record<FlashcardCardType, typeof FLASHCARD_JA_FONT_SIZE>> = {
  radical: FLASHCARD_RADICAL_FONT_SIZE,
  kanji: FLASHCARD_KANJI_FONT_SIZE
};

function japaneseFaceSx(type?: FlashcardCardType, kanjiWord = false) {
  return {
    width: '100%',
    minWidth: 0,
    textAlign: 'center' as const,
    fontSize: kanjiWord
      ? FLASHCARD_KANJI_WORD_FONT_SIZE
      : ((type && JAPANESE_FONT_SIZES[type]) ?? FLASHCARD_JA_FONT_SIZE),
    lineHeight: 1.35
  };
}

type FlashcardFaceProps = {
  item: FlashcardItem;

  side: FlashcardFront;
  type: FlashcardCardType;
  /** Set on a grammar card: its pattern goes under the Japanese sentence. */
  grammar?: GrammarFlashcardData;
  /** Kanji review: the Japanese face has no furigana and the meaning face shows the reading. */
  readingOnMeaningFace?: boolean;
  /** The face shown first: only there does a grammar meaning keep its nuance note. */
  isFront?: boolean;
  /** A kanji example word: drawn at the kanji word size, near the kanji it comes from. */
  kanjiWord?: boolean;
  /** The VI meaning starts with a `[Hán-Việt]` (a kanji card, a word that is one kanji). */
  hanVietPrefixed?: boolean;
};

function FlashcardFace({
  item,

  side,
  type,
  grammar,
  readingOnMeaningFace,
  kanjiWord = false,
  hanVietPrefixed = false,
  isFront = false
}: FlashcardFaceProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();

  if (side === 'ja' && grammar) {
    // The sentence alone: the grammar point opens from the details button by the speaker (or I).
    return (
      <Typography
        component="p"
        lang="ja"
        sx={{
          width: '100%',
          minWidth: 0,
          fontFamily: FONT_FAMILY_JP,
          fontSize: FLASHCARD_SENTENCE_FONT_SIZE,
          // As bold as a word card's Japanese face.
          fontWeight: 600,
          lineHeight: 1.6,
          textAlign: 'center'
        }}
      >
        <FuriganaText text={item.kana} ruby={item.ruby} />
      </Typography>
    );
  }

  if (side === 'ja') {
    const headword = (
      <VocabHeadword
        item={item}
        variant="h5"
        sx={japaneseFaceSx(type, kanjiWord)}
        hideFurigana={readingOnMeaningFace}
      />
    );
    // A glyph two radicals share (阝) says which one the card asks, on the front face only.
    const glyphNote =
      isFront && item.radicalNumber
        ? getRadicalByNumber(item.radicalNumber, locale)?.variantNotes?.[item.kana]
        : undefined;

    if (glyphNote) {
      return (
        <Stack
          spacing={1}
          sx={{
            width: '100%',
            minWidth: 0,
            alignItems: 'center'
          }}
        >
          {headword}
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              textAlign: 'center',
              fontSize: {
                xs: '1.125rem',
                md: '1.25rem'
              }
            }}
          >
            ({glyphNote})
          </Typography>
        </Stack>
      );
    }

    return headword;
  }

  // A grammar sentence may end in a note on its nuance, "(...)". It helps recall the Japanese, so it shows
  // only when the meaning is the front face, on its own quieter line; as the answer the sentence stands alone.
  const noteMatch = grammar ? /^(.*\S)\s+\(([^()]+)\)$/.exec(item.meaning) : null;
  // As the front face, a loanword's meaning hides its English source word, which would give the
  // katakana away; as the answer it shows in full.
  // Likewise the word itself, when an example in its meaning uses it, shows as ～.
  // A kanji card's front meaning drops its Hán-Việt, which the Japanese face shows instead.
  const meaningText = isFront
    ? withoutHanViet(
        grammar
          ? item.meaning
          : withoutAnswer(item.kana, item.kanji, withoutSourceWord(item.kana, item.meaning)),
        hanVietPrefixed
      )
    : item.meaning;
  const showNote = Boolean(noteMatch) && isFront;
  const sentence = (
    <Typography
      variant="h5"
      component="p"
      // Only the meaning shrinks to fit; a nuance note or reading line keeps its size.
      data-fit-text
      sx={{
        width: '100%',
        minWidth: 0,
        fontWeight: 600,
        textAlign: 'center',
        fontSize: FLASHCARD_MEANING_FONT_SIZE
      }}
    >
      {noteMatch ? noteMatch[1] : meaningText}
    </Typography>
  );
  const meaning = showNote ? (
    <Stack
      spacing={1}
      sx={{
        width: '100%',
        minWidth: 0,
        alignItems: 'center'
      }}
    >
      {sentence}
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{
          textAlign: 'center',
          fontSize: {
            xs: '1.125rem',
            md: '1.25rem'
          }
        }}
      >
        ({noteMatch?.[2]})
      </Typography>
    </Stack>
  ) : (
    sentence
  );

  // A radical shows the same lines as its radical card (Hán-Việt, meaning, sense as a part,
  // variants), left-aligned at the card's size; a variant first names the radical it is a form of.
  const radical = item.radicalNumber ? getRadicalByNumber(item.radicalNumber, locale) : undefined;
  if (radical) {
    // As the question (meaning in front) the lines must not show the glyph asked for: the
    // radical's own card hides every form of it, a variant card only its own glyph.
    const ownGlyphs = item.variantOf ? [item.kana] : [radical.char, ...(radical.variants ?? [])];
    const hiddenGlyphs = isFront ? ownGlyphs : undefined;

    return (
      <Stack
        spacing={1}
        data-fit-text
        sx={{
          width: '100%',
          minWidth: 0,
          textAlign: 'left',
          '& .MuiTypography-root': { fontSize: FLASHCARD_RADICAL_INFO_FONT_SIZE }
        }}
      >
        {item.variantOf && (
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.radicalVariantOf', { char: item.variantOf })}
          </Typography>
        )}
        <RadicalInfoLines
          radical={radical}
          variants={isFront && !item.variantOf ? 'none' : 'all'}
          shownGlyph={item.kana}
          hiddenGlyphs={hiddenGlyphs}
        />
      </Stack>
    );
  }

  // The reading sits above the meaning, so the learner can check how the kanji is read.
  // Kanji review: above the meaning, the word again with its reading as furigana, so the learner
  // checks the reading against the kanji (per the user's choice). A lone kanji card has no ruby of
  // its own, so its reading goes over the glyph.
  if (readingOnMeaningFace && item.kana) {
    const ruby =
      item.ruby ??
      (item.kanji && [...item.kanji].length === 1
        ? [
            {
              base: item.kanji,
              reading: item.kana
            }
          ]
        : undefined);

    return (
      <Stack
        spacing={1}
        sx={{
          width: '100%',
          minWidth: 0,
          alignItems: 'center'
        }}
      >
        <Typography
          component="p"
          lang="ja"
          sx={{
            fontFamily: FONT_FAMILY_JP,
            fontSize: '1.5rem',
            fontWeight: 600,
            textAlign: 'center'
          }}
        >
          <FuriganaText text={item.kanji ?? item.kana} ruby={ruby} />
        </Typography>
        {meaning}
      </Stack>
    );
  }

  return meaning;
}

/** No readable text shrinks below 1rem. */
const MIN_TEXT_PX = 16;

/** The smallest text size in the box, furigana (`rt`) aside, which is meant to be small. */
function smallestTextPx(box: HTMLElement) {
  let smallest = Infinity;
  for (const element of [box, ...box.querySelectorAll<HTMLElement>('*')]) {
    if (element.closest('rt')) {
      continue;
    }
    const hasText = [...element.childNodes].some(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
    );
    if (hasText) {
      smallest = Math.min(smallest, parseFloat(getComputedStyle(element).fontSize));
    }
  }
  return Number.isFinite(smallest) ? smallest : MIN_TEXT_PX;
}

type FitToCardProps = {
  /** Changes whenever the face shows something else, so it is fitted again. */
  fitKey: string;
  children: ReactNode;
};

/**
 * A face keeps its full text size while it fits the card's height, and only when it
 * would be taller is it zoomed down just enough to fit (`zoom`, so the text wraps to the
 * room it gains), never with text under 1rem. If it still does not fit, the card grows.
 * Fitted before paint and again when the card's width changes.
 */
function FitToCard({ fitKey, children }: FitToCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    const face = box?.parentElement;
    const card = face?.parentElement;
    if (!box || !face || !card) {
      return;
    }

    // The part that shrinks: the sentence where the face marks one (its chip or note keeps
    // its size), else the whole face.
    const target = box.querySelector<HTMLElement>('[data-fit-text]') ?? box;

    const fit = () => {
      target.style.zoom = '1';
      const faceStyle = getComputedStyle(face);
      const room =
        parseFloat(getComputedStyle(card).minHeight) -
        parseFloat(faceStyle.paddingTop) -
        parseFloat(faceStyle.paddingBottom);
      let height = box.getBoundingClientRect().height;
      if (!(room > 0) || height <= room) {
        return;
      }

      const floor = Math.min(1, MIN_TEXT_PX / smallestTextPx(target));
      let zoom = 1;
      // Rewrapped text gets about zoom² as tall, so step by the square root of the room
      // the shrinking part has (the rest keeps its height); a few rounds settle it.
      for (let round = 0; round < 6 && height > room && zoom > floor; round += 1) {
        const own = target.getBoundingClientRect().height;
        const ownRoom = room - (height - own);
        zoom = ownRoom > 0 ? Math.max(floor, zoom * Math.sqrt(ownRoom / own) * 0.98) : floor;
        target.style.zoom = String(zoom);
        height = box.getBoundingClientRect().height;
      }
    };

    fit();
    let width = card.getBoundingClientRect().width;
    const observer = new ResizeObserver(() => {
      // Only a new width changes how the text wraps; a height change is this fit's own doing.
      const next = card.getBoundingClientRect().width;
      if (next !== width) {
        width = next;
        fit();
      }
    });
    observer.observe(card);
    return () => observer.disconnect();
  }, [fitKey]);

  return (
    <Box
      ref={ref}
      sx={{
        width: '100%',
        minWidth: 0
      }}
    >
      {children}
    </Box>
  );
}

type FlipCardProps = {
  item: FlashcardItem;

  front: FlashcardFront;
  type: FlashcardCardType;
  /** Set on a grammar card. */
  grammar?: GrammarFlashcardData;
  /** Set to control the side from outside (keyboard shortcuts). */
  flipped?: boolean;
  onFlip?: (flipped: boolean) => void;
  readingOnMeaningFace?: boolean;
  /** A kanji example word: drawn at the kanji word size, near the kanji it comes from. */
  kanjiWord?: boolean;
};

export function FlipCard({
  item: rawItem,

  front,
  type,
  grammar,
  readingOnMeaningFace,
  kanjiWord,
  flipped: controlledFlipped,
  onFlip
}: FlipCardProps) {
  const { t } = useTranslation();
  // A course word that is one kanji (店) shows its Hán-Việt with the VI meaning, `[Điếm] cửa hàng`,
  // instead of a kanji list (per the user's choice); a kanji example word of one kanji has it in its data.
  const singleHanViet = useSingleKanjiHanViet()(
    type === 'vocab' && !kanjiWord ? rawItem.kanji : undefined
  );
  const item = singleHanViet
    ? {
        ...rawItem,
        meaning: formatExampleMeaning(rawItem.meaning, singleHanViet)
      }
    : rawItem;
  const hanVietPrefixed = type === 'kanji' || Boolean(kanjiWord) || Boolean(singleHanViet);
  const [ownFlipped, setOwnFlipped] = useState(false);
  const flipped = controlledFlipped ?? ownFlipped;
  const back: FlashcardFront = front === 'ja' ? 'meaning' : 'ja';
  // A word with kanji lists them on its answer face, for its Hán-Việt and kanji meaning; so does a
  // phrase that is one word (定食, 別々に). A word that is one kanji (店, 七), whose meaning starts with
  // its [Hán-Việt], a set expression (ご注文は？) and a lone kanji card do not (per the user's choice).
  const oneWordPhrase =
    type === 'phrase' &&
    item.partOfSpeech !== undefined &&
    item.partOfSpeech !== 'expression' &&
    item.partOfSpeech !== 'interjection';
  const glossWord =
    (type === 'vocab' || oneWordPhrase) && item.kanji && !isSingleKanjiWord(item.kanji)
      ? item.kanji
      : undefined;
  // With the meaning in front, a kanji card's Hán-Việt moves to the Japanese face (under the word,
  // above its kanji list), where it no longer hints at the answer.
  // Where the word's kanji list shows (review pages), it already gives each kanji's Hán-Việt,
  // unless one of its kanji has no Hán-Việt there: then the word's line stays.
  const hasKanjiList = useKanjiListHasHanViet(glossWord);
  const movedHanViet =
    front === 'meaning' && !hasKanjiList ? hanVietOf(item.meaning, hanVietPrefixed) : undefined;
  // Likewise a loanword's English source word, hidden on the meaning front, shows under the word.
  const movedSourceWord =
    front === 'meaning' && !grammar ? sourceWordOf(item.kana, item.meaning) : undefined;
  const movedLine = movedHanViet ? `[${movedHanViet}]` : movedSourceWord;
  const backFace = (
    <FlashcardFace
      item={item}
      side={back}
      type={type}
      grammar={grammar}
      readingOnMeaningFace={readingOnMeaningFace}
      kanjiWord={kanjiWord}
      hanVietPrefixed={hanVietPrefixed}
    />
  );
  // Anything that changes what a face shows, so it fits its text again.
  const fitKey = [type, item.kanji, item.kana, item.meaning, readingOnMeaningFace].join('|');

  // The face showing takes the mouse so its text can be selected; the hidden one stays out of the way.
  const shownFace = flipped ? 'back' : 'front';
  const faceSelectSx = (face: 'front' | 'back') =>
    shownFace === face
      ? {
          pointerEvents: 'auto',
          cursor: 'text',
          // Touch keeps the long press for the card menu.
          '@media (pointer: fine)': {
            userSelect: 'text',
            WebkitUserSelect: 'text'
          }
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
        <FitToCard fitKey={`${fitKey}|${front}|front`}>
          <FlashcardFace
            item={item}
            side={front}
            type={type}
            grammar={grammar}
            readingOnMeaningFace={readingOnMeaningFace}
            kanjiWord={kanjiWord}
            hanVietPrefixed={hanVietPrefixed}
            isFront
          />
        </FitToCard>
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
        <FitToCard fitKey={`${fitKey}|${back}|back`}>
          {!glossWord && !movedLine && backFace}
          {(glossWord || movedLine) && (
            // The answer face only: on the question face the kanji (or their Hán-Việt) would give it away.
            <Box
              sx={{
                width: '100%',
                minWidth: 0
              }}
            >
              {/* The Japanese face shrinks its word to fit, never the kanji list (the meaning face marks its own). */}
              <Box
                data-fit-text={back === 'ja' ? '' : undefined}
                sx={{
                  width: '100%',
                  minWidth: 0
                }}
              >
                {backFace}
              </Box>
              {movedLine && (
                <Typography
                  component="p"
                  color="text.secondary"
                  sx={{
                    mt: 1,
                    textAlign: 'center',
                    fontWeight: 600,
                    fontSize: {
                      xs: '1.125rem',
                      md: '1.25rem'
                    }
                  }}
                >
                  {movedLine}
                </Typography>
              )}
              {glossWord && <WordKanjiGlossList word={glossWord} flashcard />}
            </Box>
          )}
        </FitToCard>
      </Paper>
    </Box>
  );
}

const HAN_VIET_PREFIX = /^\[([^\]]+)\]\s+(?=\S)/;

/** `[Nhất nguyệt] tháng Một` -> `tháng Một` when the meaning carries a Hán-Việt prefix. */
function withoutHanViet(meaning: string, prefixed: boolean): string {
  return prefixed ? meaning.replace(HAN_VIET_PREFIX, '') : meaning;
}

/** `[Nhất nguyệt] tháng Một` -> `Nhất nguyệt` when the meaning carries a Hán-Việt prefix. */
function hanVietOf(meaning: string, prefixed: boolean): string | undefined {
  return prefixed ? HAN_VIET_PREFIX.exec(meaning)?.[1] : undefined;
}

/** Moving to another card: the old one slides out left as the new one slides in. */
const CARD_SLIDE = '750ms cubic-bezier(0.4, 0, 0.2, 1) both';

/** Plain CSS offsets (and a centering transform), spread into an `sx` object. */
type Placement = Record<string, string | number>;

/** The card's button row at each position the learner can pick, for a mouse and for a finger. */
const BUTTON_ROW_PLACEMENT: Record<
  FlashcardButtonRowPosition,
  { fine: Placement; coarse: Placement }
> = {
  left: {
    fine: { left: 8 },
    coarse: { left: 4 }
  },
  center: {
    fine: {
      left: '50%',
      transform: 'translateX(-50%)'
    },
    coarse: {}
  },
  right: {
    fine: { right: 8 },
    coarse: { right: 4 }
  }
};

/**
 * The lesson label takes the corner the button row leaves free: bottom-left by
 * default, bottom-right when the row is on the left, top-left when it is centered.
 */
const LESSON_LABEL_PLACEMENT: Record<FlashcardButtonRowPosition, Placement> = {
  left: {
    right: 16,
    bottom: 11
  },
  center: {
    left: 16,
    top: 11
  },
  right: {
    left: 16,
    bottom: 11
  }
};

type ShownCard = {
  position: number;
  card: VocabFlashcard;
  front: FlashcardFront;
  flipped: boolean;
};

type FlashcardStageProps = {
  card: VocabFlashcard;
  /** Changes with every new card, so the card slides in and starts unflipped. */
  position: number;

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
  /** Collection page: a built-in collection is one lesson, so its cards leave out their lesson label. */
  browseOnly?: boolean;
  /** The next cards: their font subsets load ahead, so a rare glyph does not jump in. */
  upcoming?: VocabFlashcard[];
};

/** Everything a card's faces can show, for preloading its font subsets. */
function cardFaceText(card: VocabFlashcard) {
  const item = cardItem(card);
  const variants = item.radicalNumber
    ? getRadicalByNumber(item.radicalNumber, 'vi')?.variants
    : undefined;
  return [item.kanji, item.kana, item.meaning, item.variantOf, ...(variants ?? [])].join('');
}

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
  position,

  front,
  flipped,
  onFlip,
  onSwipeLeft,
  onSwipeRight,
  collectionId,
  onFrontChange,
  defaultFront = DEFAULT_COLLECTION_FRONT,
  readingOnMeaningFace: readingOnMeaningPage,
  browseOnly = false,
  upcoming
}: FlashcardStageProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const preloadText = [card, ...(upcoming ?? [])].map((next) => cardFaceText(next)).join('');

  useEffect(() => {
    preloadFontsFor(preloadText);
  }, [preloadText]);
  // Kanji review shows the reading on the meaning face, but only while the Japanese is the front:
  // with the meaning in front the reading would give the answer away, so it goes back on the word.
  const readingOnMeaningFace = readingOnMeaningPage && front !== 'meaning';
  const swipe = useSwipe({
    onSwipeLeft,
    onSwipeRight
  });
  const item = cardItem(card);
  const speech = flashcardSpeech(card);
  const voice = cardVoice(card);
  const showing = `${position}:${card.id}`;
  const [autoSpeak, setAutoSpeak] = usePersistentState(
    FLASHCARD_AUTO_SPEAK_KEY,
    false,
    sanitizeAutoSpeak
  );
  // The card that was showing stays a moment and slides out to the left while the
  // new card slides in. Kept from the last render, so it leaves on the face it showed.
  // Going back (undo lowers the position) runs the other way.
  const [lastShown, setLastShown] = useState<ShownCard>({
    position,
    card,
    front,
    flipped
  });
  const [leaving, setLeaving] = useState<ShownCard | null>(null);
  const [backward, setBackward] = useState(false);
  if (lastShown.position !== position) {
    setLeaving(lastShown);
    setBackward(position < lastShown.position);
    setLastShown({
      position,
      card,
      front,
      flipped
    });
  } else if (
    lastShown.card !== card ||
    lastShown.front !== front ||
    lastShown.flipped !== flipped
  ) {
    setLastShown({
      position,
      card,
      front,
      flipped
    });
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

    if (autoSpeak && speech !== null) {
      speakJapanese(speech, voice);
    }
  }, [onSpokenFace, showing, speech, voice, autoSpeak]);

  // D reads the card aloud, like the speaker; C and G open ChatGPT and Google Translate, like their buttons.
  const askText = item.kanji ?? item.kana;
  // The card's meaning (and a kanji's components) for ChatGPT to compare with what it knows; kana have none.
  const askMeaning = MEANING_CHECK_TYPES.has(card.type) ? item.meaning : undefined;
  const askParts = item.askParts;
  const askContext = useMemo<AskContext>(
    () => ({
      meaning: askMeaning,
      parts: askParts,
      onyomi: item.askOnyomi,
      kunyomi: item.askKunyomi
    }),
    [askMeaning, askParts, item.askOnyomi, item.askKunyomi]
  );
  // A grammar card's whole grammar point, from the details button by the speaker or the I key.
  const grammar = card.grammar;
  const [grammarOpen, setGrammarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [layout] = useFlashcardLayout();

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const key = event.key.toLowerCase();

      if (key !== 'd' && key !== 'c' && key !== 'g' && !(key === 'i' && grammar)) {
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
        openChatGpt(askText, {
          type: card.type,
          context: askContext,
          locale
        });
        return;
      }

      if (key === 'g') {
        openOutsideUrl(googleTranslateUrl(askText, locale));
        return;
      }

      if (key === 'i') {
        setGrammarOpen(true);
        return;
      }

      if (speech !== null) {
        speakJapanese(speech, voice);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [speech, voice, askText, askContext, grammar, card.type, locale]);

  // The settings button's modal holds the card settings.
  const swapSides = onFrontChange && {
    on: front !== defaultFront,
    // The face that turning it on puts on the front, named in the label.
    face: defaultFront === 'meaning' ? ('ja' as const) : ('meaning' as const),
    toggle: () => onFrontChange(front === 'meaning' ? 'ja' : 'meaning')
  };
  const buttonRow = layout.buttonRow;

  return (
    // No card menu on a flashcard (no ⋯, right-click or long-press menu): its buttons
    // and the settings modal cover it. Selected text still opens the page's selection menu.
    <Box
      sx={{
        WebkitTouchCallout: 'none',
        touchAction: 'manipulation',
        position: 'relative',
        width: '100%',
        maxWidth: FLASHCARD_MAX_WIDTH,
        mx: 'auto',
        // One cell for the card, so it stretches to the full height like the leaving copy.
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
            front={leaving.front}
            type={leaving.card.type}
            grammar={leaving.card.grammar}
            flipped={leaving.flipped}
            readingOnMeaningFace={readingOnMeaningFace}
            kanjiWord={isKanjiWordCardId(leaving.card.id)}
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
          front={front}
          type={card.type}
          grammar={card.grammar}
          flipped={flipped}
          onFlip={onFlip}
          readingOnMeaningFace={readingOnMeaningFace}
          kanjiWord={isKanjiWordCardId(card.id)}
        />
        {/* Where the word is taught (N5 / Bài 14), across from the buttons; slides with the
            card. A link to that lesson in a new tab; its clicks must not flip the card. */}
        {/* Not on a built-in collection page, which already is one lesson (it passes no
            collectionId); a review page or a custom collection mixes lessons. */}
        {card.lesson && !(browseOnly && !collectionId) && layout.showLessonLabel && (
          <Typography
            component={AppLink}
            to={card.lesson.path}
            target="_blank"
            rel="noopener"
            onClick={(event) => event.stopPropagation()}
            onPointerDown={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
            sx={{
              position: 'absolute',
              ...LESSON_LABEL_PLACEMENT[buttonRow],
              zIndex: 2,
              // 14px, below the site's 16px floor: a small caption, per the user's choice.
              fontSize: '0.875rem',
              color: 'text.secondary',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              '@media (hover: hover)': { '&:hover': { color: 'primary.main' } }
            }}
          >
            {card.lesson.level.toUpperCase()} /{' '}
            {t('course.lessonLabel', { number: card.lesson.number })}
          </Typography>
        )}
      </Box>
      {/* Above both faces, and outside the sliding content so they stand still with the
          card when it moves to another card; their own keys and clicks must not flip it. */}
      <Box
        onKeyDown={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
        sx={{
          position: 'absolute',
          bottom: 8,
          zIndex: 2,
          display: 'flex',
          flexDirection: layout.reverseButtonRow ? 'row-reverse' : 'row',
          // The learner picks the side (settings modal): left, centered, or right (the default).
          ...BUTTON_ROW_PLACEMENT[buttonRow].fine,
          // A finger needs about 44px. `any-pointer` also catches a touch screen on a laptop
          // or desktop with a mouse or trackpad too (its main pointer reports `fine`).
          '@media (any-pointer: coarse)': {
            bottom: 4,
            ...BUTTON_ROW_PLACEMENT[buttonRow].coarse,
            '& .MuiIconButton-root': {
              width: 44,
              height: 44,
              fontSize: '1.5rem'
            }
          }
        }}
      >
        <Tooltip title={t('flashcards.cardSettings')}>
          <IconButton
            size="small"
            aria-label={t('flashcards.cardSettings')}
            aria-haspopup="dialog"
            onClick={(event) => {
              event.stopPropagation();
              setSettingsOpen(true);
            }}
          >
            <TuneOutlined fontSize="inherit" />
          </IconButton>
        </Tooltip>
        <CopyButton text={shownJapanese(item.kanji ?? item.kana)} />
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
        <Tooltip title={t('flashcards.chatGptHint')}>
          <IconButton
            size="small"
            aria-label={t('flashcards.contextChatGpt')}
            onClick={(event) => {
              event.stopPropagation();
              openChatGpt(askText, {
                type: card.type,
                context: askContext,
                locale
              });
            }}
          >
            <AutoAwesomeOutlined fontSize="inherit" />
          </IconButton>
        </Tooltip>
        {grammar && (
          <Tooltip title={t('flashcards.grammarDetailsButton')}>
            <IconButton
              size="small"
              aria-label={t('flashcards.grammarDetailsButton')}
              aria-haspopup="dialog"
              onClick={(event) => {
                event.stopPropagation();
                setGrammarOpen(true);
              }}
            >
              <InfoOutlined fontSize="inherit" />
            </IconButton>
          </Tooltip>
        )}
        {/* A radical has no sound; a kanji that is no word on its own keeps the button, off. */}
        {card.type !== 'radical' && (
          <SpeakButton text={speech ?? ''} voice={voice} disabled={speech === null} />
        )}
      </Box>
      <FlashcardSettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        swapSides={swapSides}
        autoSpeak={{
          on: autoSpeak,
          toggle: () => setAutoSpeak(!autoSpeak)
        }}
      />
      {grammar && (
        <GrammarDetailsDialog
          grammar={grammar}
          open={grammarOpen}
          onClose={() => setGrammarOpen(false)}
        />
      )}
    </Box>
  );
}
