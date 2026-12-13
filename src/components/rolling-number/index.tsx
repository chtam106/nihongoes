import { useState } from 'react';
import Box from '@mui/material/Box';

/** Read by screen readers, not shown: the wheels themselves are aria-hidden. */
const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  p: 0,
  m: -1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0
} as const;

/** Each wheel is 0-9 three times over, so it can keep turning the same way past 9 or 0. */
const STRIP = Array.from({ length: 30 }, (_, index) => String(index % 10));
/** Height of one digit cell, in em of the surrounding text. */
const CELL_EM = 1.2;
const ROLL_MS = 450;
const EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

type Direction = 'up' | 'down';

/** At rest a wheel sits on the middle copy of 0-9 (cells 10-19). */
function restIndex(digit: number) {
  return digit + 10;
}

/** The cell to roll to: forward past 9 when counting up, back past 0 when counting down. */
function targetIndex(from: number, digit: number, direction: Direction) {
  const middle = restIndex(digit);
  if (direction === 'up') {
    return middle > from ? middle : middle + 10;
  }
  return middle < from ? middle : middle - 10;
}

type WheelProps = {
  digit: number;
  direction: Direction;
  /** Added by this change: rolls up from 0 instead of just showing its digit. */
  appear: boolean;
};

function Wheel({ digit, direction, appear }: WheelProps) {
  const [wheel, setWheel] = useState({ digit, index: restIndex(digit), rolling: false });

  if (wheel.digit !== digit) {
    setWheel({ digit, index: targetIndex(wheel.index, digit, direction), rolling: true });
  }

  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        height: `${CELL_EM}em`,
        lineHeight: `${CELL_EM}em`,
        overflow: 'hidden'
      }}
    >
      <Box
        component="span"
        // Back onto the middle copy, with no transition, so the next roll has room either way.
        onTransitionEnd={() => setWheel({ digit, index: restIndex(digit), rolling: false })}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          transform: `translateY(-${wheel.index * CELL_EM}em)`,
          transition: wheel.rolling ? `transform ${ROLL_MS}ms ${EASING}` : 'none',
          ...(appear && {
            animation: `rollingNumberAppear ${ROLL_MS}ms ${EASING}`,
            '@keyframes rollingNumberAppear': {
              from: { transform: `translateY(-${restIndex(0) * CELL_EM}em)` }
            }
          }),
          '@media (prefers-reduced-motion: reduce)': { transition: 'none', animation: 'none' }
        }}
      >
        {STRIP.map((cell, index) => (
          <Box key={index} component="span" sx={{ height: `${CELL_EM}em` }}>
            {cell}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

type RollingNumberProps = {
  value: number;
};

/**
 * A whole number whose digits roll to the new value like the wheels of an electricity
 * meter: forward when it grows (9 turns on to 0), back when it shrinks. Inherits font,
 * size and color from the text around it.
 */
export function RollingNumber({ value }: RollingNumberProps) {
  const whole = Math.max(0, Math.round(value));
  const digits = String(whole).split('').map(Number);
  const [last, setLast] = useState({ value: whole, direction: 'up' as Direction, grownFrom: 0 });

  if (last.value !== whole) {
    setLast({
      value: whole,
      direction: whole > last.value ? 'up' : 'down',
      grownFrom: String(last.value).length
    });
  }

  return (
    <Box component="span" sx={{ display: 'inline-flex', fontVariantNumeric: 'tabular-nums' }}>
      <Box component="span" sx={visuallyHidden}>
        {whole}
      </Box>
      <Box component="span" aria-hidden sx={{ display: 'inline-flex' }}>
        {digits.map((digit, index) => {
          // Counted from the right, so the ones wheel stays the same wheel when a digit is added.
          const place = digits.length - index;
          return (
            <Wheel
              key={place}
              digit={digit}
              direction={last.direction}
              appear={last.grownFrom > 0 && place > last.grownFrom}
            />
          );
        })}
      </Box>
    </Box>
  );
}
