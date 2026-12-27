import { Box } from '@mui/material';
import { WordCard, type BookWord } from './word-card.tsx';

type WordRowsProps = {
  rows: readonly (readonly BookWord[])[];
};

/** Groups of word cards that look like the course's vocabulary cards. */
export function WordRows({ rows }: WordRowsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 1.5
      }}
    >
      {rows.map((words, rowIndex) => (
        <Box
          key={rowIndex}
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)'
            },
            gap: 1.5
          }}
        >
          {words.map((item, index) => (
            <WordCard key={`${index}-${item.word}`} {...item} />
          ))}
        </Box>
      ))}
    </Box>
  );
}
