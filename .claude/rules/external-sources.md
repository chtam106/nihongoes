# External sources (PDF, web pages, scans, audio scripts)

- Every time data is read from a source outside the repo (a PDF, a web page, a scan, a spreadsheet), save its raw content as text in the same step, so nobody has to read the source again (per the user's choice). Before opening a source, look for its saved copy first and read that instead.
- Save it as is: full wording, original order, nothing summarized, corrected or translated. Mark what cannot be read as `[không đọc được]`. Start the file with the source (file name or URL), the pages, the date it was read, and how (page image, text layer, export).
- One file per lesson or page range, named after the source: `minna-n5/bai-02.md`. When only some pages were read, add the others to the same file later.
- Where it goes:
  - A source that may be shared (public domain, an open license, the user's own text, plain facts such as a stroke count table): `docs/sources/`, committed together with the change that uses it. Note the license in the header.
  - A copyrighted source (the Minna no Nihongo textbooks, JLPT papers, dictionaries, most web pages): `.learners/nguon/`, which git ignores. The repo is public, so committing its raw text would republish the book. Keep it on this machine only, with no backup and no private repository (per the user's choice); never commit it.
  - Not sure which one: treat it as copyrighted and ask the user.
- `lesson-qa` reads the textbook, so it writes the raw file of the pages it opens (the only file it may write). It then compares the lesson with that file, and opens the page image again only to check a doubtful spot.
