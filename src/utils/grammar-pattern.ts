import type { Locale } from '@/i18n/locale.ts';

const JAPANESE_RE = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/;

const SLOT_NAMES = new Set([
  'N',
  'V',
  'A',
  'B',
  'adjective',
  'い-adjective',
  'な-adjective',
  'adj-stem',
  'ばしょ',
  'じかん',
  'のりもの',
  '数',
  'しごと',
  '職業',
  '疑問詞',
  '名詞',
  '...'
]);

function hasJapanese(text: string) {
  return JAPANESE_RE.test(text);
}

const VERB_FORM_MARKERS = new Set([
  'る',
  'た',
  'て',
  'ます',
  'ない',
  '辞書形',
  'た形',
  'ない形',
  'ますstem',
  'て形',
  'stem'
]);

function isPlaceholderToken(token: string) {
  if (!token || SLOT_NAMES.has(token) || VERB_FORM_MARKERS.has(token)) {
    return true;
  }

  if (/^[NAVB][（(]/.test(token)) {
    return true;
  }

  if (token === 'V' || /^V(\(|（|-)/.test(token)) {
    return true;
  }

  if (/^〜/.test(token)) {
    return true;
  }

  if (/^\([^)]+\)$/.test(token) && !hasJapanese(token)) {
    return true;
  }

  if (/^Group\s+\d+:/i.test(token)) {
    return true;
  }

  if (/^(casual|Plain|dictionary)$/i.test(token)) {
    return true;
  }

  if (/^[a-zA-Z][a-zA-Z0-9\s\-/]*$/.test(token)) {
    return true;
  }

  return false;
}

/** The pieces of a pattern: a 、 stays at the end of the piece before it. */
function displayTokens(pattern: string) {
  return pattern
    .replace(/\s+、/g, '、')
    .split(/(?<=、)\s*|[\s+/,，]+/)
    .filter(Boolean);
}

const JAPANESE_SLOT_NAMES = new Set([
  'ばしょ',
  'じかん',
  'のりもの',
  '数',
  'しごと',
  '職業',
  '疑問詞',
  '名詞'
]);

function isSingleLetterSlot(token: string) {
  return token === 'N' || token === 'V' || token === 'A' || token === 'B';
}

function isJapanesePatternSurface(token: string) {
  return hasJapanese(token) || JAPANESE_SLOT_NAMES.has(token);
}

/** A word in letters (English or Vietnamese, e.g. "form", "い-adj"), not a slot like N or V. */
function isLetterWord(token: string) {
  return /[A-Za-zÀ-ỹĐđ]{2,}/.test(token);
}

function needsSpaceBetweenPatternTokens(prev: string, token: string) {
  if (prev.endsWith('、')) {
    return false;
  }

  // The ＋ joins two parts, so it stands as far from one as from the other.
  if (prev === '＋' || token === '＋') {
    return true;
  }

  // Words keep their spaces ("V (dictionary form)", "Lược trợ từ").
  if (isLetterWord(prev) || isLetterWord(token)) {
    return true;
  }

  // Give the letter placeholders (N, V, A, B) breathing room so a template reads
  // as "N は N です" rather than "NはNです"; real Japanese morphemes stay attached.
  if (isSingleLetterSlot(prev) || isSingleLetterSlot(token)) {
    return true;
  }

  if (isJapanesePatternSurface(prev) && isJapanesePatternSurface(token)) {
    return false;
  }

  return isPlaceholderToken(prev) || isPlaceholderToken(token);
}

/** Pattern display: natural Japanese spacing (Nはばしょにあります/います). */
export function formatGrammarPatternDisplay(pattern: string): string {
  return pattern
    .split(/\s*\/\s/)
    .map((branch) => {
      const tokens = displayTokens(branch.trim());
      let result = '';

      for (let i = 0; i < tokens.length; i += 1) {
        const token = tokens[i]!;

        if (i > 0 && needsSpaceBetweenPatternTokens(tokens[i - 1]!, token)) {
          result += ' ';
        }

        result += token;
      }

      return result;
    })
    .join('/');
}

function normalizeGrammarHeading(text: string): string {
  return text.replace(/\s+/g, '').toLowerCase();
}

/** True when the title repeats the pattern chip without adding useful context. */
export function isGrammarTitleRedundant(pattern: string, title: string): boolean {
  const normalizedTitle = normalizeGrammarHeading(title);

  return [formatGrammarPatternDisplay(pattern), pattern].some(
    (candidate) => normalizeGrammarHeading(candidate) === normalizedTitle
  );
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * English terms in a grammar pattern and their Vietnamese wording, longest first so
 * "Plain form" wins over "plain". The data keeps the
 * English terms (they are also keys); the page swaps them at display time (the slot letters V, N, Adj stay).
 */
const VI_PATTERN_TERMS: [string, string][] = [
  ['Special honorific verbs', 'Động từ kính ngữ đặc biệt'],
  ['Special humble verbs', 'Động từ khiêm nhường đặc biệt'],
  ['Subordinate clause', 'Mệnh đề phụ'],
  ['Relative clause', 'Mệnh đề bổ nghĩa'],
  ['Particle omission', 'Lược trợ từ'],
  ['Time words', 'Từ chỉ thời gian'],
  ['V (dictionary form)', 'V (thể nguyên dạng)'],
  ['V-stem as noun', 'Gốc V-ます làm danh từ'],
  ['Plain forms', 'Thể thường'],
  ['Plain form', 'Thể thường'],
  ['plain form', 'thể thường'],
  ['Kenjougo II', 'Khiêm nhường ngữ II'],
  ['(kenjougo I)', '(khiêm nhường ngữ I)'],
  ['(sonkeigo)', '(tôn kính ngữ)'],
  ['(casual question)', '(câu hỏi thân mật)'],
  ['(resulting state)', '(trạng thái kết quả)'],
  ['(casual)', '(thân mật)'],
  ['(confirmation)', '(xác nhận)'],
  ['(occupation)', '(nghề nghiệp)'],
  ['(movement)', '(di chuyển)'],
  ['(position)', '(vị trí)'],
  ['(request)', '(lời nhờ)'],
  ['(reply)', '(đáp lời)'],
  ['(causee)', '(người được sai khiến)'],
  ['(habit)', '(thói quen)'],
  ['(event)', '(sự việc)'],
  ['(state)', '(trạng thái)'],
  ['(situation)', '(tình huống)'],
  ['(together)', '(rủ cùng làm)'],
  ['(place)', '(nơi chốn)'],
  ['(time)', '(thời gian)'],
  ['V-ます-stem', 'V-gốc_ます'],
  ['V-dictionary', 'V-nguyên dạng'],
  ['V-volitional', 'V-ý định'],
  ['V-potential', 'V-khả năng'],
  ['V-negative', 'V-phủ định'],
  ['V-passive', 'V-bị động'],
  ['V-plain', 'V-thể thường'],
  ['V-dict', 'V-nguyên dạng'],
  ['V-stem', 'V-gốc_ます'],
  ['V-te', 'V-て'],
  ['Imperative', 'Mệnh lệnh'],
  ['Prohibitive', 'Cấm chỉ'],
  ['Quantifier', 'Lượng từ'],
  ['Quantity', 'Số lượng'],
  ['Question word', 'Từ để hỏi'],
  ['疑問詞', 'Từ để hỏi'],
  ['Question', 'Câu hỏi'],
  ['Sentence', 'Câu'],
  ['Counter', 'Đơn vị đếm'],
  ['Period', 'Khoảng thời gian'],
  ['Particle', 'Trợ từ'],
  ['Number', 'Số'],
  ['Place', 'Nơi chốn'],
  ['Topic', 'Chủ đề'],
  ['affirmative', 'khẳng định'],
  ['negative', 'phủ định'],
  ['particle', 'trợ từ'],
  ['plain し', 'Thể thường し'],
  ['plain', 'thể thường'],
  ['time', 'thời gian'],
  ['i-adj', 'い-adj'],
  ['na-adj', 'な-adj'],
  ['adj', 'Adj']
];

/**
 * The one English name of each term on an English page, longest first. The patterns name some of
 * them in two ways and are keys (sentence writing), so they are made alike here, not in the data.
 */
const EN_PATTERN_TERMS: [string, string][] = [
  ['V-ます-stem', 'V-stem'],
  ['V-dict', 'V-dictionary'],
  ['疑問詞', 'Question word'],
  ['plain し', 'Plain form し'],
  ['i-adj', 'い-adj'],
  ['na-adj', 'な-adj'],
  ['adj', 'Adj']
];

function termReplacer(terms: [string, string][]) {
  const re = new RegExp(
    terms.map(([from]) => `(?<![A-Za-zÀ-ỹĐđ-])${escapeRegExp(from)}(?![A-Za-zÀ-ỹĐđ])`).join('|'),
    'g'
  );
  const map = new Map(terms);
  return (text: string) => text.replace(re, (term) => map.get(term) ?? term);
}

const toViPattern = termReplacer(VI_PATTERN_TERMS);
const toEnPattern = termReplacer(EN_PATTERN_TERMS);

/** The pattern as the page shows it: Japanese spacing, its terms in the language of the page. */
export function localizeGrammarPattern(pattern: string, locale: Locale = 'vi'): string {
  if (locale === 'en') {
    return formatGrammarPatternDisplay(toEnPattern(pattern));
  }

  // "_" keeps a multi-word term in one token while formatting ("V-gốc_ます").
  return formatGrammarPatternDisplay(toViPattern(pattern)).replace(/_/g, ' ');
}
