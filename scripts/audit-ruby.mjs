import fs from 'fs';
import path from 'path';

/**
 * Ruby audit for course data. Japanese text carries its furigana inline as ruby
 * markup (`{田|た}{中|なか}さん`, see `src/utils/ruby-text.ts`), so the checks are:
 * every kanji sits inside a `{base|reading}`, the markup is well formed, one
 * segment covers one kanji, and a vocab `reading` override agrees with its word.
 */

const kanji = /[\u4e00-\u9fff]/;
/** Iteration mark 々 needs its own ruby segment (same as a kanji) for display. */
const needsRuby = /[\u4e00-\u9fff々]/;
const kanaWord =
  /(?:がくせい|せんせい|かいしゃいん|(?<=^|[は、。？「 ])なんですか|なんさい|おなまえ|しつれい|にほんご|にほんの|わたしの|あのひと|あのかた|ほん|じしょ|とけい|かさ|かぎ|えんぴつ|ざっし|きょうしつ|じむしょ|しょくどう|かいぎしつ|うけつけ|べんきょう|でんわ|なんじ)/;

const SEGMENT = /\{([^{}|]+)\|([^{}|]+)\}/g;
/** A single- or double-quoted string literal (Prettier picks double quotes when the text has a '). */
const STRING = `('(?:\\\\.|[^'\\\\])*'|"(?:\\\\.|[^"\\\\])*")`;
/** The text of a literal matched by `STRING`. */
const unescape = (literal) =>
  literal.slice(1, -1).replace(/\\(.)/g, (_m, char) => (char === 'n' ? '\n' : char));

/** Surface text, segments, and whether braces or bars are left over. */
function parseMarkup(markup) {
  const segments = [];
  const text = markup.replace(SEGMENT, (_m, base, reading) => {
    segments.push({
      base,
      reading
    });
    return base;
  });
  return {
    text,
    segments,
    malformed: /[{}|]/.test(text)
  };
}

/** Kanji / 々 left outside any `{base|reading}`. */
function misses(markup) {
  const outside = markup.replace(SEGMENT, '');
  return [...new Set([...outside].filter((char) => needsRuby.test(char)))];
}

/** The text spelled in kana, every segment's reading in place of its kanji. */
const spell = (markup) => markup.replace(SEGMENT, (_m, _base, reading) => reading);

const digit = /[0-9\uff10-\uff19]/;
const stripSpace = (s) => s.replace(/[\s\u3000]/g, '');

/**
 * A headword may list interchangeable kanji forms (速い／早い) while `reading`
 * holds the single shared kana, so accept any one alternative.
 */
function readingMatches(markup, reading) {
  const want = stripSpace(reading);
  return [markup, ...markup.split(/[、／]/)].some(
    (candidate) => stripSpace(spell(candidate)) === want
  );
}

function objectBounds(text, fromIndex) {
  let i = fromIndex;
  while (i >= 0 && text[i] !== '{') i -= 1;
  const objStart = i;
  let depth = 0;
  for (i = objStart; i < text.length; i += 1) {
    if (text[i] === '{') depth += 1;
    else if (text[i] === '}') {
      depth -= 1;
      if (depth === 0) return [objStart, i + 1];
    }
  }
  return [objStart, text.length];
}

/** The object literal holding the property at `index` (braces inside strings are markup, so skip them). */
function enclosingObject(text, index) {
  // Blank every string literal first: ruby markup braces would throw the depth count off.
  const blanked = text.replace(new RegExp(STRING, 'g'), (s) => `'${' '.repeat(s.length - 2)}'`);
  const [start, end] = objectBounds(blanked, index);
  return text.slice(start, end);
}

function scanChunk(chunk, label) {
  const issues = [];
  const malformed = (field, markup) =>
    issues.push({
      file: label,
      kind: 'markup-malformed',
      [field]: markup
    });

  // Sentences and other Japanese lines: every kanji needs ruby.
  // Grammar quiz questions (`clozes`) split a sentence into before / answer / after.
  for (const m of chunk.matchAll(
    new RegExp(`\\b(ja|display|titleJa|before|answer|after):\\s*${STRING}`, 'g')
  )) {
    const markup = unescape(m[2]);
    const { text, malformed: bad } = parseMarkup(markup);
    if (bad) {
      malformed(m[1], markup);
      continue;
    }
    if (m[1] === 'ja' && kanaWord.test(text))
      issues.push({
        file: label,
        kind: 'kana-jp',
        jp: text
      });
    const miss = misses(markup);
    if (miss.length)
      issues.push({
        file: label,
        kind: 'ruby-mismatch',
        [m[1]]: text,
        miss
      });
  }

  // Grammar quiz wrong choices: every kanji needs ruby too.
  for (const list of chunk.matchAll(/\bdistractors:\s*\[([^\]]*)\]/g)) {
    for (const m of list[1].matchAll(new RegExp(STRING, 'g'))) {
      const markup = unescape(m[1]);
      const { text, malformed: bad } = parseMarkup(markup);
      if (bad) {
        malformed('distractor', markup);
        continue;
      }
      const miss = misses(markup);
      if (miss.length)
        issues.push({
          file: label,
          kind: 'ruby-mismatch',
          distractor: text,
          miss
        });
    }
  }

  // Vocab headwords.
  for (const m of chunk.matchAll(new RegExp(`\\bword:\\s*${STRING}`, 'g'))) {
    const markup = unescape(m[1]);
    const { text: surface, malformed: bad } = parseMarkup(markup);
    if (bad) {
      malformed('word', markup);
      continue;
    }
    const miss = misses(markup);
    if (miss.length) {
      issues.push({
        file: label,
        kind: 'ruby-mismatch',
        word: surface,
        miss
      });
      continue;
    }
    const readingM = enclosingObject(chunk, m.index).match(new RegExp(`\\breading:\\s*${STRING}`));
    if (!readingM) continue;
    const reading = unescape(readingM[1]);
    if (kanji.test(reading)) {
      issues.push({
        file: label,
        kind: 'kana-has-kanji',
        word: surface,
        reading
      });
      continue;
    }
    if (spell(markup) === reading) {
      // `vocabKana` spells this already: the override only repeats it.
      issues.push({
        file: label,
        kind: 'redundant-reading',
        word: surface,
        reading
      });
      continue;
    }
    // A digit is spelled out in the reading (2階 -> にかい), so it cannot be rebuilt from ruby.
    if (digit.test(surface)) continue;
    if (!readingMatches(markup, reading)) {
      issues.push({
        file: label,
        kind: 'reading-mismatch',
        word: surface,
        reading,
        spelled: spell(markup)
      });
    }
  }

  for (const m of chunk.matchAll(new RegExp(`\\bpattern:\\s*${STRING}`, 'g'))) {
    const markup = unescape(m[1]);
    const { text: pattern, malformed: bad } = parseMarkup(markup);
    if (bad) {
      malformed('pattern', markup);
      continue;
    }
    const contrastsNanReadings = pattern.includes('なん') && pattern.includes('なに');
    if (/なん./.test(pattern) && !contrastsNanReadings) {
      issues.push({
        file: label,
        kind: 'pattern-kana',
        pattern
      });
    }
    const miss = misses(markup);
    if (miss.length)
      issues.push({
        file: label,
        kind: 'pattern-no-ruby',
        pattern,
        miss
      });
  }

  // Grammar titles and explanations quote Japanese inside Vietnamese and English prose.
  for (const m of chunk.matchAll(
    new RegExp(
      `\\b(explanation|title):\\s*(?:${STRING}|\\{\\s*vi:\\s*${STRING},\\s*en:\\s*${STRING}\\s*\\})`,
      'g'
    )
  )) {
    for (const literal of m.slice(2).filter(Boolean)) {
      const markup = unescape(literal);
      if (parseMarkup(markup).malformed) {
        malformed(m[1], markup.slice(0, 100));
        continue;
      }
      const miss = misses(markup);
      if (miss.length && m[1] === 'explanation') {
        issues.push({
          file: label,
          kind: 'explanation-ruby-mismatch',
          text: parseMarkup(markup).text.slice(0, 100),
          miss
        });
      }
    }
  }

  return issues;
}

const lessonFiles = [
  ...Array.from({ length: 25 }, (_, i) => [
    `src/constants/courses/n5/lessons-${i + 1}.ts`,
    `L${i + 1}`
  ]),
  ...Array.from({ length: 25 }, (_, i) => [
    `src/constants/courses/n4/lessons-${i + 26}.ts`,
    `L${i + 26}`
  ])
];
const sentenceFiles = ['n5', 'n4'].flatMap((level) => {
  const dir = `src/constants/courses/${level}/sentence-writing`;
  return fs
    .readdirSync(dir)
    .filter((file) => file.startsWith('lesson-') && file.endsWith('.ts'))
    .map((file) => [path.join(dir, file), `${level}/sw/${file}`]);
});
const all = [...lessonFiles, ...sentenceFiles].flatMap(([file, label]) =>
  scanChunk(fs.readFileSync(file, 'utf8'), label)
);

/**
 * One ruby segment per kanji, so adjacent readings alternate colors: a segment
 * covering several kanji (学生 = がくせい) shows one color. Only whole-word
 * readings that cannot be split per kanji (jukujikun) may stay one segment.
 */
const JUKUJIKUN = new Set([
  '今日',
  '明日',
  '昨日',
  '田舎',
  '風邪',
  '今朝',
  '今年',
  '大人',
  '土産',
  '部屋',
  '二十歳',
  '一人',
  '二人',
  '一日',
  '二日',
  '二十日',
  '眼鏡',
  '時計',
  '下手',
  '上手',
  '果物',
  '景色',
  '博士',
  '七夕',
  '紅葉',
  '相撲'
]);
const walkTs = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? walkTs(path.join(dir, entry.name))
        : entry.name.endsWith('.ts') && !entry.name.endsWith('.test.ts')
          ? [path.join(dir, entry.name)]
          : []
    );
const halfDigits = (text) =>
  text.replace(/[０-９]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0xfee0));

/** Numbers whose reading changes with the unit (よじ, ふつか, いっかい): one segment with the unit. */
const IRREGULAR = {
  時: (n) => [4, 7, 9].includes(n % 10),
  月: (n) => [4, 7, 9].includes(n),
  日: (n) => (n >= 1 && n <= 10) || [14, 20, 24].includes(n),
  人: (n) => n === 1 || n === 2 || n % 10 === 4,
  年: (n) => n < 100 && n % 10 === 4,
  分: (n) => [0, 1, 3, 4, 6, 8].includes(n % 10),
  回: (n) => [0, 1, 6, 8].includes(n % 10),
  階: (n) => [0, 1, 3, 6, 8].includes(n % 10),
  個: (n) => [0, 1, 6, 8].includes(n % 10),
  週: (n) => [0, 1, 8].includes(n % 10),
  歳: (n) => [0, 1, 8].includes(n % 10),
  冊: (n) => [0, 1, 8].includes(n % 10),
  本: (n) => [0, 1, 3, 6, 8].includes(n % 10),
  杯: (n) => [0, 1, 3, 6, 8].includes(n % 10),
  匹: (n) => [0, 1, 3, 6, 8].includes(n % 10)
};

/** `4{時|じ}` or `{4|よん}{時|じ}` where `{4時|よじ}` is meant. ２、３日 (a few days) and 分 as ぶん are regular. */
function splitIrregular(markup) {
  return [
    ...halfDigits(markup).matchAll(
      /(?<![\d,.])(、?)(?:\{(\d+)\|[^{}|]+\}|(\d+))\{(.)\|([^{}|]+)\}/g
    )
  ]
    .filter(([, comma, inside, bare, unit, reading]) => {
      const at = comma && unit === '日' && reading === 'にち';

      return (
        !at && reading !== 'ぶん' && reading !== 'げつ' && IRREGULAR[unit]?.(Number(inside ?? bare))
      );
    })
    .map(([text]) => text);
}

for (const file of [
  ...walkTs('src/constants/courses'),
  ...walkTs('src/features/kanji-n5'),
  ...walkTs('src/features/kanji-n4'),
  ...walkTs('src/constants/mock-tests'),
  ...walkTs('src/constants/listening')
]) {
  // Line by line, so an apostrophe in a comment cannot pair up with a quote further down.
  const strings = fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .flatMap((line) => [...line.matchAll(new RegExp(STRING, 'g'))]);

  for (const m of strings) {
    const markup = unescape(m[1]);
    if (!markup.includes('{')) continue;
    const { segments, malformed } = parseMarkup(markup);
    if (malformed && /\{[^{}]*\|/.test(markup)) {
      all.push({
        file,
        kind: 'markup-malformed',
        text: markup.slice(0, 100)
      });
    }
    // The mock tests keep the printed ３{日|か}, like the real paper.
    if (!file.includes('mock-tests')) {
      for (const text of splitIrregular(markup)) {
        all.push({
          file,
          kind: 'split-number',
          text
        });
      }
    }
    // Minutes are ぷん after 1, 3, 4, 6, 8, 0 and ふん after 2, 5, 7, 9.
    for (const [, digit, reading] of markup.matchAll(/([0-9０-９])\{分\|([ふぷ]ん)\}/g)) {
      if ((/[2579２５７９]/.test(digit) ? 'ふん' : 'ぷん') !== reading) {
        all.push({
          file,
          kind: 'minute-reading',
          text: markup.slice(0, 100)
        });
      }
    }
    for (const { base, reading } of segments) {
      const chars = [...base].filter((char) => needsRuby.test(char));
      if (chars.length > 1 && !JUKUJIKUN.has(base)) {
        all.push({
          file,
          kind: 'compound-segment',
          base,
          reading
        });
      }
    }
  }
}
console.log(JSON.stringify(all, null, 2));
console.error('count', all.length);

// `kana-jp` is advisory (some words are normally written in kana); every other kind fails.
const blocking = all.filter((issue) => issue.kind !== 'kana-jp');
if (blocking.length > 0) {
  console.error('blocking', blocking.length);
  process.exitCode = 1;
}
