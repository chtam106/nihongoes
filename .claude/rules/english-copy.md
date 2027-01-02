---
description: English version of the site - addresses, how to write it, what to hide, how it is stored and reviewed
paths:
  - 'src/constants/**'
  - 'src/features/**'
  - 'src/i18n/**'
  - 'src/proxy.ts'
  - 'src/app/**'
---

# English version

## Addresses

- Every page is in both languages, from one route tree `src/app/[locale]/` (per the user's choice): English, the default, at the root (`/n5/lesson-1`), Vietnamese under `/vi` (`/vi/n5/lesson-1`). See `navigation.md`.

## Writing

- Base the English on the current Vietnamese and check it against the Japanese (per the user's choice). Where a Vietnamese sentence would confuse an English reader, write it again for that reader instead of translating it. Example: "Tiếng Nhật không đánh số các ngày trong tuần như tiếng Việt" means nothing in English; say that Sunday and Monday match the sun and the moon and what the other five are named after. The same goes for `vạn`, `ức`, `lẻ`, `linh`, `anh/chị`, thiên can and con giáp, and for a note that only keeps two Vietnamese words apart (水 "water", not "water (to drink or use)": Vietnamese needs it because `nước` is also a country).
- The other way round, add what only an English reader needs: もう〜ましたか is "yet" in a question, 薬を飲みます uses the verb "to drink".
- A word's English meaning must match its Vietnamese meaning: same senses, same scope, same usage note unless the note is only for Vietnamese (per the user's choice). Never change the Vietnamese to make them match; report a Vietnamese meaning that looks wrong for the Japanese.
- Hide every Hán-Việt reading in English, since English has none (per the user's choice): a kanji shows its meanings, or the glyph alone with the meaning on click. Where the meaning is already under the kanji (the header of a Kanji N5 unit), no hover or click repeats it (per the user's choice). No field, label or explanation about Hán-Việt either, and no Chinese reading in its place.
- The source word of a katakana loanword is not repeated: `engineer - kỹ sư` is just `engineer`. Two words of one lesson never share the same English meaning (the quiz needs one right answer).
- A sentence-writing prompt says which pattern or word to use when the English alone allows another: `(use から)`, `(casual)`, `(very polite)`.
- In a vocab meaning every verb starts with `to`, each verb of a list too (`to get up, to wake up`), set phrases included (`to hold a party`, `to go jogging`, examples in brackets too), except a て-form entry (`die (て form of 死にます)`); an open list ends with `, ...` like the Vietnamese, never `etc.`; a counter says what it counts (`counter for long objects (…)`), never only a note in brackets (per the user's choice, 02/01/2027).
- American spelling (`practice`, `apartment`, `elevator`). A first name with さん stays bare (`Alex`), a family name takes `Mr.` / `Ms.` by the gender in `characters.md`.
- Old English in Git (`git show 1afcc23^:<path>`) may be reused, but check every sentence against the Japanese first: some was wrong, and the lessons have changed since.
- List for the user where the English says something different from the Vietnamese, and why.

## Data

- Both languages sit together in the data file, Vietnamese first (per the user's choice): `meaning: { vi: 'cái cặp', en: 'bag' }` (`Bilingual`, `src/i18n/bilingual.ts`). A new text always gets both. A text that changes in one language is looked at in the other in the same change.
- Types are generic: `Lesson<Bilingual>` is the data, `Lesson` (texts are plain strings) is what pages read. An accessor picks the language through `inLocale`, cached per object and language: `getLesson(level, id, locale)`, `getCourse`, `getSentenceWriting`, `kanjiTracksIn`, `radicalsIn`, `mockTestsIn`, `listeningExercisesIn`, `getUnit1Content`... Never read `.vi` or `.en` in a component; get the language with `usePageLocale()`. Scripts and tests pass `'vi'`.
- Japanese, ruby markup, `pattern`, `word`, ids and names of speakers are one plain string for both.
- UI messages are written the same way, one file per namespace in `src/i18n/messages/` (`messages.test.ts`). A count is an ICU plural in English (`{count, plural, one {# word} other {# words}}`).
- The sentence-writing page checks nothing: it shows the prompt and, on request, the model answer (per the user's choice, typing was removed). There is no grader, so a prompt in either language only has to lead a learner to the model sentence.
- `content-languages.test.ts` fails on Vietnamese left in the English, on an empty text, and on two words of a lesson with the same English but different Vietnamese.

## Review

- `translation-checker` (`.claude/agents/translation-checker.md`) also reviews the English (per the user's choice: the separate `trilingual-checker` agent was merged into it and removed): once the Vietnamese of a text is settled, it compares Japanese, Vietnamese and English, and looks for passages written only for Vietnamese readers. Run it on every new or changed English text, several at once on different files when there is a lot (per the user's choice), always an agent other than the one that wrote the text. Never change the Vietnamese to make it match the English: a Vietnamese text that looks wrong goes to the user as a comment of its own.
- 夏休み is `summer vacation` and 冬休み `winter vacation` everywhere, never `summer break` or `summer holidays`; 春休み stays `spring break` (per the user's choice, 30/12/2026).
