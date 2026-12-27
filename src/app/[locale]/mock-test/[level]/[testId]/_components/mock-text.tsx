'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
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

/** Furigana as the real paper prints it: small, in the text color, so a kanji keeps its width. */
const RT_SX = {
  '& rt': {
    fontSize: '0.5em',
    color: 'inherit',
    fontWeight: 400
  }
} as const;

type MockRubyProps = {
  text: RubyText;
};

/**
 * Text with its furigana like the printed paper: every kanji always carries its reading (the
 * furigana setting does not apply), and the learner spaces stay, as the real N5 paper spaces words.
 */
function MockRuby({ text }: MockRubyProps) {
  const { text: plain, ruby = [] } = rubyTextParts(text);
  const nodes: ReactNode[] = [];
  let cursor = 0;

  ruby.forEach((segment, index) => {
    const at = plain.indexOf(segment.base, cursor);

    if (at < 0) {
      return;
    }

    nodes.push(plain.slice(cursor, at));
    nodes.push(
      <ruby key={index}>
        {segment.base}
        <rt>{segment.reading}</rt>
      </ruby>
    );
    cursor = at + segment.base.length;
  });
  nodes.push(plain.slice(cursor));

  return (
    <Box component="span" sx={RT_SX}>
      {nodes}
    </Box>
  );
}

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
          <Box
            component="span"
            sx={{
              display: 'inline-block',
              width: '3em'
            }}
          />
          ）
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

    return <MockRuby key={index} text={piece} />;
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
              sx={{
                textDecoration: 'underline',
                textUnderlineOffset: '0.25em',
                mx: 0.25
              }}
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
