'use client';

import { Box } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';

const UNDERLINED = /(\[\[[^\]]*\]\])/;
/**
 * Blanks of a question: `＿＿` is one blank of a ★ question, `★` the blank it asks about, and
 * the empty bracket to fill (its full-width spaces would be removed as learner spacing).
 */
const BLANK = /(＿＿|★|（[\u3000 ]*）)/;
const BRACKET = /^（[\u3000 ]*）$/;

const BLANK_SX = {
  display: 'inline-block',
  width: '3.5em',
  mx: 0.5,
  borderBottom: 1,
  borderColor: 'text.primary',
  textAlign: 'center',
  lineHeight: 1.4,
  verticalAlign: 'baseline'
} as const;

type MockTextProps = {
  text: RubyText;
  /** Draw `＿＿` and `★` as separate blanks (question prompts; instructions keep the plain marks). */
  blanks?: boolean;
};

type MockRunProps = {
  text: RubyText;
  blanks: boolean;
};

/** A run of text with its furigana, its `＿＿` / `★` drawn as blanks when asked. */
function MockRun({ text, blanks }: MockRunProps) {
  const pieces = blanks ? text.split(BLANK) : [text];

  return pieces.map((piece, index) => {
    if (!piece) {
      return null;
    }

    if (blanks && BRACKET.test(piece)) {
      return (
        <Box component="span" key={index} sx={{ whiteSpace: 'nowrap' }}>
          （
          <Box component="span" sx={{ display: 'inline-block', width: '3em' }} />）
        </Box>
      );
    }

    if (blanks && (piece === '＿＿' || piece === '★')) {
      return (
        <Box component="span" key={index} sx={BLANK_SX}>
          {piece === '★' ? '★' : ' '}
        </Box>
      );
    }

    const parts = rubyTextParts(piece);

    return <FuriganaText key={index} text={parts.text} ruby={parts.ruby} />;
  });
}

/**
 * Japanese text of the test with its furigana: `[[...]]` is drawn underlined (the word a vocabulary
 * question asks about) and each `\n` starts a new line (A / B lines of a dialogue question).
 */
export function MockText({ text, blanks = false }: MockTextProps) {
  const lines = text.split('\n');

  // A single line stays inline (after a choice number); several lines stack.
  return lines.map((line, lineIndex) => (
    <Box component="span" key={lineIndex} sx={lines.length > 1 ? { display: 'block' } : undefined}>
      {line.split(UNDERLINED).map((part, index) => {
        if (!part) {
          return null;
        }

        if (part.startsWith('[[')) {
          return (
            <Box
              component="span"
              key={index}
              sx={{ textDecoration: 'underline', textUnderlineOffset: '0.25em', mx: 0.25 }}
            >
              <MockRun text={part.slice(2, -2)} blanks={blanks} />
            </Box>
          );
        }

        return <MockRun key={index} text={part} blanks={blanks} />;
      })}
    </Box>
  ));
}
