'use client';

import { useEffect, useRef } from 'react';
import { Box, Typography } from '@mui/material';

export type AudioCaption = {
  text: string;
  /** How much of the line being read is over (0 to 1), read live every frame. */
  progress: () => number;
};

/** How far across the row the words being read are kept once a long text starts to slide. */
const ANCHOR = 0.4;
/** How far behind the voice the text slides, in seconds: evens out the steps of the clip's clock. */
const EASE_SECONDS = 0.5;
/** A step back this small is only the clip's clock settling, not a jump. */
const BACK_PX = 4;
/** Farther ahead than this share of the row is a jump in the audio: the text goes there at once. */
const JUMP = 0.6;

/**
 * One step of a damped spring toward `target` (no overshoot): its speed changes gradually, so the
 * text slides evenly even though the target moves in small steps.
 */
function follow(at: number, speed: number, target: number, seconds: number): [number, number] {
  const stiffness = 2 / EASE_SECONDS;
  const decay = Math.exp(-stiffness * seconds);
  const off = at - target;
  const push = (speed + stiffness * off) * seconds;

  return [target + (off + push) * decay, (speed - stiffness * push) * decay];
}

/**
 * What the line being read says, on one row (per the user's choice). A text longer than the row
 * slides left with the voice, from its first word to its last. A translation has no word timings,
 * so it goes by how much of the clip has played.
 * Give it a `key` per text, so a new line starts from its beginning.
 */
export function CaptionTicker({ text, progress }: AudioCaption) {
  const row = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const read = useRef(progress);

  useEffect(() => {
    read.current = progress;
  });

  useEffect(() => {
    let frame = 0;
    let shift = 0;
    let speed = 0;
    let before = performance.now();
    const tick = (now: number) => {
      if (row.current && words.current) {
        const width = row.current.clientWidth;
        const length = words.current.offsetWidth;
        const hidden = Math.max(0, length - width);
        const target = Math.min(hidden, Math.max(0, read.current() * length - width * ANCHOR));

        // Never slides back: another line, a replay or 5 seconds back starts at its place at once.
        if (target < shift - BACK_PX || target - shift > width * JUMP) {
          shift = target;
          speed = 0;
        } else {
          [shift, speed] = follow(shift, speed, target, Math.max(0, now - before) / 1000);
        }

        words.current.style.transform = `translate3d(${(-shift).toFixed(2)}px, 0, 0)`;
      }

      before = now;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    // No width of its own, so a long text never stretches the player around it.
    <Box
      ref={row}
      sx={{
        overflow: 'hidden',
        width: 0,
        minWidth: '100%'
      }}
    >
      <Typography
        ref={words}
        component="div"
        variant="body2"
        color="text.secondary"
        sx={{
          width: 'max-content',
          whiteSpace: 'nowrap',
          lineHeight: 1.5,
          willChange: 'transform'
        }}
      >
        {text}
      </Typography>
    </Box>
  );
}
