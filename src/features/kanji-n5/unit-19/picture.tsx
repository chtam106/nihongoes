'use client';

import { Box } from '@mui/material';
import { SheetNote } from '@/features/kanji-n5/sheet.tsx';
import {
  Caption,
  DrawingCard,
  FIGURE_SX,
  INK,
  PictureWord,
  SpeakingBox
} from '@/features/kanji-n5/drawing.tsx';
import { UnitImage } from '@/features/kanji-n5/unit-image.tsx';
import type { Relative, Unit19Content } from './content.ts';

type PersonProps = {
  person: Relative;
};

/** One of the family with the word and its meaning below. */
function Person({ person }: PersonProps) {
  return (
    <SpeakingBox word={person.ja} meaning={person.meaning}>
      <UnitImage unit={19} name={person.id} size={[80, 80]} maxWidth={88} />
      <PictureWord
        word={person.ja}
        sx={{
          fontSize: {
            xs: '1.125rem',
            sm: '1.375rem'
          },
          whiteSpace: 'nowrap'
        }}
      />
      <Box
        sx={{
          lineHeight: 1.3,
          // Two long English words side by side stay apart on a phone.
          letterSpacing: {
            xs: '-0.03em',
            sm: 'normal'
          }
        }}
      >
        {person.meaning}
      </Box>
    </SpeakingBox>
  );
}

const LINE = `2px solid ${INK}`;

type FamilyTreeProps = {
  parents: Relative[];
  siblings: Relative[];
};

/** The parents above, their five children below from the oldest to the youngest. */
function FamilyTree({ parents, siblings }: FamilyTreeProps) {
  const [father, mother] = parents;

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 640,
        mx: 'auto',
        color: 'text.primary'
      }}
    >
      <Box
        sx={{
          display: 'grid',
          // As wide as the children, so every head has the same size.
          gridTemplateColumns: '20% 20% 20%',
          justifyContent: 'center'
        }}
      >
        <Person person={father} />
        {/* The line between the parents, and the one going down from its middle. */}
        <Box
          aria-hidden
          sx={{
            position: 'relative',
            borderTop: LINE,
            mt: 5,
            mx: -0.5,
            '&::after': {
              content: '""',
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              borderLeft: LINE,
              ml: '-1px'
            }
          }}
        />
        <Person person={mother} />
      </Box>
      <Box
        aria-hidden
        sx={{
          height: 14,
          width: 0,
          mx: 'auto',
          borderLeft: LINE
        }}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
          alignItems: 'start'
        }}
      >
        {siblings.map((person, index) => (
          <Box
            key={person.id}
            sx={{
              position: 'relative',
              pt: 2.5,
              // The bar over the children, from the middle of the first to the middle of the last.
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: index === 0 ? 'calc(50% - 1px)' : 0,
                right: index === siblings.length - 1 ? 'calc(50% - 1px)' : 0,
                borderTop: LINE
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 'calc(50% - 1px)',
                height: 16,
                borderLeft: LINE
              }
            }}
          >
            <Person person={person} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

type Unit19PictureProps = {
  picture: Unit19Content['picture'];
};

/** A family tree, then a house, the sea and a clock. */
export function Unit19Picture({ picture }: Unit19PictureProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        mt: 3
      }}
    >
      <Box component="figure" sx={FIGURE_SX}>
        <FamilyTree parents={picture.parents} siblings={picture.children} />
        <Caption>{picture.familyCaption}</Caption>
      </Box>
      <SheetNote lines={[picture.familyNote]} />

      <Box component="figure" sx={FIGURE_SX}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(3, minmax(0, 1fr))'
            },
            gap: {
              xs: 1,
              sm: 2
            },
            width: '100%',
            maxWidth: 640,
            mx: 'auto'
          }}
        >
          {picture.scenes.map(({ id, ja, meaning }) => (
            <DrawingCard key={id} word={ja} meaning={meaning}>
              <UnitImage unit={19} name={id} />
            </DrawingCard>
          ))}
        </Box>
        <Caption>{picture.scenesCaption}</Caption>
      </Box>
    </Box>
  );
}
