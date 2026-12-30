'use client';

import type { ReactNode } from 'react';
import { Box, Stack } from '@mui/material';
import type { MockItem, MockPicture, MockScene } from '@/types/mock-test.ts';
import { rubyPlain, type RubyText } from '@/utils/ruby-text.ts';

/**
 * The pictures of the listening booklet, drawn like the real one: black line art on white, no
 * words (the label is the choice's words, for screen readers). Strokes use `currentColor`.
 */

const LINE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinejoin: 'round',
  strokeLinecap: 'round'
} as const;
/** Fills that hide what is behind a shape (a hand over a body). */
const PAPER = '#fff';

type ItemProps = {
  x: number;
  y: number;
};

/** A juice carton with a straw and an orange on its front. */
function Juice({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-16} y={-50} width={32} height={50} />
      <polygon points="-16,-50 16,-50 11,-59 -11,-59" />
      <line x1={5} y1={-59} x2={9} y2={-72} />
      <circle cx={0} cy={-27} r={9} />
      <line x1={0} y1={-36} x2={3} y2={-40} />
    </g>
  );
}

/** A beer mug with its foam. */
function Beer({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-15} y={-42} width={30} height={42} rx={3} />
      <path d="M15 -34 H24 V-11 H15" />
      <path d="M-15 -42 Q-15 -51 -8 -50 Q-3 -56 3 -51 Q9 -55 12 -48 Q17 -47 15 -42" />
      <circle cx={-5} cy={-20} r={1.8} />
      <circle cx={4} cy={-29} r={1.4} />
      <circle cx={5} cy={-12} r={1.4} />
    </g>
  );
}

/** A plastic bottle of green tea, a leaf on its label. */
function Tea({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-5} y={-72} width={10} height={8} />
      <path d="M-5 -64 L-12 -52 V0 H12 V-52 L5 -64 Z" />
      <rect x={-12} y={-38} width={24} height={18} />
      <path d="M-6 -29 Q0 -37 6 -29 Q0 -21 -6 -29 Z" />
    </g>
  );
}

/** A lunch box with rice and side dishes, chopsticks on top. */
function Bento({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-24} y={-30} width={48} height={30} rx={3} />
      <line x1={-2} y1={-30} x2={-2} y2={0} />
      <line x1={-2} y1={-15} x2={24} y2={-15} />
      <circle cx={-16} cy={-20} r={1.2} />
      <circle cx={-9} cy={-12} r={1.2} />
      <circle cx={-14} cy={-7} r={1.2} />
      <circle cx={6} cy={-22} r={3.5} />
      <path d="M12 -9 Q16 -5 20 -9" />
      <line x1={-26} y1={-36} x2={22} y2={-41} />
      <line x1={-26} y1={-33} x2={22} y2={-37} />
    </g>
  );
}

/** An apple and a banana. */
function Fruit({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-10 -2 Q-24 -2 -24 -16 Q-24 -30 -12 -28 Q-10 -27 -9 -28 Q3 -31 3 -16 Q3 -2 -10 -2 Z" />
      <line x1={-10} y1={-28} x2={-8} y2={-35} />
      <path d="M-8 -33 Q-2 -38 2 -33 Q-3 -30 -8 -33 Z" />
      <path d="M4 -4 Q20 0 26 -22 L29 -24 Q26 -2 6 2 Z" />
    </g>
  );
}

/** A glass with a straw: a drink. */
function Drink({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-14 -46 L-10 0 H10 L14 -46 Z" />
      <line x1={-13} y1={-34} x2={13} y2={-34} />
      <path d="M4 -34 L9 -58 H16" />
      <circle cx={-4} cy={-22} r={1.5} />
      <circle cx={3} cy={-12} r={1.5} />
    </g>
  );
}

/** An open umbrella. */
function Umbrella({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(0.9)`}>
      <path d="M-24 -38 Q-20 -66 0 -66 Q20 -66 24 -38 Q18 -44 12 -38 Q6 -44 0 -38 Q-6 -44 -12 -38 Q-18 -44 -24 -38 Z" />
      <path d="M-12 -38 Q-10 -56 0 -66 Q10 -56 12 -38" />
      <path d="M0 -72 V-66 M0 -40 V-8 Q0 0 7 0 Q13 0 13 -7" />
    </g>
  );
}

/** A camera with its lens and shutter button. */
function Camera({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(0.9)`}>
      <rect x={-24} y={-38} width={48} height={34} rx={4} />
      <path d="M-9 -38 L-6 -46 H6 L9 -38" />
      <circle cx={0} cy={-21} r={11} />
      <circle cx={0} cy={-21} r={6} />
      <line x1={14} y1={-32} x2={19} y2={-32} />
      <line x1={-20} y1={-41} x2={-13} y2={-41} strokeWidth={2.6} />
    </g>
  );
}

/** A long coat with a collar, buttons and pockets. */
function Coat({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(0.9)`}>
      <path d="M-7 -72 L-16 -67 L-26 -34 L-18 -31 L-14 -44 L-17 0 H17 L14 -44 L18 -31 L26 -34 L16 -67 L7 -72" />
      <path d="M-7 -72 L-9 -58 L0 -50 L9 -58 L7 -72 Q0 -67 -7 -72 Z" />
      <line x1={0} y1={-50} x2={0} y2={0} />
      <circle cx={4} cy={-41} r={1.4} />
      <circle cx={4} cy={-30} r={1.4} />
      <circle cx={4} cy={-19} r={1.4} />
      <path d="M-13 -20 H-6 M8 -20 H13" />
    </g>
  );
}

/** A dinner plate standing up, its rim drawn as a second circle. */
function Plate({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-26} r={24} />
      <circle cx={0} cy={-26} r={15} />
    </g>
  );
}

/** An empty glass. */
function Cup({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-15 -46 L-11 0 H11 L15 -46" />
      <ellipse cx={0} cy={-46} rx={15} ry={4} />
    </g>
  );
}

/** A spoon, its bowl at the top. */
function Spoon({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={-56} rx={9} ry={13} />
      <path d="M-1.5 -43 L-3 -2 Q0 1 3 -2 L1.5 -43" />
    </g>
  );
}

/** A pair of chopsticks, thinner at the tip. */
function Chopsticks({ x, y }: ItemProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-9 -70 H-4 L-4 0 H-6 Z" />
      <path d="M4 -70 H9 L6 0 H4 Z" />
    </g>
  );
}

const ITEMS: Record<MockItem, (props: ItemProps) => ReactNode> = {
  juice: Juice,
  beer: Beer,
  tea: Tea,
  bento: Bento,
  fruit: Fruit,
  drink: Drink,
  umbrella: Umbrella,
  camera: Camera,
  coat: Coat,
  plate: Plate,
  cup: Cup,
  spoon: Spoon,
  chopsticks: Chopsticks
};

type ItemsPictureProps = {
  items: MockItem[];
};

function ItemsPicture({ items }: ItemsPictureProps) {
  const xs = items.length === 1 ? [60] : [34, 86];

  return items.map((item, index) => {
    const Item = ITEMS[item];

    return <Item key={item} x={xs[index] ?? 60} y={92} />;
  });
}

type ClockPictureProps = {
  hour: number;
  minute: number;
};

/** A clock face with its hands at the given time. */
function ClockPicture({ hour, minute }: ClockPictureProps) {
  const hand = (degrees: number, length: number) => {
    const radians = ((degrees - 90) * Math.PI) / 180;

    return {
      x2: 60 + length * Math.cos(radians),
      y2: 52 + length * Math.sin(radians)
    };
  };
  const hourHand = hand(((hour % 12) + minute / 60) * 30, 20);
  const minuteHand = hand(minute * 6, 31);

  return (
    <>
      <circle cx={60} cy={52} r={40} />
      {Array.from({ length: 12 }, (_, index) => {
        const outer = hand(index * 30, 37);
        const inner = hand(index * 30, index % 3 === 0 ? 30 : 33);

        return (
          <line
            key={index}
            x1={inner.x2}
            y1={inner.y2}
            x2={outer.x2}
            y2={outer.y2}
            strokeWidth={index % 3 === 0 ? 2.4 : 1.2}
          />
        );
      })}
      <line x1={60} y1={52} {...hourHand} strokeWidth={3.2} />
      <line x1={60} y1={52} {...minuteHand} strokeWidth={2} />
      <circle cx={60} cy={52} r={2.5} fill="currentColor" />
    </>
  );
}

type BusPictureProps = {
  number: number;
};

/** A bus from the side, its route number in the sign at the front. */
function BusPicture({ number }: BusPictureProps) {
  return (
    <>
      <rect x={8} y={26} width={104} height={50} rx={8} />
      {[16, 36, 56].map((x) => (
        <rect key={x} x={x} y={34} width={16} height={14} rx={2} />
      ))}
      <rect x={78} y={34} width={12} height={34} rx={1} />
      <rect x={93} y={31} width={16} height={18} rx={2} />
      <text
        x={101}
        y={44.5}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill="currentColor"
        stroke="none"
      >
        {number}
      </text>
      <circle cx={30} cy={78} r={9} fill={PAPER} />
      <circle cx={92} cy={78} r={9} fill={PAPER} />
      <line x1={4} y1={87} x2={116} y2={87} strokeWidth={1} />
    </>
  );
}

type VaseProps = {
  x: number;
  y: number;
};

/** A small vase of flowers standing at (x, y). */
function Vase({ x, y }: VaseProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-4 0 L-5 -10 Q0 -13 5 -10 L4 0 Z" fill={PAPER} />
      <path d="M-1 -11 L-4 -19 M0 -11 L0 -22 M1 -11 L4 -18" />
      <circle cx={-4} cy={-21} r={2.8} fill={PAPER} />
      <circle cx={0} cy={-25} r={2.8} fill={PAPER} />
      <circle cx={4} cy={-20} r={2.8} fill={PAPER} />
    </g>
  );
}

const VASE_SPOTS = {
  tvSide: {
    x: 104,
    y: 62
  },
  table: {
    x: 26,
    y: 72
  },
  window: {
    x: 25,
    y: 38
  },
  tvTop: {
    x: 76,
    y: 38
  }
} as const;

type PlacePictureProps = {
  place: keyof typeof VASE_SPOTS;
};

/** A room with a window, a table and a TV on a stand: the vase is at the given spot. */
function PlacePicture({ place }: PlacePictureProps) {
  const spot = VASE_SPOTS[place];

  return (
    <>
      <rect x={8} y={8} width={34} height={30} />
      <line x1={25} y1={8} x2={25} y2={38} />
      <line x1={8} y1={23} x2={42} y2={23} />
      <line x1={4} y1={38} x2={46} y2={38} strokeWidth={2.4} />
      <line x1={8} y1={72} x2={46} y2={72} strokeWidth={2.4} />
      <line x1={12} y1={72} x2={12} y2={92} />
      <line x1={42} y1={72} x2={42} y2={92} />
      <rect x={58} y={38} width={38} height={24} rx={2} />
      <rect x={62} y={42} width={30} height={16} />
      <rect x={54} y={62} width={60} height={30} />
      <line x1={84} y1={62} x2={84} y2={92} />
      <Vase x={spot.x} y={spot.y} />
    </>
  );
}

const WEEK_DAYS = ['月', '火', '水', '木', '金', '土', '日'];

type CalendarPictureProps = {
  week: 'this' | 'next';
  day: 'sat' | 'sun';
};

/**
 * Two weeks of a calendar starting on Monday: this week (today's date shaded) and next week, the
 * chosen day circled.
 */
function CalendarPicture({ week, day }: CalendarPictureProps) {
  const cell = 16;
  const left = 4;
  const top = 26;
  const markRow = week === 'this' ? 0 : 1;
  const markColumn = day === 'sat' ? 5 : 6;

  return (
    <>
      {WEEK_DAYS.map((name, index) => (
        <text
          key={name}
          x={left + cell * index + cell / 2}
          y={18}
          textAnchor="middle"
          fontSize={12}
          fill="currentColor"
          stroke="none"
        >
          {name}
        </text>
      ))}
      <rect x={left} y={top} width={cell * 7} height={cell * 2} />
      {Array.from({ length: 6 }, (_, index) => (
        <line
          key={index}
          x1={left + cell * (index + 1)}
          y1={top}
          x2={left + cell * (index + 1)}
          y2={top + cell * 2}
          strokeWidth={1}
        />
      ))}
      <line x1={left} y1={top + cell} x2={left + cell * 7} y2={top + cell} strokeWidth={1} />
      <rect
        x={left + cell * 2 + 2}
        y={top + 2}
        width={cell - 4}
        height={cell - 4}
        fill="currentColor"
        opacity={0.25}
        stroke="none"
      />
      <circle
        cx={left + cell * markColumn + cell / 2}
        cy={top + cell * markRow + cell / 2}
        r={cell / 2 - 1.5}
        strokeWidth={2}
      />
      <text
        x={left + cell * 2.5}
        y={76}
        textAnchor="middle"
        fontSize={12}
        fill="currentColor"
        stroke="none"
      >
        きょう
      </text>
      <line
        x1={left + cell * 2.5}
        y1={66}
        x2={left + cell * 2.5}
        y2={top + cell - 1}
        strokeWidth={1}
      />
    </>
  );
}

type FlowerProps = {
  x: number;
  y: number;
};

/** A five-petal flower, as printed on cloth. */
function Flower({ x, y }: FlowerProps) {
  return (
    <g transform={`translate(${x} ${y})`} strokeWidth={1.2}>
      {[0, 72, 144, 216, 288].map((degrees) => (
        <circle key={degrees} cx={0} cy={-4} r={2.8} transform={`rotate(${degrees})`} />
      ))}
      <circle cx={0} cy={0} r={1.8} fill={PAPER} />
    </g>
  );
}

type SkirtPictureProps = {
  length: 'short' | 'long';
  print: 'flower' | 'plain';
};

/** A skirt: short or long, with flowers printed on it or plain. */
function SkirtPicture({ length, print }: SkirtPictureProps) {
  const long = length === 'long';
  const flowers = long
    ? [
        [50, 32],
        [70, 36],
        [58, 52],
        [42, 60],
        [77, 60],
        [60, 74],
        [36, 82],
        [84, 82]
      ]
    : [
        [50, 30],
        [70, 30],
        [41, 43],
        [60, 43],
        [79, 43]
      ];

  return (
    <>
      <rect x={42} y={10} width={36} height={8} />
      {long && <path d="M42 18 L22 92 Q60 99 98 92 L78 18" />}
      {!long && <path d="M42 18 L28 52 Q60 59 92 52 L78 18" />}
      {print === 'flower' && flowers.map(([x, y]) => <Flower key={`${x}-${y}`} x={x} y={y} />)}
    </>
  );
}

const MAP_CORNERS = [
  {
    corner: 1,
    y: 43
  },
  {
    corner: 2,
    y: 9
  }
] as const;
const MAP_SIDES = [
  {
    side: 'left',
    x: 14
  },
  {
    side: 'right',
    x: 82
  }
] as const;

type MapPictureProps = {
  corner: 1 | 2;
  side: 'left' | 'right';
};

/**
 * A street map seen from above: the arrow walks up from the bottom, past two crossings, and the
 * building to reach is the black one.
 */
function MapPicture({ corner, side }: MapPictureProps) {
  return (
    <>
      {[4, 38, 72].map((y) => (
        <g key={y}>
          <path d={`M4 ${y} H52 V${y + 22} H4`} />
          <path d={`M116 ${y} H68 V${y + 22} H116`} />
        </g>
      ))}
      {MAP_CORNERS.map((row) =>
        MAP_SIDES.map((column) => (
          <rect
            key={`${row.corner}-${column.side}`}
            x={column.x}
            y={row.y}
            width={24}
            height={13}
            fill={row.corner === corner && column.side === side ? 'currentColor' : 'none'}
          />
        ))
      )}
      <path d="M60 97 V80 M55 85 L60 79 L65 85" strokeWidth={2.4} />
    </>
  );
}

type DesksPictureProps = {
  desks: 1 | 2;
  chairs: 5 | 6;
};

/** Desks side by side seen from above, chairs along both long sides. */
function DesksPicture({ desks, chairs }: DesksPictureProps) {
  const columns = desks === 2 ? [27, 60, 93] : [42, 60, 78];
  const spots = [22, 74].flatMap((y) =>
    columns.map((x) => ({
      x,
      y
    }))
  );

  return (
    <>
      {desks === 1 && <rect x={34} y={36} width={52} height={28} />}
      {desks === 2 && (
        <>
          <rect x={8} y={36} width={52} height={28} />
          <rect x={60} y={36} width={52} height={28} />
        </>
      )}
      {spots.slice(0, chairs).map((spot) => (
        <rect
          key={`${spot.x}-${spot.y}`}
          x={spot.x - 6}
          y={spot.y - 6}
          width={12}
          height={12}
          rx={3}
        />
      ))}
    </>
  );
}

type CakePictureProps = {
  size: 'big' | 'small';
  top: 'fruit' | 'chocolate';
};

/** A round cake on a plate: big or small, with fruit on top or covered in dark chocolate. */
function CakePicture({ size, top }: CakePictureProps) {
  const chocolate = top === 'chocolate';
  const fruits = [-24, -8, 8, 24];

  return (
    <>
      <ellipse cx={60} cy={84} rx={54} ry={10} />
      <g transform={`translate(60 84) scale(${size === 'big' ? 1 : 0.55})`}>
        <path d="M-38 -44 V-6 Q-38 4 0 4 Q38 4 38 -6 V-44" fill={PAPER} />
        <ellipse cx={0} cy={-44} rx={38} ry={9} fill={chocolate ? 'currentColor' : PAPER} />
        {chocolate && (
          <path
            d="M-38 -44 V-26 Q-32 -18 -26 -26 Q-19 -12 -12 -23 Q-4 -14 3 -23 Q10 -10 18 -23 Q24 -16 30 -25 Q35 -20 38 -28 V-44 Z"
            fill="currentColor"
          />
        )}
        {!chocolate && (
          <>
            <path d="M-38 -20 Q0 -10 38 -20" />
            {fruits.map((x) => (
              <g key={x}>
                <circle cx={x} cy={-52} r={7} fill={PAPER} />
                <path d={`M${x} -59 L${x + 3} -65`} />
              </g>
            ))}
          </>
        )}
      </g>
    </>
  );
}

type PersonProps = {
  x: number;
  /** Where the feet stand (or the seat, when seated). */
  y: number;
  /** A taller adult (a teacher, a shop clerk). */
  tall?: boolean;
  seated?: boolean;
  /** Extra lines for the arms, drawn in the person's own coordinates (shoulders at 0, -60). */
  arms?: string;
};

/** A plain figure: round head, a body, arms and legs. */
function Person({ x, y, tall = false, seated = false, arms }: PersonProps) {
  const scale = tall ? 1.12 : 1;
  const defaultArms = 'M-11 -58 L-16 -32 M11 -58 L16 -32';

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {!seated && <path d="M-6 -30 L-8 0 M6 -30 L8 0" />}
      {seated && <path d="M-6 -30 L-6 -20 L10 -20 L10 0 M6 -30 L6 -24 L18 -24 L18 0" />}
      <path d="M-11 -60 Q0 -64 11 -60 L9 -28 H-9 Z" fill={PAPER} />
      <path d={arms ?? defaultArms} />
      <circle cx={0} cy={-74} r={11} fill={PAPER} />
    </g>
  );
}

type SpeakerArrowProps = {
  x: number;
  /** The top of the head the arrow points at. */
  y: number;
};

/** The filled arrow the booklet puts over the person who speaks. */
function SpeakerArrow({ x, y }: SpeakerArrowProps) {
  return (
    <path
      d={`M${x - 5} ${y - 30} H${x + 5} V${y - 16} H${x + 11} L${x} ${y - 4} L${x - 11} ${y - 16} H${x - 5} Z`}
      fill="currentColor"
      stroke="none"
    />
  );
}

/** あさ、がっこうで せんせいに あいました: the sun is up, a student meets a teacher at school. */
function GreetTeacher() {
  return (
    <>
      <circle cx={34} cy={34} r={12} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((degrees) => {
        const radians = (degrees * Math.PI) / 180;

        return (
          <line
            key={degrees}
            x1={34 + 17 * Math.cos(radians)}
            y1={34 + 17 * Math.sin(radians)}
            x2={34 + 23 * Math.cos(radians)}
            y2={34 + 23 * Math.sin(radians)}
          />
        );
      })}
      <path d="M196 164 V74 H300 V164 M196 74 L248 46 L300 74" />
      <rect x={240} y={58} width={16} height={12} rx={6} />
      <rect x={212} y={92} width={22} height={20} />
      <rect x={262} y={92} width={22} height={20} />
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={110} y={164} />
      <rect x={96} y={104} width={10} height={22} rx={2} fill={PAPER} />
      <Person x={168} y={164} tall arms="M-11 -58 L-18 -34 M11 -58 L4 -40 L-6 -44" />
      <rect x={155} y={108} width={14} height={18} fill={PAPER} transform="rotate(-12 162 117)" />
      <SpeakerArrow x={110} y={77} />
    </>
  );
}

/** きょうしつで となりの ひとの ペンを かりたいです: two students side by side, a pen on the neighbour's desk. */
function BorrowPen() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <rect x={196} y={14} width={110} height={40} />
      <line x1={212} y1={28} x2={286} y2={28} strokeWidth={1} />
      <line x1={212} y1={40} x2={272} y2={40} strokeWidth={1} />
      <Person x={104} y={164} seated arms="M-11 -58 L-2 -40 L18 -44 M11 -58 L20 -42" />
      <path d="M118 120 H170 M124 120 V164 M164 120 V164" />
      <Person x={214} y={164} seated arms="M-11 -58 L-22 -42 L-30 -46 M11 -58 L16 -36" />
      <path d="M180 120 H232 M186 120 V164 M226 120 V164" />
      <line x1={196} y1={116} x2={218} y2={110} strokeWidth={2.6} />
      <rect x={140} y={112} width={20} height={6} />
      <SpeakerArrow x={104} y={77} />
    </>
  );
}

/** いま うちに かえりました: a person steps in at the front door, a bag in hand. */
function ComeHome() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M150 164 V48 L222 20 L294 48 V164" />
      <rect x={186} y={86} width={40} height={78} />
      <circle cx={218} cy={126} r={2.5} fill="currentColor" />
      <rect x={244} y={70} width={30} height={26} />
      <line x1={259} y1={70} x2={259} y2={96} />
      <Person x={110} y={164} arms="M-11 -58 L-16 -32 M11 -58 L18 -34" />
      <rect x={122} y={124} width={20} height={16} rx={2} fill={PAPER} />
      <path d="M126 124 Q132 116 138 124" />
      <SpeakerArrow x={110} y={77} />
    </>
  );
}

/** ごはんを ぜんぶ たべました: an empty bowl and chopsticks, hands together. */
function FinishMeal() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={120} y={164} seated arms="M-11 -58 L-2 -42 L2 -56 M11 -58 L2 -42 L-2 -56" />
      <path d="M148 120 H262 M156 120 V164 M254 120 V164" />
      <path d="M178 106 Q178 120 194 120 Q210 120 210 106 Z" fill={PAPER} />
      <line x1={174} y1={106} x2={214} y2={106} />
      <line x1={220} y1={116} x2={252} y2={108} strokeWidth={2} />
      <line x1={220} y1={119} x2={252} y2={112} strokeWidth={2} />
      <SpeakerArrow x={120} y={77} />
    </>
  );
}

/** みせで、たなの セーターを みたいです: a sweater on a high shelf behind the shop counter. */
function ShopSweater() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <rect x={196} y={20} width={104} height={110} />
      <line x1={196} y1={56} x2={300} y2={56} />
      <line x1={196} y1={92} x2={300} y2={92} />
      <path
        d="M226 54 V36 L216 40 L212 30 L228 22 Q236 26 244 22 L260 30 L256 40 L246 36 V54 Z"
        fill={PAPER}
      />
      <rect x={262} y={70} width={26} height={22} />
      <rect x={208} y={108} width={34} height={22} />
      <Person x={84} y={164} arms="M-11 -58 L-16 -32 M11 -58 L32 -78" />
      <Person x={158} y={164} tall arms="M-11 -58 L-14 -40 M11 -58 L14 -40" />
      <rect x={128} y={122} width={60} height={42} fill={PAPER} />
      <SpeakerArrow x={84} y={77} />
    </>
  );
}

/** ともだちが おもい にもつを もって います: a friend bent under a big box, the speaker beside. */
function HeavyBag() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={96} y={164} arms="M-11 -58 L-16 -32 M11 -58 L24 -46" />
      <Person x={196} y={164} arms="M-11 -58 L-22 -38 M11 -58 L20 -38" />
      <rect x={168} y={98} width={58} height={42} fill={PAPER} />
      <line x1={168} y1={112} x2={226} y2={112} strokeWidth={1} />
      <path d="M216 64 Q220 70 216 74 M226 76 Q230 82 226 86" strokeWidth={1.2} />
      <SpeakerArrow x={96} y={77} />
    </>
  );
}

/** よるです。いまから ねます: a child by the bed says something to a parent, the moon outside. */
function GoodNight() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <rect x={216} y={18} width={64} height={52} />
      <path d="M252 30 A14 14 0 1 0 262 54 A17 17 0 0 1 252 30 Z" />
      <path d="M190 164 V104 M190 122 H300 V164 M190 146 H300" />
      <rect x={196} y={110} width={30} height={12} rx={5} />
      <path d="M232 122 Q236 112 248 112 H300 V122" />
      <Person x={148} y={164} arms="M-11 -58 L-16 -32 M11 -58 L18 -34" />
      <Person x={70} y={164} tall />
      <SpeakerArrow x={148} y={77} />
    </>
  );
}

/** レストランで みせの ひとを よびます: a guest at a table puts a hand up, a waiter with a tray. */
function CallWaiter() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={84} y={164} seated arms="M-11 -58 L-4 -40 L14 -44 M11 -58 L24 -76 L22 -94" />
      <path d="M110 120 H184 M118 120 V164 M176 120 V164" />
      <path d="M128 108 H168 V120 H128 Z M148 108 V120" />
      <Person x={250} y={164} tall arms="M-11 -58 L-22 -44 L-34 -46 M11 -58 L15 -34" />
      <line x1={196} y1={111} x2={228} y2={111} strokeWidth={2.6} />
      <path d="M206 110 V98 H217 V110" />
      <path d="M242 134 H258 V146 H242 Z" />
      <SpeakerArrow x={84} y={77} />
    </>
  );
}

/** ともだちが びょうきで ねて います: a friend in bed with a wet towel, the visitor stands by. */
function SickFriend() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={84} y={164} arms="M-11 -58 L-16 -32 M11 -58 L20 -38" />
      <path d="M136 164 V92 M136 130 H296 V164 M296 130 V112" />
      <rect x={140} y={116} width={40} height={14} rx={6} />
      <circle cx={164} cy={106} r={12} fill={PAPER} />
      <path d="M154 99 Q164 90 174 99 L172 103 Q164 97 156 103 Z" fill={PAPER} />
      <path d="M159 107 H162 M167 107 H170 M162 113 Q165 111 168 113" strokeWidth={1.4} />
      <path d="M180 130 Q178 110 196 108 H280 Q296 108 296 130" fill={PAPER} />
      <path d="M194 108 Q190 118 192 130" />
      <SpeakerArrow x={84} y={77} />
    </>
  );
}

/** こうえんで となりに すわりたいです: a stranger on a bench, a free place beside, a tree. */
function AskSeat() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M273 164 V94 M283 164 V94" />
      <circle cx={278} cy={66} r={30} fill={PAPER} />
      <path d="M128 140 H252 M128 146 H252 M136 146 V164 M244 146 V164" />
      <path d="M128 104 H252 V118 H128 Z M136 118 V140 M244 118 V140" />
      <Person x={214} y={164} seated arms="M-11 -58 L-6 -40 L10 -38 M11 -58 L18 -40" />
      <Person x={84} y={164} arms="M-11 -58 L-16 -32 M11 -58 L28 -40 L38 -36" />
      <SpeakerArrow x={84} y={77} />
    </>
  );
}

/** しらない ひとに しゃしんを おねがいします: a traveller holds a camera out to a passer-by. */
function AskPhoto() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M196 164 L252 60 L308 164 M234 94 L243 102 L252 93 L261 102 L270 94" />
      <Person x={92} y={164} arms="M-11 -58 L-16 -32 M11 -58 L32 -48" />
      <rect x={122} y={106} width={24} height={17} rx={2} fill={PAPER} />
      <circle cx={134} cy={115} r={5} />
      <path d="M129 106 L131 102 H137 L139 106" />
      <Person x={184} y={164} tall />
      <SpeakerArrow x={92} y={77} />
    </>
  );
}

/** ともだちが うちに あそびに きました: the host at the open door, a friend outside with a gift. */
function WelcomeGuest() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M180 164 V48 L244 18 L308 48 V164" />
      <rect x={192} y={66} width={44} height={98} />
      <path d="M236 66 L254 76 V164" />
      <circle cx={249} cy={124} r={2.5} fill="currentColor" />
      <rect x={270} y={78} width={24} height={24} />
      <line x1={282} y1={78} x2={282} y2={102} />
      <Person x={152} y={164} arms="M-11 -58 L-16 -32 M11 -58 L28 -46" />
      <Person x={72} y={164} arms="M-11 -58 L2 -42 M11 -58 L20 -42" />
      <rect x={72} y={112} width={24} height={16} fill={PAPER} />
      <path d="M84 112 V128 M72 120 H96" strokeWidth={1.2} />
      <SpeakerArrow x={152} y={77} />
    </>
  );
}

/** ともだちの たんじょうびです: a cake with candles on the table, the friend behind it. */
function Birthday() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M176 24 Q212 48 248 24 Q280 46 304 24" />
      <path d="M190 32 L196 46 L203 36 M222 36 L229 48 L235 31 M262 33 L268 46 L275 37" />
      <Person x={92} y={164} arms="M-11 -58 L2 -42 M11 -58 L24 -46" />
      <rect x={106} y={104} width={22} height={18} fill={PAPER} />
      <path d="M117 104 V122 M106 113 H128" strokeWidth={1.2} />
      <Person x={250} y={164} seated arms="M-11 -58 L-18 -42 M11 -58 L16 -36" />
      <path d="M150 124 H240 M158 124 V164 M232 124 V164" />
      <path d="M172 124 V106 H216 V124" fill={PAPER} />
      <path d="M172 114 Q183 119 194 114 Q205 119 216 114" />
      <path d="M182 106 V96 M194 106 V96 M206 106 V96" />
      <path d="M182 92 V89 M194 92 V89 M206 92 V89" strokeWidth={3} />
      <SpeakerArrow x={92} y={77} />
    </>
  );
}

/** じゅぎょうに おくれました: a student at the classroom door, the teacher at the board, a clock. */
function LateForClass() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M20 164 V52 H72 V164" />
      <Person x={92} y={164} arms="M-11 -58 L-16 -32 M11 -58 L18 -34" />
      <rect x={104} y={124} width={20} height={16} rx={2} fill={PAPER} />
      <circle cx={138} cy={30} r={14} />
      <path d="M138 30 V21 M138 30 L145 34" />
      <rect x={168} y={26} width={132} height={66} />
      <path d="M184 44 H244 M184 58 H228" strokeWidth={1.2} />
      <Person x={256} y={164} tall arms="M-11 -58 L-24 -72 M11 -58 L15 -34" />
      <SpeakerArrow x={92} y={77} />
    </>
  );
}

/** おきゃくさんに おちゃを だします: the host holds out a tray with a cup, the guest sits. */
function OfferTea() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={92} y={164} arms="M-11 -58 L4 -40 L26 -42 M11 -58 L30 -44" />
      <line x1={108} y1={120} x2={148} y2={120} strokeWidth={2.6} />
      <path d="M121 107 H137 L135 119 H123 Z" fill={PAPER} />
      <path d="M126 102 Q123 98 126 94 M132 102 Q129 98 132 94" strokeWidth={1.2} />
      <path d="M164 130 H222 M170 130 V164 M216 130 V164" />
      <path d="M276 164 V92 M276 142 H234 V164" />
      <g transform="translate(496 0) scale(-1 1)">
        <Person x={242} y={164} seated arms="M-11 -58 L-6 -38 M11 -58 L16 -36" />
      </g>
      <SpeakerArrow x={92} y={77} />
    </>
  );
}

/** こどもが がっこうへ いきます: the mother at the front door, the child walks off with a school bag. */
function SeeOff() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M12 164 V48 L76 18 L140 48 V164" />
      <rect x={52} y={70} width={48} height={94} />
      <Person x={118} y={164} tall arms="M-11 -58 L-16 -32 M11 -58 L26 -72 L30 -86" />
      <g transform="translate(224 164) scale(0.72)">
        <Person x={0} y={0} arms="M-11 -58 L-16 -36 M11 -58 L20 -40" />
        <rect x={-26} y={-60} width={16} height={26} rx={4} fill={PAPER} />
      </g>
      <circle cx={280} cy={36} r={12} />
      <path d="M280 18 V12 M280 54 V60 M262 36 H256 M298 36 H304 M267 23 L263 19 M293 23 L297 19 M267 49 L263 53 M293 49 L297 53" />
      <SpeakerArrow x={118} y={68} />
    </>
  );
}

/** かんじの よみかたを ききます: a student points at an open book, a friend looks at it. */
function AskKanji() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={92} y={164} seated arms="M-11 -58 L-2 -40 L14 -44 M11 -58 L30 -48 L46 -50" />
      <path d="M112 122 H212 M120 122 V164 M204 122 V164" />
      <path
        d="M162 118 Q148 108 130 112 V94 Q148 90 162 100 Q176 90 194 94 V112 Q176 108 162 118 Z M162 100 V118"
        fill={PAPER}
      />
      <path d="M170 102 H186 M170 107 H182" strokeWidth={1.2} />
      <path d="M146 60 Q146 40 172 40 Q198 40 198 60 Q198 78 172 78 L160 88 L160 77 Q146 74 146 60 Z" />
      <path d="M165 54 Q165 47 172 47 Q180 47 180 54 Q180 59 172 62 V66 M172 71 V72" />
      <g transform="translate(470 0) scale(-1 1)">
        <Person x={234} y={164} seated arms="M-11 -58 L-4 -40 M11 -58 L18 -42" />
      </g>
      <SpeakerArrow x={92} y={77} />
    </>
  );
}

/** ともだちと テニスを したいです: a person holds a racket out to a friend, a net behind. */
function InviteTennis() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path
        d="M212 164 V112 H304 V164 M212 124 H304 M212 137 H304 M212 150 H304 M230 112 V164 M248 112 V164 M266 112 V164 M284 112 V164"
        strokeWidth={1.2}
      />
      <Person x={92} y={164} arms="M-11 -58 L-16 -32 M11 -58 L30 -52" />
      <line x1={118} y1={114} x2={132} y2={100} strokeWidth={3} />
      <ellipse cx={142} cy={88} rx={11} ry={15} transform="rotate(40 142 88)" fill={PAPER} />
      <path d="M134 82 L148 96 M140 77 L152 90 M136 96 L150 80" strokeWidth={1} />
      <circle cx={70} cy={157} r={6} />
      <Person x={190} y={164} />
      <SpeakerArrow x={92} y={77} />
    </>
  );
}

/** へやが あついです: a person fans themselves by a closed window, asks the other in the room. */
function AskWindow() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <rect x={20} y={36} width={70} height={74} />
      <path d="M55 36 V110 M49 72 V80 M61 72 V80" />
      <circle cx={38} cy={54} r={6} strokeWidth={1.2} />
      <Person x={120} y={164} arms="M-11 -58 L-26 -72 M11 -58 L20 -66 L14 -78" />
      <path d="M137 88 Q143 92 137 98 M146 70 Q152 74 146 80" strokeWidth={1.2} />
      <path d="M198 124 H288 M206 124 V164 M280 124 V164" />
      <Person x={240} y={164} seated arms="M-11 -58 L-18 -42 M11 -58 L16 -38" />
      <path d="M198 124 H288" />
      <SpeakerArrow x={120} y={77} />
    </>
  );
}

/** ねつが あるので はやく かえりたいです: a worker, hand on the forehead, at the boss's desk. */
function LeaveEarly() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={100} y={164} arms="M-11 -58 L-22 -68 L-8 -80 M11 -58 L16 -32" />
      <path d="M118 74 Q122 68 118 62 M126 76 Q130 70 126 64" strokeWidth={1.2} />
      <circle cx={160} cy={34} r={14} />
      <path d="M160 34 V25 M160 34 L152 30" />
      <g transform="translate(500 0) scale(-1 1)">
        <Person x={246} y={164} seated tall arms="M-11 -58 L-16 -40 M11 -58 L24 -44" />
      </g>
      <path d="M170 116 H240 V164 M176 116 V164 M170 116 V126 H240" fill={PAPER} />
      <rect x={184} y={90} width={30} height={20} fill={PAPER} />
      <path d="M199 110 V116" />
      <SpeakerArrow x={100} y={77} />
    </>
  );
}

/** コピーきの つかいかたが わかりません: a puzzled person at a copier, a colleague beside. */
function CopyMachine() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <rect x={24} y={104} width={72} height={60} />
      <path d="M20 104 H100 L94 90 H26 Z M24 124 H96 M34 136 H86 M34 148 H86" />
      <circle cx={84} cy={97} r={2} />
      <path d="M36 90 L42 78 H76 L78 90" />
      <Person x={132} y={164} arms="M-11 -58 L-32 -62 M11 -58 L22 -66 L12 -78" />
      <path d="M158 50 Q158 41 166 41 Q175 41 175 50 Q175 56 166 59 V64 M166 70 V71" />
      <Person x={236} y={164} arms="M-11 -58 L-16 -32 M11 -58 L4 -40" />
      <rect x={222} y={112} width={18} height={22} fill={PAPER} />
      <SpeakerArrow x={132} y={77} />
    </>
  );
}

/** まえの ひとが さいふを おとしました: a wallet lies between two walkers, the one behind calls. */
function DroppedWallet() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={84} y={164} arms="M-11 -58 L-16 -32 M11 -58 L30 -62" />
      <rect x={148} y={150} width={26} height={14} rx={2} fill={PAPER} />
      <path d="M148 155 H174 M166 158 H174" strokeWidth={1.2} />
      <path d="M176 132 Q168 136 164 144 M186 138 Q178 141 175 148" strokeWidth={1.2} />
      <Person x={226} y={164} arms="M-11 -58 L-20 -36 M11 -58 L20 -38" />
      <rect x={236} y={124} width={24} height={20} rx={3} fill={PAPER} />
      <path d="M241 124 Q248 114 255 124" />
      <path d="M268 90 H290 M284 85 L290 90 L284 95" strokeWidth={1.2} />
      <SpeakerArrow x={84} y={77} />
    </>
  );
}

/** びじゅつかんで しゃしんを とる ひとが います: museum staff speaks to a visitor with a camera. */
function NoPhotos() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={76} y={164} tall arms="M-11 -58 L-16 -32 M11 -58 L28 -66" />
      <path d="M64 88 H88 M70 84 H82" />
      <Person x={176} y={164} arms="M-11 -58 L2 -70 L16 -74 M11 -58 L24 -70" />
      <rect x={190} y={82} width={20} height={14} rx={2} fill={PAPER} />
      <circle cx={203} cy={89} r={4} />
      <rect x={236} y={34} width={66} height={56} />
      <rect x={242} y={40} width={54} height={44} />
      <path d="M242 78 L258 60 L270 72 L280 62 L296 78" />
      <circle cx={284} cy={50} r={4} />
      <rect x={114} y={28} width={34} height={34} />
      <circle cx={131} cy={45} r={13} />
      <path d="M123 41 H139 V51 H123 Z M122 54 L140 36" strokeWidth={1.4} />
      <SpeakerArrow x={76} y={68} />
    </>
  );
}

/** せんせいが おもい ほんを もって います: a student offers to help a teacher with a pile of books. */
function CarryBooks() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={96} y={164} arms="M-11 -58 L-16 -32 M11 -58 L32 -54" />
      <Person x={214} y={164} tall arms="M-11 -58 L-30 -38 M11 -58 L-8 -36" />
      <rect x={164} y={112} width={40} height={10} fill={PAPER} />
      <rect x={168} y={102} width={36} height={10} fill={PAPER} />
      <rect x={164} y={92} width={38} height={10} fill={PAPER} />
      <rect x={170} y={82} width={32} height={10} fill={PAPER} />
      <path d="M236 70 Q242 76 236 82 M246 66 Q252 72 246 78" strokeWidth={1.2} />
      <SpeakerArrow x={96} y={77} />
    </>
  );
}

/** えきへ いきたいですが、みちが わかりません: a person with a map asks a passer-by at a fork. */
function AskWay() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M190 164 L226 96 M206 164 L236 110 L262 164 M244 96 L278 164" strokeWidth={1.4} />
      <path
        d="M235 96 V34 M235 40 H276 L284 47 L276 54 H235 M235 62 H200 L192 69 L200 76 H235"
        fill={PAPER}
      />
      <Person x={76} y={164} arms="M-11 -58 L-4 -42 L10 -46 M11 -58 L18 -46" />
      <path
        d="M78 104 L88 108 L98 104 L108 108 V126 L98 122 L88 126 L78 122 Z M88 108 V126 M98 104 V122"
        fill={PAPER}
      />
      <path d="M104 62 Q104 53 112 53 Q121 53 121 62 Q121 68 112 71 V76 M112 82 V83" />
      <Person x={156} y={164} tall />
      <SpeakerArrow x={76} y={77} />
    </>
  );
}

/** ともだちに かりた ほんを よごしました: a person holds out an open book with a stain to its owner. */
function DirtyBook() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <Person x={84} y={164} arms="M-11 -58 L4 -42 L24 -46 M11 -58 L28 -48" />
      <path
        d="M106 96 Q122 88 138 98 Q154 88 170 96 V126 Q154 118 138 128 Q122 118 106 126 Z M138 98 V128"
        fill={PAPER}
      />
      <path
        d="M146 104 Q152 98 157 104 Q165 103 162 110 Q166 117 157 116 Q150 121 148 114 Q141 110 146 104 Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M102 70 Q106 76 102 80 Q98 76 102 70 Z" strokeWidth={1.4} />
      <Person x={226} y={164} />
      <path d="M250 74 L258 68 M252 84 H262 M248 64 L252 55" strokeWidth={1.4} />
      <SpeakerArrow x={84} y={77} />
    </>
  );
}

/** となりの へやの おんがくが うるさいです: a neighbour at the door, loud speakers in the room. */
function LoudMusic() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M160 164 V24 H306 V164 M116 164 V62 H160" />
      <circle cx={152} cy={120} r={2.5} fill="currentColor" />
      <Person x={70} y={164} arms="M-11 -58 L-24 -66 L-11 -76 M11 -58 L24 -46" />
      <path d="M40 48 L56 48 L40 60 L56 60" strokeWidth={1.4} />
      <Person x={194} y={164} arms="M-11 -58 L-18 -34 M11 -58 L18 -34" />
      <rect x={250} y={96} width={40} height={68} fill={PAPER} />
      <circle cx={270} cy={114} r={9} />
      <circle cx={270} cy={144} r={14} />
      <circle cx={270} cy={144} r={5} />
      <path d="M232 72 V50 L248 46 V68 M274 78 V56 L290 52 V74" />
      <circle cx={228} cy={72} r={4} fill="currentColor" />
      <circle cx={244} cy={68} r={4} fill="currentColor" />
      <circle cx={270} cy={78} r={4} fill="currentColor" />
      <circle cx={286} cy={74} r={4} fill="currentColor" />
      <SpeakerArrow x={70} y={77} />
    </>
  );
}

/** せんせいの うちで しょくじを しました。もう かえります: a guest stands to go, a clock shows ten. */
function LeaveHouse() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <circle cx={160} cy={34} r={16} />
      <path d="M160 34 V23 M160 34 L151 29" />
      <path d="M130 124 H226 M138 124 V164 M218 124 V164" />
      <path d="M146 118 H172 L168 124 H150 Z M186 118 H212 L208 124 H190 Z" fill={PAPER} />
      <Person x={92} y={164} arms="M-11 -58 L-18 -34 M11 -58 L6 -40 L2 -34" />
      <rect x={62} y={128} width={24} height={20} rx={3} fill={PAPER} />
      <path d="M67 128 Q74 118 81 128" />
      <path d="M44 88 H20 M27 82 L20 88 L27 94" strokeWidth={1.4} />
      <g transform="translate(508 0) scale(-1 1)">
        <Person x={246} y={164} seated tall />
      </g>
      <SpeakerArrow x={92} y={77} />
    </>
  );
}

/** ホテルに にもつを おいて おきたいです: a guest with a suitcase at the front desk. */
function HotelBag() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M176 164 V108 H296 V164 M170 108 H302 V100 H170 Z" fill={PAPER} />
      <Person x={104} y={164} arms="M-11 -58 L-24 -42 L-30 -36 M11 -58 L30 -50" />
      <rect x={52} y={124} width={32} height={36} rx={4} fill={PAPER} />
      <path d="M62 124 V112 H74 V124 M52 134 H84 M52 150 H84" />
      <circle cx={59} cy={162} r={2.5} fill="currentColor" />
      <circle cx={77} cy={162} r={2.5} fill="currentColor" />
      <path d="M225 99 V84 Q236 78 247 84 V99" fill={PAPER} />
      <path d="M232 82 L236 88 L240 82" />
      <circle cx={236} cy={68} r={12} fill={PAPER} />
      <path d="M270 100 Q270 91 279 91 Q288 91 288 100 Z M279 91 V87" fill={PAPER} />
      <rect x={260} y={24} width={42} height={36} />
      <path
        d="M267 32 V52 M281 32 V52 M295 32 V52 M267 32 L271 32 M281 32 L285 32"
        strokeWidth={1.4}
      />
      <SpeakerArrow x={104} y={77} />
    </>
  );
}

/** ふくを かう まえに きて みたいです: a customer holds up a shirt, a fitting room behind the clerk. */
function TryOn() {
  return (
    <>
      <line x1={8} y1={164} x2={312} y2={164} />
      <path d="M222 164 V36 H300 V164 M222 46 H300" />
      <path d="M228 46 Q232 100 228 152 H256 Q250 100 254 46 M236 50 V148 M245 50 V148" />
      <path d="M264 66 H290 V136 H264 Z" />
      <Person x={84} y={164} arms="M-11 -58 L4 -48 L24 -58 M11 -58 L30 -62" />
      <path
        d="M118 88 L128 82 Q134 88 140 82 L150 88 L156 102 L148 106 L145 101 V132 H123 V101 L120 106 L112 102 Z"
        fill={PAPER}
      />
      <path d="M134 84 V76 Q134 71 138 73" strokeWidth={1.4} />
      <Person x={192} y={164} tall arms="M-11 -58 L-2 -40 M11 -58 L2 -40" />
      <SpeakerArrow x={84} y={77} />
    </>
  );
}

const SCENES: Record<MockScene, () => ReactNode> = {
  greetTeacher: GreetTeacher,
  borrowPen: BorrowPen,
  comeHome: ComeHome,
  finishMeal: FinishMeal,
  shopSweater: ShopSweater,
  heavyBag: HeavyBag,
  goodNight: GoodNight,
  callWaiter: CallWaiter,
  sickFriend: SickFriend,
  askSeat: AskSeat,
  askPhoto: AskPhoto,
  welcomeGuest: WelcomeGuest,
  birthday: Birthday,
  lateForClass: LateForClass,
  offerTea: OfferTea,
  seeOff: SeeOff,
  askKanji: AskKanji,
  inviteTennis: InviteTennis,
  askWindow: AskWindow,
  leaveEarly: LeaveEarly,
  copyMachine: CopyMachine,
  droppedWallet: DroppedWallet,
  noPhotos: NoPhotos,
  carryBooks: CarryBooks,
  askWay: AskWay,
  dirtyBook: DirtyBook,
  loudMusic: LoudMusic,
  leaveHouse: LeaveHouse,
  hotelBag: HotelBag,
  tryOn: TryOn
};

type MockPictureViewProps = {
  picture: MockPicture;
  /** What the picture shows, for screen readers (the choice's words). */
  label: string;
};

/** One picture choice, square-ish, as wide as its box. */
export function MockPictureView({ picture, label }: MockPictureViewProps) {
  return (
    <Box
      component="svg"
      role="img"
      aria-label={label}
      viewBox="0 0 120 100"
      sx={{
        display: 'block',
        width: '100%',
        maxWidth: 160,
        color: 'text.primary'
      }}
    >
      <g {...LINE}>
        {picture.kind === 'items' && <ItemsPicture items={picture.items} />}
        {picture.kind === 'clock' && <ClockPicture hour={picture.hour} minute={picture.minute} />}
        {picture.kind === 'bus' && <BusPicture number={picture.number} />}
        {picture.kind === 'place' && <PlacePicture place={picture.place} />}
        {picture.kind === 'calendar' && <CalendarPicture week={picture.week} day={picture.day} />}
        {picture.kind === 'skirt' && <SkirtPicture length={picture.length} print={picture.print} />}
        {picture.kind === 'map' && <MapPicture corner={picture.corner} side={picture.side} />}
        {picture.kind === 'desks' && <DesksPicture desks={picture.desks} chairs={picture.chairs} />}
        {picture.kind === 'cake' && <CakePicture size={picture.size} top={picture.top} />}
      </g>
    </Box>
  );
}

/**
 * For the grid of picture choices: a result button starts at its top, so the numbers and pictures of
 * one row line up whatever the length of the words under them.
 */
export const PICTURE_CHOICES_SX = {
  '& > [role=button]': { alignItems: 'flex-start' },
  '& > [role=button] > span': { width: '100%' }
} as const;

type MockPictureChoiceProps = {
  picture: MockPicture;
  /** The choice's words, read out as the picture's label. */
  choice: RubyText;
  /** The words printed under the picture, with the results only. */
  children?: ReactNode;
};

/** A picture choice, its words under it with the results: a line breaks between words only. */
export function MockPictureChoice({ picture, choice, children }: MockPictureChoiceProps) {
  return (
    <Stack
      spacing={0.5}
      sx={{
        alignItems: 'center',
        width: '100%'
      }}
    >
      <MockPictureView picture={picture} label={rubyPlain(choice)} />
      {/* One box: each ruby piece would else be its own row of the stack. */}
      {children && (
        <Box
          sx={{
            maxWidth: '100%',
            textAlign: 'center',
            wordBreak: 'keep-all',
            overflowWrap: 'anywhere'
          }}
        >
          {children}
        </Box>
      )}
    </Stack>
  );
}

type MockSceneViewProps = {
  scene: MockScene;
  label: string;
};

/** The scene of a 発話表現 question, an arrow over the person who speaks. */
export function MockSceneView({ scene, label }: MockSceneViewProps) {
  const Scene = SCENES[scene];

  return (
    <Box
      component="svg"
      role="img"
      aria-label={label}
      viewBox="0 0 320 180"
      sx={{
        display: 'block',
        width: '100%',
        maxWidth: 420,
        color: 'text.primary',
        border: 1,
        borderColor: 'divider'
      }}
    >
      <g {...LINE} strokeWidth={2}>
        <Scene />
      </g>
    </Box>
  );
}
