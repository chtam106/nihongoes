'use client';

import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import { rubyTextParts } from '@/utils/ruby-text.ts';
import type { Unit2Content } from './content.ts';

const VERTICAL_SX = {
  writingMode: 'vertical-rl',
  textOrientation: 'upright',
  letterSpacing: 2
} as const;

type PanelProps = {
  caption: string;
  children: ReactNode;
};

/** One scene of the picture with what it is, in the page's language, under it. */
function Panel({ caption, children }: PanelProps) {
  return (
    <Box
      component="figure"
      sx={{
        m: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1
      }}
    >
      {children}
      <Typography component="figcaption" color="text.secondary" sx={{ textAlign: 'center' }}>
        {caption}
      </Typography>
    </Box>
  );
}

type Unit2PictureProps = Pick<Unit2Content, 'labels' | 'menu' | 'notice' | 'coins'>;

/** Where numbers are written in kanji: a cafe's price strips, a notice, the coins. */
export function Unit2Picture({ labels, menu, notice, coins }: Unit2PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        mt: 3
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)'
          },
          gap: 3,
          alignItems: 'end'
        }}
      >
        <Panel caption={labels.menuCaption}>
          <Box
            lang="ja"
            sx={{
              display: 'flex',
              flexDirection: 'row-reverse',
              gap: 1
            }}
          >
            {menu.map(({ name, price }) => (
              <Box
                key={name}
                sx={{
                  ...VERTICAL_SX,
                  border: 1,
                  borderColor: 'text.primary',
                  borderRadius: 1,
                  bgcolor: '#fffde7',
                  color: '#37474f',
                  px: 0.75,
                  py: 1.5,
                  minHeight: 230,
                  fontSize: '1.125rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 2
                }}
              >
                <span>{name}</span>
                <Box component="span" sx={{ fontWeight: 600 }}>
                  {price}
                </Box>
              </Box>
            ))}
          </Box>
        </Panel>
        <Panel caption={labels.noticeCaption}>
          <Box
            lang="ja"
            sx={{
              ...VERTICAL_SX,
              border: 2,
              borderColor: 'text.primary',
              bgcolor: '#ffffff',
              color: '#37474f',
              px: 2,
              py: 2,
              minHeight: 230,
              fontSize: '1.125rem',
              lineHeight: 2.2
            }}
          >
            {notice.map((line, index) => (
              // The last line is who signs the notice: at the foot of its column, as on paper.
              <Box
                key={line}
                sx={{
                  textAlign: index === notice.length - 1 ? 'end' : 'start',
                  ml: index === notice.length - 1 ? 1 : 0
                }}
              >
                <FuriganaText {...rubyTextParts(line)} />
              </Box>
            ))}
          </Box>
        </Panel>
      </Box>
      <Panel caption={labels.coinCaption}>
        <Box
          lang="ja"
          sx={{
            display: 'grid',
            // Three and three on a phone, all six in a row on a wide screen.
            gridTemplateColumns: {
              xs: 'repeat(3, auto)',
              sm: 'repeat(6, auto)'
            },
            justifyContent: 'center',
            gap: 1.5
          }}
        >
          {coins.map(({ value, digits, color }) => (
            <Box
              key={value}
              sx={{
                textAlign: 'center',
                color: 'text.secondary'
              }}
            >
              <Box
                lang="ja"
                sx={{
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  border: 2,
                  borderColor: '#78909c',
                  bgcolor: color,
                  color: '#37474f',
                  display: 'grid',
                  placeContent: 'center',
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  mb: 0.25
                }}
              >
                {value}
              </Box>
              {digits}
            </Box>
          ))}
        </Box>
      </Panel>
      <SheetNote lines={[labels.kanjiNumbersNote]} />
    </Box>
  );
}
