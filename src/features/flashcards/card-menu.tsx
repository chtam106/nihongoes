'use client';

import type { Locale } from '@/i18n/locale.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import OpenInNewOutlined from '@mui/icons-material/OpenInNewOutlined';
import { Menu, MenuItem } from '@mui/material';
import {
  createCollection,
  customCollectionsForSave,
  EMPTY_FLASHCARD_STORE,
  FLASHCARD_COLLECTIONS_KEY,
  flashcardCard,
  replaceCustomCollections,
  sanitizeFlashcardStore,
  setCardsInCollection,
  type FlashcardCard,
  type FlashcardCollection
} from '@/constants/flashcards/collections.ts';
import { SaveToCollectionDialogView } from '@/features/flashcards/save-to-collection-dialog-view.tsx';
import {
  cardAsk,
  openChatGpt,
  googleTranslateUrl,
  openOutsideUrl,
  readSaveCard,
  STUDY_LAYER_Z_INDEX,
  STUDY_MENU_ITEM_SX,
  STUDY_MENU_EVENT,
  type StudyMenuRequest
} from '@/features/flashcards/study-menu.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { copyToClipboard } from '@/utils/clipboard.ts';
import { usePersistentState } from '@/utils/use-persistent-state.ts';

export function hasOpenDialog() {
  return [...document.querySelectorAll('[role="dialog"]')].some((element) => {
    const modal = element.closest('.MuiModal-root');

    return !modal || !modal.classList.contains('MuiModal-hidden');
  });
}

/**
 * Inside `[data-no-study-menu]` (the mock test and its hub: no ChatGPT or Translate mid-test)
 * the right-click menu does not open.
 */
function inNoMenuZone(node: Node | null | undefined) {
  const element = node instanceof Element ? node : node?.parentElement;

  return Boolean(element?.closest('[data-no-study-menu]'));
}

function askOf(ask: ReturnType<typeof cardAsk>) {
  return {
    askText: ask.text,
    askContext: ask.context
  };
}

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof Element &&
    Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
  );
}

/** True when the click is on highlighted text. */
function isOnSelection(target: EventTarget | null) {
  const selection = window.getSelection();

  if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
    return false;
  }

  return (
    selection.toString().trim() !== '' &&
    target instanceof Node &&
    selection.getRangeAt(0).intersectsNode(target)
  );
}

/** The card menu (right-click, long press) and the dialog its save row opens. */
export function CardMenu() {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const [store, setStore] = usePersistentState(
    FLASHCARD_COLLECTIONS_KEY,
    EMPTY_FLASHCARD_STORE,
    sanitizeFlashcardStore
  );
  const [savedCard, setSavedCard] = useState<FlashcardCard | null>(null);
  const [menu, setMenu] = useState<StudyMenuRequest | null>(null);
  const collections = customCollectionsForSave(store);

  const apply = (reducer: (current: FlashcardCollection[]) => FlashcardCollection[]) => {
    setStore((previous) => {
      const current = customCollectionsForSave(previous);
      const next = reducer(current);

      if (next === current) {
        return previous;
      }

      return replaceCustomCollections(previous, next);
    });
  };

  useEffect(() => {
    const onContextMenu = (event: MouseEvent) => {
      // A flashcard already opened its own fuller menu (React listens on document too).
      if (
        event.defaultPrevented ||
        isTypingTarget(event.target) ||
        hasOpenDialog() ||
        inNoMenuZone(event.target as Node | null)
      ) {
        return;
      }

      // Highlighted text keeps the browser's own menu (per the user's choice).
      if (isOnSelection(event.target)) {
        return;
      }

      const host = readSaveCard(event.target instanceof Element ? event.target : null);

      if (!host) {
        return;
      }

      event.preventDefault();
      setMenu({
        x: event.clientX,
        y: event.clientY,
        ...askOf(cardAsk(host.element, event.target)),
        card: host.card,
        collectionId: host.collectionId
      });
    };

    const onStudyMenu = (event: Event) => {
      const detail = (event as CustomEvent<StudyMenuRequest>).detail;

      if (!detail) {
        return;
      }

      setMenu(detail);
    };

    document.addEventListener('contextmenu', onContextMenu);
    window.addEventListener(STUDY_MENU_EVENT, onStudyMenu);

    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener(STUDY_MENU_EVENT, onStudyMenu);
    };
  }, []);

  const saveFromMenu = () => {
    const request = menu;
    setMenu(null);

    if (!request) {
      return;
    }

    const card = flashcardCard(request.card.id, request.card.type);

    if (card) {
      setSavedCard(card);
    }
  };

  const removeFromCollection = () => {
    const request = menu;

    setMenu(null);

    if (!request?.collectionId) {
      return;
    }

    const { collectionId } = request;
    const cardId = request.card.id;

    // Use the stored card: a phrase saved from selected text needs its text to match.
    apply((current) => {
      const stored = current
        .find((collection) => collection.id === collectionId)
        ?.cards.find((card) => card.id === cardId);

      return stored ? setCardsInCollection(current, collectionId, [stored], false) : current;
    });
  };

  /** The card's Japanese: the word, phrase, kanji or example word. */
  const copyCard = () => {
    const text = menu?.askText;

    setMenu(null);

    if (text) {
      copyToClipboard(text);
    }
  };

  /** Opens an outside tool for the menu text: a new tab on desktop, this tab on a phone. */
  const openOutside = (buildUrl: (text: string, locale: Locale) => string) => {
    const text = menu?.askText;

    setMenu(null);

    if (!text) {
      return;
    }

    openOutsideUrl(buildUrl(text, locale));
  };

  const askChatGpt = () => {
    if (!menu?.askText) {
      return;
    }

    openChatGpt(menu.askText, {
      type: menu.card.type,
      context: menu.askContext,
      locale
    });
    setMenu(null);
  };

  // A right-click while the menu is open lands on its invisible backdrop, which would
  // show the browser menu. Pass it on to whatever is under the pointer instead, so
  // the menu opens again there (or just closes when nothing there has a menu).
  const reopenMenuBelow = (event: ReactMouseEvent<HTMLElement>) => {
    event.preventDefault();

    if (event.target instanceof Element && event.target.closest('[role="menu"]')) {
      return;
    }

    const { clientX, clientY } = event;
    setMenu(null);
    const below = document
      .elementsFromPoint(clientX, clientY)
      .find((element) => !element.closest('.MuiModal-root'));

    below?.dispatchEvent(
      new MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        clientX,
        clientY,
        button: 2
      })
    );
  };

  return (
    <>
      {menu && (
        <Menu
          open
          onClose={() => setMenu(null)}
          onContextMenu={reopenMenuBelow}
          anchorReference="anchorPosition"
          anchorPosition={{
            top: menu.y,
            left: menu.x
          }}
          // Opened by a pointer: no row should look hovered until the pointer is on it.
          disableAutoFocusItem
          sx={{ zIndex: STUDY_LAYER_Z_INDEX }}
          // Roomier than MUI's dense default: it is a study tool, tapped as often as clicked.
          slotProps={{
            paper: { sx: { minWidth: 240 } },
            list: { sx: { py: 1 } }
          }}
        >
          {menu.askText && (
            <MenuItem onClick={copyCard} sx={STUDY_MENU_ITEM_SX}>
              {t('flashcards.contextCopy')}
            </MenuItem>
          )}
          <MenuItem onClick={saveFromMenu} sx={STUDY_MENU_ITEM_SX}>
            {t('flashcards.contextSave')}
          </MenuItem>
          {menu.collectionId && (
            <MenuItem onClick={removeFromCollection} sx={STUDY_MENU_ITEM_SX}>
              {t('flashcards.contextRemoveFromCollection')}
            </MenuItem>
          )}
          <>
            <MenuItem
              disabled={!menu.askText}
              onClick={askChatGpt}
              sx={[
                STUDY_MENU_ITEM_SX,
                {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }
              ]}
            >
              {t('flashcards.contextChatGpt')}
              <OpenInNewOutlined
                aria-hidden
                sx={{
                  fontSize: '1.25rem',
                  color: 'text.secondary'
                }}
              />
            </MenuItem>
            <MenuItem
              disabled={!menu.askText}
              onClick={() => openOutside(googleTranslateUrl)}
              sx={[
                STUDY_MENU_ITEM_SX,
                {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }
              ]}
            >
              {t('flashcards.contextGoogleTranslate')}
              <OpenInNewOutlined
                aria-hidden
                sx={{
                  fontSize: '1.25rem',
                  color: 'text.secondary'
                }}
              />
            </MenuItem>
          </>
        </Menu>
      )}
      <SaveToCollectionDialogView
        open={savedCard !== null}
        cards={savedCard ? [savedCard] : []}
        collections={collections}
        onClose={() => setSavedCard(null)}
        onToggle={(collectionId, included) => {
          if (!savedCard) {
            return;
          }

          apply((current) => setCardsInCollection(current, collectionId, [savedCard], included));
        }}
        onCreate={(name) => {
          if (!savedCard) {
            return;
          }

          apply((current) =>
            createCollection(current, name, {
              id: crypto.randomUUID(),
              cards: [savedCard]
            })
          );
        }}
      />
    </>
  );
}
