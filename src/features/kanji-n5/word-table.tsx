import { Box, Typography } from '@mui/material';
import { SpeakableTableText } from '@/components/speakable-table-text';
import { WORD_VOICE } from '@/constants/voicevox.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { wordSpeech } from './picture-readings.ts';
import { WordText, type BookWord } from './word-card.tsx';

type WordTableProps = {
  /** One heading per column. */
  heads: readonly string[];
  /** Columns of the same length: row n holds the n-th word of each. */
  columns: readonly (readonly BookWord[])[];
};

/**
 * Words side by side in a real table, so a row compares them: いち, いちがつ, ついたち. A click on a
 * cell reads its word with the word voice.
 */
export function WordTable({ heads, columns }: WordTableProps) {
  return (
    <Box
      component="table"
      sx={{
        width: '100%',
        borderCollapse: 'collapse',
        '& th, & td': {
          border: 1,
          borderColor: 'grey.700',
          px: {
            xs: 1,
            sm: 2
          },
          py: 1,
          textAlign: 'left',
          // The words of a row stand level when a meaning wraps.
          verticalAlign: 'top'
        }
      }}
    >
      <thead>
        <tr>
          {heads.map((head) => (
            <th key={head} scope="col">
              <Typography component="span" color="text.secondary">
                {head}
              </Typography>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {columns[0]?.map((_, row) => (
          <tr key={row}>
            {columns.map((words, column) => {
              const { word, meaning } = words[row];

              return (
                <td key={column}>
                  <SpeakableTableText
                    text={wordSpeech(word)}
                    voice={WORD_VOICE}
                    label={`${rubyPlain(word)}, ${meaning}`}
                  >
                    <WordText word={word} meaning={meaning} />
                  </SpeakableTableText>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </Box>
  );
}
