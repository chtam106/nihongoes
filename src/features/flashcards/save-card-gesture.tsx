'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode
} from 'react';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import type { ResolvableFlashcard } from '@/constants/flashcards/catalog.ts';
import type { DefaultCollection, FlashcardCardType } from '@/constants/flashcards/collections.ts';
import { FlashcardDefaultsProvider } from '@/features/flashcards/flashcard-defaults.tsx';
import { SaveToCollectionDialog } from '@/features/flashcards/save-to-collection-dialog.tsx';
import {
  askDataAttributes,
  cardAsk,
  type AskContext,
  openStudyMenu,
  type StudyMenuRequest
} from '@/features/flashcards/study-menu.ts';

/** Flashcard-only menu items (Swap sides, Read aloud on flip), offered by every way of opening the menu. */
export type StudyMenuOptions = Pick<
  StudyMenuRequest,
  'swapSides' | 'autoSpeak' | 'outsideOnCard' | 'noReviewToggle'
>;

const LONG_PRESS_MS = 500;
const LONG_PRESS_MOVE_PX = 10;

type SaveTarget = {
  id: string;
  type: FlashcardCardType;
};

type SaveCardContextValue = {
  openSave: (target: SaveTarget) => void;
};

const SaveCardContext = createContext<SaveCardContextValue | null>(null);

/** True when a save dialog can open on this page. */
export function useSaveCardReady() {
  return useContext(SaveCardContext) !== null;
}

type SaveCardProviderProps = {
  children: ReactNode;
};

export function SaveCardProvider({ children }: SaveCardProviderProps) {
  const [target, setTarget] = useState<SaveTarget | null>(null);
  const openSave = useCallback((next: SaveTarget) => {
    setTarget(next);
  }, []);
  const value = useMemo(() => ({ openSave }), [openSave]);

  return (
    <SaveCardContext.Provider value={value}>
      {children}
      <SaveToCollectionDialog
        open={target !== null}
        cards={target ? [{ id: target.id, type: target.type }] : []}
        onClose={() => setTarget(null)}
      />
    </SaveCardContext.Provider>
  );
}

type SaveCardScopeProps = {
  defaults: readonly DefaultCollection[];
  extraCards?: readonly ResolvableFlashcard[];
  children: ReactNode;
};

/** Defaults provider plus the shared save dialog for right-click and long-press. */
export function SaveCardScope({ defaults, extraCards, children }: SaveCardScopeProps) {
  return (
    <FlashcardDefaultsProvider defaults={defaults} extraCards={extraCards}>
      <SaveCardProvider>{children}</SaveCardProvider>
    </FlashcardDefaultsProvider>
  );
}

function clearTextSelection() {
  window.getSelection()?.removeAllRanges();
}

function askFields(host: HTMLElement, target: EventTarget | null) {
  const ask = cardAsk(host, target);

  return { askText: ask.text, askContext: ask.context };
}

function useSaveCardGesture(
  cardId: string,
  cardType: FlashcardCardType,
  menuOptions?: StudyMenuOptions
) {
  const context = useContext(SaveCardContext);
  const longPressRef = useRef<number | null>(null);
  const pressOriginRef = useRef<{ x: number; y: number } | null>(null);
  const suppressClickUntilRef = useRef(0);
  const selectBlockerRef = useRef<((event: Event) => void) | null>(null);
  const transientDocCleanupRef = useRef<(() => void) | null>(null);

  const stopTransientDocListeners = useCallback(() => {
    transientDocCleanupRef.current?.();
    transientDocCleanupRef.current = null;
  }, []);

  const stopBlockingSelect = useCallback(() => {
    if (!selectBlockerRef.current) {
      return;
    }

    document.removeEventListener('selectstart', selectBlockerRef.current);
    selectBlockerRef.current = null;
  }, []);

  const clearLongPress = useCallback(() => {
    if (longPressRef.current !== null) {
      window.clearTimeout(longPressRef.current);
      longPressRef.current = null;
    }

    pressOriginRef.current = null;
    stopBlockingSelect();
  }, [stopBlockingSelect]);

  useEffect(() => {
    return () => {
      clearLongPress();
      stopTransientDocListeners();
    };
  }, [clearLongPress, stopTransientDocListeners]);

  const openMenu = useCallback(
    (x: number, y: number, host: HTMLElement, target: EventTarget | null) => {
      if (!context) {
        return;
      }

      suppressClickUntilRef.current = Date.now() + LONG_PRESS_MS;
      stopBlockingSelect();
      clearTextSelection();

      const swallowClick = (event: Event) => {
        event.preventDefault();
        event.stopPropagation();
        document.removeEventListener('click', swallowClick, true);
        clearTextSelection();
      };

      const blockContextMenu = (event: Event) => {
        event.preventDefault();
        event.stopPropagation();
      };

      document.addEventListener('click', swallowClick, true);
      document.addEventListener('contextmenu', blockContextMenu, true);

      const removeTransient = () => {
        document.removeEventListener('click', swallowClick, true);
        document.removeEventListener('contextmenu', blockContextMenu, true);
      };

      stopTransientDocListeners();
      transientDocCleanupRef.current = removeTransient;
      window.setTimeout(() => {
        removeTransient();

        if (transientDocCleanupRef.current === removeTransient) {
          transientDocCleanupRef.current = null;
        }
      }, LONG_PRESS_MS);

      openStudyMenu({
        x,
        y,
        ...askFields(host, target),
        card: { id: cardId, type: cardType },
        collectionId: host.dataset.saveCollectionId || undefined,
        ...menuOptions
      });
    },
    [cardId, cardType, context, menuOptions, stopBlockingSelect, stopTransientDocListeners]
  );

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (
        !context ||
        event.pointerType === 'mouse' ||
        !event.currentTarget.contains(event.target as Node)
      ) {
        return;
      }

      if (event.target instanceof Element && event.target.closest('button')) {
        return;
      }

      clearLongPress();
      const host = event.currentTarget;
      const target = event.target;
      const x = event.clientX;
      const y = event.clientY;
      pressOriginRef.current = { x, y };
      const blockSelect = (selectEvent: Event) => {
        selectEvent.preventDefault();
      };
      selectBlockerRef.current = blockSelect;
      document.addEventListener('selectstart', blockSelect);
      longPressRef.current = window.setTimeout(() => {
        longPressRef.current = null;
        pressOriginRef.current = null;
        openMenu(x, y, host, target);
      }, LONG_PRESS_MS);
    },
    [clearLongPress, context, openMenu]
  );

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const origin = pressOriginRef.current;

      if (!origin) {
        return;
      }

      const distance = Math.hypot(event.clientX - origin.x, event.clientY - origin.y);

      if (distance > LONG_PRESS_MOVE_PX) {
        clearLongPress();
      }
    },
    [clearLongPress]
  );

  // A right-click shows the same menu as the card's ⋯ button, so the flashcard items are there too.
  const onContextMenu = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const host = event.currentTarget;
      const selection = window.getSelection();
      // Only a right-click on the highlighted text itself, not elsewhere on the card.
      const onSelection = Boolean(
        selection?.rangeCount &&
        selection.toString().trim() &&
        selection.anchorNode &&
        host.contains(selection.anchorNode) &&
        [...selection.getRangeAt(0).getClientRects()].some(
          (rect) =>
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom
        )
      );

      // A portal (the grammar details modal) bubbles here through the React tree, and text
      // selected on the card (its Japanese face) wants the selection menu: leave both to the
      // page's own right-click menu.
      if (!context || !menuOptions || !host.contains(event.target as Node) || onSelection) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      openStudyMenu({
        x: event.clientX,
        y: event.clientY,
        ...askFields(host, event.target),
        card: { id: cardId, type: cardType },
        collectionId: host.dataset.saveCollectionId || undefined,
        ...menuOptions
      });
    },
    [cardId, cardType, context, menuOptions]
  );

  const onClickCapture = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (!context || Date.now() >= suppressClickUntilRef.current) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
    },
    [context]
  );

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: clearLongPress,
    onPointerCancel: clearLongPress,
    onContextMenu,
    onClickCapture
  };
}

type SaveableCardProps = {
  cardId: string;
  cardType: FlashcardCardType;
  /** Japanese word or sentence sent to ChatGPT. */
  askText?: string;
  /** What the card says about askText (meaning, Hán-Việt, components), for ChatGPT to compare. */
  askContext?: AskContext;
  /** Custom collection this card is studied in: its menu can remove the card. */
  collectionId?: string;
  /** Extra flashcard items for the menu; with them a right-click opens it here. */
  menuOptions?: StudyMenuOptions;
  children: ReactNode;
  sx?: SxProps<Theme>;
};

export function SaveableCard({
  cardId,
  cardType,
  askText,
  askContext,
  collectionId,
  menuOptions,
  children,
  sx
}: SaveableCardProps) {
  const gesture = useSaveCardGesture(cardId, cardType, menuOptions);
  const sxOverrides = sx == null ? [] : Array.isArray(sx) ? sx : [sx];

  return (
    <Box
      {...gesture}
      data-save-card-id={cardId}
      data-save-card-type={cardType}
      {...askDataAttributes(askText, askContext)}
      data-save-collection-id={collectionId}
      sx={[{ WebkitTouchCallout: 'none', touchAction: 'manipulation' }, ...sxOverrides]}
    >
      {children}
    </Box>
  );
}
