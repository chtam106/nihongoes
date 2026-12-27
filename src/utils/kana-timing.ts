import { rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';

/** One mora of a VOICEVOX clip and when it starts, in ms: `['キョ', 120]`. */
export type MoraTime = readonly [mora: string, startMs: number];

/** A piece of a transcript line: a kanji with its reading, or one character. */
export type TimedUnit = {
  text: string;
  /** The furigana of a kanji. */
  reading?: string;
  /** When the voice reaches it, in ms from the start of the clip (none when it is not spoken). */
  startMs?: number;
};

/** The parts of a VOICEVOX audio query the timings come from. */
export type MoraQuery = {
  accent_phrases: {
    moras: { text: string; consonant_length?: number | null; vowel_length: number }[];
    pause_mora?: { vowel_length: number } | null;
    is_interrogative?: boolean;
  }[];
  prePhonemeLength: number;
  speedScale: number;
};

/** The rising vowel the engine adds to the end of a question (か？), in seconds. */
const RISING_END_SECONDS = 0.15;

/** When each mora of a query starts, as the engine will synthesize it. */
export function moraTimings(query: MoraQuery): MoraTime[] {
  const speed = query.speedScale || 1;
  let seconds = query.prePhonemeLength;
  const timings: MoraTime[] = [];

  for (const phrase of query.accent_phrases) {
    for (const mora of phrase.moras) {
      timings.push([mora.text, Math.round((seconds / speed) * 1000)]);
      seconds += (mora.consonant_length ?? 0) + mora.vowel_length;
    }

    if (phrase.is_interrogative) {
      seconds += RISING_END_SECONDS;
    }

    if (phrase.pause_mora) {
      seconds += phrase.pause_mora.vowel_length;
    }
  }

  return timings;
}

const SMALL_KANA = new Set('ァィゥェォャュョヮ');
const VOWEL_ROWS: readonly (readonly [string, string])[] = [
  ['a', 'アカガサザタダナハバパマヤラワャァヮ'],
  ['i', 'イキギシジチヂニヒビピミリィ'],
  ['u', 'ウクグスズツヅヌフブプムユルュゥヴ'],
  ['e', 'エケゲセゼテデネヘベペメレェ'],
  ['o', 'オコゴソゾトドノホボポモヨロヲョォ']
];

function toKatakana(text: string): string {
  return text.replace(/[\u3041-\u3096]/g, (char) => String.fromCharCode(char.charCodeAt(0) + 0x60));
}

/** The moras of a katakana run: a small kana joins the one before it (キョ). */
export function splitMoras(kana: string): string[] {
  const moras: string[] = [];

  for (const char of toKatakana(kana)) {
    if (!/[\u30a1-\u30fa\u30fc]/.test(char)) {
      continue;
    }

    if (SMALL_KANA.has(char) && moras.length > 0) {
      moras[moras.length - 1] += char;
    } else {
      moras.push(char);
    }
  }

  return moras;
}

function rawVowel(mora: string): string {
  const last = mora.at(-1) ?? '';

  if (last === 'ン') return 'n';
  if (last === 'ッ') return 'q';
  if (last === 'ー') return '-';

  return VOWEL_ROWS.find(([, row]) => row.includes(last))?.[0] ?? '?';
}

/**
 * The vowel each mora is heard as: a long-vowel mark takes the one before it, and so do the ウ of
 * おう / うう and the イ of えい, which are read as long vowels (とうきょう, せんせい).
 */
function heardVowels(moras: readonly string[]): string[] {
  const vowels: string[] = [];

  moras.forEach((mora, index) => {
    const own = rawVowel(mora);
    const before = vowels[index - 1];

    if (own === '-' || (mora === 'ウ' && (before === 'o' || before === 'u'))) {
      vowels.push(before ?? own);
    } else if (mora === 'イ' && before === 'e') {
      vowels.push('e');
    } else {
      vowels.push(own);
    }
  });

  return vowels;
}

const GAP_COST = 0.7;

/**
 * Pairs the moras the text spells with the moras the engine read (they differ where は is read
 * ワ, a long vowel is spelled ウ, ...), by the least-cost alignment: the same mora costs 0, the same
 * vowel 0.4, anything else 1, a mora left over 0.7. Returns the engine index of each text mora.
 */
function alignMoras(text: readonly string[], engine: readonly string[]): (number | undefined)[] {
  const textVowels = heardVowels(text);
  const engineVowels = heardVowels(engine);
  const rows = text.length + 1;
  const columns = engine.length + 1;
  const cost: number[][] = Array.from({ length: rows }, () => new Array<number>(columns).fill(0));

  for (let i = 1; i < rows; i++) cost[i][0] = i * GAP_COST;
  for (let j = 1; j < columns; j++) cost[0][j] = j * GAP_COST;

  const pair = (i: number, j: number) =>
    text[i] === engine[j] ? 0 : textVowels[i] === engineVowels[j] ? 0.4 : 1;

  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < columns; j++) {
      cost[i][j] = Math.min(
        cost[i - 1][j - 1] + pair(i - 1, j - 1),
        cost[i - 1][j] + GAP_COST,
        cost[i][j - 1] + GAP_COST
      );
    }
  }

  const matched: (number | undefined)[] = new Array(text.length).fill(undefined);
  let i = text.length;
  let j = engine.length;

  while (i > 0 && j > 0) {
    if (cost[i][j] === cost[i - 1][j - 1] + pair(i - 1, j - 1)) {
      matched[i - 1] = j - 1;
      i--;
      j--;
    } else if (cost[i][j] === cost[i - 1][j] + GAP_COST) {
      i--;
    } else {
      j--;
    }
  }

  return matched;
}

/**
 * The transcript pieces of a line: each kanji segment with its reading, each other character alone
 * (a small kana stays with the one before it).
 */
export function lineUnits(line: RubyText): TimedUnit[] {
  const { text, ruby = [] } = rubyTextParts(line);
  const units: TimedUnit[] = [];
  let cursor = 0;

  const pushPlain = (plain: string) => {
    for (const char of plain) {
      const previous = units.at(-1);

      // Learner spaces are not shown (formatJapaneseDisplay).
      if (char === ' ') {
        continue;
      }

      // A small kana is read with the one before it (しゅ, シャ): one piece.
      if (SMALL_KANA.has(toKatakana(char)) && previous && !previous.reading) {
        previous.text += char;
      } else {
        units.push({ text: char });
      }
    }
  };

  for (const segment of ruby) {
    const at = text.indexOf(segment.base, cursor);

    if (at < 0) {
      continue;
    }

    pushPlain(text.slice(cursor, at));
    units.push({
      text: segment.base,
      reading: segment.reading
    });
    cursor = at + segment.base.length;
  }
  pushPlain(text.slice(cursor));

  return units;
}

/**
 * A line's transcript pieces with the time the voice reaches each one, from the clip's mora
 * timings. A piece with no mora (punctuation) takes the time of the piece before it, so it is
 * marked as read with it; without timings every piece is left untimed.
 */
export function timedLineUnits(line: RubyText, timings?: readonly MoraTime[]): TimedUnit[] {
  const units = lineUnits(line);

  if (!timings?.length) {
    return units;
  }

  const textMoras: string[] = [];
  const owner: number[] = [];

  units.forEach((unit, index) => {
    for (const mora of splitMoras(unit.reading ?? unit.text)) {
      textMoras.push(mora);
      owner.push(index);
    }
  });

  const matched = alignMoras(
    textMoras,
    timings.map(([mora]) => mora)
  );
  const starts: (number | undefined)[] = new Array(units.length).fill(undefined);
  let last = 0;

  matched.forEach((engineIndex, moraIndex) => {
    const unit = owner[moraIndex];
    const time = engineIndex === undefined ? last : timings[engineIndex][1];

    last = time;
    starts[unit] ??= time;
  });

  let previous = 0;

  return units.map((unit, index) => {
    const startMs = starts[index] ?? previous;

    previous = startMs;

    return {
      ...unit,
      startMs
    };
  });
}

/** The piece the voice is on at `ms`: the last one it has reached (-1 before the first). */
export function currentUnitIndex(units: readonly TimedUnit[], ms: number): number {
  let current = -1;

  units.forEach((unit, index) => {
    if (unit.startMs !== undefined && unit.startMs <= ms && /[^、。？！「」・]/.test(unit.text)) {
      current = index;
    }
  });

  return current;
}
