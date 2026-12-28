---
description: Kanji N4 (/kanji-n4): các unit kanji tiếp sau Kanji N5, dùng chung khung với Kanji N5
paths:
  - 'src/app/**/kanji-n4/**'
  - 'src/features/kanji-n4/**'
  - 'src/constants/kanji-n4/**'
---

# Kanji N4 units

- Kanji N4 goes on from Kanji N5 and follows every rule of `kanji-n5.md` (look, sentences, notes, quiz, review agents). Only what differs is written here.
- A unit keeps the number of the workbook (per the user's choice): the series starts at Unit 21, and from Unit 26 on the number is also that of the N4 lesson it follows.
- The raw text of the book is in `D:/Code/nihongoes-sources/minna-n4-kanji/` (`external-sources.md`).
- The pictures are PNG files like those of Kanji N5 (see `kanji-n5.md`), one folder per unit: `public/kanji-n4/unit-N/<name>.png` (per the user's choice, so they are easy to find). `UnitImage` picks the series from the unit number.
- Shared pieces (`SheetSection`, `UsageSection`, `ChoiceLine`, `unit-parts.tsx`...) are imported from `src/features/kanji-n5/`, never copied. The messages of a unit page are those of `kanjiN5`; `kanjiN4` holds only what is its own.
- Units 21 and 22 teach no new kanji: they sort the kanji of Kanji N5 by a part they share (left and right, then top, bottom and frame). Such a unit is data in the shape of `ReviewContent` (`review-content.ts`), laid out by `ReviewSheets`, checked by `checkReviewContent`: every word of a page is used in one of its sentences.
- `pnpm kanji-n5:ui --series n4 --url <dev server>` measures the layout of these pages.
- All the units (22 to 50) are written first, and the review agents come after that, on several units at once (per the user's choice, 28/12/2026). `kanji-learner` does not study Kanji N4 before the user says so.
- Units 24 to 50 are data like Units 4 to 20 of Kanji N5 (`UnitContent`, `UnitSheets`), with their strokes in `src/constants/kanji-n4/strokes/unit-N.ts`. The strokes are drawn by hand, checked against `stroke-counts.ts` by the test and against the printed kanji by eye (`node scripts/kanji-strokes-preview.mjs <strokes file> <out.png>`).
- Unit 23 teaches new words with kanji of Kanji N5: a unit with no `firstNumber` shows no kanji numbers and no writing table.
- The kanji are numbered from 221 in the order of the units, not with the numbers of the workbook, which follow the radicals.
- Titles and descriptions in the meta tags: see the Kanji N4 rule in `seo.md`.
- Its words are read by Google and its sentences by VOICEVOX like those of Kanji N5: `spoken-texts.ts` of `src/features/kanji-n4` gives the units of `contents.ts` to the collector shared with Kanji N5. A new or changed word needs `pnpm google:audio --level kanji-n4`, a sentence `pnpm voicevox:audio --level kanji-n4`, then an upload. A new unit is added to `contents.ts`.
