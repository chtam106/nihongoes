'use client';

import { Box } from '@mui/material';
import { INK } from './drawing.tsx';

/** The end of a hand, or a place on the rim: `turn` is 0 at 12 o'clock and 1 after a full round. */
function pointAt(turn: number, radius: number) {
  const angle = turn * 2 * Math.PI;

  return {
    x: Number((50 + radius * Math.sin(angle)).toFixed(2)),
    y: Number((50 - radius * Math.cos(angle)).toFixed(2))
  };
}

type ClockFaceProps = {
  hour: number;
  minute: number;
  /** Read by a screen reader in place of the picture. */
  label: string;
  size?: number;
};

/** A round clock with twelve numbers, a short hour hand and a long minute hand. */
export function ClockFace({ hour, minute, label, size = 132 }: ClockFaceProps) {
  const hourEnd = pointAt((hour + minute / 60) / 12, 22);
  const minuteEnd = pointAt(minute / 60, 30);

  return (
    <Box
      component="svg"
      role="img"
      aria-label={label}
      viewBox="0 0 100 100"
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'block'
      }}
    >
      <circle cx="50" cy="50" r="47.5" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
      {Array.from({ length: 12 }, (_, index) => {
        const { x, y } = pointAt((index + 1) / 12, 39);

        return (
          <text
            key={index}
            x={x}
            y={y}
            fill={INK}
            fontSize="10.5"
            textAnchor="middle"
            dominantBaseline="central"
          >
            {index + 1}
          </text>
        );
      })}
      <g stroke={INK} strokeLinecap="round">
        <line x1="50" y1="50" x2={hourEnd.x} y2={hourEnd.y} strokeWidth="4.5" />
        <line x1="50" y1="50" x2={minuteEnd.x} y2={minuteEnd.y} strokeWidth="2.5" />
      </g>
      <circle cx="50" cy="50" r="3" fill={INK} />
    </Box>
  );
}
