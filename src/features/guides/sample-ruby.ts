/** One kanji with its reading: `{書|か}`. */
const SEGMENT = /\{([^{}|]+)\|[^{}|]+\}/g;

/** The ruby segments of some texts: `{書|か}きます` gives `{書|か}`. */
export function rubySegmentsIn(texts: readonly string[]): string[] {
  return Array.from(new Set(texts.flatMap((text) => text.match(SEGMENT) ?? [])));
}

/** Some content with every text in it put through `change`. */
function mapTexts<T>(content: T, change: (text: string) => string): T {
  if (typeof content === 'string') {
    return change(content) as T;
  }

  if (Array.isArray(content)) {
    return content.map((item) => mapTexts(item, change)) as T;
  }

  if (content !== null && typeof content === 'object') {
    return Object.fromEntries(
      Object.entries(content).map(([key, value]) => [key, mapTexts(value, change)])
    ) as T;
  }

  return content;
}

/**
 * Some content with the furigana of the given segments taken off in every text: `{書|か}かない`
 * becomes `書かない`. A guide shows the reading of its sample words once, where it names them,
 * and no more after that (per the user's choice); the other words keep theirs.
 */
export function withoutRuby<T>(content: T, segments: readonly string[]): T {
  return mapTexts(content, (text) =>
    segments.reduce(
      (result, segment) => result.split(segment).join(segment.replace(SEGMENT, '$1')),
      text
    )
  );
}

/** U+2060, a character with no width that forbids a line break where it stands. */
const WORD_JOINER = '\u2060';

/**
 * Some content with every `〜` tied to the word after it: `〜そうです` never breaks into a `〜` at
 * the end of one line and `そうです` at the start of the next.
 */
export function withTiedWaveDash<T>(content: T): T {
  return mapTexts(content, (text) =>
    text.replace(/〜(?=[\u3040-\u30ff\u3400-\u9fff{])/g, `〜${WORD_JOINER}`)
  );
}
