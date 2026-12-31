# Nihongoes

A free site for learning Japanese, from kana to JLPT courses. It is a Next.js App Router app deployed on Vercel. Every page is in English and Vietnamese (`english-copy.md`): English at the root, Vietnamese under `/vi`, the texts written together as `{ vi, en }` with Vietnamese as the base (per the user's choice). See `README.md` for setup, CI and the release flow.

Project rules live in `.claude/rules/`, one file per topic. Three are always loaded, the others load when a file they cover is opened:

- `project-conventions.md`: languages, Git and deploy, tooling, secrets, free tiers, lint, types (always loaded)
- `remember-learnings.md`: how to save what the user teaches (always loaded)
- `external-sources.md`: save the raw content of a PDF or web page once read, in the separate project `D:/Code/nihongoes-sources` (always loaded)

Course content:

- `course-lessons.md`: writing a lesson of any level (completeness, data, reference, reading)
- `n5-course.md`, `n4-course.md`: only what is special to that level
- `vietnamese-copy.md`: natural Vietnamese, word meanings, loanwords
- `english-copy.md`: the English version, its addresses, tone, data and review (by `translation-checker`)
- `japanese-punctuation.md`: spaces, punctuation and numbers in lesson data
- `ruby.md`: furigana markup and how Japanese words are shown
- `characters.md`: who the people in the lessons and in Kanji N5 are (gender, job, family)
- `character-images.md`: portraits of those people (size, framing, file)
- `images.md`: the only shapes a picture may have (1:1, 16:9, 9:16, 3:2, 2:3, 3:4, 4:3)
- `grammar.md`: grammar points, form tables
- `kanji.md`: the Jōyō kanji data (no pages of its own), radicals, the `radical-expert` agent for the radicals page (`pnpm radicals:list`)
- `kanji-n5.md`: the Kanji N5 units (`/kanji-n5`), separate from the kanji tracks, with its own review agents (`kanji-qa`, `kanji-translation-checker`, `kanji-ui-ux-reviewer`, `kanji-learner`)
- `kanji-n4.md`: the Kanji N4 units (`/kanji-n4`), which go on from Kanji N5 with the same frame and agents
- `mock-tests.md`, `listening.md`: JLPT mock tests, listening practice (reviewed by the `listening-qa` agent, `pnpm listening:sheet`)
- `learner-check.md`: review by `lesson-qa`, `translation-checker` and the learner agent

Pages and code:

- `design.md`: colors, cards, text sizes, buttons, hints, page layout
- `navigation.md`: routes, SEO, drawer menu, home page
- `seo.md`: SEO for search engines and AI, the `seo-optimizer` agent, page data in batches of 50 (`pnpm seo:pages`), the log `docs/SEO-LOG.md`
- `course-pages.md`: course views and their wiring
- `page-structure.md`: route folder layout
- `quiz.md`: answer colors, progress, result screens
- `guides.md`: the guide pages (`/guides`), written one at a time after the user agrees to a summary
- `flashcards.md`: collections, daily review, `/vocabulary`
- `account-sync.md`: sign-in and sync
- `audio.md`, `voicevox-tts-pipeline.md`: speech, VOICEVOX clips
- `storybook.md`: stories

Before a change, open the rule files of its topic even when they have not loaded by themselves.

When the user teaches a lasting convention, update the matching rule file. Do not keep it only in chat or in the per-machine memory folder.
