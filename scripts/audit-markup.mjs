/**
 * Fails when a built page shows furigana markup (`{学|がく}`) as text. Every page is prerendered, so
 * this sees all of them, whichever component forgot to turn the markup into furigana.
 *
 *   pnpm build && node scripts/audit-markup.mjs
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = join(process.env.NEXT_DIST_DIR || '.next', 'server', 'app');
const MARKUP = /\{[^{}|<>]{1,40}\|[^{}|<>]{1,40}\}/;

if (!existsSync(root)) {
  console.error(`No built pages in ${root}: run pnpm build first.`);
  process.exit(1);
}

const pages = readdirSync(root, {
  recursive: true,
  withFileTypes: true
})
  .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
  .map((entry) => join(entry.parentPath, entry.name));
const broken = [];

for (const page of pages) {
  // What a reader sees or hears: the text and the labels, without the page's own data. A tag in the
  // middle of the markup (the <ruby> inside it) is dropped, so `{<ruby>学</ruby>|がく}` is found.
  const html = readFileSync(page, 'utf8')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]*?(?:aria-label|alt|title|content)="([^"]*)"[^>]*>/g, ' $1 ')
    .replace(/<\/?(?:ruby|rt|rp|span|mark|b|strong)\b[^>]*>/g, '');
  const found = html.match(MARKUP);

  if (found) {
    broken.push(`${relative(root, page)}: ${found[0]}`);
  }
}

console.log(`${pages.length} pages, ${broken.length} showing furigana markup`);

if (pages.length === 0 || broken.length > 0) {
  console.error(broken.slice(0, 50).join('\n'));
  process.exit(1);
}
