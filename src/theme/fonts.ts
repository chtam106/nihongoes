import './noto-sans-ui.css';

export const FONT_FAMILY_UI =
  '"Noto Sans Variable", "Noto Sans", "Noto Sans JP Variable", "Noto Sans JP", sans-serif';

export const FONT_FAMILY_JP = '"Noto Sans JP Variable", "Noto Sans JP", sans-serif';

let japaneseUiFontLoadPromise: Promise<unknown> | null = null;

export function loadJapaneseUiFont() {
  if (!japaneseUiFontLoadPromise) {
    japaneseUiFontLoadPromise = import('@fontsource-variable/noto-sans-jp/wght.css');
  }

  return japaneseUiFontLoadPromise;
}

/**
 * Starts loading the font subsets `text` needs. The fonts are split by character
 * (`font-display: swap`), so a rare glyph (𠆢, 亻) first shows in a fallback font and
 * jumps when its subset arrives; loading it before the text shows avoids that.
 */
export function preloadFontsFor(text: string) {
  if (!text || typeof document === 'undefined' || !document.fonts) {
    return;
  }

  void loadJapaneseUiFont()
    .then(() =>
      Promise.all([
        document.fonts.load(`1em ${FONT_FAMILY_JP}`, text),
        document.fonts.load(`1em ${FONT_FAMILY_UI}`, text)
      ])
    )
    .catch(() => undefined);
}
