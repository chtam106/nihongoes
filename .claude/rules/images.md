---
description: Allowed shapes of every picture in the project
paths:
  - 'public/**/*.{png,jpg,jpeg,webp}'
  - 'src/assets/**'
  - 'src/features/kanji-n5/**'
  - 'src/features/kanji-n4/**'
  - 'docs/KANJI-PICTURES.md'
---

# Pictures

- Every picture of the project uses one of these shapes only (per the user's choice), because image tools offer nothing else: `1:1`, `16:9`, `9:16`, `3:2`, `2:3`, `3:4`, `4:3`. This covers the file, its frame on the page (`size` of `UnitImage`) and the shape asked for in a prompt.
- A new picture gets a frame of one of these shapes from the start. Do not make a frame fit a drawing with a shape of its own.
- A picture made in another shape is cropped or given more background, never stretched. `unit-image.test.ts` checks the shape of every Kanji N5 and N4 file.
- Favicons, app icons and the social image (`og-image.png`) keep the size their platform asks for.
