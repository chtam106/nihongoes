/**
 * Measures the Kanji N5 pages on a running site and lists the layout faults an eye misses on a
 * screenshot. Run it after every UI change (the dev server must be up):
 *   pnpm kanji-n5:ui                        (every unit, both languages, 375px and 1280px)
 *   pnpm kanji-n5:ui --unit 3 --url http://localhost:3050 --widths 360,375
 *   pnpm kanji-n5:ui --series n4 --url http://localhost:3070   (Kanji N4)
 *   pnpm kanji-n5:ui --unit 3 --styles      (also lists every text style in use: size, weight, color)
 * Needs Chrome. Ends with 1 when something is found. A fault found by hand that can be measured
 * gets a check here, so it is caught in every later unit.
 */
/* global document, getComputedStyle, innerWidth, NodeFilter -- `measure` runs in the page. */
import fs from 'node:fs';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';

const { values } = parseArgs({
  options: {
    url: {
      type: 'string',
      default: 'http://localhost:3050'
    },
    unit: { type: 'string' },
    /** `n5` or `n4`: which series of units. */
    series: {
      type: 'string',
      default: 'n5'
    },
    styles: {
      type: 'boolean',
      default: false
    },
    widths: {
      type: 'string',
      default: '375,1280'
    }
  }
});

const CHECKS = {
  overflow: 'Trang tràn ngang',
  furigana: 'Furigana sát hoặc chạm viền trên của khung (dưới 5px)',
  uneven: 'Thẻ cùng hàng nhưng dòng bên trong lệch nhau',
  middle: 'Chữ một dòng không nằm giữa khung theo chiều dọc',
  table: 'Bảng rộng hơn khung chứa nó (cột cuối bị khuất)',
  split: 'Từ trong câu tiếng Nhật bị cắt đôi khi xuống dòng',
  cut: 'Từ tiếng Nhật bị ngắt giữa chừng',
  tail: 'Câu tiếng Nhật xuống dòng chỉ còn một chữ',
  left: 'Các câu hỏi không thẳng mép trái',
  number: 'Số câu không thẳng chân chữ với đề (lệch trên 3px)',
  edge: 'Chữ sát mép khung (dưới 4px)',
  line: 'Đường kẻ giữa tranh và chữ bên dưới',
  orphan: 'Hàng cuối của bảng nét chỉ còn một ô',
  clipped: 'Chữ bị cắt mất',
  contrast: 'Màu chữ khó đọc trên nền (tương phản dưới 4.4, chữ lớn dưới 3)',
  touch: 'Vùng chạm dưới 40px trên điện thoại',
  small: 'Chữ dưới 16px ngoài furigana, chú thích và số thứ tự'
};

/** Runs in the page: every fault as [check, part of the page, what]. */
function measure() {
  const faults = [];
  /** Text style -> the parts that use it and an example. */
  const styles = {};
  const seen = new Set();
  const add = (check, element, what) => {
    const part = element.closest('section')?.id ?? '-';
    const key = `${check}|${part}|${what}`;

    if (!seen.has(key)) {
      seen.add(key);
      faults.push([check, part, what]);
    }
  };
  const main = document.querySelector('main');
  const words = (element) => element.textContent.replace(/\s+/g, ' ').trim().slice(0, 24);
  const box = (element) => element.getBoundingClientRect();
  const visible = (element) => {
    const rect = box(element);

    return rect.width > 1 && rect.height > 1 && getComputedStyle(element).visibility !== 'hidden';
  };
  /** The nearest box a reader sees around some text: a border, a background or a shadow. */
  const frameOf = (element) => {
    for (let node = element; node && node !== main; node = node.parentElement) {
      const style = getComputedStyle(node);
      const inline = style.display === 'inline';

      if (
        !inline &&
        (parseFloat(style.borderTopWidth) > 0 ||
          !['rgba(0, 0, 0, 0)', 'transparent'].includes(style.backgroundColor) ||
          style.boxShadow !== 'none')
      ) {
        return node;
      }
    }

    return null;
  };

  const channels = (color) => (color.match(/[\d.]+/g) ?? [0, 0, 0, 0]).map(Number);
  /** `[r, g, b, a]` laid over an opaque color. */
  const over = ([r, g, b, a = 1], [r2, g2, b2]) => [
    r * a + r2 * (1 - a),
    g * a + g2 * (1 - a),
    b * a + b2 * (1 - a)
  ];
  const backgroundOf = (element) => {
    const layers = [];

    for (let node = element; node; node = node.parentElement) {
      const layer = channels(getComputedStyle(node).backgroundColor);
      layers.push(layer);

      if ((layer[3] ?? 1) === 1) {
        break;
      }
    }

    return layers.reduceRight((below, layer) => over(layer, below), [255, 255, 255]);
  };
  const luminance = (color) => {
    const [r, g, b] = color.map((value) => {
      const share = value / 255;

      return share <= 0.03928 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    });

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const sideways = document.documentElement.scrollWidth - innerWidth;

  if (sideways > 0) {
    add('overflow', main, `${sideways}px`);
  }

  // A drawing and the words under it are one card: no line between them (Units 5, 13, 14, 16 had one).
  for (const drawing of main.querySelectorAll('figure img')) {
    const under = drawing.nextElementSibling;

    if (
      under?.textContent.trim() &&
      box(drawing).width > 60 &&
      (parseFloat(getComputedStyle(under).borderTopWidth) > 0 ||
        // A drawing with a frame all around is not cut from its words.
        (parseFloat(getComputedStyle(drawing).borderBottomWidth) > 0 &&
          parseFloat(getComputedStyle(drawing).borderTopWidth) === 0))
    ) {
      add('line', under, words(under));
    }
  }

  for (const table of main.querySelectorAll('table')) {
    const hidden = table.parentElement.scrollWidth - table.parentElement.clientWidth;

    if (hidden > 0) {
      add('table', table, `${words(table)} (${hidden}px)`);
    }
  }

  for (const reading of main.querySelectorAll('rt')) {
    const frame = visible(reading) && frameOf(reading.parentElement);

    if (frame && getComputedStyle(reading).writingMode === 'horizontal-tb') {
      const room = Math.round(box(reading).top - box(frame).top);
      // The black label and the flat word card are tight on purpose and have no line above.
      const drawn = parseFloat(getComputedStyle(frame).borderTopWidth) > 0;

      if (room < (drawn || !frame.closest('h2, [role=button]') ? 5 : 3)) {
        add('furigana', frame, `${words(frame)} (${room}px)`);
      }
    }
  }

  // Boxes side by side with the same parts: part n of each should stand at the same height.
  for (const parent of main.querySelectorAll('*')) {
    const cards = [...parent.children].filter(
      (child) =>
        visible(child) &&
        child.children.length > 1 &&
        frameOf(child) === child &&
        // The cells of a table stand level by the foot of their letters, with or without furigana.
        !(child.matches('td, th') && getComputedStyle(child).verticalAlign === 'baseline')
    );
    const rows = Map.groupBy(cards, (card) => Math.round(box(card).top));

    for (const row of rows.values()) {
      const parts = Math.min(...row.map((card) => card.children.length));

      for (let index = 0; row.length > 1 && index < parts; index += 1) {
        const tops = row.map((card) => box(card.children[index]).top - box(card).top);

        if (Math.max(...tops) - Math.min(...tops) > 3) {
          add('uneven', parent, `${row.map(words).join(' / ')}`);
          break;
        }
      }
    }
  }

  for (const word of main.querySelectorAll('ruby')) {
    if (word.getClientRects().length > 1) {
      add('cut', word, words(word));
    }
  }

  // A frame that holds one Japanese word only (a choice, a table cell, a price) keeps it on a line.
  const range = document.createRange();
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent.trim();
    const parent = node.parentElement;

    if (
      text &&
      visible(parent) &&
      parent.closest('section') &&
      !parent.closest('svg, [role=status], [aria-disabled=true]')
    ) {
      const { fontSize, fontWeight, color } = getComputedStyle(parent);
      const background = backgroundOf(parent);
      const [light, dark] = [
        luminance(over(channels(color), background)),
        luminance(background)
      ].sort((a, b) => b - a);
      const contrast = (light + 0.05) / (dark + 0.05);
      const large = parseFloat(fontSize) >= (Number(fontWeight) >= 700 ? 18.66 : 24);

      if (contrast < (large ? 3 : 4.4)) {
        add('contrast', parent, `${text.slice(0, 24)} (${contrast.toFixed(1)}, ${color})`);
      }

      const kind = `${parent.closest('rt') ? 'furigana ' : ''}${fontSize} đậm ${fontWeight} ${color}`;
      const use = (styles[kind] ??= {
        parts: [],
        example: text.slice(0, 20),
        count: 0
      });
      use.count += 1;

      if (!use.parts.includes(parent.closest('section').id)) {
        use.parts.push(parent.closest('section').id);
      }
    }

    if (
      !text ||
      !visible(parent) ||
      parent.closest('rt, svg, [role=status]') ||
      !parent.closest('section')
    ) {
      continue;
    }

    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((rect) => rect.width > 1);
    const style = getComputedStyle(parent);
    const horizontal = style.writingMode === 'horizontal-tb';
    const lines = new Set(rects.map((rect) => Math.round(rect.top))).size;

    if (horizontal && lines > 1 && /^[\u3041-\u30ff\u3400-\u9fff々０-９、]+$/.test(text)) {
      const holder = parent.closest('td, th, [role=button], h1, h2, h3, h4, span[style], figure');

      if (holder && words(holder) === text.slice(0, 24)) {
        add('cut', parent, text.slice(0, 24));
      }
    }

    const frame = frameOf(parent);

    // A row with lines only above and below has no side to touch.
    const sides =
      frame &&
      (parseFloat(getComputedStyle(frame).borderLeftWidth) > 0 ||
        parseFloat(getComputedStyle(frame).borderTopWidth) === 0);

    if (sides && horizontal && rects.length) {
      const outer = box(frame);
      const left = Math.min(...rects.map((rect) => rect.left)) - outer.left;
      const right = outer.right - Math.max(...rects.map((rect) => rect.right));

      if (Math.min(left, right) < 4) {
        add('edge', frame, `${text.slice(0, 24)} (${Math.round(Math.min(left, right))}px)`);
      }
    }

    // One line alone in its frame, with no furigana over it, sits in the middle.
    // A table cell set on the baseline stands level with the first line of its row instead.
    const level = frame && getComputedStyle(frame).verticalAlign === 'baseline';
    const cell = frame?.matches('td, th') && level;

    if (frame && !cell && horizontal && lines === 1 && frame.textContent.trim() === text) {
      const above = rects[0].top - box(frame).top;
      const below = box(frame).bottom - rects[0].bottom;

      if (Math.abs(above - below) > 4) {
        add(
          'middle',
          frame,
          `${text.slice(0, 24)} (trên ${Math.round(above)}, dưới ${Math.round(below)}px)`
        );
      }
    }

    const size = parseFloat(style.fontSize);
    // 13px is `HintText`, 12px the series number over a kanji, 15px the reading over a blank
    // (a furigana); on a wide screen each is an eighth larger.
    const allowed = [12, 13, 15].some(
      (exception) => Math.abs(size - exception) < 0.2 || Math.abs(size - exception * 1.125) < 0.2
    );

    if (size < 16 && !allowed) {
      add('small', parent, `${text.slice(0, 24)} (${size}px)`);
    }

    if (
      /hidden|clip/.test(style.overflowX) &&
      parent.scrollWidth > parent.clientWidth + 1 &&
      parent.clientWidth > 1
    ) {
      add('clipped', parent, text.slice(0, 24));
    }
  }

  const segmenter = new Intl.Segmenter('ja', { granularity: 'word' });

  // A sentence whose last line holds one character (`す。`) reads as broken.
  for (const sentence of main.querySelectorAll('section [lang=ja]')) {
    if (!/[。？]$/.test(sentence.textContent.trim()) || sentence.querySelector('[lang=ja]')) {
      continue;
    }

    const letters = [];
    const nodes = document.createTreeWalker(sentence, NodeFilter.SHOW_TEXT);

    for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
      for (let index = 0; index < node.length && !node.parentElement.closest('rt'); index += 1) {
        range.setStart(node, index);
        range.setEnd(node, index + 1);
        letters.push([node.data[index], Math.round(range.getBoundingClientRect().bottom)]);
      }
    }

    const line = letters.map(([letter]) => letter).join('');

    for (const { segment, index, isWordLike } of segmenter.segment(line)) {
      const feet = letters.slice(index, index + segment.length).map(([, at]) => at);

      if (isWordLike && segment.length > 1 && Math.max(...feet) - Math.min(...feet) > 10) {
        add('split', sentence, `${segment} trong ${line.slice(Math.max(0, index - 6), index + 8)}`);
      }
    }

    const bottom = letters.at(-1)?.[1];
    const last = letters.filter(([, at]) => Math.abs(at - bottom) < 6);

    if (
      last.length < letters.length &&
      last.filter(([letter]) => !/[。？\s]/.test(letter)).length < 2
    ) {
      add(
        'tail',
        sentence,
        letters
          .map(([letter]) => letter)
          .join('')
          .slice(-14)
      );
    }
  }

  const lefts = new Map();

  for (const number of main.querySelectorAll('section p')) {
    const question = /^\d+\.$/.test(number.textContent.trim()) && number.nextElementSibling;

    if (!question || !visible(number)) {
      continue;
    }

    const part = number.closest('section');
    const left = Math.round(box(question).left);
    const usual = lefts.get(part) ?? left;
    lefts.set(part, usual);

    if (Math.abs(left - usual) > 1) {
      add('left', number, `câu ${number.textContent} lệch ${left - usual}px`);
    }

    // The foot of the first line of the prompt, furigana left out.
    const first = document.createTreeWalker(question, NodeFilter.SHOW_TEXT, (node) =>
      node.data.trim() && !node.parentElement.closest('rt')
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_SKIP
    );
    const prompt = first.nextNode();

    if (prompt && !question.querySelector('span[lang=ja]')) {
      const foot = (node) => {
        range.selectNodeContents(node);
        const rect = range.getClientRects()[0];

        return rect.top + rect.height * 0.78;
      };
      const gap = foot(prompt) - foot(number.firstChild);

      if (Math.abs(gap) > 3) {
        add(
          'number',
          number,
          `câu ${number.textContent} ${words(question).slice(0, 10)} (${Math.round(gap)}px)`
        );
      }
    }
  }

  // A link or a word inside a sentence is as tall as its line; everything else is pressed with a
  // thumb.
  if (innerWidth < 600) {
    for (const control of main.querySelectorAll('section button, section [role=button]')) {
      const { width, height } = box(control);

      const inSentence =
        getComputedStyle(control).display.startsWith('inline') && control.closest('[lang=ja]');

      if (visible(control) && !inSentence && Math.min(width, height) < 40) {
        const label = control.getAttribute('aria-label') ?? words(control);
        add('touch', control, `${label} (${Math.round(width)}x${Math.round(height)}px)`);
      }
    }
  }

  for (const row of main.querySelectorAll('[role=img]')) {
    const cells = [...row.querySelectorAll('svg')].map((cell) => Math.round(box(cell).top));
    const last = cells.filter((top) => top === cells.at(-1)).length;

    if (new Set(cells).size > 1 && last === 1) {
      add('orphan', row, words(row));
    }
  }

  return {
    faults,
    styles
  };
}

const units = values.unit
  ? values.unit.split(',')
  : fs
      .readdirSync(`src/app/[locale]/kanji-${values.series}`)
      .flatMap((name) => /^unit-(\d+)$/.exec(name)?.[1] ?? [])
      .sort((a, b) => a - b);
const pages = units.flatMap((unit) =>
  ['/vi', ''].flatMap((language) =>
    values.widths.split(',').map((width) => ({
      name: `Bài ${unit} ${language ? 'vi' : 'en'} ${width}px`,
      address: `${values.url}${language}/kanji-${values.series}/unit-${unit}`,
      width: Number(width)
    }))
  )
);

const browser = await chromium.launch({ channel: 'chrome' });
/** check -> part and what -> the pages that have it. */
const found = new Map();
const failed = [];
const inventory = [];

async function check({ name, address, width }) {
  const page = await browser.newPage({
    viewport: {
      width,
      height: 900
    }
  });

  try {
    await page.goto(address, {
      waitUntil: 'domcontentloaded',
      timeout: 60_000
    });
    // The reference is the last part: once it is there and the fonts are in, nothing moves.
    await page.waitForSelector('[id=lookup] [lang=ja]', { timeout: 30_000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1500);

    const { faults, styles } = await page.evaluate(measure);
    inventory.push([name, styles]);

    for (const [kind, part, what] of faults) {
      const spots = found.get(kind) ?? new Map();
      const spot = `[${part}] ${what}`;

      spots.set(spot, [...(spots.get(spot) ?? []), name]);
      found.set(kind, spots);
    }
  } catch (error) {
    failed.push(`${name}: ${error.message.split('\n')[0]}`);
  } finally {
    await page.close();
  }
}

// Three pages at a time: the dev server and the machine keep up, and timings stay steady.
const queue = [...pages];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      await check(next);
    }
  })
);
await browser.close();

for (const [kind, title] of Object.entries(CHECKS)) {
  const spots = found.get(kind);
  console.log(`${spots ? 'LỖI' : 'ổn '} ${title}${spots ? `: ${spots.size} chỗ` : ''}`);

  for (const [spot, where] of [...(spots ?? [])].slice(0, 12)) {
    console.log(`     ${spot}  <- ${where.join(', ')}`);
  }
}

if (values.styles) {
  for (const [name, styles] of inventory) {
    console.log(`\nKiểu chữ đang dùng, ${name}:`);

    for (const [kind, { parts, example, count }] of Object.entries(styles).sort(
      ([a], [b]) => parseFloat(b.replace('furigana ', '')) - parseFloat(a.replace('furigana ', ''))
    )) {
      console.log(`  ${kind} | ${count} chỗ | ${parts.join(' ')} | "${example}"`);
    }
  }
}

console.log(`Đã đo ${pages.length - failed.length}/${pages.length} trang.`);

for (const line of failed) {
  console.log(`CHƯA ĐO ĐƯỢC ${line}`);
}

process.exitCode = found.size || failed.length ? 1 : 0;
