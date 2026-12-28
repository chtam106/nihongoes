'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { Caption, DRAWING_SX, FIGURE_SX, INK } from '@/features/kanji-n5/drawing.tsx';
import type { BodyPart, Unit15Content, Unit15Picture as PictureTexts } from './content.ts';

const FRAME_SX = {
  width: '100%',
  mx: 'auto',
  border: 1,
  borderColor: INK,
  borderRadius: 2,
  overflow: 'hidden'
} as const;

/** Green blocks and the roads around the square in the middle. */
const ROADS = (
  <>
    <path d="M0 0h480v360H0z" fill="#c5e1a5" stroke="none" />
    <path d="M204 0h72v360h-72zM0 144h480v72H0z" fill="#eceff1" stroke="none" />
    <path
      d="M204 0v144H0M276 0v144h204M0 216h204v144M480 216H276v144"
      stroke="#90a4ae"
      strokeWidth="2"
    />
  </>
);

type NorthArrowProps = {
  x: number;
  y: number;
};

function NorthArrow({ x, y }: NorthArrowProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="27" fill="#ffffff" />
      <path d="M0-3l8 22-8-6-8 6z" fill={INK} strokeWidth="1.5" />
      <text y="-7" fill={INK} stroke="none" fontSize="17" fontWeight="700" textAnchor="middle">
        N
      </text>
    </g>
  );
}

/** Middle of each exit sign. */
const EXIT_PLACES = {
  北: [240, 66],
  東: [392, 180],
  南: [240, 294],
  西: [88, 180]
} as const;

type StationProps = {
  exits: PictureTexts['exits'];
};

/** A station seen from above, with a yellow sign at each of its four exits. */
function Station({ exits }: StationProps) {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 480 360" sx={DRAWING_SX}>
      {ROADS}
      <g fill="#81c784" strokeWidth="2">
        <circle cx="40" cy="42" r="18" />
        <circle cx="84" cy="72" r="18" />
        <circle cx="128" cy="38" r="18" />
        <circle cx="352" cy="318" r="18" />
        <circle cx="396" cy="288" r="18" />
        <circle cx="440" cy="322" r="18" />
      </g>
      <path d="M176 124h128v112H176z" fill="#ffccbc" strokeWidth="3.5" />
      <path d="M176 124l28 26h72l28-26M176 236l28-26h72l28 26M204 150v60M276 150v60" />
      <text x="240" y="192" fill={INK} stroke="none" fontSize="34" textAnchor="middle" lang="ja">
        駅
      </text>
      <path d="M240 118v-16M234 108l6-6 6 6M240 242v16M234 252l6 6 6-6M310 180h16M320 174l6 6-6 6M170 180h-16M160 174l-6 6 6 6" />
      {exits.map(({ kanji, meaning }) => {
        const [x, y] = EXIT_PLACES[kanji];

        return (
          <g key={kanji} transform={`translate(${x} ${y})`}>
            <rect x="-60" y="-32" width="120" height="64" rx="5" fill="#ffd54f" />
            <text y="-3" fill={INK} stroke="none" fontSize="27" textAnchor="middle" lang="ja">
              {kanji}口
            </text>
            <text y="23" fill={INK} stroke="none" fontSize="21" textAnchor="middle">
              {meaning}
            </text>
          </g>
        );
      })}
      <NorthArrow x={430} y={46} />
    </Box>
  );
}

type StationMapProps = {
  /** Read by a screen reader in place of the picture. */
  label: string;
};

type PlaceProps = {
  x: number;
  y: number;
  width: number;
  color: string;
  children: string;
};

function Place({ x, y, width, color, children }: PlaceProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-width / 2} y="-24" width={width} height="48" rx="4" fill={color} />
      <text y="8" fill={INK} stroke="none" fontSize="21" textAnchor="middle" lang="ja">
        {children}
      </text>
    </g>
  );
}

/** The map of the first task: four places around a station, and an arrow to the north. */
export function StationMap({ label }: StationMapProps) {
  return (
    <Box
      sx={{
        ...FRAME_SX,
        maxWidth: 440,
        mx: 0
      }}
    >
      <Box component="svg" role="img" aria-label={label} viewBox="0 0 480 360" sx={DRAWING_SX}>
        {ROADS}
        <path d="M204 144h72v72h-72z" fill="#ffccbc" strokeWidth="3.5" />
        <text x="240" y="192" fill={INK} stroke="none" fontSize="34" textAnchor="middle" lang="ja">
          駅
        </text>
        <Place x={240} y={62} width={104} color="#b3e5fc">
          プール
        </Place>
        <Place x={394} y={180} width={124} color="#f8bbd0">
          デパート
        </Place>
        <Place x={240} y={298} width={144} color="#ffe082">
          レストラン
        </Place>
        <Place x={86} y={180} width={104} color="#d1c4e9">
          ホテル
        </Place>
        <NorthArrow x={430} y={46} />
      </Box>
    </Box>
  );
}

/** The label of each part, and where its line starts. */
const BODY_PLACES: Record<BodyPart, { label: [number, number]; from: [number, number] }> = {
  目: {
    label: [246, 62],
    from: [161, 66]
  },
  口: {
    label: [246, 116],
    from: [155, 88]
  },
  手: {
    label: [44, 62],
    from: [80, 78]
  },
  足: {
    label: [246, 226],
    from: [171, 226]
  }
};

const CHILD = (
  <>
    <path d="M0 0h300v272H0z" fill="#fffde7" stroke="none" />
    <path d="M124 118L84 84M176 118l32 40" stroke={INK} strokeWidth="17" />
    <path d="M124 118L84 84M176 118l32 40" stroke="#ffe0b2" strokeWidth="12" />
    <path d="M136 184v56M164 184v56" stroke={INK} strokeWidth="21" />
    <path d="M136 184v56M164 184v56" stroke="#ffe0b2" strokeWidth="16" />
    <path d="M118 256c0-12 28-14 28-2v4h-28zM182 256c0-12-28-14-28-2v4h28z" fill="#ef5350" />
    <path d="M122 108h56l-4 58h-48z" fill="#4fc3f7" />
    <path d="M125 162h50l2 38h-24l-3-16-3 16h-24z" fill="#5c6bc0" />
    <circle cx="150" cy="70" r="38" fill="#ffe0b2" />
    <path
      d="M112 68c0-56 76-56 76 0-10-2-16-8-20-18-10 12-34 16-46 8-4 2-8 6-10 10z"
      fill="#5d4037"
    />
    <circle cx="137" cy="72" r="3.5" fill={INK} />
    <circle cx="161" cy="72" r="3.5" fill={INK} />
    <path d="M137 86c7 11 19 11 26 0z" fill="#ef9a9a" />
  </>
);

type BodyProps = {
  parts: PictureTexts['body'];
};

/** A child waving, with the name of four parts of the body. */
function Body({ parts }: BodyProps) {
  return (
    <Box component="svg" aria-hidden viewBox="0 0 300 272" sx={DRAWING_SX}>
      {CHILD}
      {parts.map(({ kanji, meaning }) => {
        const { label, from } = BODY_PLACES[kanji];
        const [x, y] = label;
        const near = x > from[0] ? x - 42 : x + 20;

        return (
          <g key={kanji}>
            <path d={`M${from[0]} ${from[1]}L${near} ${y}`} strokeWidth="1.5" />
            <text
              x={x}
              y={y + 4}
              fill={INK}
              stroke="none"
              fontSize="28"
              textAnchor="middle"
              lang="ja"
            >
              {kanji}
            </text>
            <text x={x} y={y + 22} fill={INK} stroke="none" fontSize="15" textAnchor="middle">
              {meaning}
            </text>
          </g>
        );
      })}
    </Box>
  );
}

/** A restaurant with lanterns under the moon. */
const NIGHT = (
  <>
    <path d="M0 0h300v272H0z" fill="#3949ab" stroke="none" />
    <path d="M252 16a22 22 0 1 0 12 38a25 25 0 0 1-12-38z" fill="#fff59d" />
    <path
      d="M30 26h.1M84 44h.1M130 18h.1M180 36h.1M206 14h.1M286 74h.1M14 64h.1"
      stroke="#ffffff"
      strokeWidth="3.5"
    />
    <path d="M0 236h300v36H0z" fill="#546e7a" />
    <path d="M36 118h228v118H36z" fill="#ffe0b2" />
    <path d="M20 118l24-46h212l24 46z" fill="#6d4c41" />
    <path d="M62 84h176v44H62z" fill="#c62828" />
    <text x="150" y="117" fill="#fff59d" stroke="none" fontSize="31" textAnchor="middle" lang="ja">
      中国料理
    </text>
    <path d="M116 158h68v78h-68zM150 158v78" fill="#fff59d" />
    <path
      d="M112 146h76v26c-8 4-14 4-19 0-6 4-13 4-19 0-6 4-13 4-19 0-6 4-12 4-19 0z"
      fill="#ef5350"
    />
    <path d="M204 160h42v38h-42zM225 160v38M204 179h42" fill="#fff59d" />
    <path d="M74 128v16" />
    <ellipse cx="74" cy="166" rx="19" ry="22" fill="#e53935" />
    <path d="M64 144h20M64 188h20M74 188v12" strokeWidth="3.5" />
  </>
);

const COLUMN_FIGURE_SX = {
  ...FIGURE_SX,
  alignContent: 'start'
} as const;

type Unit15PictureProps = {
  picture: Unit15Content['picture'];
};

/** A station with four exits, then the parts of the body beside a restaurant at night. */
export function Unit15Picture({ picture }: Unit15PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <div>
        <Box component="figure" sx={COLUMN_FIGURE_SX}>
          <Box
            sx={{
              ...FRAME_SX,
              maxWidth: 520
            }}
          >
            <Station exits={picture.exits} />
          </Box>
          <Caption>{picture.stationCaption}</Caption>
        </Box>
        <SheetNote lines={[picture.stationNote]} flush />
      </div>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))'
          },
          gap: 3,
          width: '100%',
          maxWidth: {
            xs: 360,
            sm: 720
          },
          mx: 'auto'
        }}
      >
        <Box component="figure" sx={COLUMN_FIGURE_SX}>
          <Box sx={FRAME_SX}>
            <Body parts={picture.body} />
          </Box>
          <Caption>{picture.bodyCaption}</Caption>
        </Box>
        <Box component="figure" sx={COLUMN_FIGURE_SX}>
          <Box sx={FRAME_SX}>
            <Box component="svg" aria-hidden viewBox="0 0 300 272" sx={DRAWING_SX}>
              {NIGHT}
            </Box>
          </Box>
          <Caption>{picture.nightCaption}</Caption>
        </Box>
      </Box>
    </Box>
  );
}
