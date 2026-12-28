import type { ReactNode } from 'react';
import { Box, Typography, type SxProps, type Theme } from '@mui/material';
import { SheetNote } from './sheet.tsx';
import { WordCard, type BookWord } from './word-card.tsx';

/** Space between two groups of cards: wider than between two cards, so the groups show. */
const GROUP_GAP = 3;
const CARD_GAP = 1.5;

/**
 * Some words taught together, with what a teacher would say about them right under the cards.
 * `columns` in place of `words` lays them side by side, so a row compares them (三百 with 三千).
 */
export type WordGroup<T = string> = {
  /** A heading over this group and the ones that follow it. */
  title?: T;
  words?: BookWord<T>[];
  columns?: BookWord<T>[][];
  notes?: T[];
};

type WordGroupTitleProps = {
  children: ReactNode;
  sx?: SxProps<Theme>;
};

/** A heading inside a numbered section (`Ⅰ. 読み方` is the `h3` above it). */
export function WordGroupTitle({ children, sx }: WordGroupTitleProps) {
  return (
    <Typography
      component="h4"
      sx={[
        {
          fontWeight: 700,
          mb: 1.5
        },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    >
      {children}
    </Typography>
  );
}

type WordGridProps = {
  words: readonly BookWord[];
  /** Columns on a phone and on a wide screen; by default 2 and 3. */
  columns?: { xs: number; md: number };
};

/** Word cards that look like the course's vocabulary cards. */
function WordGrid({
  words,
  columns = {
    xs: 2,
    md: 3
  }
}: WordGridProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          // Three short words share a row only where each still has room; a narrower phone gets 2 + 1.
          xs:
            columns.xs === 3
              ? 'repeat(auto-fit, minmax(108px, 1fr))'
              : `repeat(${columns.xs}, 1fr)`,
          md: `repeat(${columns.md}, 1fr)`
        },
        gap: CARD_GAP
      }}
    >
      {words.map((item, index) => (
        <WordCard key={`${index}-${item.word}`} {...item} />
      ))}
    </Box>
  );
}

type WordRowsProps = {
  rows: readonly (readonly BookWord[])[];
};

/** Groups of word cards, one grid per group. */
export function WordRows({ rows }: WordRowsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: GROUP_GAP
      }}
    >
      {rows.map((words, rowIndex) => (
        <WordGrid key={rowIndex} words={words} />
      ))}
    </Box>
  );
}

type WordColumnsProps = {
  /** Columns of the same length: row n holds the n-th word of each. */
  columns: readonly (readonly BookWord[])[];
  /** Widths of the columns on a phone (`0.8fr 1fr 1.3fr`); even by default. */
  phoneWidths?: string;
};

/**
 * Words side by side as a table, so a row compares them: いち, いちがつ, ついたち. A phone shows
 * the columns as given; a wide screen turns each column into a row.
 */
export function WordColumns({ columns, phoneWidths }: WordColumnsProps) {
  const length = columns[0]?.length ?? 0;

  return (
    <Box
      sx={{
        display: 'grid',
        gridAutoFlow: {
          xs: 'column',
          md: 'row'
        },
        gridTemplateRows: {
          xs: `repeat(${length}, auto)`,
          md: 'none'
        },
        gridTemplateColumns: {
          xs: phoneWidths ?? `repeat(${columns.length}, 1fr)`,
          md: `repeat(${length}, 1fr)`
        },
        gap: {
          xs: phoneWidths ? 1 : CARD_GAP,
          md: CARD_GAP
        }
      }}
    >
      {columns.flatMap((words, column) =>
        words.map((item, index) => <WordCard key={`${column}-${index}`} {...item} />)
      )}
    </Box>
  );
}

type WordGroupsProps = {
  groups: readonly WordGroup[];
  /** Three columns on a wide screen whatever the number of words, so the cards of many small groups line up. */
  even?: boolean;
};

/**
 * Groups of word cards, each with its notes under it. A short group gets one column per word on a
 * wide screen, and three short words share a row on a phone.
 */
export function WordGroups({ groups, even = false }: WordGroupsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: GROUP_GAP
      }}
    >
      {groups.map(({ title, words, columns, notes }, index) => (
        <div key={index}>
          {title && <WordGroupTitle sx={{ mt: index === 0 ? 0 : 1 }}>{title}</WordGroupTitle>}
          {words && (
            <WordGrid
              words={words}
              columns={{
                // A word alone takes the whole row of a phone, so a long one stays on a line.
                xs: words.length === 3 ? 3 : Math.min(words.length, 2),
                md: !even && words.length <= 5 ? words.length : 3
              }}
            />
          )}
          {columns && <WordColumns columns={columns} />}
          {notes && <SheetNote lines={notes} flush />}
        </div>
      ))}
    </Box>
  );
}
