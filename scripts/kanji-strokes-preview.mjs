/**
 * Draws the stroke data of a kanji unit over the printed kanji, to check shape and order by eye.
 *   node scripts/kanji-strokes-preview.mjs src/constants/kanji-n4/strokes/unit-24.ts out.png [kanji...]
 * Each kanji: the strokes (dark, numbered where each starts) over the font's glyph (pink). Needs Chrome.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const [file, out, ...only] = process.argv.slice(2);
const data = Object.values(await import(pathToFileURL(path.resolve(file)).href))[0];
const chosen = only.join('');
const cells = Object.entries(data)
  .filter(([char]) => !chosen || chosen.includes(char))
  .map(([char, strokes]) => {
    const marks = strokes
      .map((d, index) => {
        const [, x, y] = /^M([\d.]+),([\d.]+)/.exec(d) ?? ['', 0, 0];

        return `<path d="${d}" fill="none" stroke="#263238" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="4.2" fill="#1565c0"/><text x="${x}" y="${Number(y) + 2}" font-size="6" fill="#fff" text-anchor="middle">${index + 1}</text>`;
      })
      .join('');

    return `<div><svg viewBox="0 0 109 109" width="300" height="300"><text x="54.5" y="93" font-size="103" text-anchor="middle" fill="#f8bbd0" style="font-family:'UD Digi Kyokasho N-R','Yu Gothic','Noto Sans JP',sans-serif">${char}</text>${marks}</svg><p>${char} ${strokes.length}</p></div>`;
  });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({
  viewport: {
    width: 1280,
    height: 700
  }
});

await page.setContent(
  `<style>body{margin:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:4px}div{border:1px solid #ccc;text-align:center}p{margin:0;font-size:18px}</style>${cells.join('')}`
);
await page.screenshot({
  path: out,
  fullPage: true
});
await browser.close();
