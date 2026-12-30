import { ACCENT_BLUE, ACCENT_ORANGE } from '@/theme/accent-colors.ts';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { formatJapaneseDisplay, shownJapanese } from '@/utils/japanese-display.ts';
import type { RubySegment } from '@/types/course.ts';
import type { KanjiReadingPart } from '@/types/kanji.ts';
import { shownRuby } from '@/utils/number-ruby.ts';
import { parseRubyText, type RubyText } from '@/utils/ruby-text.ts';

/** Kana, kanji or a Japanese mark: a title or note without any is read in the page's language. */
const JAPANESE = /[\u3001-\u30ff\u3400-\u9fff\uff01-\uff9f]/;

export function hasJapanese(text: string): boolean {
  return JAPANESE.test(text);
}

const kanjiChar = /[\u4e00-\u9fff]/;

/** Blue + orange alternate on consecutive kanji; singles use blue. */
const RUBY_SEGMENT_COLORS = [ACCENT_BLUE, ACCENT_ORANGE] as const;

function rubySegmentRtStyle(toneIndex: number): CSSProperties {
  return {
    color: RUBY_SEGMENT_COLORS[toneIndex % RUBY_SEGMENT_COLORS.length]
  };
}

type RenderJapaneseTextOptions = {
  /** When false, keep furigana plain. Default: blue for singles, two-tone alternation for adjacent runs. */
  colorizeRuby?: boolean;
  /**
   * Keep the text's own spaces: grammar patterns, titles and explanations are written spaced to
   * explain (per the user's choice). Words, phrases and sentences drop them.
   */
  keepSpaces?: boolean;
};

type RubyMatch = {
  position: number;
  segment: RubySegment;
};

function collectRubyMatches(text: string, ruby: RubySegment[]): RubyMatch[] {
  const matches: RubyMatch[] = [];
  let position = 0;
  let rubyIndex = 0;

  while (position < text.length) {
    const segment = ruby[rubyIndex];

    if (segment && text.startsWith(segment.base, position)) {
      matches.push({
        position,
        segment
      });
      position += segment.base.length;
      rubyIndex += 1;
      continue;
    }

    position += 1;
  }

  return matches;
}

/** Assign tone indices: singles use blue (0); consecutive runs alternate blue/orange. */
function toneIndexByPosition(
  text: string,
  ruby: RubySegment[],
  colorize: boolean
): Map<number, number> {
  const toneByPosition = new Map<number, number>();

  if (!colorize) {
    return toneByPosition;
  }

  const matches = collectRubyMatches(text, ruby);
  let runStart = 0;

  while (runStart < matches.length) {
    let runEnd = runStart + 1;

    while (
      runEnd < matches.length &&
      matches[runEnd].position ===
        matches[runEnd - 1].position + matches[runEnd - 1].segment.base.length
    ) {
      runEnd += 1;
    }

    const run = matches.slice(runStart, runEnd);

    run.forEach((match, toneIndex) => {
      toneByPosition.set(match.position, toneIndex);
    });

    runStart = runEnd;
  }

  return toneByPosition;
}

/** Build jp + ruby segments from a kanji example word's parts (kana runs stay unrubied). */
export function kanjiPartsToRuby(parts: KanjiReadingPart[]): { jp: string; ruby: RubySegment[] } {
  const jp = parts.map((part) => part.text).join('');
  const ruby = parts
    .filter((part) => kanjiChar.test(part.text))
    .map((part) => ({
      base: part.text,
      reading: part.reading
    }));

  return {
    jp,
    ruby
  };
}

/** Render a kanji example word with furigana derived from its parts. */
export function renderKanjiExampleText(parts: KanjiReadingPart[]): ReactNode {
  const { jp, ruby } = kanjiPartsToRuby(parts);

  return renderJapaneseText(jp, ruby.length ? ruby : undefined);
}

function renderRubySegment(segment: RubySegment, position: number, toneIndex?: number): ReactNode {
  const rtStyle = toneIndex !== undefined ? rubySegmentRtStyle(toneIndex) : undefined;

  return (
    <ruby lang="ja" key={`ruby-${position}-${segment.base}`}>
      {segment.base}
      <rt style={rtStyle}>{segment.reading}</rt>
    </ruby>
  );
}

/**
 * Particle marks in display text: 〔を〕 shows a dropped particle in red with a slash across it,
 * 《に》 a kept particle in green.
 */
const PARTICLE_MARK = /〔([^〕]+)〕|《([^》]+)》/g;

/** A red slash drawn corner to corner across the dropped particle. */
const DROPPED_STYLE: CSSProperties = {
  color: '#d32f2f',
  textDecoration: 'none',
  backgroundImage:
    'linear-gradient(to bottom right, transparent calc(50% - 0.75px), #d32f2f calc(50% - 0.75px), #d32f2f calc(50% + 0.75px), transparent calc(50% + 0.75px))',
  backgroundSize: '80% 80%',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat'
};

const KEPT_STYLE: CSSProperties = {
  color: '#2e7d32',
  fontWeight: 700
};

function japaneseLangSpan(text: string, key?: string): ReactNode {
  const lang = JAPANESE.test(text) ? 'ja' : undefined;

  if (!text.includes('〔') && !text.includes('《')) {
    return (
      <span lang={lang} key={key}>
        {text}
      </span>
    );
  }

  // split() with two capture groups gives: plain, dropped, kept, plain, ...
  return (
    <span lang={lang} key={key}>
      {text.split(PARTICLE_MARK).map((piece, index) => (
        <Fragment key={index}>
          {piece !== undefined && index % 3 === 0 && piece}
          {piece !== undefined && index % 3 === 1 && <del style={DROPPED_STYLE}>{piece}</del>}
          {piece !== undefined && index % 3 === 2 && <span style={KEPT_STYLE}>{piece}</span>}
        </Fragment>
      ))}
    </span>
  );
}

/** Render Japanese surface text with optional per-kanji ruby from authored data. */
export function renderJapaneseText(
  jp: string,
  authoredRuby?: RubySegment[],
  options?: RenderJapaneseTextOptions
): ReactNode {
  const ruby = authoredRuby && shownRuby(authoredRuby);
  const text = shownJapanese(options?.keepSpaces ? jp : formatJapaneseDisplay(jp));

  if (!ruby?.length) {
    return japaneseLangSpan(text);
  }

  const colorize = options?.colorizeRuby !== false;
  const toneByPosition = toneIndexByPosition(text, ruby, colorize);
  const rendered: ReactNode[] = [];
  let position = 0;
  let rubyIndex = 0;
  let plainRun = '';

  const flushPlainRun = () => {
    if (plainRun.length === 0) {
      return;
    }

    rendered.push(japaneseLangSpan(plainRun, `plain-${rendered.length}`));
    plainRun = '';
  };

  while (position < text.length) {
    const segment = ruby[rubyIndex];

    if (segment && text.startsWith(segment.base, position)) {
      flushPlainRun();
      rendered.push(renderRubySegment(segment, position, toneByPosition.get(position)));
      position += segment.base.length;
      rubyIndex += 1;
      continue;
    }

    plainRun += text[position];
    position += 1;
  }

  flushPlainRun();

  if (rendered.length === 1) {
    return rendered[0];
  }

  return rendered;
}

/** Render ruby markup (`{本|ほん}です`, see `RubyText`) with its furigana. */
export function renderRubyText(markup: RubyText, options?: RenderJapaneseTextOptions): ReactNode {
  const { text, ruby } = parseRubyText(markup);

  return renderJapaneseText(text, ruby, options);
}
