---
description: Quy tắc chung: tiếng Việt, Git, công cụ, bí mật, gói miễn phí, lint, kiểu dữ liệu
---

# Nihongoes conventions

## Languages (IMPORTANT)

- Every translated text is written with both languages together, `{ vi: 'cây', en: 'tree' }` (`Bilingual`), in the content data and in the UI messages alike, never in one file per language (per the user's choice). Vietnamese comes first and is the base of the English. How to write and review the English: `english-copy.md`. New docs entries (`docs/OPTIMIZATION.md`) are in Vietnamese. On a Vietnamese page English stays only where the user chose it: the brand slogan and footer, fixed labels such as `Reset`, `Submit`, `New collection`, `Sign in with Google`, and the source word of a katakana loanword (`card - thẻ`).
- English is at the root (`/n5/lesson-4`), Vietnamese under `/vi` (`/vi/n5/lesson-4`), per the user's choice. Write paths in code WITHOUT `/vi`: `AppLink` adds it.

## Git (IMPORTANT)

- NEVER commit or push on your own. Only run `git commit` / `git push` when the user explicitly asks ("deploy" counts as asking). Make and validate changes in the working tree and wait for the user's go-ahead before committing.
- Work that runs one piece at a time (e.g. checking lessons against the textbook one by one): after each piece, show the change and ask for approval before deploying it; a standing "làm & deploy từng bài" does not replace that ask (per the user's choice). Exception: moving lessons to the new writing rules is approved lesson by lesson but not deployed lesson by lesson; do not ask to deploy after each one, wait for the user to say so (per the user's choice).
- Do not merge a PR (`gh pr merge`) unless the user asked to merge or deploy. Preparing a PR (rebase, resolve conflicts, push, make it green) is always fine.
- "deploy" means ship to production yourself, end to end: commit, push, open the PR into `release-production` FIRST, then the PR from the same branch into `master` (always in that order), turn on auto-merge for both right after opening them (`gh pr merge <n> --auto --merge`) so GitHub merges each once the required checks pass; if auto-merge cannot be enabled, wait for the required GitHub CI check (`Tests pass`) and merge both with `gh pr merge --merge`. Do not stop and leave the merge to the user. Say up front that you will merge once CI is green.
- A change that does not touch what the site runs (only `README.md`, `docs/`, `.claude/rules/`, other docs or comments-only files) goes into `master` only: one PR into `master`, auto-merge on, no `release-production` PR (per the user's choice).
- After a merge the user confirmed, delete that PR's head branch on origin (`git push origin --delete <branch>`) and locally (`git switch` to another branch, then `git branch -d <branch>`). Do NOT delete protected branches: `master` and `release-*` (GitHub ruleset "Protect branch"). Do not force-delete (`-D`) a branch that is not fully merged.
- Before a deploy, run the simple checks only (per the user's choice): `pnpm run check`, the unit tests (`pnpm test`) and the content audits the change touches (`audit-ruby`, `audit-vi`). Do NOT run `pnpm build` or the e2e tests each time: CI builds on the PR into `release-production`. Run them locally only when the user asks, or when a change is risky for the build itself (routing, `next.config.ts`, dependencies).
- Do not wait for Vercel before merging. When the user asks to merge or deploy, merge without polling the Vercel check; if a branch ruleset blocks the merge, wait only for the required GitHub CI checks.
- A deploy ends when both PRs are merged and the branch is deleted: do not wait for the Vercel build or check the production site afterwards, unless the user asks (per the user's choice).

## Choices for the user (IMPORTANT)

- Whenever the user has to choose (review comments, options, what to fix or deploy), show the choices as ONE checkbox list, with every choice you recommend already checked and the others unchecked (per the user's choice). Number each item and give what changes (old -> new) and a short reason, also why an unchecked one is not recommended.
- Use a clickable list with a send button when the app can show one (in the Claude desktop app: `mcp__visualize__show_widget` with real checkboxes and `sendPrompt`; Markdown boxes there cannot be clicked), otherwise a Markdown list (`- [x] 1.` recommended, `- [ ] 2.` not). A checked box is only a suggestion: apply nothing until the user confirms the list, "ok" means the checked items as shown.

## Dev tooling (IMPORTANT)

- The repo requires Node 24 (`.nvmrc`). The dev machine's default `node` is already v24 (`C:\Program Files\nodejs`), so run `pnpm ...` directly: do NOT prefix commands with `nvm use` (per the user's choice). Only if `node -v` shows another version, ask the user rather than reaching for nvm.
- The repo pins pnpm 12 (`packageManager: pnpm@12.9.1`). Keep `packageManager` on the same version as the pnpm installed on the dev machine: when they differ, pnpm switches versions on every command and pnpm 12 leaves a stale `package-manager-env.lock` (under `%LOCALAPPDATA%\pnpm\package-manager-store\v11\tmp\engine-locks`), so every later `pnpm` call in the repo hangs for 5 minutes. Build-script approval lives in `pnpm-workspace.yaml` `allowBuilds` (`true` / `false` per package); pnpm 12 ignores the old `package.json` `pnpm.onlyBuiltDependencies` and fails install on unapproved builds (`ERR_PNPM_IGNORED_BUILDS`). The lockfile starts with a second YAML document (`packageManagerDependencies`) that pnpm 10 cannot read unless it switches to 12 itself.
- `check` is cached: `tsc` runs incremental (`tsconfig.tsbuildinfo`), and ESLint, Stylelint and Prettier run with `--cache` (ESLint/Stylelint caches in `node_modules/.cache/`). Keep those flags when editing the scripts; delete `node_modules/.cache` and `tsconfig.tsbuildinfo` if a result looks stale.
- Do not run `pnpm build` on the dev machine just to check a deploy: GitHub CI builds the PR (per the user's choice). Build locally only when its output is needed, such as `pnpm seo:pages`.
- Validate changes with `pnpm run check` (typecheck + lint + lint:style + format:check) before pushing - running only `typecheck`/`lint`/`format` misses `lint:style`, which CI runs as its own Stylelint job. Stylelint wants lowercase keywords (`size: a4`) and rejects deprecated `page-break-*` (use `break-inside`/`break-after`).
- Prettier `trailingComma: "none"` — do NOT add trailing commas after the last element/param/property; `prettier --write` enforces this repo-wide. Prettier `endOfLine: "lf"` + `.editorconfig` + `.gitattributes` (`* text=auto eol=lf`) + `.vscode/settings.json` (`files.encoding: utf8`, `files.eol: \n`, format-on-save via Prettier + ESLint/Stylelint fixAll) keep UTF-8 + LF repo-wide; run `pnpm run format` after checkout on Windows if CRLF slips in.
- `pnpm-lock.yaml` is in `.prettierignore` — never let `pnpm run format` reformat it (it caused a huge spurious diff once). Don't commit lockfile changes unless `package.json` actually changed.
- Do NOT run `pnpm build` / `pnpm start` while a `next dev` server is running: they share the `.next` folder and clobber each other (chunks start returning 500 -> blank pages). To run a prod build alongside dev, build into a SEPARATE output dir (add a temporary `distDir: process.env.NEXT_DIST_DIR || '.next'` to `next.config.ts`, then `NEXT_DIST_DIR=.next-prod pnpm build && NEXT_DIST_DIR=.next-prod pnpm start --port <p>`), or just stop dev first. Also add such a temp dir to `.gitignore`/eslint/tsconfig ignores, and note Next auto-adds `.next*/types` includes to `tsconfig.json` (revert with `git checkout tsconfig.json`).
- `pnpm start`/`pnpm dev` spawn a CHILD `next-server`; killing the pnpm PID does NOT free the port (next-server keeps listening -> `EADDRINUSE` / you silently keep hitting the OLD server). Always free a port with `lsof -ti tcp:<port> | xargs kill -9`.

## Secrets (IMPORTANT)

- Never write a real secret (API key, token, secret key, account id from `.env.local`) into a tracked file: docs, tests, comments or commit messages. There is no `.env.example` (removed per the user's choice): the variables are listed by name in the README `Environment variables` table, with no values. Before committing, check the diff for anything copied from `.env.local`. The repo is public. (Real R2 keys once sat in `.env.example` from commit `b590cc2`; the token had to be rotated.)

## Free tiers (IMPORTANT)

- Before any action that uses a metered service with a free monthly allowance, estimate what it will use on top of what this month has used, and if it may pass the free allowance, stop and ask the user first, with the estimate (per the user's choice). This covers every limited resource, not only writes: Cloudflare R2 (1M Class A writes, 10M Class B reads, 10 GB storage a month), Vercel Hobby (build minutes, bandwidth, function invocations), GitHub Actions minutes, Google API quotas, and the like. When the current usage is unknown, say so and point to the provider's usage page rather than guessing it is fine.
- `pnpm voicevox:upload` keeps in `voicevox-out/r2-usage.json` (backed up to `_meta/` with the other records) its R2 requests by UTC month and the current size of the clips on R2 (`storage`: one level, not a monthly count), prints both against the free allowance, and refuses a run whose writes or resulting storage would pass it unless `--over-free` is given. Never pass `--over-free` without the user's yes. It cannot see requests made outside the script (the Cloudflare dashboard, other tools), so check R2 > Metrics when in doubt.

## Imports (IMPORTANT)

- NO parent-relative imports (`../...`). Use the `@/` alias for anything outside the current folder; only same-folder `./...` relative imports are allowed (e.g. a page importing its colocated `./course-quiz.ts`). This is enforced by ESLint `no-restricted-imports` (patterns `../*`, `../**`) in `eslint.config.js`.
- Components/pages are folder-based (`<name>/index.tsx`), so import them extensionless via the alias: `@/components/speak-button`, `@/features/course/shared`.

## Lint rules to respect

- Prettier runs INSIDE ESLint via `eslint-plugin-prettier` (the `prettier/prettier` rule, wired through `eslint-plugin-prettier/recommended` in `eslint.config.js`). This means formatting problems show up as red ESLint errors in the editor and fail `pnpm run lint` (not just `format:check`). Run `pnpm run lint:fix` (or `prettier --write`) to fix. Note: `@stylistic` alone canNOT replicate Prettier (no print-width line wrapping) — `prettier/prettier` is what enforces full formatting parity.
- `@stylistic/object-curly-newline`: every key of an object literal with two keys or more goes on its own line, `{ vi, en }` texts included, never `{ vi: '…', en: '…' }` on one line (per the user's choice). `pnpm run lint:fix` splits them. An object with one key, a destructuring and a type may stay on one line.
- `react-hooks/set-state-in-effect`: do NOT call `setState` inside `useEffect`. To reset component state when a prop/route changes, remount via `key` (e.g. `<Quiz key={id} />`) and reset on user actions in event handlers instead.
- `useEffect` is fine for syncing with external systems (e.g. calling `speakJapanese`), just not for setting React state.
- Enforce semicolons for code style: keep Prettier `semi: true` and ESLint `semi: ['error', 'always']` (for `ts`/`tsx` and `scripts/**/*.mjs`). The core `semi` rule does NOT cover TS type/interface member delimiters — those are enforced separately by `@stylistic/member-delimiter-style` (from `@stylistic/eslint-plugin`), configured to `semi` (multiline `requireLast: true`, singleline) to match Prettier.
- For conditional JSX _content_ rendering, always use `&&`, never the `? :` ternary — including when there is an else branch. Split a two-branch render into two guards: `{cond && (<A />)}{!cond && (<B />)}`. This applies to `: null` cases too. Exception: keep `? :` for non-JSX _value_ selection (prop values like `color={x ? 'a' : 'b'}`, `state={a ? 'x' : 'y'}`, string pickers like `{cond ? t('a') : t('b')}`) since `&&` cannot express those.

## i18n

- UI chrome text is split ONE FILE PER NAMESPACE (page/feature) in `src/i18n/messages/<namespace>.ts` (`home.ts`, `kanji.ts`, `course.ts`, `nav.ts`, `seo.ts`...), each text as `{ vi, en }`; `messages/index.ts` composes them and `messagesIn(locale)` gives one language to `src/i18n/request.ts`. Read via `const { t } = useTranslation()`; add a new namespace by creating its file and importing it in `index.ts`.
- CONTENT data (Japanese + meanings) is stored in data files as `{ vi, en }` and read through an accessor that takes the language, so a component renders `lesson.title` as is; it is not a translation key.
- The header should not show brand logo or slogan; keep only the text brand link in the app bar. The site footer text stays in ENGLISH.
- On desktop (`md` and up), align the text brand (`Nihongoes`) with the main content text column (same left gutter alignment), not visual center of the viewport.

## localStorage

- Keys are UPPER*SNAKE_CASE via `storageKey` in `src/constants/site.ts` (`NIHONGOES*`+ the name, e.g.`storageKey('VOCAB_INDEX')`). Do not use kebab-case (`nihongoes-vocab-index`). The one cookie is `nihongoes-locale` (`LOCALE_COOKIE`), the language picked in the header.
- `writeStorageItem` tells the learner when the browser refuses to save (`StorageWarning`); do not swallow that error elsewhere.

## Documentation

- Every time you make a PERFORMANCE optimization, append an entry to `docs/OPTIMIZATION.md` (new entries in Vietnamese, newest section at the TOP). Each entry MUST cover: Nguyên nhân, Cách sửa, Vì sao hiệu quả, and before/after Metrics + the PR link when available. Follow the template already in that file.
- In user-facing docs, prefer concise commands (`pnpm ...`) and list `nvm use 24` once as a prerequisite instead of prefixing every command with shell setup.

## Component reuse (IMPORTANT)

- ALWAYS reuse shared components instead of duplicating or re-rendering the same UI inline. Before writing a piece of UI, check whether a component already exists (e.g. `SpeakableSurface`, `SpeakButton`, `Heading`, `HintText`, `PageContainer`, `ChoiceButton`) and use it.
- When the same UI/logic is (or will be) used in 2+ places, extract it into a folder-based shared component under `src/components/<name>/index.tsx` (or a shared page-segment folder for page-only reuse) and import it via the `@/` alias - do NOT copy-paste. Keep a single source of truth.
- React list keys on lesson vocab/phrases/reference must be unique even when suffix counters share the same `word` (e.g. two `〜かい` entries). Include the array index: `key={`vocab-${index}-${headword.kana}`}` (`vocab-card-grid`); do NOT key lists on the word alone.

## Copying (IMPORTANT)

- Whenever anything is copied from elsewhere (a style, a value, code, a prop, a text, a structure), check each part of it: is it really needed in the new place? Keep only what has a reason there, drop the rest, and never set a value out of habit (per the user's choice). Example: the `lineHeight: 2` of a sentence of many lines, copied into a modal with one word, only made its top and bottom space uneven.

## Type declarations

- Shared/domain TYPES live in `src/types/`: `course.ts` (course/lesson data types + `CourseLevel`), `kanji.ts` (kanji data types), `i18n.ts` (`TranslationTree`, `TranslationParams`). Declare new domain/shared types here.
- The old locations re-export from `@/types/` for backward compatibility and keep their RUNTIME code: `constants/courses/types.ts` (re-export + `withSequentialNumbers`), `constants/kanji/types.ts` (re-export + `withSequentialNumbers`), `i18n/translations.ts` (type re-export + `getChartSectionLabels`). Importing via either `@/types/*` or the old `@/constants/...`/`@/i18n/translations` paths works.
- Component PROP types stay COLOCATED (see next), NOT in `src/types/`.

## Component props typing

- ALWAYS declare props as a named `type <ComponentName>Props = { ... }` above the component (above its doc comment, if any) and annotate the param with it (e.g. `function Foo({ a, b }: FooProps)`). NEVER inline an object type in the parameter list - not even a single-prop one-liner like `({ level }: { level: CourseLevel })`. For generics use `type FooProps<T> = { ... }` + `function Foo<T>({ ... }: FooProps<T>)`.
