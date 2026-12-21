---
description: Minna Shokyu II (N4) lesson authoring - lessons 26-50 from pdf/n4
paths:
  - 'src/constants/courses/n4/**'
---

# N4 course (Minna Shokyu II, lessons 26-50)

- PDF source: `pdf/n4/Bản dịch và giải thiệch ngữ pháp - Tập 2.pdf` (grammar + vocab VI translation). Render with `python scripts/pdf-pages-to-png.py $pdf pdf/render/n4 "START-END" --dpi 150` where `$pdf = (Get-ChildItem pdf\n4\*ng*.pdf).FullName`.
- Page map (~6 pages/lesson): L26=29-34, L27=35-40, L28=41-46, … L50=173-178. Formula: pages `29+(N-26)*6` through `34+(N-26)*6`.
- Lesson files: `src/constants/courses/n4/lessons-N.ts` exporting `n4LessonN`. Wire in `n4/index.ts` + `withSequentialNumbers([...], 26)` so ids are `lesson-26` … `lesson-50` and numbers match Minna.
- Follow all rules in `n5-course.md` (full vocab/phrases/grammar from textbook lists, original dialogues/readings, ruby audit, reference blocks).
- **Lesson `title` (EN + VI):** short, natural example sentence (or phrase) illustrating the lesson's key grammar pattern - NOT a grammar label/summary (e.g. `Why are you late?` / `Sao bạn đến muộn thế?`, `I got scolded by the teacher` / `Tôi bị thầy mắng`, `Allow me to carry your bag` / `Để tôi xách giúp túi cho ạ`). Save grammar descriptions for `focus` and pattern labels for grammar-point `title` fields. Keep EN/VI parallel and concise for nav/chips/SEO.
- After each lesson: extend `scripts/audit-ruby.mjs` with `lN` scan chunk; run `pnpm run format`, `node scripts/audit-ruby.mjs` (0 issues), `pnpm run typecheck`, `pnpm run lint`; commit + push. Auto-continue to next lesson without asking.
- **Parallel subagents:** each agent owns ONLY its `lessons-N.ts` files. Do NOT edit `n4/index.ts` or `scripts/audit-ruby.mjs` — a single wiring pass merges imports + audit chunks after all lesson files exist.
- Do NOT merge PRs unless explicitly asked.
