# External sources (PDF, web pages, scans, audio scripts)

- Every time data is read from a source outside the repo (a PDF, a web page, a scan, a spreadsheet), save its raw content as text in the same step, so nobody has to read the source again (per the user's choice). Before opening a source, look for its saved copy first and read that instead.
- Save it as is: full wording, original order, nothing summarized, corrected or translated. Mark what cannot be read as `[không đọc được]`. Start the file with the source (file name or URL), the pages, the date it was read, and how (page image, text layer, export).
- One file per lesson or page range, named after the source: `minna-n5/bai-02.md`. When only some pages were read, add the others to the same file later.
- Where it goes: every external source, with or without a copyright, is saved in the separate project `D:/Code/nihongoes-sources/` (per the user's choice), one folder per source (`minna-n5-kanji`, `minna-n4-kanji`). Its `README.md` lists what is there and how to add a source, and `MUC-LUC-KANJI.md` finds the unit of a kanji. Look there first, and add a row to the README table with every new source.
  - The project stays on this machine only, with no Git repository, no backup and no private repository (per the user's choice): it holds copyrighted books, and this repo is public. Never copy its text into this repo.
  - The old address `.learners/nguon/` of the main checkout is a link (junction) to that project, so it still works. Never delete it with a recursive delete, which would empty the project.
  - `docs/sources/` keeps only the open-license file already there (`kanjidic2-radicals.md`); add nothing new to it.
- `lesson-qa` reads the textbook, so it writes the raw file of the pages it opens (the only file it may write). It then compares the lesson with that file, and opens the page image again only to check a doubtful spot.
