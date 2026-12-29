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
- In a card the picture part has a fixed size (per the user's choice): 100% of the width of its card (or of its column, when a card holds several), touching the edges, with a fixed ratio (`size` of `UnitImage`), whatever the file. No `maxWidth` on the picture and no padding of the card around it. The padding goes on the words only. The air around an object with a transparent background is in its file.
- A picture that needs its background cut out (a portrait, an object on a card) is a PNG with a real transparent background; every other picture is a JPG (per the user's choice). The name says what the file really is: a JPEG never gets a `.png` name.
- Favicons, app icons and the social image (`og-image.png`) keep the size their platform asks for.
