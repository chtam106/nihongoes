# Nihongoes

A free Japanese learning app.

**Live site: [nihongoes.com](https://nihongoes.com)**

Vietnamese content, interactive exercises, recorded kana audio, VOICEVOX voices for lesson Japanese (Web Speech API as fallback), and per-page pre-rendered content for SEO.

## Learning Tracks

- **Alphabet** - hiragana and katakana charts, recorded audio, and exercises
- **Kanji** - Jōyō kanji by school grade (1-6), then Kanken levels 4, 3, pre-2, and 2, plus the 214 radicals, meaning quizzes, and writing practice
- **JLPT courses** - N5 (Minna no Nihongo I, lessons 1-25) and N4 (Minna no Nihongo II, lessons 26-50)

## Alphabet Exercises

| Exercise               | Description                                                                 |
| ---------------------- | --------------------------------------------------------------------------- |
| Romaji quiz            | See a kana character, choose the correct romaji                             |
| Character quiz         | See romaji, pick the matching hiragana/katakana                             |
| Listening quiz         | Hear native audio, pick the correct character                               |
| Script-pair quiz       | Match hiragana and katakana equivalents                                     |
| Writing practice       | Trace kana by row or write from a romaji prompt, with animated stroke-order |
| Sentence transcription | Read a kana sentence, type its romaji                                       |

## Course Features

- Vocabulary with furigana, kana, romaji, and a Vietnamese meaning
- Grammar points with speakable examples
- Per lesson: vocabulary quiz (match and multiple choice), grammar quiz, reading, and kanji writing
- A vocabulary index per level, with printable duplex flashcards
- Flashcard collections: add cards to a review list, then review them by spaced repetition on the daily review pages (`/review`)
- N5 getting-started and reference pages (verb tables and appendix)
- Show/hide translation and phonetics on example sentences
- Alphabet audio is recorded. Lesson Japanese (vocabulary, grammar examples, dialogues, reference tables) plays pre-made VOICEVOX clips, one fixed voice for reading and one per dialogue speaker; course vocabulary, useful phrases, kanji and grammar flashcards play pre-made Google Cloud Text-to-Speech clips; text without a clip uses the Web Speech API. Voices are credited on `/credits`

## Tech Stack

- React 19, TypeScript, Next.js 16 (App Router, file-based routing, next-intl)
- MUI 9 with Emotion SSR
- Sentry (error monitoring, production only)
- Vitest + Testing Library (unit), Playwright (e2e), Storybook

## Requirements

- Node.js 24 (`.nvmrc` pinned)
- `pnpm` 12 (see `packageManager` in `package.json`). Packages allowed to run build scripts are listed under `allowBuilds` in `pnpm-workspace.yaml`.

```bash
nvm use 24
```

## Local Setup

```bash
pnpm install
pnpm dev
```

It opens `http://localhost:3000` in your browser (set `NO_OPEN=1` to skip).

### Environment variables

Put them in `.env.local` (git-ignored; never commit real values). All are optional: without them the feature is off.

| Variable                                                                 | Where                           | What                                                                                                                                                                                                               |
| ------------------------------------------------------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_VOICEVOX_AUDIO_URL`                                         | `.env.local`, Vercel            | Public URL of the audio clips, no trailing slash: `https://audio.nihongoes.com`, or `http://localhost:5055` with `pnpm voicevox:serve`. Unset: the site speaks with the browser voice.                             |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`       | `.env.local`, Vercel            | The Supabase project URL and publishable key for account sync (public; see below). Unset: no account button, no sync.                                                                                              |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET` | `.env.local` only, never Vercel | For `pnpm voicevox:upload`: an R2 Account API token with Object Read & Write on the bucket (`nihongoes-audio`). `R2_ACCOUNT_ID` is the code in its S3 endpoint `https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com`. |
| `GOOGLE_TTS_API_KEY`                                                     | `.env.local` only, never Vercel | For `pnpm google:audio`: a Google Cloud API key limited to the Cloud Text-to-Speech API.                                                                                                                           |
| `ELEVENLABS_API_KEY`                                                     | `.env.local` only, never Vercel | For `pnpm elevenlabs:audio`: a key limited to Text to Speech and Voices (read)                                                                                                                                     |

## Available Scripts

| Script                          | Description                                                                                    |
| ------------------------------- | ---------------------------------------------------------------------------------------------- |
| `pnpm dev`                      | Next.js dev server, opens the browser                                                          |
| `pnpm build`                    | Next.js production build                                                                       |
| `pnpm start`                    | Serve the production build (`next start`)                                                      |
| `pnpm analyze`                  | Next.js bundle analysis                                                                        |
| `pnpm check`                    | Typecheck + lint + stylelint + format check                                                    |
| `pnpm typecheck`                | TypeScript check (`tsc --noEmit`)                                                              |
| `pnpm lint` / `lint:fix`        | ESLint                                                                                         |
| `pnpm lint:style`               | Stylelint for CSS                                                                              |
| `pnpm format`                   | Prettier write                                                                                 |
| `pnpm format:check`             | Verify formatting                                                                              |
| `pnpm test`                     | Vitest unit tests                                                                              |
| `pnpm test:coverage`            | Vitest with coverage                                                                           |
| `pnpm test:e2e`                 | Playwright e2e tests                                                                           |
| `pnpm lighthouse:mobile`        | Lighthouse mobile audit                                                                        |
| `pnpm lighthouse:desktop`       | Lighthouse desktop audit                                                                       |
| `pnpm storybook`                | Storybook dev server                                                                           |
| `pnpm download:audio`           | Download kana audio assets                                                                     |
| `pnpm lesson:learners`          | Write lesson pages for the learner agents                                                      |
| `pnpm lesson:grade N [--stdin]` | Lists the sentence writing prompts of a lesson, or grades sentences with the check of the site |
| `pnpm lesson:taught`            | List the words and grammar taught before a lesson                                              |
| `pnpm google:audio`             | Make Google TTS clips: vocab, phrases, kanji                                                   |
| `pnpm elevenlabs:audio`         | Make ElevenLabs dialogue clips (not on the site yet)                                           |
| `pnpm voicevox:audio`           | Make VOICEVOX clips for lesson Japanese                                                        |
| `pnpm voicevox:upload`          | Upload new or changed clips to R2                                                              |
| `pnpm voicevox:serve`           | Serve the clips locally on port 5055                                                           |

## Project Structure

```
src/app/
  layout.tsx             passthrough root (global metadata)
  not-found.tsx          404 page
  sitemap.ts             sitemap
  [locale]/              every route (one locale, vi, hidden from the URL)
    layout.tsx           html, next-intl, MUI cache, app chrome
    alphabet/**          charts and exercises
    [jlptLevel]/**       course, lesson, vocab index, intro, reference
    kanji/**             hub, tracks, lessons, quiz, writing, radicals
src/proxy.ts             next-intl middleware: root URLs onto the [locale] segment
src/constants/courses/   n5 and n4 lesson content
src/constants/kanji/     tracks, lessons, radicals
src/features/            alphabet exercises, course quiz UI, N5 intro and reference
src/components/          shared UI
src/i18n/                next-intl routing, messages, SEO
```

## Routing & i18n

- File-based routing under `src/app/[locale]/**`. Each route file is a server
  component: `generateStaticParams` + `generateMetadata`, with
  the view inlined or in a colocated `_components/` folder. Shared clusters
  stay in `src/features/`.
- The site is Vietnamese only, at the root (`/`, `/n5/lesson-1`, ...).
  `src/proxy.ts` (next-intl) maps those URLs onto the `[locale]` segment, and
  `next.config.ts` redirects old `/vi/...` and `/en/...` links to them.
- Course routes: `/<level>`, `/<level>/vocabulary`, `/<level>/<lesson-id>`,
  and `.../vocabulary|grammar|reading|writing`. N5 also has `/n5/intro` and
  `/n5/reference`.
- Kanji routes: `/kanji`, `/kanji/radicals`, `/kanji/<track>`,
  `/kanji/<track>/<lesson-id>`, and `.../quiz|writing`.
- Every route is statically pre-rendered. Interactive quiz, exercise, and
  writing views are client components.

## Deployment (Vercel)

Nihongoes is a Next.js (App Router) app deployed on Vercel. It runs on a Node
server (required by `proxy.ts`, which serves the root URLs from the
`[locale]` segment); every route is still statically pre-rendered (SSG). Vercel
auto-detects Next.js: connect the repo and set the `SENTRY_AUTH_TOKEN` env var
for source map upload. The custom domain is configured in the Vercel dashboard.

### CI/CD

Pull requests run GitHub Actions (`.github/workflows/ci.yml`). A job runs only
when matching files changed: typecheck, ESLint, Stylelint (CSS), and unit tests.
The full `pnpm build` runs only on pull requests into `release-production`,
because it pre-renders every page. Playwright e2e stays local/optional (`pnpm test:e2e`).
`Tests pass` is the branch-protection check. It waits for typecheck, ESLint,
Stylelint, unit tests and the build, and fails when any of them fails, so
auto-merge never lands a type or lint error; a skipped job still counts as
success.

Shipping is a merge into `release-production`. That push is what Vercel deploys
to `nihongoes.com`. Other branches are not production.

### Production branch

Production is driven by the `release-production` branch:

- Any merge or push into `release-production` triggers a production deploy to
  the live domain (`nihongoes.com`).
- Other branches do not deploy to production.

### Release flow

1. Develop on a feature branch and open a PR (CI runs typecheck, lint, and tests).
2. Merge the PR into the integration branch (`develop` / `master`) as usual.
3. When ready to ship, merge into `release-production`.
4. Vercel builds and deploys to production automatically. Watch the deploy in
   the Vercel dashboard (Deployments tab).

### Staging

Preview/staging uses Git branch **`release-staging`** (domain **`stg.nihongoes.com`** in Vercel). Same Vercel project; scope Preview env vars to that branch when possible.

### Privacy

The public privacy policy is `https://nihongoes.com/privacy`.

### Account sync (Supabase)

Flashcards, the review list and settings are saved in the browser. Signing in from the account button in the header (Google, through Supabase Auth) keeps them in the Supabase project `nihongoes-backend` and syncs on its own: settings and mock test results in one row of `user_data`, each flashcard collection in its own row of `flashcard_collections`, each review card in its own row of `review_cards`. A change is sent a few seconds later, only what changed; opening a page downloads the row only when another device changed it, plus the collections and cards changed since the last sync. Signing in on a browser replaces its data with the account's when the account has data. A learner who never signed in loads no Supabase code.

Setup:

1. Run `supabase/migrations/0001_user_data.sql`, `0002_review_cards.sql`, then `0003_flashcard_collections.sql`, in the Supabase SQL editor (the tables and their row level security: each account reads and writes only its own rows). An account synced before `0002` moves its review cards to `review_cards` on its next sync, and one synced before `0003` its collections to `flashcard_collections`. Run a new migration before deploying the code that needs it.
2. Authentication > Providers > Google: turn it on with a Google OAuth web client, whose authorized redirect URI is the callback URL Supabase shows there.
3. Authentication > URL Configuration: Site URL `https://nihongoes.com`, Redirect URLs `http://localhost:3000/**`, `https://stg.nihongoes.com/**`, `https://nihongoes.com/**`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (Project Settings > API) in `.env.local` and on Vercel. Never use the service_role / secret key.
5. GitHub repository secrets `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (the same two values) let `.github/workflows/supabase-keepalive.yml` read one row every three days, so the free project is never paused for a week with no requests. Run it by hand from the Actions tab to check it.

### VOICEVOX audio (Cloudflare R2)

Lesson audio is made ahead of time with a local [VOICEVOX](https://voicevox.hiroshiba.jp/) engine and served from the R2 bucket `nihongoes-audio` at `https://audio.nihongoes.com`. The site reads `NEXT_PUBLIC_VOICEVOX_AUDIO_URL`; when it is unset, or a clip is missing, it speaks with the Web Speech API. Each clip is named after the text it speaks (`v{voice}/{hash}.m4a`), so no manifest is needed.

To add or refresh audio after a content change:

1. Open the VOICEVOX app (its engine listens on `127.0.0.1:50021`).
2. `pnpm voicevox:audio --level n5 --from 1 --to 25` (and `--level n4 --from 26 --to 50`). Clips go to the git-ignored `voicevox-out/`; unchanged clips are skipped.
3. `pnpm voicevox:upload` sends new or changed clips. It needs `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` and `R2_BUCKET` in `.env.local` (see Environment variables). Never put these on Vercel. Each upload also backs up `voicevox-out/cache.json` (what was made) and `uploaded.json` (what is on R2) to `_meta/` in the bucket. If `voicevox-out/` is lost, run `pnpm voicevox:upload --restore`: `pnpm voicevox:audio` then skips every clip already on R2.
4. If the upload replaced clips already on R2 (a reading fix remakes a clip under the same name), it bumps their revision in `src/constants/voicevox-revisions.json`. Commit that file and deploy: the site then asks for those clips as `?v=N`, so browsers and Cloudflare fetch the new ones. Clips are cached for a year (`public, max-age=31536000, immutable`), so there is nothing to purge. Each upload counts its R2 requests by month in `voicevox-out/r2-usage.json`, keeps the size of the clips on R2, prints both against the free allowance (1M Class A and 10M Class B a month, 10 GB stored), and stops before a run that would pass it unless you add `--over-free`. `pnpm voicevox:upload --headers` sets that header again on every clip already on R2.

Vocabulary, useful phrases, kanji and grammar flashcards have their own command, `pnpm google:audio --level n5` (or `--level kanji:grade-1`), which needs `GOOGLE_TTS_API_KEY` and not the VOICEVOX app. It skips clips already made and stops at 900,000 characters a month, under the free million; upload its clips with `pnpm voicevox:upload` too.

To listen locally before uploading, run `pnpm voicevox:serve` and set `NEXT_PUBLIC_VOICEVOX_AUDIO_URL=http://localhost:5055` in `.env.local`. On Vercel, set it to `https://audio.nihongoes.com` and redeploy (it is read at build time).

Cloudflare setup on `audio.nihongoes.com`: a Cache Rule makes the clips eligible for cache (Cloudflare does not cache `.m4a` by default; keep Caching > Configuration > Caching Level on Standard, the default, whose cache key includes the query string, so `?v=N` is a new entry; never Ignore query string), a custom WAF rule blocks requests whose referer is not `nihongoes.com`, and a rate limiting rule on `.m4a` paths limits each IP. The r2.dev URL is off.

## Error Monitoring (Sentry)

Sentry runs in production builds only (guarded by `process.env.NODE_ENV`). It is
initialized client-side in `instrumentation-client.ts` and is not active during
`pnpm dev`.

Source maps are uploaded by `@sentry/nextjs` (`withSentryConfig` in
`next.config.ts`) so stack traces in Sentry map back to the original source, then
deleted so they are not served publicly. To enable the upload, set the
`SENTRY_AUTH_TOKEN` env var on the build (e.g. in the Vercel project settings).
Without the token the build still succeeds - it just skips the upload.

Required token permissions: **Project - Admin**, **Release - Admin**,
**Organization - Read**.

## Further Docs

- Performance auditing: `docs/LIGHTHOUSE.md`
- Optimization log: `docs/OPTIMIZATION.md`
- Testing guide: `docs/TESTING.md`
- Project conventions (read by Claude Code): `CLAUDE.md` and `.claude/rules/`
