---
description: Storybook stories
paths:
  - '**/*.stories.tsx'
  - '.storybook/**'
---

# Storybook

## Storybook

- Colocate the story next to its component as `<name>/index.stories.tsx` (folder-based, mirroring `<name>/index.tsx`) — do NOT repeat the component name in the filename (no `footer.stories.tsx`).
- Title stories generically by folder: `Components/<ComponentName>` for everything under `src/components/`. Don't hand-pick ad-hoc categories (no `Layout/...`).
- Global providers (MUI theme + `CssBaseline`, `NextIntlClientProvider`) live in `.storybook/preview.tsx` decorators; the MUI theme is shared via `src/theme/app-theme.ts`. Storybook has no Next runtime, so `next/navigation` and `next/link` are aliased to mocks (`.storybook/next-navigation-mock.ts`, `.storybook/next-link-mock.tsx`) in `.storybook/main.ts`; the decorator passes the Vietnamese messages to `NextIntlClientProvider`.
