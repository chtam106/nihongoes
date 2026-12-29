'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Box } from '@mui/material';
import { keyframes } from '@emotion/react';

type MarqueeTextProps = {
  children: ReactNode;
};

/** How fast a long text slides, in px per second. */
const SPEED_PX_PER_SECOND = 30;
/** The shortest round trip, in seconds, so a text that barely overflows does not twitch. */
const MIN_SECONDS = 6;

/** A hold at the start, a slide to its end, a hold there; then it starts over from the beginning. */
const slide = keyframes`
  0%, 10% { transform: translate3d(0, 0, 0); }
  90%, 100% { transform: translate3d(calc(-1 * var(--marquee-shift)), 0, 0); }
`;

/**
 * One line that never wraps: a text wider than its box slides slowly to its end, jumps back to
 * its start and slides again (one way, never backwards, per the user's choice), so all of it can
 * be read (a conversation's title beside the player, per the user's choice). It runs
 * only while on screen, from the moment it scrolls into view, and goes back to its start when it
 * scrolls out (per the user's choice). A text that fits stays still. With reduced
 * motion it is cut with an ellipsis instead.
 */
export function MarqueeText({ children }: MarqueeTextProps) {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = box.current;
    const inner = text.current;

    if (!outer || !inner || typeof ResizeObserver === 'undefined') {
      return;
    }

    const measure = () => {
      const shift = Math.max(0, inner.scrollWidth - outer.clientWidth);

      outer.style.setProperty('--marquee-shift', `${shift}px`);
      outer.style.setProperty(
        '--marquee-seconds',
        `${Math.max(MIN_SECONDS, shift / SPEED_PX_PER_SECOND + 2)}s`
      );
      outer.dataset.overflow = shift > 0 ? 'true' : 'false';
    };
    const observer = new ResizeObserver(measure);

    observer.observe(outer);
    observer.observe(inner);
    measure();

    // Runs only while on screen; off screen it goes back to its start for the next visit.
    const seen = new IntersectionObserver(([entry]) => {
      outer.dataset.run = entry?.isIntersecting ? 'true' : 'false';
    });

    seen.observe(outer);

    return () => {
      observer.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <Box
      ref={box}
      sx={{
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        '&[data-overflow="true"][data-run="true"] > *': {
          animation: `${slide} var(--marquee-seconds) linear infinite`
        },
        '@media (prefers-reduced-motion: reduce)': {
          textOverflow: 'ellipsis',
          '&[data-overflow="true"][data-run="true"] > *': { animation: 'none' }
        }
      }}
    >
      <Box
        ref={text}
        sx={{
          display: 'inline-block',
          willChange: 'transform'
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
