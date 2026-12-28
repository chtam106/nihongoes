'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DRAWING_CARD_SX,
  DRAWING_SX,
  FIGURE_SX,
  INK
} from '@/features/kanji-n5/drawing.tsx';
import type { Unit47Content, Unit47Scene } from './content.ts';

type WrittenProps = {
  x: number;
  y: number;
  size: number;
  color?: string;
  children: string;
};

/** Japanese written on the drawing, centered on `x`. */
function Written({ x, y, size, color = INK, children }: WrittenProps) {
  return (
    <text
      x={x}
      y={y}
      lang="ja"
      textAnchor="middle"
      fontSize={size}
      fill={color}
      stroke="none"
      style={{ fontFamily: 'inherit' }}
    >
      {children}
    </text>
  );
}

type FaceProps = {
  x: number;
  y: number;
  /** Color of the hair. */
  hair?: string;
  /** Long hair falls behind the face. */
  long?: boolean;
  children?: ReactNode;
};

/** A face of radius 18 with short or long hair, and a mouth given by the scene. */
function Face({ x, y, hair = INK, long, children }: FaceProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {long && <path d="M-20 24c-4-20-4-48 20-48s24 28 20 48z" fill={hair} />}
      <circle r="18" fill="#ffffff" />
      <path d="M-18-2c1-22 35-22 36 0-11-1-16-4-20-8-4 5-10 8-16 8z" fill={hair} />
      <path d="M-7 4v1M7 4v1" />
      {children ?? <path d="M-5 10c3 3 7 3 10 0" />}
    </g>
  );
}

type LanternProps = {
  x: number;
  y: number;
};

/** A paper lantern hanging from the line, with 祭 on it. */
function Lantern({ x, y }: LanternProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0-34v8" />
      <path d="M-14-26h28v6h-28zM-14 24h28v6h-28z" fill={INK} />
      <path d="M-20-20h40c12 14 12 30 0 44h-40c-12-14-12-30 0-44z" fill="#ff8a65" />
      <Written x={0} y={14} size={32}>
        祭
      </Written>
    </g>
  );
}

type VisitorProps = {
  x: number;
  color: string;
  belt: string;
  hair?: string;
  long?: boolean;
};

/** Someone in a summer kimono, standing on the ground of the festival. */
function Visitor({ x, color, belt, hair, long }: VisitorProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-22 282l5-66c4-16 30-16 34 0l5 66z" fill={color} />
      <path d="M-19 236h38l2 14h-42z" fill={belt} />
      <path d="M-7 205l7 14 7-14" />
      <Face x={0} y={184} hair={hair} long={long} />
    </g>
  );
}

const FIREWORK_RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

type FireworkProps = {
  x: number;
  y: number;
  color: string;
};

function Firework({ x, y, color }: FireworkProps) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={color} strokeWidth="4">
      {FIREWORK_RAYS.map((angle) => (
        <path key={angle} d="M0-12v-16M0-36v.1" transform={`rotate(${angle})`} />
      ))}
    </g>
  );
}

/** The festival at night: lanterns, fireworks, a food stall and its visitors. */
const FESTIVAL = (
  <>
    <path d="M0 0h640v300H0z" fill="#5c6bc0" stroke="none" />
    <path d="M0 256h640v44H0z" fill="#bcaaa4" stroke="none" />
    <path d="M0 256h640" />
    <Firework x={352} y={120} color="#ffee58" />
    <Firework x={462} y={134} color="#f8bbd0" />
    <path d="M0 20c110 26 210 26 320 8s210-18 320 0" />
    <Lantern x={62} y={68} />
    <Lantern x={162} y={74} />
    <Lantern x={262} y={70} />
    <Lantern x={562} y={56} />
    {/* The food stall. */}
    <path d="M30 156v126M246 156v126" strokeWidth="6" />
    <path d="M36 170h204v60H36z" fill="#fff3e0" />
    <path d="M18 128h240l12 34H6z" fill="#ef5350" />
    <path d="M66 128h48l-4 34H58zM162 128h48l8 34h-52z" fill="#ffffff" />
    <Face x={138} y={196} />
    <path d="M118 190h40" stroke="#ef5350" strokeWidth="6" />
    <path d="M26 226h224v56H26z" fill="#ffcc80" />
    <Written x={138} y={264} size={28}>
      たこ焼き
    </Written>
    <path
      d="M52 226c0-14 18-14 18 0zM74 226c0-14 18-14 18 0zM188 226c0-14 18-14 18 0zM210 226c0-14 18-14 18 0z"
      fill="#a1887f"
    />
    <Visitor x={318} color="#90caf9" belt="#fff59d" hair="#6d4c41" long />
    <Visitor x={390} color="#80cbc4" belt="#546e7a" />
    <Visitor x={476} color="#f48fb1" belt="#ce93d8" long />
    <Visitor x={556} color="#ffb74d" belt="#6d4c41" hair="#6d4c41" />
    {/* A round fan in a hand. */}
    <path d="M508 250l12-22" strokeWidth="4" />
    <circle cx="526" cy="214" r="15" fill="#ffffff" />
    <path d="M572 224l24-16" strokeWidth="7" />
  </>
);

const SCENES: Record<Unit47Scene, ReactNode> = {
  experiment: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 92h160" />
      <path d="M46 20v26L24 84c-2 5 0 8 5 8h50c5 0 7-3 5-8L62 46V20z" fill="#ffffff" />
      <path d="M34 67h40l10 17c2 5 0 8-5 8H29c-5 0-7-3-5-8z" fill="#81c784" />
      <path d="M42 20h24" />
      <path d="M46 80v.1M60 76v.1M54 85v.1" strokeWidth="5" stroke="#ffffff" />
      <path d="M104 26v56c0 12 18 12 18 0V26z" fill="#ffffff" />
      <path d="M104 52v30c0 12 18 12 18 0V52z" fill="#ff8a65" />
      <path d="M99 26h28" />
      <path d="M54 12v.1M62 6v.1M112 14v.1M120 8v.1" strokeWidth="6" stroke="#4db6ac" />
    </>
  ),
  garden: (
    <>
      <path d="M0 0h160v108H0z" fill="#e1f5fe" stroke="none" />
      <path d="M0 66h160v42H0z" fill="#aed581" />
      <path d="M0 66V32l30-22 40 26v30z" fill="#ffe0b2" />
      <path d="M-4 36L30 8l46 32" strokeWidth="5" />
      <path d="M20 66V42h26v24z" fill="#b3e5fc" />
      <path d="M116 78V52" strokeWidth="6" stroke="#8d6e63" />
      <path d="M116 14c18 0 28 14 22 28-6 14-38 14-44 0-6-14 4-28 22-28z" fill="#66bb6a" />
      <ellipse cx="112" cy="94" rx="30" ry="8" fill="#4fc3f7" />
      <path d="M22 98V84M46 100V86M66 94V82" stroke="#388e3c" />
      <circle cx="22" cy="81" r="5" fill="#f06292" />
      <circle cx="46" cy="83" r="5" fill="#ffd54f" />
      <circle cx="66" cy="79" r="5" fill="#ba68c8" />
    </>
  ),
  magazine: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      <path d="M94 24l40 8-13 66-40-8z" fill="#90caf9" />
      <path d="M36 10h62v86H36z" fill="#f48fb1" />
      <path d="M36 10h8v86h-8z" fill="#ec407a" />
      <Written x={71} y={34} size={18}>
        料理
      </Written>
      <path d="M52 78c0 10 38 10 38 0z" fill="#ffffff" />
      <path d="M48 78h46" />
      <path d="M58 78c2-12 24-12 26 0z" fill="#ffd54f" />
      <path d="M66 58c-4-5 4-7 0-12M76 58c-4-5 4-7 0-12" stroke="#ffffff" />
    </>
  ),
  typhoon: (
    <>
      <path d="M0 0h160v108H0z" fill="#90a4ae" stroke="none" />
      <path d="M0 90h160v18H0z" fill="#78909c" />
      <path
        d="M80 50c-4-8 8-14 15-7 10 11-3 27-18 25-22-3-26-32-7-43 26-14 58 6 52 34"
        stroke="#ffffff"
        strokeWidth="6"
      />
      <path
        d="M34 90c2-18-2-28-14-38M34 90c4-16 2-30-2-42M34 90c6-14 10-22 22-26"
        stroke="#2e7d32"
        strokeWidth="5"
      />
      <path
        d="M12 14L6 30M40 10l-6 16M136 14l-6 16M150 40l-6 16M132 66l-6 16M104 74l-4 12M66 78l-4 10"
        stroke="#0277bd"
      />
    </>
  ),
  police: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8eaf6" stroke="none" />
      <path d="M0 94h160" />
      <path d="M24 32h88v62H24z" fill="#ffffff" />
      <path d="M18 18h100v20H18z" fill="#3f51b5" />
      <Written x={68} y={34} size={16} color="#ffffff">
        交番
      </Written>
      <circle cx="68" cy="10" r="6" fill="#ef5350" />
      <path d="M36 50h32v44H36zM78 50h24v20H78z" fill="#b3e5fc" />
      <path d="M116 94V78c0-14 28-14 28 0v16z" fill="#5c6bc0" />
      <circle cx="130" cy="56" r="13" fill="#ffffff" />
      <path d="M117 51c0-16 26-16 26 0z" fill="#3949ab" />
      <path d="M113 51h34" strokeWidth="3.5" />
      <path d="M126 58v1M134 58v1M127 64h6" />
    </>
  ),
  scary: (
    <>
      <path d="M0 0h160v108H0z" fill="#7986cb" stroke="none" />
      <path d="M0 96h160v12H0z" fill="#5c6bc0" />
      <path d="M96 96V44c0-38 50-38 50 0v52l-8-8-9 8-8-8-9 8-8-8z" fill="#ffffff" />
      <path d="M112 42v4M130 42v4" strokeWidth="5" />
      <ellipse cx="121" cy="60" rx="5" ry="7" fill={INK} />
      <path d="M22 108V96c0-24 44-24 44 0v12z" fill="#ffb74d" />
      <Face x={44} y={54}>
        <ellipse cy="11" rx="4" ry="4" fill="#ef9a9a" />
      </Face>
      <path d="M28 88l2-22M60 88l-2-22" strokeWidth="6" />
      <path d="M74 38c4 6 4 10 0 11s-5-5 0-11z" fill="#b3e5fc" strokeWidth="2" />
    </>
  )
};

type Unit47PictureProps = {
  picture: Unit47Content['picture'];
};

/** A summer festival at night, then six words of the unit. */
export function Unit47Picture({ picture }: Unit47PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            ...DRAWING_CARD_SX,
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          <Box component="svg" aria-hidden viewBox="0 0 640 300" sx={DRAWING_SX}>
            {FESTIVAL}
          </Box>
        </Box>
        <Caption>{picture.festivalCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.festivalNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            gap: 2,
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, ja, meaning }) => (
            <Box
              key={id}
              sx={{
                ...DRAWING_CARD_SX,
                textAlign: 'center'
              }}
            >
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={DRAWING_SX}>
                {SCENES[id]}
              </Box>
              <Box
                lang="ja"
                sx={{
                  borderTop: 1,
                  borderColor: INK,
                  pt: 0.5,
                  fontSize: '1.5rem',
                  lineHeight: 1.5
                }}
              >
                {ja}
              </Box>
              <Box
                sx={{
                  px: 0.75,
                  pb: 1,
                  lineHeight: 1.3
                }}
              >
                {meaning}
              </Box>
            </Box>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
