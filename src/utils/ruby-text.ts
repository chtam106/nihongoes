import type { RubySegment, VocabItem } from '@/types/course.ts';

/**
 * Japanese text with its furigana written inline, one `{base|reading}` per kanji
 * (or 々, or a whole-word jukujikun such as `{今日|きょう}`):
 * `{田|た}{中|なか}さんは {学|がく}{生|せい}です。`. Course data stores this one
 * string instead of a plain `jp` plus a separate `ruby` array; read it through
 * the helpers below, never show it raw.
 */
export type RubyText = string;

const SEGMENT = /\{([^{}|]+)\|([^{}|]+)\}/g;
const STRAY = /[{}|]/;

type ParsedRubyText = {
  /** The surface text with the markup removed (what is shown, spoken and hashed for audio). */
  text: string;
  /** One segment per `{base|reading}`, in surface order. */
  ruby: RubySegment[];
};

const cache = new Map<string, ParsedRubyText>();

/**
 * Split ruby markup into its surface text and segments. Throws on a stray `{`,
 * `}` or `|`, so a typo fails when the data loads (and in tests) instead of
 * showing braces on the page.
 */
export function parseRubyText(markup: RubyText): ParsedRubyText {
  const cached = cache.get(markup);
  if (cached) return cached;

  const ruby: RubySegment[] = [];
  const text = markup.replace(SEGMENT, (_match, base: string, reading: string) => {
    ruby.push({
      base,
      reading
    });
    return base;
  });
  if (STRAY.test(text)) {
    throw new Error(`Malformed ruby markup: ${markup}`);
  }

  const parsed = {
    text,
    ruby
  };
  cache.set(markup, parsed);
  return parsed;
}

/** The surface text: `{本|ほん}です` -> `本です`. */
export function rubyPlain(markup: RubyText): string {
  return parseRubyText(markup).text;
}

/**
 * A word as ruby markup from its kana and its written form (`あめ`, `雨` -> `{雨|あめ}`), so what is
 * read aloud carries both and its clip is named after both. A stray `{`, `}` or `|` (a phrase the
 * learner saved) is dropped.
 */
export function spokenWord({ speech, kana, kanji }: SpokenWord): RubyText {
  if (speech !== undefined) {
    return speech;
  }

  const clean = (text: string) => text.replace(/[{}|]/g, '');
  const reading = clean(kana);
  const written = clean(kanji ?? '');

  return written && written !== reading ? `{${written}|${reading}}` : reading;
}

/** A word to read aloud. `speech` (ruby markup allowed) replaces the other two. */
type SpokenWord = { speech?: string; kana: string; kanji?: string };

/**
 * What a cell reads aloud: its text, with `speech` as the reading when it is not the furigana. A
 * `speech` with markup of its own replaces the text.
 */
export function spokenCell({ ja, speech }: { ja: RubyText; speech?: string }): RubyText {
  if (speech === undefined) {
    return ja;
  }

  return speech.includes('{')
    ? speech
    : spokenWord({
        kana: speech,
        kanji: rubyPlain(ja)
      });
}

/** The ruby segments, or `undefined` when the text has none (plain kana, Latin). */
export function rubySegments(markup: RubyText): RubySegment[] | undefined {
  const { ruby } = parseRubyText(markup);
  return ruby.length ? ruby : undefined;
}

/** The text spelled in kana: every segment's reading in place of its kanji. */
export function rubyReading(markup: RubyText): string {
  parseRubyText(markup);
  return markup.replace(SEGMENT, (_match, _base: string, reading: string) => reading);
}

/** Plain text plus ruby, for components that take the two apart (`renderJapaneseText`). */
export function rubyParts(markup: RubyText): { jp: string; ruby?: RubySegment[] } {
  const { text, ruby } = parseRubyText(markup);
  return ruby.length
    ? {
        jp: text,
        ruby
      }
    : { jp: text };
}

/** Plain text plus ruby as `{ text, ruby }` (`FuriganaText` props, quiz answers). */
export function rubyTextParts(markup: RubyText): { text: string; ruby?: RubySegment[] } {
  const { text, ruby } = parseRubyText(markup);
  return ruby.length
    ? {
        text,
        ruby
      }
    : { text };
}

/** A vocab word's kana: its `reading` override, else spelled from the ruby. */
export function vocabKana(item: Pick<VocabItem, 'word' | 'reading'>): string {
  return item.reading ?? rubyReading(item.word);
}

/** A vocab word's kanji form, or `undefined` for a word written in kana only. */
export function vocabKanji(item: Pick<VocabItem, 'word' | 'reading'>): string | undefined {
  const { text, ruby } = parseRubyText(item.word);
  return ruby.length || text !== vocabKana(item) ? text : undefined;
}

/** A vocab word's ruby segments (`undefined` for a kana-only word). */
export function vocabRuby(item: Pick<VocabItem, 'word'>): RubySegment[] | undefined {
  return rubySegments(item.word);
}

/** A headword split apart, the shape `VocabHeadword` and flashcards show. */
export type HeadwordParts = {
  kana: string;
  kanji?: string;
  ruby?: RubySegment[];
};

/** A vocab word's kana, kanji form and ruby (the last two left out when it has none). */
export function vocabHeadwordParts(item: Pick<VocabItem, 'word' | 'reading'>): HeadwordParts {
  const kanji = vocabKanji(item);
  const ruby = vocabRuby(item);

  return {
    kana: vocabKana(item),
    ...(kanji !== undefined && { kanji }),
    ...(ruby && { ruby })
  };
}
