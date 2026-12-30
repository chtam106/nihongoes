---
description: Trang Cẩm nang (/guides) - cách làm từng trang, dữ liệu, khung trang, link về bài
paths:
  - 'src/app/**/guides/**'
  - 'src/constants/guides/**'
  - 'src/features/guides/**'
  - 'src/i18n/messages/guides.ts'
---

# Guides (`/guides`)

## How the pages are made (IMPORTANT)

- A guide page (Cẩm nang) puts in one place what the lessons teach piece by piece, to read and to look up (the verb forms, ...). The pages are written one at a time (per the user's choice, 30/12/2026): before writing a page, give the user a short summary of why it is needed and what it will hold, and write only after the yes.
- That summary also says which existing pages or sections say the same thing, and proposes to merge or delete them (per the user's choice): existing pages may be merged or removed. Never just add a page next to one that already says it, and touch no old page before the user agrees.
- A rule is written once (per the user's choice): the guide page and a practice page show the same text from one source, never a copy. For the verb forms it all sits in `src/features/verb-practice/`: `VerbGroup1Rules` (the Group 1 rule of て / ない / dictionary, its chart of sounds and exceptions) and `useVerbGroupRuleTexts` (the one line of Group 2 and Group 3), and how to tell the groups apart is kept in pieces (`guide-texts.ts`, `verb-practice.ts`: the rule of each group, a lead sentence, the list of verbs, a closing note). The guide of a practice page joins the pieces into one paragraph a group (`verbListSentence`), the guides page draws them as a table and two closed lists (`VerbGroupsIdentify`). A lead sentence names how many verbs its list has: `guide-texts.test.ts` checks the count.

## Data and links

- The content of a page is `src/constants/guides/<page>.ts`, every text `{ vi, en }`, read through an accessor that takes the language (`getVerbFormsGuide(locale)`), and listed in `content-languages.test.ts`. Labels shared by the pages are in `src/i18n/messages/guides.ts`.
- A guide names the lesson that teaches each thing and links to it, with `lessonHref(number)` and, for a grammar point, `grammarPointLink(lesson, pattern, locale)` (`src/constants/guides/lesson-links.ts`): the `pattern` is the point's key in the lesson data, the link goes to that point on the lesson page, and the label is the pattern as the lesson's card shows it. Never write such an address or pattern text by hand. It throws when the lesson has no such point, and `verb-forms.test.ts` runs it for every link, so renaming a pattern in a lesson fails the tests until the guide follows.
- What a lesson already holds is read from the lesson, not copied: the table of plain forms on `/guides/verb-forms` is the first table of that point in lesson 20, drawn with `GrammarFormTables`, and the sentence of each form is one of its lesson's examples, found by its text (`lessonExample`) and drawn with `GrammarExampleSentence`.
- `lesson-links.ts` brings the course data in, so only the server `page.tsx` reads it and passes the links to the client view in `_components/` as plain values.
- Names follow the lessons and the practice pages: `thể nguyên dạng` (not `thể từ điển`, which is only named once as its other name), `thể ý định`, `Nhóm 1 / 2 / 3`.
- A guide makes no audio of its own: its Japanese is not clickable, except a table or a sentence taken from a lesson, which plays that lesson's clips.

## Page frame

- `GuidePage` and `GuideSection` (`src/features/guides/guide-layout.tsx`): breadcrumb `Cẩm nang / <page>` (the first part is not a link: there is no `/guides` page), `h1`, a lead of one or two sentences, `h2` sections with an id each, and the floating contents button (`SectionNav`) with those sections.
- A guide page is short until asked for more (per the user's choice, 30/12/2026, after the first version ran to 20 phone screens): what a learner looks up comes first, as a table; long detail sits in closed `CollapsibleSection` cards (`headingComponent="h3"` under a section's `h2`), still in the HTML; a rule is a line next to its example, not a paragraph; and nothing is said twice on the page.
- A Japanese word inside a sentence never breaks across lines (`wordBreak: 'keep-all'` on the page, with `overflowWrap: 'anywhere'` for a word wider than the line), and a table cell sets `overflowWrap: 'normal'` so a name breaks between its words only.
- A table of forms lines its rows up on the text (`verticalAlign: 'baseline'`), since a word with furigana stands lower than one without, and never breaks a form across lines (`whiteSpace: 'nowrap'`). Its first and last cells drop their outer padding with `:first-child` / `:last-child`, never `:first-of-type`: the first `td` of a row stands after its `th` and would lose its left padding too (the table of a lesson, `GrammarFormTables`, had that fault). A column that does not fit a phone is hidden below `md` (`Học ở` of the chart of forms).
- In a CSS grid whose rows are written cell by cell (`GroupRows`), every cell names its column (`gridColumn`) and an empty cell stays in the grid: a cell hidden with `&:empty { display: none }` lets every cell after it slide one place, which broke `Cách chia` on a computer while a phone looked fine (30/12/2026). Hide an empty cell only at the width where it has a row of its own.
- A guide page is reviewed as the learner sees it, not sentence by sentence in the data file (per the user's choice, 30/12/2026, after `lesson-qa` and `translation-checker` both passed a sentence that said `bốn dạng trong bảng dưới đây` above a table of two columns, and the user read the ます form as a plain form). Give the reviewers the text of the rendered page with every card open (what `innerText` of `<main>` gives), tables taken from lessons included, and ask about each block together with what stands next to it: a sentence and the table under it, a heading and its rows. Then a learner agent that did not write the page reads that same text and says back in its own words what each section teaches and answers questions on it. What it says back wrong or cannot answer is a fault of the page.
- Before saying a guide page is done, open EVERY card and look at it at 1280, 768 and 375px, in both languages (per the user's choice, after a broken card was reported as checked): a closed card and one screenshot of a phone prove nothing about the others. Measure too what a picture can hide: the cells of a column share one left edge, no row overlaps the row above, nothing runs past the screen.
- Grey text is `sx={{ color: 'text.secondary' }}`: on this site `<Typography color="text.secondary">` leaves the text at the main color.

## The verb forms page (`/guides/verb-forms`)

- Three sample verbs run through the whole page, one a group (per the user's choice): 書きます (Group 1), 食べます (Group 2), します (Group 3). A new form or example on that page uses them. Group 3 has one sample verb, not two (per the user's choice, 30/12/2026): 来ます is not in the chart, it only stands in the Group 3 line of each form's card (`forms.kuru`), where its reading changes (き / こ / く).
- The ます form is the base every form is made from (per the user's choice): the lessons and the practice pages start from it too.
- The sample verbs are named in one sentence above the chart (`chart.intro`), with their meaning and their furigana, and show no furigana anywhere else on the page: not in the column headings, the chart, the sound rows, the cards or the notes (per the user's choice, 30/12/2026). Only the words brought in beside them keep theirs (買います, 読んで, 来ます, the sentences and the table taken from lessons). The data keeps its full markup: the view takes the sample words' segments off with `withoutRuby` (`src/features/guides/sample-ruby.ts`) and shows `chart.intro` as written, so a new text needs no special writing.
- It holds the 12 forms of N5 and N4. The causative passive is left out (per the user's choice): the 50 lessons do not teach it.
- Order of the page (per the user's choice): the chart of the 12 forms, the three groups, the five rows of sounds, each form, then the plain form.
- The part of a form that differs from the form it is made from is drawn in the primary color (`ChangedForm`, `splitChangedEnding` in `src/features/guides/changed-ending.ts`), worked out from the two forms, never marked by hand. So that pink only means "this changed", the name of a form in the chart is a black underlined link, not a pink one.
- The forms of the chart start covered (per the user's choice, 30/12/2026): each cell is a `?` that keeps its size and shows its form on a click, one cell at a time, and the ます row, which the others are made from, is always shown. A click on a shown form covers it again. Every cover is the same box (56 by 36px), never the size of the form under it, which would give its length away. There is no button to cover or show the whole chart (removed per the user's choice). The forms are still in the HTML (`visibility: hidden`), so a search engine reads them.
- The five rows of sounds are drawn as one column of the kana chart (`SoundColumn`), each cell with the forms made from that row, then the forms made from another form (`rows.branches`: て -> た, dictionary -> prohibitive).
- Each form is a closed card showing its name and `書きます -> 書かれる`; a link of the chart opens the card it jumps to, and so does the address `#passive`. Opened, it holds what the form is for, one sentence of a lesson with its sound (`example`, read by `lessonExample`, so no new clip), how each group makes it (`GroupRows`: the sample verb, then `formulas` in a few words; Group 3 lists します and 来ます with no rule), the notes, and the patterns that use it: three, the others behind `Xem thêm` unless only one is left.
- Every pattern in a card carries a short example, most on a sample verb, in parentheses at the end of its meaning (per the user's choice, 30/12/2026): a learner who read only the lesson's label `V-ます なさい` wrote 書きますなさい. A new pattern gets one too.
- The forms of 来ます are also gathered in one closed list under the chart (`KuruForms`, `chart.kuruTitle`), so a learner need not open eleven cards for them. A hint above the chart (`guides.verbForms.chartHint`, `HintText`) says a `?` shows its form on a click.
- The count `12` is in the page's texts and its search result: correct them when a form is added (`verb-forms.test.ts` checks the number of forms, that the sound rows show the same forms as the chart, and that every sentence and pattern exists in its lesson).

## Menu

- The pages sit in the drawer group `Cẩm nang` / `Guides` (`toggleOnly`, a light bulb, after Kanji N4), each with a glyph (`形` for the verb forms), and each has a card with the same glyph in the `Cẩm nang` section of the home page. A new page also needs its line in `guideLabels` (`src/components/history-button/page-title.ts`), its `seo.guides.<page>` texts and its address in `routes.guides`.
