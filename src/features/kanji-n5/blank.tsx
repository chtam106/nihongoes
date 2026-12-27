import { Box } from '@mui/material';

type BlankProps = {
  /** Reading printed above the box. */
  reading?: string;
  /** The kanji to write in, once the question is solved. */
  filled?: string;
};

/** Room for the longest answer of any unit (三 kanji), so the box never tells how long the answer is. */
const BLANK_WIDTH = 96;

/**
 * The empty box of a "choose the kanji" question, with the reading above it. One size everywhere
 * (per the user's choice), with no line between the kanji.
 */
export function Blank({ reading, filled }: BlankProps) {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        verticalAlign: 'bottom',
        textAlign: 'center',
        mx: 0.5
      }}
    >
      {reading && (
        <Box
          component="span"
          lang="ja"
          sx={{
            display: 'block',
            fontSize: '0.75em',
            lineHeight: 1.3
          }}
        >
          {reading}
        </Box>
      )}
      <Box
        component="span"
        lang="ja"
        sx={{
          display: 'block',
          width: BLANK_WIDTH,
          height: 32,
          mx: 'auto',
          border: 1,
          borderColor: 'text.primary',
          lineHeight: '30px',
          letterSpacing: 2
        }}
      >
        {filled}
      </Box>
    </Box>
  );
}
