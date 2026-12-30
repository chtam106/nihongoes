/**
 * Writes what a lesson page SHOWS, and the pages of every lesson before it, in an invented
 * language, for the learner check a new or edited lesson needs before it is done (see "Learner
 * check" in .claude/rules/learner-check.md). An agent already knows Japanese, so it would never
 * notice a gap in the original lesson. The kana table's rows and columns stay rows and columns,
 * so conjugation rules still work.
 *
 * The text is read from the running site, with the translations open, never from the data files:
 * a learner agent must not know anything the page does not show, but for the names of the people
 * in a conversation, where the page shows an icon color (both per the user's choice). Every
 * lesson comes from the local server at --url, never from the live site, which lags behind the edits.
 *
 *   pnpm lesson:learners <out-dir> --lesson 14 --url http://localhost:3000
 *   pnpm lesson:learners <out-dir> --only 2,14               (just these lessons, not 1 to N)
 *   pnpm lesson:learners <out-dir> --lesson 14 --exam-vi vi.txt
 *   pnpm lesson:learners <out-dir> --exercises 26             (its exercises, no browser)
 *   pnpm lesson:learners --encode exam.txt                    (prints an exam file encoded)
 *   pnpm lesson:learners --decode "fudimo fokorika."
 *
 * Writes <out-dir>/vi (lesson-NN.txt and exam.txt: all a learner may read) and
 * <out-dir>/original (the same pages in Japanese, for lesson-qa). In an exam file, Japanese goes
 * in kana between ‹ and ›; keep the answer key out of these folders. Needs Chrome or Edge.
 *
 * Never change the invented language (KANA, SIGNS, NAMES, HINTS): the learners' notebooks in
 * .learners are written in it.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium, type Page } from '@playwright/test';
import { getCourse } from '@/constants/courses';
import { getSentenceWriting } from '@/constants/courses/sentence-writing';
import { shownJapanese } from '@/utils/japanese-display';
import { shownRuby } from '@/utils/number-ruby';
import type { Lesson } from '@/types/course';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    lesson: { type: 'string' },
    url: {
      type: 'string',
      default: 'http://localhost:3000'
    },
    only: { type: 'string' },
    encode: { type: 'string' },
    'exam-vi': { type: 'string' },
    decode: { type: 'string' },
    exercises: { type: 'string' }
  }
});

const VOWELS = {
  a: 'o',
  i: 'e',
  u: 'a',
  e: 'i',
  o: 'u'
} as Record<string, string>;

/** [kana row, invented consonant, vowels of the row (default aiueo)]. */
const KANA_ROWS: [string, string, string?][] = [
  ['あいうえお', ''],
  ['かきくけこ', 'f'],
  ['がぎぐげご', 'v'],
  ['さしすせそ', 'k'],
  ['ざじずぜぞ', 'g'],
  ['たちつてと', 'l'],
  ['だぢづでど', 'r'],
  ['なにぬねの', 'z'],
  ['はひふへほ', 'm'],
  ['ばびぶべぼ', 'n'],
  ['ぱぴぷぺぽ', 'b'],
  ['まみむめも', 's'],
  ['やゆよ', 'j', 'auo'],
  ['らりるれろ', 'd'],
  ['わを', 't', 'ao']
];
const SMALL_Y: Record<string, string> = {
  ゃ: 'a',
  ゅ: 'u',
  ょ: 'o'
};
const SMALL_VOWEL: Record<string, string> = {
  ぁ: 'a',
  ぃ: 'i',
  ぅ: 'u',
  ぇ: 'e',
  ぉ: 'o'
};
const SIGNS: Record<string, string> = {
  ん: 'h',
  っ: 'q',
  ー: ':',
  '。': '.',
  '、': ',',
  '？': '?',
  '「': '"',
  '」': '"',
  '（': '(',
  '）': ')',
  '〜': '~',
  '～': '~',
  '・': ' / '
};

const KANA = new Map(
  KANA_ROWS.flatMap(([row, consonant, vowels = 'aiueo']) =>
    [...row].map((kana, index) => [kana, [consonant, VOWELS[vowels[index]]] as const] as const)
  )
);

function encodeKana(text: string): string {
  const chars = [...text].map((char) =>
    char >= 'ァ' && char <= 'ヴ' ? String.fromCharCode(char.charCodeAt(0) - 0x60) : char
  );
  let out = '';
  for (let index = 0; index < chars.length; index++) {
    const char = chars[index];
    const next = chars[index + 1];
    const sound = char === 'ゔ' ? (['n', VOWELS.u] as const) : KANA.get(char);
    if (!sound) {
      out += SMALL_VOWEL[char] ? VOWELS[SMALL_VOWEL[char]] : (SIGNS[char] ?? char);
    } else if (SMALL_Y[next]) {
      out += `${sound[0]}j${VOWELS[SMALL_Y[next]]}`;
      index++;
    } else if (SMALL_VOWEL[next]) {
      out += sound[0] + VOWELS[SMALL_VOWEL[next]];
      index++;
    } else {
      out += sound.join('');
    }
  }
  return out;
}

function decode(text: string): string {
  const kana = new Map([...KANA].map(([char, sound]) => [sound.join(''), char]));
  const small = new Map(Object.entries(SMALL_Y).map(([char, vowel]) => [VOWELS[vowel], char]));
  return text.replace(/[a-z]?j?[aeiou]|[hq:]/gi, (match) => {
    const sound = match.toLowerCase();
    if (sound === 'h') return 'ん';
    if (sound === 'q') return 'っ';
    if (sound === ':') return 'ー';
    if (sound.length === 3) return (kana.get(`${sound[0]}e`) ?? '?') + small.get(sound[2]);
    return kana.get(sound) ?? match;
  });
}

const MARKUP = /\{([^{}|]*)\|([^{}]*)\}/g;
const toKana = (text: string) => text.replace(MARKUP, '$2');
const toSurface = (text: string) => text.replace(MARKUP, '$1');

/** Words in the lesson text that would give the language away, and the kana of each name. */
const NAMES: Record<string, string> = {
  Miller: 'ミラー',
  Santos: 'サントス',
  Yamada: 'やまだ',
  Sato: 'さとう',
  Tanaka: 'たなか',
  Suzuki: 'すずき',
  Matsumoto: 'まつもと',
  Kimura: 'きむら',
  Maria: 'マリア',
  Alex: 'アレックス',
  Karina: 'カリナ',
  Midoricho: 'みどりちょう',
  Tokyo: 'とうきょう',
  Osaka: 'おおさか',
  Kyoto: 'きょうと',
  Nara: 'なら',
  Kobe: 'こうべ',
  Hokkaido: 'ほっかいどう',
  Shinkansen: 'しんかんせん',
  Kyushu: 'きゅうしゅう',
  Okinawa: 'おきなわ',
  Fuji: 'ふじ',
  'Phú Sĩ': 'ふじ',
  Sakura: 'さくら',
  Satō: 'さとう',
  Takahashi: 'たかはし',
  Watanabe: 'わたなべ',
  Itō: 'いとう',
  Yamamoto: 'やまもと',
  Nakamura: 'なかむら',
  Kobayashi: 'こばやし',
  Katō: 'かとう',
  Yoshida: 'よしだ',
  Sasaki: 'ささき',
  Saitō: 'さいとう',
  Yamaguchi: 'やまぐち',
  Inoue: 'いのうえ',
  Hayashi: 'はやし',
  Shimizu: 'しみず',
  Keiji: 'けいじ',
  Shirooka: 'しろおか',
  Tadashige: 'ただしげ',
  Murayama: 'むらやま',
  sake: 'さけ',
  yen: 'えん'
};
const HINTS: [RegExp, string][] = [
  [/Nhật Bản|(?<!sinh |Sinh |chủ |Chủ )Nhật/g, 'Zemuh'],
  [/Japanese/g, 'Zemuhese'],
  [/Japan/g, 'Zemuh'],
  [/chữ Hán/g, 'chữ viết cổ'],
  [/kanji/gi, 'old letters'],
  [/JLPT N\d|\b(?<=[Ii]n |other |Trong |từ )N[45]\b/g, 'K5'],
  [/hiragana|katakana/gi, 'letters']
];

/** Reading of every kanji run the lessons mark up, for the bare kanji in names and glosses. */
/** Course markup as the page shows it: no spaces, か。 for か？, no furigana over a plain number. */
function shownMarkup(markup = ''): string {
  return shownJapanese(markup.replace(/\s+/g, '')).replace(
    /\{([^{}|]+)\|([^{}|]+)\}/g,
    (_, base: string, reading: string) => {
      const [segment] = shownRuby([
        {
          base,
          reading
        }
      ]);
      if (!segment) return base;
      return `${base.slice(0, -segment.base.length)}{${segment.base}|${segment.reading}}`;
    }
  );
}

/** A learner may know who is talking: puts the speaker's name in place of the icon color. */
function withSpeakerNames(lines: string[], lesson: Lesson): string[] {
  // In page order, so a line that two scenes share still gets its own speaker.
  const pending = (lesson.conversation ?? []).flatMap((scene) =>
    scene.lines.map((line) => ({
      text: shownMarkup(line.ja),
      name: scene.speakers.find((speaker) => speaker.id === line.speakerId)?.name
    }))
  );
  const start = lines.findIndex((line) => /^## (Hội thoại|Conversation)/.test(line));
  return lines.map((line, index) => {
    const text = line.replace(/^\(speaker \d\) /, '').replace(/\s/g, '');
    if (start < 0 || index <= start || text !== pending[0]?.text) return line;
    return line.replace(/^\(speaker \d\)/, `(${pending.shift()?.name})`);
  });
}

/**
 * The reading practice page shows one question at a time, so its text comes from the data: every
 * passage and question the learner gets to see, in order.
 */
function readingScreens(lesson: Lesson): string[] {
  return (lesson.reading ?? []).flatMap((passage) => [
    `# Luyện đọc hiểu: ${shownMarkup(passage.titleJa)}`,
    passage.title,
    ...passage.lines.flatMap((line) => [shownMarkup(line.ja), line.meaning]),
    ...passage.questions.flatMap((question, index) => [
      `${index + 1}. ${shownMarkup(question.ja)} ${question.question}`,
      ...question.choices.map((choice) => `- ${shownMarkup(choice.ja)} ${choice.label}`)
    ])
  ]);
}

/** The grammar quiz and the sentence writing of a lesson as the learner meets them, and the key. */
function exercisesOf(lesson: Lesson): { screen: string[]; key: string[] } {
  const writing = getSentenceWriting(lesson.number > 25 ? 'n4' : 'n5', lesson.id, 'vi');
  const clozes = lesson.grammar.flatMap((point) => point.clozes ?? []);
  const sentences = writing
    ? [...writing.grammar.flatMap((group) => group.items), ...(writing.phrases ?? [])]
    : [];
  const screen = ['# Điền từ'];
  const key = ['# Điền từ'];

  clozes.forEach((cloze, index) => {
    // A fixed order that moves the answer from question to question.
    const choices: string[] = [...cloze.distractors];
    const place = (index * 7 + 2) % 4;
    choices.splice(place, 0, cloze.answer);
    screen.push(
      `${index + 1}. ${shownMarkup(cloze.before)} ____ ${shownMarkup(cloze.after)}`,
      `(${cloze.meaning})`,
      ...choices.map((choice, at) => `${'ABCD'[at]}. ${shownMarkup(choice)}`)
    );
    key.push(`${index + 1}. ${'ABCD'[place]} ${toSurface(cloze.answer)}`);
  });
  screen.push('# Viết câu');
  key.push('# Viết câu');
  sentences.forEach(({ prompt, ja }, index) => {
    screen.push(`${index + 1}. ${prompt}`);
    key.push(`${index + 1}. ${toSurface(ja)}`);
  });
  return {
    screen,
    key
  };
}

function readingsOf(lessons: Lesson[]): Map<string, string> {
  const readings = new Map([
    ['行きます', 'いきます'],
    ['運転手', 'うんてんしゅ'],
    ['同僚', 'どうりょう']
  ]);
  const visit = (value: unknown) => {
    if (typeof value === 'string') {
      for (const [run] of value.matchAll(/(?:\{[^{}|]*\|[^{}]*\}[ぁ-ん]{0,3})+/g)) {
        for (const text of [run, run.replace(/[ぁ-ん]+$/, '')]) {
          readings.set(toSurface(text), toKana(text));
        }
      }
      for (const [, base, reading] of value.matchAll(MARKUP)) {
        if (!readings.has(base)) readings.set(base, reading);
      }
    } else if (value && typeof value === 'object') {
      Object.values(value).forEach(visit);
    }
  };
  visit(lessons);
  return readings;
}

function encoder(lessons: Lesson[]) {
  const readings = readingsOf(lessons);
  const runs = [...readings.keys()].sort((a, b) => b.length - a.length);

  return (text: string) => {
    // As a suffix this kanji is read じん; the page shows it with no furigana.
    const suffixed = text.replace(/[〜～]人|\(人\)/g, (match) => match.replace('人', 'じん'));
    const spaced = toKana(suffixed).replace(/([。、])(?=[^\s」）)])/g, '$1 ');
    let kana = '';
    for (let index = 0; index < spaced.length; ) {
      const run =
        /[一-龠々]/.test(spaced[index]) && runs.find((entry) => spaced.startsWith(entry, index));
      kana += run ? readings.get(run) : spaced[index];
      index += run ? run.length : 1;
    }
    let out = encodeKana(kana);
    for (const [name, reading] of Object.entries(NAMES)) {
      const word = encodeKana(reading);
      const shown = /^[A-Z]/.test(name) ? word[0].toUpperCase() + word.slice(1) : word;
      out = out.replace(new RegExp(`(?<![\\p{L}])${name}(?![\\p{L}])`, 'gu'), shown);
    }
    for (const [pattern, word] of HINTS) out = out.replace(pattern, word);
    return out;
  };
}

/**
 * Runs in the page: the visible text of `main`, one line per block, furigana as `{漢|かん}`. Only
 * the kanji list under a word is left out, since the glyphs would give the language away.
 */
function readScreen(): string[] {
  const lines: string[] = [];
  const speakers: string[] = [];
  let line = '';
  const flush = () => {
    if (line.trim()) lines.push(line.trim());
    line = '';
  };
  const visit = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      line += node.textContent;
      return;
    }
    if (!(node instanceof Element)) return;
    // A dropped particle is crossed out on the page.
    if (node.nodeName === 'DEL') {
      line += `~~${node.textContent}~~`;
      return;
    }
    const style = getComputedStyle(node);
    if (style.display === 'none' || style.visibility === 'hidden') return;
    // The kanji list under a word sits below a dashed line.
    if (style.borderTopStyle === 'dashed') return;
    if (node.id === 'practice' || node.closest('nav, button, footer')) return;
    if (node instanceof SVGElement) {
      // The page tells speakers apart by icon color, never by name.
      // By its drawing: a production build has no data-testid.
      if (!node.querySelector('path[d^="M9 13c2.21"]')) return;
      if (!speakers.includes(style.color)) speakers.push(style.color);
      line += `(speaker ${speakers.indexOf(style.color) + 1}) `;
      return;
    }
    if (node.tagName === 'RUBY') {
      const reading = [...node.querySelectorAll('rt')].map((rt) => rt.textContent).join('');
      const base = [...node.childNodes]
        .filter((child) => !['RT', 'RP'].includes(child.nodeName))
        .map((child) => child.textContent)
        .join('');
      line += `{${base}|${reading}}`;
      return;
    }
    const block = !style.display.startsWith('inline');
    if (block && !node.previousElementSibling?.querySelector('svg')) flush();
    if (/^H[1-3]$/.test(node.tagName)) line += `${'#'.repeat(Number(node.tagName[1]))} `;
    node.childNodes.forEach(visit);
    if (block && line.trim() && !line.endsWith(') ')) flush();
  };
  const main = document.querySelector('main');
  if (main) visit(main);
  flush();
  return lines
    .flatMap((text, index) => {
      if (/^\(speaker \d\)$/.test(text)) return [];
      const speaker = /^\(speaker \d\)$/.exec(lines[index - 1] ?? '');
      return [speaker ? `${speaker[0]} ${text}` : text];
    })
    .flatMap((text) => text.split('\n'))
    .filter((text) => /[\p{L}\p{N}]/u.test(text));
}

async function screenOf(page: Page, path: string, site: string): Promise<string[]> {
  const open = () => page.goto(new URL(`/vi${path}`, site).href, { waitUntil: 'load' });
  let response = await open();
  // A dev server can fail once while it compiles two pages at a time.
  if (response && response.status() >= 500) response = await open();
  if (!response?.ok()) throw new Error(`${path}: ${response?.status()}`);
  await page.waitForTimeout(300);
  // Open every translation, as a learner would.
  await page.evaluate(() => {
    document.querySelectorAll<HTMLElement>('main button').forEach((button) => {
      const label = (button.getAttribute('aria-label') ?? button.textContent ?? '').trim();
      if (label === 'Hiện bản dịch' || label === 'Show translation') button.click();
    });
  });
  await page.waitForTimeout(300);
  // tsx keeps function names with a helper the page does not have.
  await page.evaluate('globalThis.__name = (value) => value');
  return page.evaluate(readScreen);
}

/** Kana before a kanji word marks a word break on the page; written in letters it needs a space. */
const withWordBreaks = (text: string) =>
  text.replace(/([ぁ-んァ-ヶー}])(?=\{)/g, (char, _, at) =>
    char === '}' || at === 0 ? char : `${char} `
  );

if (values.decode) {
  console.log(decode(values.decode));
} else if (values.encode) {
  const encode = encoder([...getCourse('n5', 'vi').lessons, ...getCourse('n4', 'vi').lessons]);
  const text = readFileSync(values.encode, 'utf8');
  console.log(text.replace(/‹([^›]*)›/g, (_, japanese: string) => encode(japanese)));
} else if (positionals[0] && values.exercises) {
  const all = [...getCourse('n5', 'vi').lessons, ...getCourse('n4', 'vi').lessons];
  const lesson = all.find(({ number }) => number === Number(values.exercises));
  if (!lesson) throw new Error('--exercises takes a lesson number');
  const encode = encoder(all);
  const { screen, key } = exercisesOf(lesson);
  const name = `bai-tap-${String(lesson.number).padStart(2, '0')}.txt`;
  for (const folder of ['vi', 'original']) {
    mkdirSync(join(positionals[0], folder), { recursive: true });
  }
  writeFileSync(
    join(positionals[0], 'vi', name),
    screen.map((line) => encode(withWordBreaks(line))).join('\n')
  );
  writeFileSync(join(positionals[0], 'original', `dap-an-${name}`), key.join('\n'));
} else if (!positionals[0] || !(values.lesson || values.only)) {
  console.error('Usage: pnpm lesson:learners <out-dir> (--lesson N | --only 2,14) [--exam-vi f]');
  process.exit(1);
} else {
  const outDir = positionals[0];
  // Lesson numbers run on from N5 (1-25) to N4 (26-50).
  const all = [...getCourse('n5', 'vi').lessons, ...getCourse('n4', 'vi').lessons];
  const only = values.only?.split(',').map(Number);
  const lessons = all.filter(({ number }) =>
    only ? only.includes(number) : number <= Number(values.lesson)
  );
  const encode = encoder(all);
  const browser = await chromium
    .launch({ channel: 'chrome' })
    .catch(() => chromium.launch({ channel: 'msedge' }));
  mkdirSync(join(outDir, 'original'), { recursive: true });

  const writeLessons = async () => {
    const context = await browser.newContext({
      viewport: {
        width: 1280,
        height: 900
      }
    });
    const page = await context.newPage();
    // A dev server with a broken cache reloads the page again and again: drop only that order.
    await page.routeWebSocket(/\/_next\/.*hmr/, (socket) => {
      const server = socket.connectToServer();
      server.onMessage((message) => {
        if (!String(message).startsWith('{"type":"reloadPage"')) socket.send(message);
      });
    });
    mkdirSync(join(outDir, 'vi'), { recursive: true });

    for (const lesson of lessons) {
      const level = lesson.number > 25 ? 'n4' : 'n5';
      const path = `/${level}/${lesson.id}`;
      const lines = withSpeakerNames(await screenOf(page, path, values.url), lesson);
      // Pages the lesson sends the learner to: its guides, then its reading practice.
      const guides = lesson.grammar.flatMap((point) => (point.link ? [point.link.href] : []));
      for (const href of new Set(guides)) lines.push(...(await screenOf(page, href, values.url)));
      lines.push(...readingScreens(lesson));

      const name = `lesson-${String(lesson.number).padStart(2, '0')}.txt`;
      const number = (line: string, index: number) => `[${lesson.number}.${index + 1}] ${line}`;
      writeFileSync(join(outDir, 'original', `vi-${name}`), lines.map(number).join('\n'));
      writeFileSync(
        join(outDir, 'vi', name),
        lines.map((line, index) => number(encode(withWordBreaks(line)), index)).join('\n')
      );
    }
    await context.close();
    const exam = values['exam-vi'];
    if (exam) {
      const text = readFileSync(exam, 'utf8');
      writeFileSync(
        join(outDir, 'vi', 'exam.txt'),
        text.replace(/‹([^›]*)›/g, (_, japanese: string) => encode(japanese))
      );
    }
  };
  await writeLessons();
  await browser.close();
}
