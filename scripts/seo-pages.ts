/**
 * Page data for the `seo-optimizer` agent: what a crawler that runs no JavaScript gets from every
 * prerendered page of a production build, cut into batches of at most 50 pages.
 *
 *   pnpm seo:pages                  reads .next, writes tmp/seo/
 *   pnpm seo:pages --dist .next-prod
 *   pnpm seo:pages --after /n5/lesson-16   leaves out the templates up to that page
 *   pnpm seo:pages --all                   every page, not one per template
 *
 * It only reads the build output: run `pnpm build` first (not while `next dev` is running).
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync
} from 'node:fs';
import { join, relative, sep } from 'node:path';
import { PAGE_PATHS } from '@/constants/page-paths';

const BATCH_SIZE = 50;
const OUT_DIR = join('tmp', 'seo');
const LOCALES = ['en', 'vi'] as const;
const EXCERPT_LENGTH = 700;
const MAX_HEADINGS = 50;
const MAX_LINKS = 80;
const MAX_JSON_LD_LENGTH = 2000;
const JAPANESE = /[\u3040-\u30ff\u4e00-\u9fff]/g;

type Locale = (typeof LOCALES)[number];

type PageData = {
  url: string;
  logicalPath: string;
  locale: Locale;
  inSitemap: boolean;
  file: string;
  htmlBytes: number;
  htmlLang: string;
  title: string;
  titleLength: number;
  /** Other pages of the same language with exactly this title. */
  sameTitlePages: number;
  description: string;
  descriptionLength: number;
  /** Other pages of the same language with exactly this description. */
  sameDescriptionPages: number;
  canonical: string;
  robots: string;
  hreflang: Record<string, string>;
  openGraph: Record<string, string>;
  twitterCard: string;
  jsonLdTypes: string[];
  jsonLd: string[];
  h1: string[];
  headingCount: number;
  headings: string[];
  /** Text of `<main>` in the HTML as served, before any JavaScript runs. */
  mainWords: number;
  mainJapaneseCharacters: number;
  mainExcerpt: string;
  internalLinksInMain: string[];
  internalLinkCount: number;
  externalLinks: string[];
  imageCount: number;
  imagesWithoutAlt: number;
};

function argument(name: string, fallback: string) {
  const index = process.argv.indexOf(name);

  return index === -1 ? fallback : (process.argv[index + 1] ?? fallback);
}

function htmlFilesIn(folder: string): string[] {
  if (!existsSync(folder)) {
    return [];
  }

  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);

    if (entry.isDirectory()) {
      return htmlFilesIn(path);
    }

    return entry.name.endsWith('.html') ? [path] : [];
  });
}

function clean(text: string | null | undefined) {
  return (text ?? '').replace(/\s+/g, ' ').trim();
}

function unique(values: string[]) {
  return Array.from(new Set(values));
}

function collectTypes(node: unknown, types: string[]) {
  if (Array.isArray(node)) {
    node.forEach((item) => collectTypes(item, types));

    return;
  }

  if (node && typeof node === 'object') {
    Object.entries(node).forEach(([key, value]) => {
      if (key === '@type') {
        types.push(...(Array.isArray(value) ? value.map(String) : [String(value)]));
      } else {
        collectTypes(value, types);
      }
    });
  }
}

function jsonLdTypes(blocks: string[]) {
  const types: string[] = [];

  blocks.forEach((block) => {
    try {
      collectTypes(JSON.parse(block), types);
    } catch {
      types.push('[JSON không hợp lệ]');
    }
  });

  return unique(types);
}

const distDir = argument('--dist', '.next');
const appDir = join(distDir, 'server', 'app');

if (!existsSync(join(distDir, 'BUILD_ID'))) {
  console.error(`No production build in ${distDir}: run "pnpm build" first.`);
  process.exit(1);
}

const sitemapFile = join(appDir, 'sitemap.xml.body');
const sitemapUrls = existsSync(sitemapFile)
  ? Array.from(
      readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g),
      (match) => match[1]
    )
  : [];
const siteUrl = sitemapUrls[0] ? new URL(sitemapUrls[0]).origin : 'https://nihongoes.com';
const sitemapOrder = new Map(sitemapUrls.map((url, index) => [url.replace(/\/$/, ''), index]));

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' '
};

function decode(text: string) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, name: string) => {
    if (name.startsWith('#x') || name.startsWith('#X')) {
      return String.fromCodePoint(parseInt(name.slice(2), 16));
    }

    if (name.startsWith('#')) {
      return String.fromCodePoint(Number(name.slice(1)));
    }

    return ENTITIES[name.toLowerCase()] ?? entity;
  });
}

/** The text a reader sees in a piece of HTML: no furigana, icons or tags. */
function textOf(html: string) {
  return clean(
    decode(
      html.replace(/<(rt|rp|svg|noscript|template)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ')
    )
  );
}

function attribute(tag: string, name: string) {
  const match = new RegExp(`\\s${name}="([^"]*)"`, 'i').exec(tag);

  return match ? decode(match[1]) : undefined;
}

function tags(html: string, name: string) {
  return html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];
}

// The pages are Next's own output, well formed and with double-quoted attributes, so patterns are
// enough here; a DOM of each of the 2,000 pages (jsdom) ran out of memory.
function readPage(file: string, locale: Locale): PageData {
  const html = readFileSync(file, 'utf8');
  const inner = relative(join(appDir, locale), file)
    .split(sep)
    .join('/')
    .replace(/\.html$/, '');
  const logicalPath = file === join(appDir, `${locale}.html`) ? '/' : `/${inner}`;
  const localePath = locale === 'vi' ? `/vi${logicalPath === '/' ? '' : logicalPath}` : logicalPath;
  const url = `${siteUrl}${localePath}`;
  const jsonLd = Array.from(
    html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
    (match) => match[1]
  );
  // The flight payload and the styles are most of the file and none of what a crawler reads.
  const light = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '');
  const metaTags = tags(light, 'meta');
  const linkTags = tags(light, 'link');
  const meta = (key: 'name' | 'property', value: string) =>
    attribute(metaTags.find((tag) => attribute(tag, key) === value) ?? '', 'content') ?? '';
  const title = textOf(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(light)?.[1] ?? '');
  const description = meta('name', 'description');
  const main = /<main\b[\s\S]*<\/main>/i.exec(light)?.[0] ?? light;
  const mainText = textOf(main.replace(/<head[\s\S]*?<\/head>/i, ''));
  const hrefs = (part: string) =>
    tags(part, 'a').flatMap((tag) => {
      const href = attribute(tag, 'href');

      return href === undefined ? [] : [href];
    });
  const isInternal = (href: string) => href.startsWith('/') || href.startsWith(siteUrl);
  const isExternal = (href: string) => /^https?:\/\//.test(href) && !href.startsWith(siteUrl);
  const allLinks = hrefs(light);
  const headings = Array.from(
    light.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/gi),
    (match) => `${match[1].toLowerCase()}: ${textOf(match[2])}`
  );
  const images = tags(light, 'img');

  return {
    url,
    logicalPath,
    locale,
    inSitemap: sitemapOrder.has(url.replace(/\/$/, '')),
    file: file.split(sep).join('/'),
    htmlBytes: statSync(file).size,
    htmlLang: attribute(tags(light, 'html')[0] ?? '', 'lang') ?? '',
    title,
    titleLength: title.length,
    sameTitlePages: 0,
    description,
    descriptionLength: description.length,
    sameDescriptionPages: 0,
    canonical:
      attribute(linkTags.find((tag) => attribute(tag, 'rel') === 'canonical') ?? '', 'href') ?? '',
    robots: meta('name', 'robots'),
    hreflang: Object.fromEntries(
      linkTags
        .filter((tag) => attribute(tag, 'rel') === 'alternate' && attribute(tag, 'hreflang'))
        .map((tag) => [attribute(tag, 'hreflang') ?? '', attribute(tag, 'href') ?? ''])
    ),
    openGraph: Object.fromEntries(
      metaTags
        .filter((tag) => attribute(tag, 'property')?.startsWith('og:'))
        .map((tag) => [attribute(tag, 'property') ?? '', attribute(tag, 'content') ?? ''])
    ),
    twitterCard: meta('name', 'twitter:card'),
    jsonLdTypes: jsonLdTypes(jsonLd),
    jsonLd: jsonLd.map((block) => block.slice(0, MAX_JSON_LD_LENGTH)),
    h1: headings.filter((heading) => heading.startsWith('h1: ')).map((heading) => heading.slice(4)),
    headingCount: headings.length,
    headings: headings.slice(0, MAX_HEADINGS),
    mainWords: mainText ? mainText.split(' ').length : 0,
    mainJapaneseCharacters: mainText.match(JAPANESE)?.length ?? 0,
    mainExcerpt: mainText.slice(0, EXCERPT_LENGTH),
    internalLinksInMain: unique(hrefs(main).filter(isInternal)).slice(0, MAX_LINKS),
    internalLinkCount: unique(allLinks.filter(isInternal)).length,
    externalLinks: unique(allLinks.filter(isExternal)),
    imageCount: images.length,
    imagesWithoutAlt: images.filter((tag) => attribute(tag, 'alt') === undefined).length
  };
}

function countBy(pages: PageData[], key: (page: PageData) => string) {
  const counts = new Map<string, number>();

  pages.forEach((page) => counts.set(key(page), (counts.get(key(page)) ?? 0) + 1));

  return counts;
}

function section(logicalPath: string) {
  return logicalPath === '/' ? '/' : `/${logicalPath.split('/')[1]}`;
}

const pages = LOCALES.flatMap((locale) => {
  const root = join(appDir, `${locale}.html`);
  const files = [...(existsSync(root) ? [root] : []), ...htmlFilesIn(join(appDir, locale))];

  return files.map((file) => readPage(file, locale));
});

const titleCounts = countBy(pages, (page) => `${page.locale}\n${page.title}`);
const descriptionCounts = countBy(pages, (page) => `${page.locale}\n${page.description}`);

pages.forEach((page) => {
  page.sameTitlePages = (titleCounts.get(`${page.locale}\n${page.title}`) ?? 1) - 1;
  page.sameDescriptionPages =
    (descriptionCounts.get(`${page.locale}\n${page.description}`) ?? 1) - 1;
});

// The order of `PAGE_PATHS` (home, hubs, courses...), whether or not the page is in the sitemap,
// then the pages that list leaves out; the two languages of an address stay next to each other so
// a batch can compare them. A page that turns `noindex` keeps its batch this way.
const pageOrder = new Map(PAGE_PATHS.map((path, index) => [path, index]));
const position = (page: PageData) => pageOrder.get(page.logicalPath) ?? Number.MAX_SAFE_INTEGER;

pages.sort(
  (a, b) =>
    position(a) - position(b) ||
    a.logicalPath.localeCompare(b.logicalPath, 'en', { numeric: true }) ||
    a.locale.localeCompare(b.locale)
);

/**
 * Pages made by one template (the 50 lesson pages, the kanji lessons, the flashcard collections...)
 * get the same findings, so only the first of each goes into the batches (per the user's choice),
 * with what differs across the others kept as numbers in `template`. `--all` lists every page.
 */
function templateOf(logicalPath: string) {
  return logicalPath
    .replace(/^\/(n5|n4|n3|n2|n1)(?=\/|$)/, '/:level')
    .replace(/\/lesson-\d+/, '/lesson-N')
    .replace(/^\/kanji\/(?!radicals)[^/]+/, '/kanji/:track')
    .replace(/^\/kanji-(n5|n4)\/unit-\d+/, '/kanji-$1/unit-N')
    .replace(/^\/vocabulary\/[^/]+$/, '/vocabulary/:level')
    .replace(/^\/flashcards\/.+/, '/flashcards/:id')
    .replace(/^\/(listening|mock-test)\/[^/]+\/[^/]+$/, '/$1/:level/:id');
}

function range(values: number[]) {
  return {
    min: Math.min(...values),
    max: Math.max(...values)
  };
}

function templateSummary(group: PageData[]) {
  return {
    name: templateOf(group[0].logicalPath),
    pages: group.length,
    otherPages: unique(group.slice(1).map((page) => page.logicalPath)).slice(0, 5),
    titleLength: range(group.map((page) => page.titleLength)),
    titlesOver60: group.filter((page) => page.titleLength > 60).length,
    descriptionLength: range(group.map((page) => page.descriptionLength)),
    descriptionsOver160: group.filter((page) => page.descriptionLength > 160).length,
    mainWords: range(group.map((page) => page.mainWords)),
    pagesWithoutH1: group.filter((page) => page.h1.length === 0).length,
    robots: unique(group.map((page) => page.robots)),
    inSitemap: group.filter((page) => page.inSitemap).length
  };
}

const everyPage = process.argv.includes('--all');
const groups = new Map<string, PageData[]>();

pages.forEach((page) => {
  const key = `${page.locale}\n${everyPage ? page.logicalPath : templateOf(page.logicalPath)}`;

  groups.set(key, [...(groups.get(key) ?? []), page]);
});

// A template that was already reviewed is left out with `--after <the last reviewed path>`.
const after = argument('--after', '');
const afterPosition = after ? (pageOrder.get(after) ?? -1) : -1;
const listed = Array.from(groups.values())
  .filter((group) => position(group[0]) > afterPosition)
  .map((group) => ({
    ...group[0],
    template: templateSummary(group)
  }));

rmSync(OUT_DIR, {
  recursive: true,
  force: true
});
mkdirSync(OUT_DIR, { recursive: true });

const batchCount = Math.ceil(listed.length / BATCH_SIZE);
const batchName = (batch: number) => `batch-${String(batch).padStart(2, '0')}.json`;
const batches = Array.from({ length: batchCount }, (_, index) => {
  const batchPages = listed.slice(index * BATCH_SIZE, (index + 1) * BATCH_SIZE);

  writeFileSync(
    join(OUT_DIR, batchName(index + 1)),
    `${JSON.stringify(
      {
        batch: index + 1,
        of: batchCount,
        pages: batchPages
      },
      null,
      2
    )}\n`
  );

  return {
    batch: index + 1,
    file: batchName(index + 1),
    pages: batchPages.length,
    first: batchPages[0].logicalPath,
    last: batchPages[batchPages.length - 1].logicalPath,
    sections: unique(batchPages.map((page) => section(page.logicalPath)))
  };
});

function repeated(counts: Map<string, number>) {
  return Array.from(counts, ([key, count]) => {
    const [locale, text] = key.split('\n');

    return {
      locale,
      text,
      pages: count
    };
  })
    .filter((entry) => entry.pages > 1)
    .sort((a, b) => b.pages - a.pages)
    .slice(0, 60);
}

const builtUrls = new Set(pages.map((page) => page.url.replace(/\/$/, '')));
const publicFiles = readdirSync('public', { withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name);
const site = {
  siteUrl,
  buildId: readFileSync(join(distDir, 'BUILD_ID'), 'utf8').trim(),
  builtAt: statSync(join(distDir, 'BUILD_ID')).mtime.toISOString(),
  generatedAt: new Date().toISOString(),
  batchSize: BATCH_SIZE,
  pageCount: pages.length,
  listedPages: listed.length,
  onePagePerTemplate: !everyPage,
  after: after || undefined,
  sitemapUrlCount: sitemapUrls.length,
  pagesBySection: Object.fromEntries(countBy(pages, (page) => section(page.logicalPath))),
  pagesNotInSitemapBySection: Object.fromEntries(
    countBy(
      pages.filter((page) => !page.inSitemap),
      (page) => section(page.logicalPath)
    )
  ),
  sitemapUrlsWithoutPage: Array.from(sitemapOrder.keys()).filter((url) => !builtUrls.has(url)),
  robotsTxt: existsSync(join('public', 'robots.txt'))
    ? readFileSync(join('public', 'robots.txt'), 'utf8')
    : '',
  publicFiles,
  hasLlmsTxt: publicFiles.includes('llms.txt'),
  repeatedTitles: repeated(titleCounts),
  repeatedDescriptions: repeated(descriptionCounts),
  batches
};

writeFileSync(join(OUT_DIR, 'site.json'), `${JSON.stringify(site, null, 2)}\n`);

console.log(
  `${pages.length} pages (${sitemapUrls.length} in the sitemap), ${listed.length} listed -> ${batchCount} batches of at most ${BATCH_SIZE} in ${OUT_DIR}`
);
