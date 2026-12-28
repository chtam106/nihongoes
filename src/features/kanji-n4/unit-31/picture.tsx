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
import type { Unit31Content, Unit31Scene } from './content.ts';

const SVG_SX = {
  ...DRAWING_SX,
  strokeWidth: 2
} as const;

type LabelProps = {
  x: number;
  y: number;
  children: string;
};

/** The name of a thing on the drawing, on white so that it reads over any color. */
function Label({ x, y, children }: LabelProps) {
  const width = children.length * 18 + 10;

  return (
    <g transform={`translate(${x - width / 2} ${y - 13})`}>
      <rect width={width} height="26" rx="5" fill="#ffffff" strokeWidth="1.5" />
      <text
        x={width / 2}
        y="20"
        lang="ja"
        textAnchor="middle"
        fontSize="18"
        fill={INK}
        stroke="none"
        style={{ fontFamily: 'inherit' }}
      >
        {children}
      </text>
    </g>
  );
}

/** A town: a shrine with its gate, a church, a zoo, and an airplane above. */
function Town() {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 480 280"
      sx={{
        ...SVG_SX,
        maxWidth: 640,
        mx: 'auto',
        border: 1,
        borderColor: INK,
        borderRadius: 2
      }}
    >
      <path d="M0 0h480v280H0z" fill="#e1f5fe" stroke="none" />
      <path d="M36 52c-12 0-12-16 0-16 2-14 24-14 28 0 14-2 14 16 0 16z" fill="#ffffff" />
      <path d="M404 74c-12 0-12-16 0-16 2-14 24-14 28 0 14-2 14 16 0 16z" fill="#ffffff" />
      <path d="M0 150c80-26 150-22 230-6s170 10 250-8v144H0z" fill="#c5e1a5" />

      {/* The airplane, flying to the right. */}
      <g transform="translate(-52 -6)">
        <path d="M150 44l-16-26h14l24 24z" fill="#64b5f6" />
        <path d="M148 42h112c22 0 36 12 36 20s-10 10-24 10H168c-12 0-20-14-20-30z" fill="#ffffff" />
        <path d="M212 60l-30 34h18l44-34z" fill="#64b5f6" />
        <path d="M272 46c10 2 16 6 19 11h-19z" fill="#b3e5fc" />
        <path d="M182 52h.1M198 52h.1M214 52h.1M230 52h.1M246 52h.1" strokeWidth="6" />
        <path d="M96 52h30M86 64h40" stroke="#90a4ae" />
      </g>
      <Label x={292} y={36}>
        飛行機
      </Label>

      {/* The shrine and its red gate. */}
      <path d="M84 164h60v42H84z" fill="#efebe9" />
      <path d="M72 164c22-6 34-16 42-30 8 14 20 24 42 30z" fill="#78909c" />
      <path d="M104 178h20v28h-20z" fill="#a1887f" />
      <path d="M30 168v66M86 168v66" stroke={INK} strokeWidth="11" />
      <path d="M30 168v66M86 168v66" stroke="#ef5350" strokeWidth="7" />
      <path d="M12 148c30 8 62 8 92 0v13H12z" fill="#ef5350" />
      <path d="M20 178h76v8H20z" fill="#ef5350" />
      <Label x={60} y={254}>
        神社
      </Label>

      {/* The church. */}
      <path d="M192 176h74v54h-74z" fill="#ffffff" />
      <path d="M184 176l45-34 45 34z" fill="#ffab91" />
      <path d="M215 142v-26l14-16 14 16v26z" fill="#ffffff" />
      <path d="M229 100V80M221 87h16" strokeWidth="3.5" />
      <path d="M219 230v-24c0-14 20-14 20 0v24z" fill="#a1887f" />
      <path d="M200 206v-10c0-8 10-8 10 0v10zM248 206v-10c0-8 10-8 10 0v10z" fill="#90caf9" />
      <circle cx="229" cy="126" r="6" fill="#ffd54f" />
      <Label x={229} y={254}>
        教会
      </Label>

      {/* The zoo: its gate, an elephant and a giraffe behind it. */}
      <path d="M336 234v-46c0-22 14-32 32-32s32 10 32 32v46z" fill="#b0bec5" />
      <path d="M340 180c-14 0-18 12-17 28 0 8-6 8-8 4" strokeWidth="10" />
      <path d="M340 180c-14 0-18 12-17 28 0 8-6 8-8 4" strokeWidth="6" stroke="#b0bec5" />
      <path d="M362 170c16-8 26 6 20 20-6 10-20 6-20-6z" fill="#cfd8dc" />
      <path d="M350 178h.1" strokeWidth="5" />
      <path d="M420 234v-92c0-8 6-12 12-12l18 6c4 2 3 9-2 9h-12v89z" fill="#ffe082" />
      <path d="M428 130v-10M436 130v-10M440 138h.1" strokeWidth="3" />
      <path d="M428 154h.1M430 170h.1M426 184h.1" strokeWidth="7" stroke="#bc8f5f" />
      <path d="M310 200h12v66h-12zM454 200h12v66h-12z" fill="#8d6e63" />
      <path d="M322 236h132v30H322z" fill="#dcedc8" />
      <path d="M344 236v30M366 236v30M388 236v30M410 236v30M432 236v30" />
      <rect x="332" y="194" width="112" height="34" rx="5" fill="#ffffff" />
      <text
        x="388"
        y="219"
        lang="ja"
        textAnchor="middle"
        fontSize="24"
        fill={INK}
        stroke="none"
        style={{ fontFamily: 'inherit' }}
      >
        動物園
      </text>
      <path d="M322 211h10M444 211h10" />
    </Box>
  );
}

const SCENES: Record<Unit31Scene['id'], ReactNode> = {
  takeAlong: (
    <>
      <path d="M0 0h160v108H0z" fill="#e8f5e9" stroke="none" />
      <path d="M0 98h160" />
      {/* A parent and a child, hand in hand. */}
      <path d="M50 98V74M66 98V74" strokeWidth="6" />
      <path d="M42 78c0-24 4-34 16-34s16 10 16 34z" fill="#64b5f6" />
      <circle cx="58" cy="30" r="15" fill="#ffffff" />
      <path d="M43 28c-1-22 31-22 30 0-8-1-12-3-15-6-3 4-8 6-15 6z" fill={INK} />
      <path d="M53 32v1M63 32v1M54 38c3 2 5 2 8 0" />
      <path d="M96 98V84M108 98V84" strokeWidth="5" />
      <path d="M90 88c0-18 3-26 12-26s12 8 12 26z" fill="#ffb74d" />
      <circle cx="102" cy="51" r="12" fill="#ffffff" />
      <path d="M90 50c-1-18 25-18 24 0-6-1-10-3-12-5-2 3-6 5-12 5z" fill="#6d4c41" />
      <path d="M98 53v1M106 53v1M99 58c2 1 4 1 6 0" />
      <path d="M72 54l12 16 9-3" strokeWidth="4" />
      <path d="M124 60h20M138 54l7 6-7 6" />
    </>
  ),
  exam: (
    <>
      <path d="M0 0h160v108H0z" fill="#fff8e1" stroke="none" />
      {/* An exam paper and a pencil. */}
      <path d="M36 12h72v88H36z" fill="#ffffff" />
      <path d="M46 26h34M46 42h8M60 42h36M46 56h8M60 56h30M46 70h8M60 70h36M46 84h8" />
      <circle cx="50" cy="42" r="6" stroke="#ef5350" />
      <circle cx="50" cy="56" r="6" stroke="#ef5350" />
      <g transform="rotate(38 106 64)">
        <path d="M100 24h12v46l-6 13-6-13z" fill="#ffca28" />
        <path d="M100 70h12M100 32h12" />
        <path d="M100 24h12v8h-12z" fill="#f48fb1" />
      </g>
    </>
  ),
  decide: (
    <>
      <path d="M0 0h160v108H0z" fill="#e3f2fd" stroke="none" />
      <path d="M22 108c0-22 10-32 30-32s30 10 30 32" fill="#ba68c8" />
      <circle cx="52" cy="50" r="24" fill="#ffffff" />
      <path d="M27 48c-3-34 53-34 50 0-10-2-19-7-25-14-6 8-14 13-25 14z" fill="#4e342e" />
      <path d="M43 52v2M61 52v2M45 63c4 4 10 4 14 0" />
      {/* Two choices, one of them picked. */}
      <rect x="96" y="16" width="50" height="32" rx="5" fill="#ffffff" />
      <rect x="96" y="58" width="50" height="32" rx="5" fill="#fff59d" stroke="#d32f2f" />
      <path d="M120 24v16M112 32h16" stroke="#b0bec5" transform="rotate(45 120 32)" />
      <path d="M110 74l8 8 16-18" stroke="#d32f2f" strokeWidth="4" />
    </>
  ),
  find: (
    <>
      <path d="M0 0h160v108H0z" fill="#fce4ec" stroke="none" />
      <path d="M0 92h160v16H0z" fill="#c5e1a5" />
      <path d="M22 92l4-12 4 12 4-16 4 16M126 92l4-12 4 12 4-14 4 14" stroke="#558b2f" />
      <path d="M104 72l26 22" strokeWidth="11" />
      <path d="M104 72l26 22" strokeWidth="7" stroke="#8d6e63" />
      <circle cx="80" cy="50" r="33" fill="#ffffff" strokeWidth="4" />
      {/* The key under the glass. */}
      <g transform="rotate(-24 80 50)">
        <circle cx="66" cy="50" r="10" fill="#ffca28" />
        <circle cx="66" cy="50" r="3.5" fill="#ffffff" />
        <path d="M76 46h28v8h-6v7h-6v-7h-16z" fill="#ffca28" />
      </g>
      <path d="M118 24l8-8M126 34l11-3M108 14l3-10" stroke="#ef6c00" />
    </>
  )
};

type Unit31PictureProps = {
  picture: Unit31Content['picture'];
};

/** A town with a shrine, a church and a zoo, then taking along, an exam, deciding, finding. */
export function Unit31Picture({ picture }: Unit31PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <Town />
        <Caption>{picture.townCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.townNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(4, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: {
              xs: 440,
              md: 760
            },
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
              <Box component="svg" aria-hidden viewBox="0 0 160 108" sx={SVG_SX}>
                {SCENES[id]}
              </Box>
              <Box
                lang="ja"
                sx={{
                  pt: 1,
                  fontSize: '1.25rem',
                  lineHeight: 1.4
                }}
              >
                {ja}
              </Box>
              <Box
                sx={{
                  px: 0.5,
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
