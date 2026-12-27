'use client';

import { useState, type ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { ChoiceButton } from '@/features/course/choice-button';
import { useTranslation } from '@/i18n/use-translation.ts';
import { visuallyHidden } from '@/theme/visually-hidden.ts';
import { WordCard, type BookWord } from './word-card.tsx';

type ChoiceLineProps = {
  id?: string;
  number: number;
  /** The prompt; a function gets whether it is solved (to fill in a blank). */
  children: ReactNode | ((solved: boolean) => ReactNode);
  choices: readonly string[];
  answer: string;
  choicesLang?: 'ja' | 'en' | 'vi';
  /** Vietnamese of the prompt, or why the answer is right, shown once solved. */
  translation?: string;
  /** The answer as a full word, shown once solved. */
  solution?: BookWord;
  onSolved?: (firstTry: boolean) => void;
};

/** A question of the workbook: the prompt, then choices to try until the right one. */
export function ChoiceLine({
  id,
  number,
  children,
  choices,
  answer,
  choicesLang = 'ja',
  translation,
  solution,
  onSolved
}: ChoiceLineProps) {
  const { t } = useTranslation();
  const [tried, setTried] = useState<readonly string[]>([]);
  const solved = tried.includes(answer);
  const last = tried[tried.length - 1];

  const pick = (choice: string) => {
    if (solved || tried.includes(choice)) {
      return;
    }
    setTried([...tried, choice]);
    if (choice === answer) {
      onSolved?.(tried.length === 0);
    }
  };

  // On a phone the choices share even columns, so none is left alone at an odd width.
  const phoneColumns = choices.every((choice) => choice.length === 1) ? 4 : 2;

  return (
    <Box
      id={id}
      sx={{
        display: 'flex',
        gap: 1,
        scrollMarginTop: {
          xs: 72,
          md: 88
        },
        '& + &': { mt: 2.5 }
      }}
    >
      <Typography
        sx={{
          lineHeight: 2.4,
          minWidth: 20
        }}
      >
        {number}.
      </Typography>
      <Box
        sx={{
          flex: 1,
          minWidth: 0
        }}
      >
        {typeof children === 'function' ? children(solved) : children}
        <Box
          sx={{
            display: {
              xs: 'grid',
              sm: 'flex'
            },
            gridTemplateColumns: `repeat(${phoneColumns}, 1fr)`,
            flexWrap: 'wrap',
            gap: 1,
            mt: 1
          }}
        >
          {choices.map((choice) => {
            const picked = tried.includes(choice);

            return (
              <Box
                key={choice}
                sx={{
                  minWidth: {
                    xs: 0,
                    sm: 72
                  }
                }}
              >
                <ChoiceButton
                  centered
                  lang={choicesLang}
                  state={!picked ? 'default' : choice === answer ? 'correct' : 'wrong'}
                  dimmed={solved || picked}
                  onClick={() => pick(choice)}
                >
                  {choice}
                </ChoiceButton>
              </Box>
            );
          })}
        </Box>
        {/* Right and wrong differ only by color on screen: this says it to a screen reader. */}
        <Box component="span" role="status" sx={visuallyHidden}>
          {last && `${last}: ${solved ? t('kanjiN5.correct') : t('kanjiN5.wrong')}`}
        </Box>
        {solved && solution && (
          <Box
            sx={{
              mt: 1.5,
              width: 'fit-content',
              minWidth: 140
            }}
          >
            <WordCard {...solution} compact />
          </Box>
        )}
        {solved && translation && (
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {translation}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
