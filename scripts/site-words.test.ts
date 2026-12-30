import { describe, expect, it } from 'vitest';
import { voicevoxAudioPath } from '@/constants/voicevox';
import { collectSiteSentences, collectSiteWords, hasKanaReading } from './site-words';

const LEVELS = ['n5', 'n4', 'n5-reference', 'kanji-n5', 'kanji-n4'];

/** One sound, one spelling: no dash, punctuation or spaces, and katakana as hiragana. */
function soundOf(reading: string): string {
  return reading
    .replace(/[〜～\s、。！？!?・…「」]/g, '')
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60));
}

/**
 * A clip is named after the text on the page, not its reading, so 降ります (ふります, to rain) and
 * 降ります (おります, to get off) would share one. The second needs its own `speech` in kana.
 */
describe('clips of the site', () => {
  it('never give one clip to two readings', () => {
    const readings = new Map<string, Map<string, string>>();

    for (const level of LEVELS) {
      const words = [...collectSiteWords(level, 1, 50), ...collectSiteSentences(level, 1, 50)];

      for (const { id, siteText, voice, reading } of words.filter(hasKanaReading)) {
        const path = voicevoxAudioPath(siteText, voice);
        const sounds = readings.get(path) ?? new Map<string, string>();

        sounds.set(soundOf(reading), `${level} ${id} ${siteText}`);
        readings.set(path, sounds);
      }
    }

    expect(readings.size).toBeGreaterThan(6000);
    expect(
      [...readings.values()].filter(({ size }) => size > 1).map((sounds) => [...sounds])
    ).toEqual([]);
  });
});
