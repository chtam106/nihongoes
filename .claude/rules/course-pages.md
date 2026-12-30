---
description: Trang khóa học dùng chung cho mọi cấp: các view, route, SEO, menu
paths:
  - 'src/features/course/**'
  - 'src/app/**/*jlptLevel*/**'
  - 'src/constants/courses/*.ts'
---

# Course pages

## Pages (`src/features/course/`) — generic, take a `level: CourseLevel` prop

- `course-page.tsx` – course overview (lesson list, from course data).
- `lesson-page.tsx` – lesson detail (vocab + grammar with `SpeakButton`s) and CTAs to practice: vocabulary, grammar, sentence writing, reading (only if `lessonHasReading`), and last Flashcards, which opens the lesson's built-in collection (`lessonCollectionId`). This panel near the foot is the only way in: no practice links after Mẫu câu or Ngữ pháp (per the user's choice). Lessons have no kanji writing practice (removed per the user's choice, old `/:level/:lessonId/writing` links redirect to the lesson): do not add it back, writing lives in the Kanji section only.
- `exercise-page.tsx` + `course-quiz.ts` – mixed quiz (`ChoiceQuestion` + particle-cloze `InputQuestion`); the builder takes the whole `Course` for distractor pools.
- `reading-page.tsx` – reading comprehension: shows **all** passages (per-line `SpeakButton`, show/hide translation toggle), then steps through multiple-choice questions from every passage; reuses `ResultScreen`.
- `shared.tsx` – `LessonNotFound`, `ResultScreen` (both take `level`).
- Quiz state resets by remounting via `key` (e.g. `key={`${level}:${lesson.id}`}`), NOT via `setState` in an effect.

## Wiring

- Routes are file-based under `app/[locale]/[jlptLevel]/**/page.tsx`: `/:level`, `/:level/:lessonId`, `.../grammar`, `.../reading`, `.../sentences` (no `/lesson/` segment). Shared vocabulary lives at `app/[locale]/vocabulary`. `app/[locale]/sentences` only redirects to a lesson sentence-writing page. Each course route file awaits `[jlptLevel]` and passes it as a prop; the view reads `lessonId` via `useParams`. `generateStaticParams` comes from `@/i18n/route-helpers` (`courseLevelParams`, `courseLessonParams`, and grammar/reading-filtered variants). `routes.ts` declares per-level index entries plus `/vocabulary` for SEO keys. Lesson sentence pages are covered by `COURSE_SITEMAP_PATHS`.
- A lesson page gets its lesson as a PROP from the server `page.tsx` (`lesson`, and the links to the lessons next to it), never by calling `getLesson` / `getCourse` in the client view: `constants/courses/index.ts` carries every lesson in both languages, and so does `constants/flashcards/catalog.ts`. A client component takes paths and types from `levels.ts` / `types.ts`, helpers about one lesson from `lesson-helpers.ts`, and what a card shows from `flashcards/card-item.ts`. Only `/vocabulary` needs the whole course. The vocabulary exercise gets its lesson as a prop and, in multiple choice only, the words of the other lessons for its wrong options from the `/course-cards` files, like the flashcard pages (`flashcards.md`).
- `getSeoRouteKey` maps any `/n5`…`/n1` (and `/frontend`) path to that level key. Course index/intro/reference use the light `getCourseSeo` copy of `seoTitle`/`seoDescription`. Lesson routes (`/:level/lesson-N` and vocab/grammar/reading/sentences) keep the `JLPT N5`/`JLPT N4` prefix, then that lesson's title (`Lesson N: {title}` / `Bài N: {title}`), and use `focus` as the meta description; the lesson page itself (not its practice pages) also names the textbook in its title and at the start of its description (`seo.md`). Intro and reference use the same prefix plus their page title (`Mở đầu` / `Thông tin tham khảo`), via `src/i18n/seo-meta.ts`; the intro page's description is its page intro, the reference page's is `seo.n5.reference.description`, which names its charts (the page intro is one short line).
- Each course is a nav group generated from the registry in `src/constants/nav-items.ts`; `app-drawer-content.tsx` renders course-group labels via `group.label`, while the Home/Alphabet groups use `labelKey` + `t()`.
- Shared course UI strings live under the `course.*` key namespace in `src/i18n/messages/course.ts`. Per-level titles/intros come from course DATA, not translations.
- The links at the foot of a JLPT lesson and a Kanji N5 or N4 unit name the neighbor by its number (`Bài 2`, `Bài 4`, English `Lesson 2` / `Unit 2`), never `Bài trước` / `Bài tiếp theo` (per the user's choice): `LessonPager` (`src/components/lesson-pager`). A side with no neighbor is empty; the last lesson of a course links to the vocabulary index instead, and the last unit of Kanji N5 and the first of Kanji N4 link to each other with the name of the series (`Kanji N4: Bài 21`).
- Every N4 lesson has a `LinkRow` above those links to the unit of Kanji N4 with the same number (per the user's choice). The N5 lessons have none yet: that proposal (`B04-06`, step 2) is on hold.
