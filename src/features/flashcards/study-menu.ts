import { clipPhrase, type FlashcardCardType } from '@/constants/flashcards/collections.ts';
import type { Locale } from '@/types/i18n.ts';
import {
  capitalizeHanViet,
  formatKunReading,
  formatRadicalMeaning,
  getRadicalByChar,
  type Radical
} from '@/constants/kanji/index.ts';
import type { KanjiComponent, KanjiComponentRole } from '@/types/kanji.ts';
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
  /** What the card says about askText, for the ChatGPT prompt to compare. */
  askContext?: AskContext;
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
  /** A collection page is for browsing: its cards' menu has no review list item. */
  noReviewToggle?: boolean;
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

/**
 * What the site already knows about the asked text (strings in the page language),
 * so the ChatGPT prompt asks it to compare instead of explaining from scratch.
 */
export type AskContext = {
  meaning?: string;
  hanViet?: string;
  /** A kanji's on and kun readings, as `kanjiReadingsAskContext` writes them. */
  onyomi?: string;
  kunyomi?: string;
  /** A kanji's components, as `kanjiPartsAskText` writes them. */
  parts?: string;
};

/** The `data-ask-*` attributes a card (or a part of it) carries for the study menu. */
export function askDataAttributes(text: string | undefined, context: AskContext = {}) {
  return {
    'data-ask-text': text,
    'data-ask-meaning': context.meaning,
    'data-ask-han-viet': context.hanViet,
    'data-ask-onyomi': context.onyomi,
    'data-ask-kunyomi': context.kunyomi,
    'data-ask-parts': context.parts
  };
}

function readAskContext(element: HTMLElement): AskContext | undefined {
  const { askMeaning, askHanViet, askOnyomi, askKunyomi, askParts } = element.dataset;

  if (!askMeaning && !askHanViet && !askOnyomi && !askKunyomi && !askParts) {
    return undefined;
  }

  return {
    meaning: askMeaning,
    hanViet: askHanViet,
    onyomi: askOnyomi,
    kunyomi: askKunyomi,
    parts: askParts
  };
}

/**
 * Japanese surface for ChatGPT, plus what the card says about it. Prefer an authored
 * string, then the first Japanese node. With `target` (where the menu was opened), a
 * part of the card marked with its own `data-ask-text` (a kanji card's example word)
 * wins over the card's, context included.
 */
export function cardAsk(
  element: HTMLElement,
  target?: EventTarget | null
): { text: string; context?: AskContext } {
  const part = target instanceof Element ? target.closest<HTMLElement>('[data-ask-text]') : null;
  const source = part && part !== element && element.contains(part) ? part : element;
  const marked = source.dataset.askText;
  const context = readAskContext(source);

  if (marked?.trim()) {
    return { text: clipPhrase(marked), context };
  }

  const japanese = element.querySelector('[lang="ja"]');

  if (japanese?.textContent?.trim()) {
    return { text: clipPhrase(japanese.textContent), context };
  }

  return { text: clipPhrase(element.innerText), context };
}

const PART_ROLE_LABELS: Record<KanjiComponentRole, Record<Locale, string>> = {
  radical: {
    vi: 'bộ thủ chính, bộ dùng để tra chữ trong từ điển',
    en: 'main radical, the one the kanji is filed under in dictionaries'
  },
  semantic: { vi: 'thành phần gợi nghĩa', en: 'meaning component, hints at the meaning' },
  phonetic: {
    vi: 'thành phần gợi âm, gợi cách đọc On',
    en: 'sound component, hints at the on reading'
  },
  other: {
    vi: 'thành phần khác, không rõ vai trò gợi nghĩa hay gợi âm',
    en: 'other component, no clear meaning or sound role'
  }
};

/** The order the kanji card shows components in. */
const PART_ROLE_ORDER: KanjiComponentRole[] = ['radical', 'semantic', 'phonetic', 'other'];

/** A kanji's readings for the ChatGPT prompt: `モク、ボク` and `き、こ`. */
export function kanjiReadingsAskContext(onyomi: string[], kunyomi: string[]): AskContext {
  return {
    onyomi: onyomi.length > 0 ? onyomi.join('、') : undefined,
    kunyomi: kunyomi.length > 0 ? kunyomi.map(formatKunReading).join('、') : undefined
  };
}

/**
 * A kanji's components for the ChatGPT prompt, laid out like the card: a `Bộ thủ chính`
 * line, then `Thành phần khác`, one `+` line per part with its role and,
 * for a radical, its meaning (and its sense as a component).
 */
export function kanjiPartsAskText(parts: KanjiComponent[], locale: Locale) {
  const vi = locale === 'vi';
  const line = (part: KanjiComponent) => {
    const radical = getRadicalByChar(part.char);
    const details = [`${part.char}: ${PART_ROLE_LABELS[part.role][locale]}`];

    if (radical) {
      details.push(`${vi ? 'nghĩa' : 'meaning'}: ${formatRadicalMeaning(radical, locale)}`);
      const component = radical.componentMeaning?.[locale];

      if (component) {
        details.push(`${vi ? 'khi làm bộ phận' : 'as a component'}: ${component}`);
      }
    }

    return `  + ${details.join('; ')}`;
  };
  const sorted = [...parts].sort(
    (a, b) => PART_ROLE_ORDER.indexOf(a.role) - PART_ROLE_ORDER.indexOf(b.role)
  );
  const radicals = sorted.filter((part) => part.role === 'radical');
  const others = sorted.filter((part) => part.role !== 'radical');
  const sections: string[] = [];

  if (radicals.length > 0) {
    sections.push(`- ${vi ? 'Bộ thủ chính' : 'Main radical'}:\n${radicals.map(line).join('\n')}`);
  }

  if (others.length > 0) {
    sections.push(
      `- ${vi ? 'Thành phần khác' : 'Other components'}:\n${others.map(line).join('\n')}`
    );
  }

  return sections.join('\n');
}

/** A radical's Hán-Việt and meanings (with its sense as a component) for the ChatGPT prompt. */
export function radicalAskContext(radical: Radical, locale: Locale): AskContext {
  const component = radical.componentMeaning?.[locale];
  const asComponent = locale === 'vi' ? 'khi làm bộ phận' : 'as a component';

  return {
    hanViet: locale === 'vi' ? capitalizeHanViet(radical.hanViet) : undefined,
    meaning: component
      ? `${radical.meaning[locale]}; ${asComponent}: ${component}`
      : radical.meaning[locale]
  };
}

/**
 * ChatGPT prompt for the asked text, by card type. With what the card already says
 * (`context`), it asks ChatGPT to compare that with what it knows and correct it.
 */
export function chatGptUrl(
  text: string,
  locale: Locale,
  options: { type?: FlashcardCardType; meaning?: string; context?: AskContext } = {}
) {
  const context = { ...options.context, meaning: options.context?.meaning ?? options.meaning };
  const prompt = chatGptPrompt(text, locale === 'vi', options.type, context);

  return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
}

type AskKind = 'word' | 'grammar' | 'kanji' | 'radical' | 'kana' | 'text';

/**
 * What the ChatGPT prompt asks about. A kanji or radical card opened on a longer
 * text (a kanji card's example word) asks about that word instead.
 */
function askKind(text: string, type: FlashcardCardType | undefined): AskKind {
  const single = [...text.trim()].length === 1;

  switch (type) {
    case 'kanji':
    case 'radical':
      return single ? type : 'word';
    case 'kana':
      return single ? 'kana' : 'word';
    case 'vocab':
    case 'phrase':
      return 'word';
    case 'grammar':
      return 'grammar';
    default:
      return 'text';
  }
}

/** `Tài liệu của tôi ghi: ... so sánh và sửa` lines, or '' when the card says nothing. */
function compareBlock(vi: boolean, context: AskContext) {
  const facts = [
    context.hanViet &&
      (vi ? `- Âm Hán Việt: ${context.hanViet}` : `- Sino-Vietnamese: ${context.hanViet}`),
    context.meaning && (vi ? `- Nghĩa: ${context.meaning}` : `- Meaning: ${context.meaning}`),
    context.onyomi && (vi ? `- Âm On: ${context.onyomi}` : `- On'yomi: ${context.onyomi}`),
    context.kunyomi && (vi ? `- Âm Kun: ${context.kunyomi}` : `- Kun'yomi: ${context.kunyomi}`),
    context.parts
  ].filter(Boolean);

  if (facts.length === 0) {
    return '';
  }

  // A kanji's components: check the split and each one's role too, not only the list.
  const partsCheck = context.parts
    ? vi
      ? ' Với bộ thủ và các thành phần, kiểm tra cả cách tách chữ (có thiếu hay thừa thành phần nào không) và vai trò của từng thành phần: bộ thủ chính có đúng là bộ tra trong từ điển không, thành phần nào thật sự gợi nghĩa, thành phần nào gợi âm.'
      : " For the radical and components, also check the split (any missing or extra part) and each part's role: whether the main radical is the one dictionaries file it under, and which parts really hint at the meaning or the sound."
    : '';

  return vi
    ? `Tài liệu của tôi ghi:\n${facts.join('\n')}\nHãy so sánh với kiến thức của bạn: chỗ nào đúng, chỗ nào sai hoặc còn thiếu thì chỉ ra và sửa lại.${partsCheck}\n`
    : `My notes say:\n${facts.join('\n')}\nCompare this with what you know: say what is right, and point out and correct anything wrong or missing.${partsCheck}\n`;
}

function chatGptPrompt(
  text: string,
  vi: boolean,
  type: FlashcardCardType | undefined,
  context: AskContext
) {
  const compare = compareBlock(vi, context);
  const then = compare ? (vi ? 'Sau đó ' : 'Then ') : '';

  switch (askKind(text, type)) {
    case 'kanji':
      return vi
        ? `Chữ kanji: ${text}\n${compare}${compare ? 'Sau đó cho' : 'Cho'} biết ${compare ? '' : 'âm Hán Việt, nghĩa, âm On và âm Kun, các bộ phận cấu tạo, '}vài từ thông dụng có chữ này (kèm cách đọc và nghĩa), và những chữ dễ nhầm với nó (khác nhau ở đâu).`
        : `Kanji: ${text}\n${compare}${then}${compare ? 'give' : 'Give'} ${compare ? '' : "its meanings, on'yomi and kun'yomi, its components, "}a few common words that use it (with readings and meanings), and kanji it is easily confused with (and how they differ).`;
    case 'radical':
      return vi
        ? `Bộ thủ kanji: ${text}\n${compare}${compare ? 'Sau đó cho' : 'Cho'} biết ${compare ? '' : 'tên Hán Việt, nghĩa, '}các dạng biến thể khi ghép vào chữ, ý nghĩa khi làm bộ phận của chữ khác, và vài chữ kanji thông dụng có bộ này.`
        : `Kanji radical: ${text}\n${compare}${then}${compare ? 'give' : 'Give'} ${compare ? '' : 'its name and meaning, '}the forms it takes inside other kanji, what it suggests as a component, and a few common kanji that contain it.`;
    case 'kana':
      return vi
        ? `Giải thích chữ kana này: ${text}\nCho biết cách đọc (romaji), cách phát âm, thứ tự nét viết, những chữ dễ nhầm với nó, và vài từ thông dụng có chữ này.`
        : `Explain this kana: ${text}\nGive its romaji, how to pronounce it, its stroke order, characters it is easily confused with, and a few common words that use it.`;
    case 'word':
      return vi
        ? `Từ tiếng Nhật: ${text}\n${compare}${compare ? 'Sau đó cho' : 'Cho'} biết cách đọc, ${compare ? '' : 'nghĩa, âm Hán Việt của các chữ kanji (nếu có), '}từ loại, vài câu ví dụ kèm bản dịch, sắc thái và cách phân biệt với từ gần nghĩa.`
        : `Japanese word: ${text}\n${compare}${then}${compare ? 'give' : 'Give'} its reading, ${compare ? '' : 'meaning, '}part of speech, a few example sentences with translations, its nuance, and how it differs from similar words.`;
    case 'grammar': {
      const meaning = context.meaning;
      const check = meaning
        ? vi
          ? `Câu tiếng Nhật này được viết để diễn đạt nghĩa "${meaning}": ${text}\nKiểm tra câu có đúng ngữ pháp, tự nhiên và khớp với nghĩa đó không; nếu có chỗ sai thì chỉ ra và sửa lại.`
          : `This Japanese sentence is meant to say "${meaning}": ${text}\nCheck whether it is grammatical, natural and matches that meaning; if anything is wrong, point it out and correct it.`
        : vi
          ? `Kiểm tra câu tiếng Nhật này có đúng ngữ pháp và tự nhiên không: ${text}\nNếu có chỗ sai thì chỉ ra và sửa lại.`
          : `Check whether this Japanese sentence is grammatical and natural: ${text}\nIf anything is wrong, point it out and correct it.`;
      const explain = vi
        ? 'Sau đó giải thích mẫu ngữ pháp chính trong câu: cấu trúc, cách chia, sắc thái, vài câu ví dụ khác kèm bản dịch, và cách phân biệt với các mẫu gần giống.'
        : 'Then explain the main grammar pattern in it: its structure, how to conjugate into it, its nuance, a few more example sentences with translations, and how it differs from similar patterns.';

      return `${check}\n${explain}`;
    }
    default:
      return genericPrompt(text, vi, context.meaning);
  }
}

/** Selected text, which may be anything: check it, then explain it. */
function genericPrompt(text: string, vi: boolean, meaning: string | undefined) {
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
  return `${check}\n${explain}`;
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
