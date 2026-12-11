import { clipPhrase, type FlashcardCardType } from '@/constants/flashcards/collections.ts';
import type { Locale } from '@/types/i18n.ts';
import type { FlashcardFront } from '@/types/course.ts';
import { isMobileOs } from '@/utils/mobile-os.ts';

/** Above the Google Translate selection bubble, which uses the maximum z-index. */
export const STUDY_LAYER_Z_INDEX = 2147483647;

export const STUDY_MENU_EVENT = 'nihongoes-study-menu';

export type StudyMenuCard = {
  id: string;
  type: FlashcardCardType;
};

export type StudyMenuRequest = {
  x: number;
  y: number;
  askText: string;
  /** The highlighted text, when the menu opened on a selection: offers Copy. */
  copyText?: string;
  card?: StudyMenuCard;
  /** Custom collection the card is being studied in, so the menu can remove it. */
  collectionId?: string;
  /** Offered by the flashcard's ⋯ button: which face is on the front, and how to flip that. */
  swapSides?: { on: boolean; face: FlashcardFront; toggle: () => void };
  /** Offered by the flashcard's ⋯ button: read the word aloud when the card flips. */
  autoSpeak?: { on: boolean; toggle: () => void };
  /** A flashcard has its own ChatGPT and Google Translate buttons, so its menu leaves them out. */
  outsideOnCard?: boolean;
};

export function openStudyMenu(request: StudyMenuRequest) {
  window.dispatchEvent(new CustomEvent<StudyMenuRequest>(STUDY_MENU_EVENT, { detail: request }));
}

const CARD_TYPES = new Set<FlashcardCardType>([
  'vocab',
  'phrase',
  'kana',
  'radical',
  'kanji',
  'grammar'
]);

export function readSaveCard(element: Element | null): {
  element: HTMLElement;
  card: StudyMenuCard;
  collectionId?: string;
} | null {
  const host = element?.closest<HTMLElement>('[data-save-card-id]');

  if (!host) {
    return null;
  }

  const id = host.dataset.saveCardId ?? '';
  const type = host.dataset.saveCardType ?? '';

  if (!id || !CARD_TYPES.has(type as FlashcardCardType)) {
    return null;
  }

  return {
    element: host,
    card: { id, type: type as FlashcardCardType },
    collectionId: host.dataset.saveCollectionId || undefined
  };
}

/** Japanese surface for ChatGPT. Prefer an authored string, then the first Japanese node. */
export function cardAskText(element: HTMLElement) {
  const marked = element.dataset.askText;

  if (marked?.trim()) {
    return clipPhrase(marked);
  }

  const japanese = element.querySelector('[lang="ja"]');

  if (japanese?.textContent?.trim()) {
    return clipPhrase(japanese.textContent);
  }

  return clipPhrase(element.innerText);
}

export function chatGptUrl(text: string, locale: Locale) {
  const prompt =
    locale === 'vi'
      ? `Giải thích nghĩa và cách dùng của từ hoặc câu tiếng Nhật này: ${text}\nCho nghĩa, từ loại hoặc cấu trúc, vài ví dụ, và lưu ý khi dùng.`
      : `Explain the meaning and usage of this Japanese word or sentence: ${text}\nInclude the meaning, part of speech or structure, a few examples, and usage notes.`;

  return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
}

/** Kana, kanji or the Japanese marks that come with them. */
const JAPANESE_TEXT = /[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f]/;

/**
 * Google Translate for the text: Japanese goes into the page language;
 * anything else (a meaning in Vietnamese or English) goes into Japanese.
 */
export function googleTranslateUrl(text: string, locale: Locale) {
  const japanese = JAPANESE_TEXT.test(text);
  const params = new URLSearchParams({
    sl: japanese ? 'ja' : 'auto',
    tl: japanese ? locale : 'ja',
    text,
    op: 'translate'
  });

  return `https://translate.google.com/?${params.toString()}`;
}

/** Opens an outside tool: a new tab on desktop, this tab on a phone or tablet. */
export function openOutsideUrl(url: string) {
  // A phone handles a new tab badly (and may hand off to the app), so stay in this tab there.
  if (isMobileOs()) {
    window.location.assign(url);
    return;
  }

  window.open(url, '_blank', 'noopener,noreferrer');
}
