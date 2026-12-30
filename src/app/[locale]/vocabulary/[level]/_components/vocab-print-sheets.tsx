import type { CSSProperties } from 'react';
import { Box, Typography } from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import { VocabHeadword } from '@/components/vocab-headword';
import type { FlashcardItem } from '@/constants/flashcards/catalog.ts';
import {
  VOCAB_PRINT_COLS,
  VOCAB_PRINT_ROWS,
  chunkVocabPrintSheets,
  mirrorVocabPrintRows,
  type VocabPrintCell
} from './vocab-print-layout.ts';

type VocabPrintSheetsProps = {
  items: FlashcardItem[];
};

type VocabPrintSideProps = {
  cells: VocabPrintCell[];

  side: 'word' | 'meaning';
};

function VocabPrintSide({ cells, side }: VocabPrintSideProps) {
  return (
    <Box className="vocab-print-side">
      {cells.map((item, index) => (
        <Box key={`print-${side}-${index}-${item?.kana ?? 'empty'}`} className="vocab-print-cell">
          {item && side === 'word' && <VocabHeadword item={item} />}
          {item && side === 'meaning' && (
            <Typography variant="body1">
              <RubyProse text={item.meaning} />
            </Typography>
          )}
        </Box>
      ))}
    </Box>
  );
}

export function VocabPrintSheets({ items }: VocabPrintSheetsProps) {
  const sheets = chunkVocabPrintSheets(items);

  if (sheets.length === 0) {
    return null;
  }

  return (
    <Box
      className="print-only vocab-print"
      style={
        {
          '--vocab-print-cols': VOCAB_PRINT_COLS,
          '--vocab-print-rows': VOCAB_PRINT_ROWS
        } as CSSProperties
      }
    >
      {sheets.flatMap((cells, sheetIndex) => [
        <VocabPrintSide key={`print-sheet-${sheetIndex}-word`} cells={cells} side="word" />,
        <VocabPrintSide
          key={`print-sheet-${sheetIndex}-meaning`}
          cells={mirrorVocabPrintRows(cells)}
          side="meaning"
        />
      ])}
    </Box>
  );
}
