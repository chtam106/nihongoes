---
description: Structure of the shared course engine (N5–N1 JLPT + Frontend tracks; lessons, exercise, reading)
paths:
  - 'src/features/course/**'
  - 'src/constants/courses/**'
---

# Courses (N5–N1 + Frontend)

All course levels share ONE engine. Adding/extending a level = editing data files; the pages are generic and take a `level: CourseLevel` prop. Levels live in `COURSE_LEVELS = ['n5','n4','n3','n2','n1','frontend']`.

## Lesson count is FLEXIBLE (IMPORTANT)

- Do NOT cap the number of lessons per level. Author as many lessons as needed to cover the FULL standard JLPT grammar syllabus for that level (N5–N1). The `frontend` track covers practical frontend/BRSE Japanese.
- Lesson order may be (re)arranged freely. Compose part files and wrap with `withSequentialNumbers(...)` (in `types.ts`) so `id` becomes `lesson-<n>` and `number` becomes `1..N` automatically — no manual renumbering.
- Everything is data-driven: the `lessons` array length drives routes, nav, sitemap, and the quiz/reading builders — so the count can grow freely with no code changes.

## Lesson `title` (EN + VI)

- Short, natural example sentence (or phrase) illustrating the lesson's key grammar pattern - NOT a grammar label/summary (e.g. `What is this?` / `Cái này là gì?`, `May I take a photo here?` / `Tôi chụp ảnh ở đây được không?`, `Even if it rains, I will go` / `Dù trời mưa tôi vẫn đi`). Save grammar descriptions for `focus` and pattern labels for grammar-point `title` fields. Keep EN/VI parallel and concise for nav/chips/SEO.

## Content completeness (IMPORTANT)

- NEVER include fewer items than the source syllabus/textbook. For each lesson, the `vocab` list, the `phrases` (会話 set expressions), AND the `grammar` points must ALL cover the FULL set from the corresponding textbook lesson (N5 follows Minna no Nihongo Shokyu I). Do not trim, sample, or make a "short version".
  - Vocab: include every 単語 word (core words, suffixes like `〜さん/〜じん/〜さい`, plain + polite variants such as `なんさい`/`おいくつ`).
  - Phrases: include every 会話 set expression (e.g. `はじめまして`, `どうぞよろしくおねがいします`, `しつれいですが`, `こちらは〜さんです`).
  - Grammar: include every 文型/sentence pattern taught in that lesson (e.g. L2 must have `これ/それ/あれ`, `この/その/あの＋N`, `N の N`, `N は なんですか`, `はい そうです / いいえ ちがいます`).
  - Pair questions with answers: whenever a grammar point teaches how to ASK something (a か yes/no question, or a question word like 何/どこ/だれ/いくら/なんじ), ALWAYS show how to ANSWER it. Do NOT make the answers a separate grammar point; attach them to the SAME `GrammarPoint` via its optional `answers` block (`{ explanation?, examples }`), which `GrammarPointCard` renders under the examples with no heading, as 1-2 mini dialogues (see the project-conventions grammar answers bullet). E.g. the か question point carries `はい、そうです / はい、～です / いいえ、ちがいます` in `answers`, and `N は なんですか` carries `(これ/それ)は N です` in `answers`. A point whose pattern itself teaches asking (a か question, a question word, ませんか / ましょうか, asking permission or a favor) always gets an `answers` block. A question used in another point's examples (より, でした, 好き, から, ...) also goes there, as a dialogue with its answer, so the top examples stay statements. Every dialogue starts with its question. A yes/no question needs both a yes and a no answer; a request or asking permission also shows a refusal (the soft `すみません、ちょっと……` first, plus the stronger `いいえ、V-ては いけません` where a rule applies).
- `GrammarPointCard` (`groupExamples`) shows a point's standalone example sentences first and its short dialogues (examples sharing a `dialogueGroup`) after them, whatever the order in `examples`. Do not reorder data for this.
- Only the word/phrase/pattern LISTS must match the textbook. A short grammar example (a point's `examples` / `answers.examples`) may be the textbook's own sentence, per the user's choice: do not rewrite one only because it matches the book. 会話 dialogues and reading passages stay ORIGINAL - never copy the textbook's longer texts.
- When adding/reviewing a lesson, cross-check the textbook's full vocab + expression + grammar lists before finishing; a missing item is a bug.
- Ruby is INLINE MARKUP in the string itself: `{漢|かん}`, one `{base|reading}` per kanji in surface order (`{田|た}{中|なか}さん`). Every kanji in a `ja` string (`GrammarExample`, `ConversationLine`, `ReadingLine`, reading questions and choices, `SentenceWritingItem`, form-table cells, reference rows) is inside one, including question words (`{何|なん}`, `{何|なん}{時|じ}`), verbs and holiday names. A bare kanji (only 行 marked in 何で 行きますか) is a bug. Never write a stray `{`, `}` or `|`: `parseRubyText` (`src/utils/ruby-text.ts`) throws on it.
- A vocab item stores ONE field `word` (`'{教|きょう}{室|しつ}'`, `'のみもの'`), never `kana` / `kanji` / `ruby`. Read it only through the accessors in `@/utils/ruby-text.ts`: `vocabKana` (the reading spelled from the markup), `vocabKanji` (plain surface, `undefined` for a kana-only word), `vocabRuby`, `vocabHeadwordParts`; `vocabFlashcardItem` (`catalog.ts`) for a flashcard. Add `reading` only when spelling the markup out gives the wrong kana (a digit like 2階, a jukujikun segment, a headword listing alternatives like 速い、早い); the audit fails a `reading` that repeats the spelled one.
- Iteration mark `々` gets its OWN segment (same as a kanji): `{別|べつ}{々|べつ}`, `{時|とき}{々|どき}`, `{少|しょう}{々|しょう}`. Do NOT leave 々 bare (furigana will not show on it).
- Na-adjectives: always mark the class the same way, on the headword only. `word` ends with ` [な]` (`'{好|す}き [な]'`). Do NOT also write `(na-adj)` or `(tính từ な)` in the meaning. Do NOT put that な into `speech`. TTS strips `[な]` via `spokenJapanese` so the tag is visible but not pronounced.
- Ruby audit is ONLY `scripts/audit-ruby.mjs` (`ja`, `word` + `reading`, `display`, `titleJa`, patterns, title and explanation strings, malformed markup, one kanji per segment). Extend that file when a new field needs coverage. Do NOT add a second `audit-*-ruby.mjs`.
- When a word has a standard kanji form taught in the lesson, write it as kanji in `ja` (with markup) - not kana-only (e.g. 何ですか not なんですか, 本 not ほん). Keep title, explanation, and examples consistent. Grammar `pattern` strings follow the same rule (`N は {何|なん} ですか` not `N は なん ですか`) and carry their markup inline; a point's `highlights` must match how the examples write the word (`ほう` when every example writes ほう, not `方`).
- Grammar `title`, `explanation` and `answers.explanation` strings that cite Japanese (`{何|なん}{時|じ}`, `3{月|がつ}25{日|にち}に`) carry the markup inside both the `en` and `vi` text; there are no `titleRuby` / `explanationRuby` / `patternRuby` fields any more.
- Reference list rows with a Japanese `number` date (`5{月|がつ}3{日|か}`) mark every kanji in it, same as `ja`. A list `introTerm` (`{ ja: '{祝|しゅく}{祭|さい}{日|じつ}' }`) too.

## Reference section (IMPORTANT)

- `reference?: ReferenceBlock[]` is NOT limited to vocabulary. Each block has a `kind`:
  - `vocab` - titled word grid (included in vocabulary quiz + kanji writing pools via `referenceVocabItems()` when `includeInQuiz` is not false; quiz uses core vocab plus phrases by default, with an optional toggle for reference vocab).
  - `steps` - numbered how-to with optional `notes` footnotes (e.g. public phone use).
  - `list` - labelled rows (e.g. emergency numbers: `number`, optional `ja`, `meaning`; optional `note` on its own row). Use `layout: 'stacked'` for floor guides; optional `numberMeaning` translates the row label.
  - `address` - sample multi-line `ja` address + `parts[]` with bilingual labels.
  - `table` - three-column rows (e.g. country · nationality · language) with `ja` cells (markup) and optional `speech` for TTS.
- Author as many blocks as the textbook reference section needs; render via `<ReferenceBlockView>` on the lesson page.

## Reading passages (IMPORTANT)

- Each lesson may have **zero or more** `reading: ReadingPassage[]` entries - no fixed count per lesson or per passage.
- Author as many passages (and as many comprehension questions per passage) as needed so reading practice covers **most of the lesson's vocab themes, grammar patterns, and conversation topics**. Split by theme when one passage would cram too much (e.g. shop hours vs daily schedule vs telling the time).
- Passage text must be **original** (not copied from the textbook) and use only vocabulary/grammar from that lesson (or earlier levels when natural). Mark kanji in each `ReadingLine.ja` with ruby markup.
- Reading quiz titles, questions, and answer choices have a Japanese surface (`titleJa`, and `ja` on each question and choice, all ruby markup). The question section has a show/hide translation control that reveals the selected locale (en or vi) for the title, the question, and the choices. Kanji in those Japanese strings need ruby, same as passage lines.
- `reading-page.tsx` renders **every** passage on the page and quizzes through **all** questions across all passages in one session.

## Data (`src/constants/courses/`)

- One FOLDER per level/track: `n5/`, `n4/`, `n3/`, `n2/`, `n1/`, `frontend/`. Each folder has an `index.ts` that exports its `Course` (`n5Course`, `n4Course`, …, `frontendCourse`) and keeps long content split into `lessons-*.ts` part files inside the same folder (e.g. `n2/lessons-1.ts`, `frontend/lessons-a.ts`). The `courses/` root holds registry/types/levels only — no per-level content.
- Sentence writing lives OUTSIDE `Lesson` so the lesson page does not load it: `src/constants/courses/<level>/sentence-writing/lesson-N.ts`, keyed by `lesson.id` in that folder's `index.ts`, read via `getSentenceWriting(level, lessonId)` from `src/constants/courses/sentence-writing.ts`. The practice button on each lesson opens `/:level/:lessonId/sentences`. The server page loads that lesson's writing and passes it in; do not import `sentence-writing.ts` from the client lesson page. Write EN/VI prompts into Japanese, show-answer per item. `LessonSentenceWriting` has `grammar` groups (pattern must match the lesson; at least 5 items each, no max; vocab coverage is NOT required - use lesson words where they fit, conjugated as the grammar needs. Every item must be a natural, meaningful sentence someone would actually say: no bare stubs like 机が あります。, no tacked-on "～ます。" sentences, no "～" inside compounds) plus `phrases` (every useful phrase as its own prompt). Do NOT show grammar pattern headings or a Useful phrases heading on the page. The page walks grammar items then phrases one at a time, with a progress bar and a `ResultScreen` (missed list titled `Câu chưa đúng`). A centered size-small toggle `Viết tay` / `Gõ phím` (`Handwriting` / `Typing`, 140px min per button, persisted as `mode: 'hand' | 'type'` in `NIHONGOES_SENTENCE_WRITING`; the old `showInput: true` reads as `type`) picks how to answer, and is hidden on the result screen. Viết tay: a green `Hiện đáp án` / `Ẩn đáp án` text link (`translationToggleSx`) toggles the answer, and two equal icon buttons are always shown (grading without opening the answer is fine): a pink cross (`CloseRounded`, aria-label `Chưa đúng`) and a green tick (`CheckRounded`, aria-label `Đúng rồi`), no text. Gõ phím: a textarea and only a `Submit` button (same label in both locales, Enter submits, up to 280px wide); `isSentenceCorrect` (`sentence-answer.ts`) ignores spaces and punctuation, folds katakana to hiragana and accepts each rubied kanji or its reading. Right tints the field green, wrong tints it pink and shows the answer; either way `Câu tiếp theo` (same width) moves on. Sentence-writing answers have no SpeakButton. Original sentences only - do not copy the textbook.
- Course domain TYPES (`Bilingual`, `VocabItem`, `GrammarExample`, `GrammarPoint`, `ReadingLine`, `ReadingChoice`, `ReadingQuestion`, `ReadingPassage`, `Lesson`, `Course`, `CourseLevel`, `LessonSentenceWriting`, ...) are declared in `@/types/course.ts`. `constants/courses/types.ts` re-exports them (`export * from '@/types/course.ts'`) and keeps the RUNTIME `withSequentialNumbers(lessons)` helper. Content is bilingual (`{ en, vi }`), NOT translation keys.
- `levels.ts` – `COURSE_LEVELS`, `isCourseLevel`, shared `VOCABULARY_PATH` / `SENTENCES_PATH` (legacy redirect), and path helpers (`coursePath`, `lessonPath`, `lessonVocabularyPath`, `lessonGrammarPath`, `lessonReadingPath`, `lessonWritingPath`, `lessonSentencesPath`).
- `index.ts` – registry + helpers: `courses`, `courseList`, `getCourse`, `getLesson`, `lessonHasReading`, `COURSE_SITEMAP_PATHS` (appended to `SITEMAP_PATHS` in `routes.ts`); re-exports `types.ts`, `levels.ts`, `summaries.ts`, `seo.ts`. Each `Course` has `level`, `code`, `name`/`subtitle`/`intro`/`seoTitle`/`seoDescription` (all `Bilingual`) and a `lessons` array. Each lesson has `vocab`, `grammar`, and optional `reading` (`ReadingPassage[]` with `lines` + multiple-choice `questions`).

## No romaji in course data (IMPORTANT)

- Course data has NO `romaji` field (vocab, examples, conversation and reading lines, flashcard sentences), per the user's choice: nothing showed it. Do not add one back, and show no romaji or phonetic line anywhere in the course. The `/vocabulary` search spells each word's kana in romaji at runtime instead (`romaji-search.ts`).
- For every course and level, including future N3, N2, and N1 courses, multiple-choice distractors must match the word class of the displayed answer. Prefer the current lesson, then nearby lessons in course order when needed, rather than mixing word classes.
- Every `VocabItem`, including phrases and reference vocabulary in all current and future courses, must declare its Japanese `partOfSpeech`. When an EN or VI gloss has a different class, record that locale in `meaningPartOfSpeech`.
- Show Japanese word-class labels in English only on vocabulary, phrase, and reference vocabulary cards, regardless of the interface language.

## Pages (`src/features/course/`) — generic, take a `level: CourseLevel` prop

- `course-page.tsx` – course overview (lesson list, from course data).
- `lesson-page.tsx` – lesson detail (vocab + grammar with `SpeakButton`s) and CTAs to practice: vocabulary, grammar, sentence writing, reading (only if `lessonHasReading`), and kanji writing.
- `exercise-page.tsx` + `course-quiz.ts` – mixed quiz (`ChoiceQuestion` + particle-cloze `InputQuestion`); the builder takes the whole `Course` for distractor pools.
- `reading-page.tsx` – reading comprehension: shows **all** passages (per-line `SpeakButton`, show/hide translation toggle), then steps through multiple-choice questions from every passage; reuses `ResultScreen`.
- `shared.tsx` – `LessonNotFound`, `ResultScreen` (both take `level`).
- Quiz state resets by remounting via `key` (e.g. `key={`${level}:${lesson.id}:${locale}`}`), NOT via `setState` in an effect.

## Wiring

- Routes are file-based under `app/[locale]/[jlptLevel]/**/page.tsx`: `/:level`, `/:level/:lessonId`, `.../grammar`, `.../reading`, `.../writing`, `.../sentences` (no `/lesson/` segment). Shared vocabulary lives at `app/[locale]/vocabulary`. `app/[locale]/sentences` only redirects to a lesson sentence-writing page. Each course route file awaits `[jlptLevel]` and passes it as a prop; the view reads `lessonId` via `useParams`. `generateStaticParams` comes from `@/i18n/route-helpers` (`courseLevelParams`, `courseLessonParams`, and grammar/reading/writing-filtered variants). `routes.ts` declares per-level index entries plus `/vocabulary` for SEO keys. Lesson sentence pages are covered by `COURSE_SITEMAP_PATHS`.
- `getSeoRouteKey` maps any `/n5`…`/n1` (and `/frontend`) path to that level key. Course index/intro/reference use the light `getCourseSeo` copy of `seoTitle`/`seoDescription`. Lesson routes (`/:level/lesson-N` and vocab/grammar/reading/writing/sentences) keep the `JLPT N5`/`JLPT N4` prefix, then that lesson's title (`Lesson N: {title}` / `Bài N: {title}`), and use `focus` as the meta description. Intro and reference use the same prefix plus their page title (`Mở đầu` / `Thông tin tham khảo`) and page intro, via `src/i18n/seo-meta.ts`.
- Each course is a nav group generated from the registry in `src/constants/nav-items.ts`; `app-drawer-content.tsx` renders course-group labels via `group.label[locale]`, while the Home/Alphabet groups use `labelKey` + `t()`.
- Shared course UI strings live under the `course.*` key namespace in `translations.ts` (en + vi). Per-level titles/intros come from course DATA, not translations.
