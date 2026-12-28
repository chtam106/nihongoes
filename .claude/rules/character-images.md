---
description: Portraits of the people in the lessons and kanji units (size, framing, file)
paths:
  - 'public/people/**'
  - 'src/features/kanji-n5/**'
---

# Character images

One set of rules for every person in every unit and lesson, so the portraits look alike side by side (per the user's choice).

People are shown head and shoulders, not full body (tried and dropped, per the user's choice). The user makes them with an image tool.

## Size

- Frame 72 x 72 (square 1:1, per the user's choice, easy for every image tool), 72 px wide on a phone and 160 px from `sm` up (72 and 128 px were too small on a computer, per the user), the same for everyone. It is set once in `SpeakingPerson`: never give one person another size.
- The file is square at any resolution (at least 432 x 432 px), under 400 KB. A sharper file never makes the person bigger. Crop a file of another shape or give it transparent margins, never stretch it.

## Framing (always in percent of the square, never in px, per the user's choice)

- Head and shoulders only, the face on the vertical middle line. The same for all six, so they look equally big side by side.
- From the top edge: top of the hair 11-16%, eyes 43-50%, chin 62-68%, start of the shoulders 68-73%. The shoulders touch the bottom edge.
- Head with hair: 48-53% of the height. Width: long hair 37-40% at eye level, short hair 38-41% at its widest point. The hair lies close to the head and never towers over it.
- Shoulders: 75-84% wide, 8-12% free on each side. A woman may be up to 6% narrower than a man.
- The six present files are simple placeholders and are smaller in the frame than this.

## File

- PNG with a real transparent background, `public/people/<name>.png`, the name in lowercase romaji. One image per person for all units. Six people speak in the Kanji N5 pictures: 山田, 中川 (unit 1), マリア, ミラー (unit 4), 佐藤, タワポン (unit 5). A `.png` name on a WebP or JPEG file does not count: `unit-image.test.ts` checks it.
- A new speaker also goes into `PORTRAITS` in `speaking-person.tsx`.

## Style

- Good-looking manga / anime characters, not realistic faces or cartoon avatars (per the user's choice), in dry, modest everyday clothes that fit their job in `characters.md`. The same style for all six.
- No watermark or text, and only images that may be used on a public site.
