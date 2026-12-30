'use client';

import { Box, Typography } from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import type { GrammarFormCell, GrammarFormTable } from '@/types/course.ts';
import { SpeakableTableText } from '@/components/speakable-table-text';
import { SENTENCE_VOICE } from '@/constants/voicevox.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { renderRubyText } from '@/utils/japanese-text.tsx';

type GrammarFormTablesProps = {
  tables: GrammarFormTable[];
};

type FormCellProps = {
  cell: GrammarFormCell;
};

const CELL_SX = {
  py: 1,
  px: {
    xs: 0.75,
    md: 1.5
  },
  verticalAlign: 'top',
  overflowWrap: 'break-word',
  // `first-child`, not `first-of-type`: the first `td` of a row stands after its `th`.
  '&:first-child': { pl: 0 },
  '&:last-child': { pr: 0 }
} as const;

function FormCell({ cell }: FormCellProps) {
  return (
    <SpeakableTableText text={cell.ja} voice={SENTENCE_VOICE}>
      <Typography variant="body1" lang="ja" sx={{ fontWeight: 600 }}>
        {renderRubyText(cell.ja)}
      </Typography>
    </SpeakableTableText>
  );
}

/** Conjugation tables of a grammar point: one per word class, polite next to plain. */
export function GrammarFormTables({ tables }: GrammarFormTablesProps) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        rowGap: 2.5
      }}
    >
      {tables.map((table) => (
        <Box key={table.title}>
          <Typography
            component="h4"
            variant="body1"
            sx={{
              fontWeight: 600,
              mb: 0.5
            }}
          >
            <RubyProse text={table.title} />
          </Typography>
          {table.summary && (
            <Typography variant="body1" color="text.secondary" sx={{ mb: 0.5 }}>
              {renderRubyText(table.summary, { keepSpaces: true })}
            </Typography>
          )}
          <Box
            component="table"
            sx={{
              width: '100%',
              borderCollapse: 'collapse',
              tableLayout: 'fixed'
            }}
          >
            <colgroup>
              <Box component="col" sx={{ width: '26%' }} />
              <Box component="col" sx={{ width: '40%' }} />
              <Box component="col" sx={{ width: '34%' }} />
            </colgroup>
            <Box component="thead">
              <Box
                component="tr"
                sx={{
                  borderBottom: 1,
                  borderColor: 'divider'
                }}
              >
                <Box component="td" sx={CELL_SX} />
                {(table.columns ?? [t('course.formTablePolite'), t('course.formTablePlain')]).map(
                  (label) => (
                    <Box
                      component="th"
                      key={label}
                      scope="col"
                      sx={[
                        CELL_SX,
                        {
                          textAlign: 'left',
                          verticalAlign: 'bottom'
                        }
                      ]}
                    >
                      <Typography variant="body1" component="span" color="text.secondary">
                        <RubyProse text={label} />
                      </Typography>
                    </Box>
                  )
                )}
              </Box>
            </Box>
            <Box component="tbody">
              {table.rows.map((row) => (
                <Box
                  component="tr"
                  key={row.label}
                  sx={{
                    borderBottom: 1,
                    borderColor: 'divider'
                  }}
                >
                  <Box component="th" scope="row" sx={[CELL_SX, { textAlign: 'left' }]}>
                    <Typography variant="body1" component="span" color="text.secondary">
                      <RubyProse text={row.label} />
                    </Typography>
                  </Box>
                  <Box component="td" sx={CELL_SX}>
                    <FormCell cell={row.polite} />
                  </Box>
                  <Box component="td" sx={CELL_SX}>
                    <FormCell cell={row.plain} />
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
