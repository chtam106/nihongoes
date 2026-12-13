import { clipPhrase, type FlashcardCardType } from '@/constants/flashcards/collections.ts';
import type { Locale } from '@/types/i18n.ts';
import type { FlashcardFront } from '@/types/course.ts';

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

/**
 * ChatGPT prompt that first checks the Japanese, then explains it. With the card's
 * authored `meaning`, the check also asks whether the Japanese says that meaning.
 */
export function chatGptUrl(text: string, locale: Locale, meaning?: string) {
  const vi = locale === 'vi';
  const check = meaning
    ? vi
      ? `Từ hoặc câu tiếng Nhật này được viết để diễn đạt nghĩa "${meaning}": ${text}\nKiểm tra xem từ vựng và ngữ pháp có đúng, tự nhiên và khớp với nghĩa đó không. Nếu có chỗ sai, thiếu tự nhiên hoặc lệch nghĩa thì chỉ ra và sửa lại.`
      : `This Japanese word or sentence is meant to say "${meaning}": ${text}\nCheck whether the vocabulary and grammar are correct, natural and match that meaning. If anything is wrong, unnatural or off in meaning, point it out and correct it.`
    : vi
      ? `Kiểm tra xem từ vựng và ngữ pháp của từ hoặc câu tiếng Nhật này có đúng, tự nhiên không: ${text}\nNếu có chỗ sai hoặc thiếu tự nhiên thì chỉ ra và sửa lại.`
      : `Check whether the vocabulary and grammar of this Japanese word or sentence are correct and natural: ${text}\nIf anything is wrong or unnatural, point it out and correct it.`;
  const explain = vi
    ? 'Sau đó giải thích nghĩa và cách dùng: cho nghĩa, từ loại hoặc cấu trúc, vài ví dụ, và lưu ý khi dùng.'
    : 'Then explain its meaning and usage: include the meaning, part of speech or structure, a few examples, and usage notes.';
  const prompt = `${check}\n${explain}`;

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

/** Opens an outside tool in a new tab, on every device. */
export function openOutsideUrl(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer');
}
