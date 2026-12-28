'use client';

import { Box } from '@mui/material';
import { Caption, DrawingCard } from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Unit13Content } from './content.ts';

type Unit13PictureProps = {
  picture: Unit13Content['picture'];
};

/** Small pictures two by two: bright and dark, many and few, long and short... */
export function Unit13Picture({ picture }: Unit13PictureProps) {
  return (
    <Box
      component="figure"
      sx={{
        m: 0,
        mt: 3,
        display: 'grid',
        gap: 2
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: 'repeat(2, minmax(0, 1fr))'
          },
          columnGap: 5,
          rowGap: 2.5,
          width: '100%',
          maxWidth: {
            xs: 400,
            md: 840
          },
          mx: 'auto'
        }}
      >
        {picture.pairs.map((words, pairIndex) => (
          <Box
            key={words[0].scene}
            sx={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 24px minmax(0, 1fr)',
              alignItems: 'center',
              gap: 0.5,
              // The last pair of an odd number sits in the middle, as wide as the others.
              ...(pairIndex === picture.pairs.length - 1 &&
                pairIndex % 2 === 0 && {
                  gridColumn: { md: '1 / -1' },
                  justifySelf: { md: 'center' },
                  width: { md: 'calc(50% - 20px)' }
                })
            }}
          >
            {words.map(({ scene, word, meaning }, index) => (
              <Box
                key={scene}
                sx={{
                  gridColumn: index ? 3 : 1,
                  gridRow: 1
                }}
              >
                <DrawingCard word={word} meaning={meaning}>
                  <UnitImage unit={13} name={scene} />
                </DrawingCard>
              </Box>
            ))}
            <Box
              aria-hidden
              sx={{
                gridColumn: 2,
                gridRow: 1,
                textAlign: 'center',
                fontSize: '1.25rem',
                color: 'text.secondary'
              }}
            >
              ⇔
            </Box>
          </Box>
        ))}
      </Box>
      <Caption>{picture.caption}</Caption>
    </Box>
  );
}
