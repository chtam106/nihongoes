import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, USER_PREFERENCES_KEY } from '@/constants/site.ts';

/**
 * Runs in the head, before the page is drawn and long before React:
 * - the furigana settings, so a page read without furigana never flashes them;
 * - a click on `EN | VI` before the page has loaded its scripts still saves the language, or
 *   `src/proxy.ts` would send the reader back to the old one.
 */
export const EARLY_SCRIPT = `(function () {
  try {
    var saved = JSON.parse(localStorage.getItem('${USER_PREFERENCES_KEY}')) || {};
    var root = document.documentElement.dataset;
    if (saved.showFurigana === false) root.showFurigana = 'false';
    if (saved.colorFurigana === false) root.colorFurigana = 'false';
  } catch (error) {}
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[data-locale]');
    if (link) {
      document.cookie = '${LOCALE_COOKIE}=' + link.dataset.locale +
        '; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax';
    }
  }, true);
})();`;
