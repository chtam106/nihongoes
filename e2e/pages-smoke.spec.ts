import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

// Smoke test for every page TYPE in the app. For each type it opens ONE rich
// live example and asserts the page rendered healthily - NOT
// the app's error boundary, and with no runtime/server errors. This catches the
// "a code change makes a page throw on load, so the fallback (or a blank page)
// shows instead of content" class of regressions.
//
// Why one example per type: pages of the same type share one component (only the
// data differs), and `next build` already prerenders EVERY page - so this only
// needs a representative per type to catch client hydration/runtime errors, which
// a build cannot see.
//
// Health is checked with several complementary signals (see expectPageHealthy):
//   1. HTTP status < 400          - the document itself loaded
//   2. no uncaught page errors    - hydration/runtime errors (even if recovered)
//   3. no same-origin 5xx         - a failed JS chunk / API / RSC request
//   4. a real page heading shows  - positive proof content rendered (not blank)
//   5. no error boundary          - the fallback (detected by a stable testid)

/** Navigate to a page and assert it rendered healthily (see signals above). */
async function expectPageHealthy(page: Page, url: string) {
  // Attach listeners BEFORE navigating so nothing is missed.
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  const serverErrors: string[] = [];
  page.on('response', (response) => {
    if (response.status() >= 500) {
      serverErrors.push(response.url());
    }
  });

  // 1. The document must load without a server/client failure.
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  expect(response, `no response for ${url}`).not.toBeNull();
  expect(response!.status(), `bad status for ${url}`).toBeLessThan(400);

  // Let hydration and lazy chunks settle so late errors/requests are captured.
  await page.waitForLoadState('networkidle').catch(() => undefined);

  // 5. The error boundary fallback must NOT be showing (stable testid, not text).
  await expect(page.getByTestId('error-boundary'), `error boundary on ${url}`).toHaveCount(0);

  // 4. Positive proof: a real, non-empty page heading is visible in <main>.
  const heading = page.locator('main h1').first();
  await expect(heading, `no visible heading on ${url}`).toBeVisible();
  await expect(heading, `empty heading on ${url}`).toHaveText(/\S/);

  // 2. No uncaught runtime errors (this alone catches hydration mismatches).
  expect(pageErrors, `runtime errors on ${url}`).toEqual([]);

  // 3. No same-origin resource failed with a 5xx (e.g. a broken JS chunk).
  const host = new URL(page.url()).host;
  const sameOriginServerErrors = serverErrors.filter((entry) => new URL(entry).host === host);
  expect(sameOriginServerErrors, `5xx resources on ${url}`).toEqual([]);
}

// One rich live example of every page type. `n5/lesson-1` has
// vocabulary/grammar/sentences, and grade-1/lesson-1 covers the
// kanji lesson/quiz/writing pages. The "covers every sitemap type" test below
// fails if a new route type appears without an example here.
const VIETNAMESE_PAGES: { name: string; path: string }[] = [
  {
    name: 'home',
    path: '/vi'
  },
  // Course (N5)
  {
    name: 'course overview',
    path: '/vi/n5'
  },
  {
    name: 'course intro',
    path: '/vi/n5/intro'
  },
  {
    name: 'course vocabulary',
    path: '/vi/vocabulary/n5'
  },
  {
    name: 'flashcards',
    path: '/vi/flashcards'
  },
  {
    name: 'credits',
    path: '/vi/credits'
  },
  {
    name: 'privacy',
    path: '/vi/privacy'
  },
  {
    name: 'review hub',
    path: '/vi/review'
  },
  {
    name: 'vocabulary review',
    path: '/vi/review/vocabulary'
  },
  {
    name: 'grammar review',
    path: '/vi/review/grammar'
  },
  {
    name: 'kanji review',
    path: '/vi/review/kanji'
  },
  {
    name: 'radicals review',
    path: '/vi/review/radicals'
  },
  {
    name: 'hiragana review',
    path: '/vi/review/hiragana'
  },
  {
    name: 'katakana review',
    path: '/vi/review/katakana'
  },
  {
    name: 'verb te form',
    path: '/vi/practice/verbs/te'
  },
  {
    name: 'verb nai form',
    path: '/vi/practice/verbs/nai'
  },
  {
    name: 'verb dictionary form',
    path: '/vi/practice/verbs/dictionary'
  },
  {
    name: 'particle practice',
    path: '/vi/practice/particles'
  },
  {
    name: 'course reference',
    path: '/vi/n5/reference'
  },
  {
    name: 'mock test hub',
    path: '/vi/mock-test'
  },
  {
    name: 'mock test',
    path: '/vi/mock-test/n5/test-1'
  },
  {
    name: 'listening hub',
    path: '/vi/listening'
  },
  {
    name: 'listening exercise',
    path: '/vi/listening/n5/phone-call'
  },
  {
    name: 'lesson detail',
    path: '/vi/n5/lesson-1'
  },
  {
    name: 'lesson vocabulary',
    path: '/vi/n5/lesson-1/vocabulary'
  },
  {
    name: 'lesson grammar',
    path: '/vi/n5/lesson-1/grammar'
  },
  {
    name: 'lesson sentences',
    path: '/vi/n5/lesson-1/sentences'
  },
  // Alphabet
  {
    name: 'alphabet hub',
    path: '/vi/alphabet'
  },
  {
    name: 'hiragana chart',
    path: '/vi/alphabet/hiragana'
  },
  {
    name: 'katakana chart',
    path: '/vi/alphabet/katakana'
  },
  {
    name: 'combined chart',
    path: '/vi/alphabet/combined'
  },
  {
    name: 'alphabet exercise hub',
    path: '/vi/alphabet/exercise'
  },
  {
    name: 'romaji exercise',
    path: '/vi/alphabet/exercise/romaji'
  },
  {
    name: 'character exercise',
    path: '/vi/alphabet/exercise/character'
  },
  {
    name: 'script-pair exercise',
    path: '/vi/alphabet/exercise/script-pair'
  },
  {
    name: 'writing exercise',
    path: '/vi/alphabet/exercise/writing'
  },
  {
    name: 'sentence exercise',
    path: '/vi/alphabet/exercise/sentence'
  },
  // Kanji
  {
    name: 'kanji hub',
    path: '/vi/kanji'
  },
  {
    name: 'kanji radicals',
    path: '/vi/kanji/radicals'
  },
  {
    name: 'kanji radical quiz',
    path: '/vi/kanji/radicals/quiz'
  },
  {
    name: 'kanji track overview',
    path: '/vi/kanji/grade-1'
  },
  {
    name: 'kanji lesson detail',
    path: '/vi/kanji/grade-1/lesson-1'
  },
  {
    name: 'kanji quiz',
    path: '/vi/kanji/grade-1/lesson-1/quiz'
  },
  {
    name: 'kanji writing',
    path: '/vi/kanji/grade-1/lesson-1/writing'
  },
  {
    name: 'kanji N5 hub',
    path: '/vi/kanji-n5'
  },
  {
    name: 'kanji N5 unit',
    path: '/vi/kanji-n5/unit-1'
  },
  {
    name: 'kanji N5 unit 2 in English',
    path: '/kanji-n5/unit-2'
  },
  {
    name: 'kanji N5 unit 3',
    path: '/vi/kanji-n5/unit-3'
  },
  {
    name: 'kanji N5 unit 4',
    path: '/vi/kanji-n5/unit-4'
  },
  {
    name: 'kanji N4 hub',
    path: '/vi/kanji-n4'
  },
  {
    name: 'kanji N4 review unit',
    path: '/vi/kanji-n4/unit-21'
  },
  {
    name: 'kanji N4 unit',
    path: '/vi/kanji-n4/unit-24'
  }
];

/** Every type in both languages: Vietnamese under `/vi`, English at the root. */
const REPRESENTATIVE_PAGES = [
  ...VIETNAMESE_PAGES,
  ...VIETNAMESE_PAGES.map(({ name, path }) => ({
    name: `English ${name}`,
    path: path.slice('/vi'.length) || '/'
  }))
];

/** Collapse a logical path to its route "type" (dynamic segments genericized). */
function routeType(logicalPath: string): string {
  const segments = logicalPath.split('/').filter(Boolean);
  const generic = segments.map((segment, index) => {
    if (segments[index - 2] === 'listening') {
      return ':exercise';
    }

    if (/^lesson-\d+$/.test(segment)) {
      return ':lesson';
    }

    if (/^unit-\d+$/.test(segment)) {
      return ':unit';
    }

    if (/^test-\d+$/.test(segment)) {
      return ':test';
    }

    if (/^(n[1-5]|frontend)$/.test(segment)) {
      return ':level';
    }

    if (/^(grade-\d+|kanken-[\w-]+)$/.test(segment)) {
      return ':track';
    }

    return segment;
  });

  return `/${generic.join('/')}`;
}

/** Read every logical path the app advertises from its own sitemap. */
async function sitemapLogicalPaths(request: APIRequestContext): Promise<string[]> {
  const response = await request.get('/sitemap.xml');
  expect(response.ok(), 'sitemap.xml must be served').toBe(true);

  const xml = await response.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]!);
  const logical = locs.map((loc) => {
    const { pathname } = new URL(loc);

    return pathname;
  });

  return [...new Set(logical)];
}

test.describe('pages render content, not the error boundary', () => {
  for (const sample of REPRESENTATIVE_PAGES) {
    test(sample.name, async ({ page }) => {
      await expectPageHealthy(page, sample.path);
    });
  }
});

test.describe('coverage & fallbacks', () => {
  test('every page type in the sitemap has a representative smoke test', async ({ request }) => {
    const covered = new Set(REPRESENTATIVE_PAGES.map((sample) => routeType(sample.path)));
    const advertised = await sitemapLogicalPaths(request);
    const uncovered = [...new Set(advertised.map(routeType))].filter((type) => !covered.has(type));

    expect(uncovered, `sitemap page types with no smoke test: ${uncovered.join(', ')}`).toEqual([]);
  });

  test('unknown routes render the 404 page, not the error boundary', async ({ page }) => {
    const response = await page.goto('/vi/this-route-does-not-exist', {
      waitUntil: 'domcontentloaded'
    });

    expect(response!.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeVisible();
    await expect(page.getByTestId('error-boundary')).toHaveCount(0);
  });

  // Control test: prove the error boundary DOES appear when a page throws (so the
  // "no error boundary" assertions above are meaningful, not false negatives).
  // /sentry-test has a button that throws; the app shows the fallback.
  test('the error boundary appears when a page throws an error', async ({ page }) => {
    await page.goto('/vi/sentry-test', { waitUntil: 'domcontentloaded' });

    // The page is healthy before the error is triggered.
    await expect(page.getByTestId('error-boundary')).toHaveCount(0);
    const throwButton = page.getByRole('button', { name: 'Throw error' });
    await expect(throwButton).toBeVisible();

    // Wait for hydration so the click's handler is actually wired up (otherwise a
    // click before hydration is a no-op and the error never fires).
    await page.waitForLoadState('networkidle').catch(() => undefined);

    // Triggering the error swaps in the fallback.
    await throwButton.click();
    await expect(page.getByTestId('error-boundary')).toBeVisible();
  });
});
