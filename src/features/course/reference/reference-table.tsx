'use client';

import { spokenCell } from '@/utils/ruby-text.ts';
import { Box, Paper, Typography } from '@mui/material';
import type {
  ReferenceTableCell,
  ReferenceTableSection
} from '@/constants/courses/n5/reference/types.ts';
import { RubyProse } from '@/components/ruby-prose';
import { Heading } from '@/components/heading';
import { SpeakableTableText } from '@/components/speakable-table-text';
import { WORD_VOICE } from '@/constants/voicevox.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';
import { renderRubyText } from '@/utils/japanese-text.tsx';

type ReferenceTableCellViewProps = {
  cell: ReferenceTableCell;
};

function ReferenceTableCellView({ cell }: ReferenceTableCellViewProps) {
  const { t } = useTranslation();

  if (cell.labelKey) {
    return (
      <Typography variant="body1" sx={{ fontWeight: 600 }}>
        {t(`course.${cell.labelKey}`)}
      </Typography>
    );
  }

  if (cell.text) {
    return <Typography variant="body1">{cell.text}</Typography>;
  }

  const content = (
    <>
      {cell.ja && (
        <Typography variant="body1" lang="ja" sx={{ fontWeight: 600 }}>
          {renderRubyText(cell.ja)}
        </Typography>
      )}
      {cell.meaning && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: cell.ja ? 0.25 : 0 }}>
          <RubyProse text={cell.meaning} />
        </Typography>
      )}
    </>
  );

  if (cell.ja) {
    return (
      <SpeakableTableText
        text={spokenCell({
          ja: cell.ja,
          speech: cell.speech
        })}
        voice={WORD_VOICE}
      >
        {content}
      </SpeakableTableText>
    );
  }

  if (cell.label) {
    return (
      <Typography
        variant="body1"
        sx={{
          fontWeight: 700,
          fontVariantNumeric: 'tabular-nums'
        }}
      >
        <RubyProse text={cell.label} />
      </Typography>
    );
  }

  return content;
}

type ReferenceTableSectionViewProps = {
  section: ReferenceTableSection;
};

export function ReferenceTableSectionView({ section }: ReferenceTableSectionViewProps) {
  const colCount = section.columns.length;

  return (
    <Box id={section.id}>
      <Heading scale="subsection" component="h3" sx={{ mb: 1.5 }}>
        {section.title}
      </Heading>

      {section.intro && (
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
          <RubyProse text={section.intro} />
        </Typography>
      )}

      <Paper elevation={0} sx={[elevatedSurfaceSx, { overflowX: 'auto' }]}>
        <Box
          component="table"
          sx={{
            width: '100%',
            minWidth: colCount > 2 ? 480 : 280,
            borderCollapse: 'collapse'
          }}
        >
          <Box component="thead">
            <Box
              component="tr"
              sx={{
                borderBottom: 1,
                borderColor: 'divider'
              }}
            >
              {section.columns.map((label, index) => (
                <Box
                  component="th"
                  key={index}
                  scope="col"
                  sx={{
                    textAlign: 'left',
                    py: 1,
                    px: 1.5,
                    fontWeight: 600,
                    whiteSpace: 'nowrap'
                  }}
                >
                  <Typography variant="body1" component="span">
                    <RubyProse text={label} />
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
          <Box component="tbody">
            {section.rows.map((row, rowIndex) => (
              <Box
                component="tr"
                key={rowIndex}
                sx={{
                  borderBottom: 1,
                  borderColor: 'divider'
                }}
              >
                {row.map((cell, cellIndex) => (
                  <Box
                    component="td"
                    key={cellIndex}
                    sx={{
                      py: 1,
                      px: 1.5,
                      verticalAlign: 'top'
                    }}
                  >
                    <ReferenceTableCellView cell={cell} />
                  </Box>
                ))}
              </Box>
            ))}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
