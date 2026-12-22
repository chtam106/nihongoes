import { useEffect, useState } from 'react';
import { voicevoxPlayedShare } from '@/utils/voicevox-audio.ts';

/** Steps the played share moves by, so the page re-renders a few times per line, not every frame. */
const SHARE_STEPS = 40;

type PlayedLine = { text: string; voice?: number };

/**
 * How much of line `index` has played (0 to 1), read from the clip every frame while it plays, so
 * the progress bar grows steadily instead of jumping a line at a time. The share is kept with the
 * line it was read for: a new line counts from 0 at once, never with the end of the line before
 * (which made the bar jump back). A line read by Web Speech has no position and counts as 0.
 */
export function usePlayedShare(
  playing: boolean,
  index: number | null,
  line: PlayedLine | undefined
): number {
  const [read, setRead] = useState<{ index: number | null; share: number }>({
    index: null,
    share: 0
  });
  const text = line?.text;
  const voice = line?.voice;

  useEffect(() => {
    if (!playing || index === null || text === undefined || voice === undefined) {
      return undefined;
    }

    let frame = 0;
    const tick = () => {
      const played = voicevoxPlayedShare(text, voice) ?? 0;
      const share = Math.floor(played * SHARE_STEPS) / SHARE_STEPS;

      setRead((last) => (last.index === index && last.share === share ? last : { index, share }));
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [playing, index, text, voice]);

  return read.index === index ? read.share : 0;
}
