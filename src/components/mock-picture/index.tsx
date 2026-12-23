'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import type { MockItem, MockPicture, MockScene } from '@/types/mock-test.ts';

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

const ITEMS: Record<MockItem, (props: ItemProps) => ReactNode> = {
  juice: Juice,
  beer: Beer,
  tea: Tea,
  bento: Bento,
  fruit: Fruit,
  drink: Drink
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

    return { x2: 60 + length * Math.cos(radians), y2: 52 + length * Math.sin(radians) };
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
  tvSide: { x: 104, y: 62 },
  table: { x: 26, y: 72 },
  window: { x: 25, y: 38 },
  tvTop: { x: 76, y: 38 }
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

const SCENES: Record<MockScene, () => ReactNode> = {
  greetTeacher: GreetTeacher,
  borrowPen: BorrowPen,
  comeHome: ComeHome,
  finishMeal: FinishMeal,
  shopSweater: ShopSweater,
  heavyBag: HeavyBag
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
      sx={{ display: 'block', width: '100%', maxWidth: 160, color: 'text.primary' }}
    >
      <g {...LINE}>
        {picture.kind === 'items' && <ItemsPicture items={picture.items} />}
        {picture.kind === 'clock' && <ClockPicture hour={picture.hour} minute={picture.minute} />}
        {picture.kind === 'bus' && <BusPicture number={picture.number} />}
        {picture.kind === 'place' && <PlacePicture place={picture.place} />}
        {picture.kind === 'calendar' && <CalendarPicture week={picture.week} day={picture.day} />}
      </g>
    </Box>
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
