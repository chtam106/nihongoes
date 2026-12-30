'use client';

import { Box, Paper, Stack, Typography } from '@mui/material';
import type {
  ReferenceBlock,
  ReferenceTableJpCell,
  ReferenceVocabGroup
} from '@/constants/courses/index.ts';
import { WORD_VOICE } from '@/constants/voicevox.ts';
import { Heading } from '@/components/heading';
import { HintText } from '@/components/hint-text';
import { WordKanjiGlossList } from '@/components/kanji-gloss';
import { SpeakableSurface } from '@/components/speakable-surface';
import { SpeakableTableText } from '@/components/speakable-table-text';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import { VocabHeadword } from '@/components/vocab-headword';
import { renderRubyText } from '@/utils/japanese-text.tsx';
import { rubyPlain, vocabHeadwordParts, spokenCell, spokenWord } from '@/utils/ruby-text.ts';
import { WORD_CARD_JA_FONT_SIZE } from '@/theme/word-card.ts';

type ReferenceTableCellProps = {
  cell: ReferenceTableJpCell;

  speak?: boolean;
};

function ReferenceTableCell({ cell, speak }: ReferenceTableCellProps) {
  const content = (
    <>
      <Typography
        variant="body1"
        lang="ja"
        sx={{
          fontWeight: 600,
          fontSize: WORD_CARD_JA_FONT_SIZE,
          overflowWrap: 'break-word'
        }}
      >
        {renderRubyText(cell.ja)}
      </Typography>
      {cell.meaning && (
        <Typography
          variant="body2"
          sx={{
            mt: 0.25,
            overflowWrap: 'break-word'
          }}
        >
          {cell.meaning}
        </Typography>
      )}
    </>
  );

  if (speak) {
    return (
      <SpeakableTableText text={spokenCell(cell)} voice={WORD_VOICE}>
        {content}
      </SpeakableTableText>
    );
  }

  return content;
}

type ReferenceTableLanguagesProps = {
  cells: ReferenceTableJpCell[];
};

function ReferenceTableLanguages({ cells }: ReferenceTableLanguagesProps) {
  return (
    <Stack spacing={0.75}>
      {cells.map((cell, index) => (
        <SpeakableTableText key={index} text={spokenCell(cell)} voice={WORD_VOICE}>
          <Typography
            variant="body1"
            lang="ja"
            sx={{
              fontWeight: 600,
              fontSize: WORD_CARD_JA_FONT_SIZE,
              overflowWrap: 'break-word'
            }}
          >
            {renderRubyText(cell.ja)}
          </Typography>
          {cell.meaning && (
            <Typography
              variant="body2"
              sx={{
                mt: 0.25,
                overflowWrap: 'break-word'
              }}
            >
              {cell.meaning}
            </Typography>
          )}
        </SpeakableTableText>
      ))}
    </Stack>
  );
}

type ReferenceCompareTableProps = {
  compare: NonNullable<ReferenceVocabGroup['compare']>;
};

/** Vocabulary side by side, e.g. my family next to someone else's. */
function ReferenceCompareTable({ compare }: ReferenceCompareTableProps) {
  return (
    <Box
      component="table"
      sx={{
        width: '100%',
        borderCollapse: 'collapse',
        tableLayout: 'fixed',
        '& th, & td': {
          textAlign: 'left',
          verticalAlign: 'middle',
          py: 1,
          px: {
            xs: 0.75,
            md: 1.5
          },
          overflowWrap: 'break-word',
          border: 1,
          borderColor: 'divider'
        },
        '& tr > th:first-of-type': { width: '28%' },
        ...compare.widths?.reduce(
          (sx, width, index) => ({
            ...sx,
            [`& thead th:nth-of-type(${index + 1})`]: { width: `${width}%` }
          }),
          {}
        )
      }}
    >
      <thead>
        <tr>
          {compare.columns.map((column, index) => (
            <th key={index} scope="col">
              <Typography variant="body1" component="span" sx={{ fontWeight: 600 }}>
                {column}
              </Typography>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {compare.rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            <th scope="row">
              <Typography variant="body1" component="span">
                {row.label}
              </Typography>
            </th>
            {compare.columns.slice(1).map((_, index) => {
              const item = row.words[compare.noteFirst ? index - 1 : index];
              const headword = item && vocabHeadwordParts(item);
              const note = item ? undefined : row.note;

              return (
                <td key={index}>
                  {headword && (
                    <SpeakableTableText
                      text={spokenWord({
                        ...headword,
                        speech: item.speech
                      })}
                      voice={WORD_VOICE}
                    >
                      <VocabHeadword item={headword} sx={{ fontSize: WORD_CARD_JA_FONT_SIZE }} />
                    </SpeakableTableText>
                  )}
                  {note && (
                    <Typography variant="body1" component="span">
                      {renderRubyText(note, { keepSpaces: true })}
                    </Typography>
                  )}
                  {!headword && !note && '-'}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </Box>
  );
}

type ReferenceBlockViewProps = {
  block: ReferenceBlock;

  /** The only topic of its section: the section heading is enough. */
  hideTitle?: boolean;
};

export function ReferenceBlockView({ block, hideTitle = false }: ReferenceBlockViewProps) {
  return (
    <Box>
      {!hideTitle && (
        <Heading scale="subsection" component="h3" sx={{ mb: 1.5 }}>
          {block.title}
        </Heading>
      )}

      {block.kind === 'vocab' && (
        <Stack spacing={1.5}>
          {block.intro && (
            <Typography variant="body1" color="text.secondary">
              {renderRubyText(block.intro, { keepSpaces: true })}
            </Typography>
          )}
          {block.compare && <ReferenceCompareTable compare={block.compare} />}
          {!block.compare && (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)'
                },
                gap: 1.5
              }}
            >
              {block.items.map((item, index) => {
                const headword = vocabHeadwordParts(item);

                return (
                  <SpeakableSurface
                    key={`ref-vocab-${index}-${headword.kana}`}
                    text={spokenWord({
                      ...headword,
                      speech: item.speech
                    })}
                    voice={WORD_VOICE}
                    sx={{
                      p: 1.5,
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <VocabHeadword item={headword} sx={{ fontSize: WORD_CARD_JA_FONT_SIZE }} />
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      {item.meaning}
                    </Typography>
                    <WordKanjiGlossList word={headword.kanji} />
                  </SpeakableSurface>
                );
              })}
            </Box>
          )}
          {block.notes?.map((note, index) => (
            <HintText key={index}>{note}</HintText>
          ))}
        </Stack>
      )}

      {block.kind === 'steps' && (
        <Stack spacing={1.5}>
          {block.intro && (
            <Typography variant="body1" color="text.secondary">
              {renderRubyText(block.intro, { keepSpaces: true })}
            </Typography>
          )}
          <Paper
            elevation={0}
            sx={[
              subtleSurfaceSx,
              {
                p: {
                  xs: 2,
                  md: 2.5
                }
              }
            ]}
          >
            <Stack
              component="ol"
              spacing={1.25}
              sx={{
                m: 0,
                pl: 2.5
              }}
            >
              {block.steps.map((step, index) => (
                <Typography key={index} component="li" variant="body1">
                  {step.text}
                </Typography>
              ))}
            </Stack>
          </Paper>
          {block.notes?.map((note, index) => (
            <HintText key={index}>{note}</HintText>
          ))}
        </Stack>
      )}

      {block.kind === 'list' &&
        (() => {
          const phraseOnlyRows =
            block.rows.length > 0 && block.rows.every((row) => Boolean(row.ja && !row.number));
          // Phrases with a culture note are long: half a row on PC, the full row on a phone.
          const phraseRowsWithNotes = phraseOnlyRows && block.rows.some((row) => row.note);
          const gridTemplateColumns = phraseRowsWithNotes
            ? {
                xs: '1fr',
                md: 'repeat(2, 1fr)'
              }
            : phraseOnlyRows
              ? {
                  xs: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)'
                }
              : block.layout === 'stacked-2col'
                ? {
                    xs: '1fr',
                    md: 'repeat(2, 1fr)'
                  }
                : '1fr';

          return (
            <Stack spacing={1.5}>
              {block.intro && (
                <Typography variant="body1" color="text.secondary" component="div">
                  {block.introTerm && (
                    <>
                      <Box
                        component="span"
                        lang="ja"
                        sx={{
                          fontWeight: 600,
                          color: 'text.primary'
                        }}
                      >
                        {renderRubyText(block.introTerm.ja)}
                      </Box>
                      {': '}
                    </>
                  )}
                  {renderRubyText(block.intro, { keepSpaces: true })}
                </Typography>
              )}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns,
                  gap: 1.5
                }}
              >
                {block.rows.map((row, index) => {
                  const isPhraseRow = Boolean(row.ja && !row.number);
                  const isStackedRow =
                    (block.layout === 'stacked' || block.layout === 'stacked-2col') &&
                    Boolean(row.number);

                  if (isPhraseRow) {
                    return (
                      <SpeakableSurface
                        key={index}
                        text={row.ja!}
                        voice={WORD_VOICE}
                        sx={{ p: 1.5 }}
                      >
                        <Typography
                          variant="body1"
                          lang="ja"
                          sx={{
                            fontWeight: 600,
                            fontSize: WORD_CARD_JA_FONT_SIZE
                          }}
                        >
                          {renderRubyText(row.ja!)}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            mt: 0.5,
                            fontWeight: 500
                          }}
                        >
                          {row.meaning}
                        </Typography>
                        {row.note && (
                          <Box
                            sx={[
                              subtleSurfaceSx,
                              {
                                px: 1.25,
                                py: 1,
                                mt: 0.75
                              }
                            ]}
                          >
                            <Typography variant="body1" color="text.secondary">
                              {row.note}
                            </Typography>
                          </Box>
                        )}
                      </SpeakableSurface>
                    );
                  }

                  return (
                    <Paper key={index} elevation={0} sx={[elevatedSurfaceSx, { p: 1.5 }]}>
                      {isStackedRow && (
                        <Stack spacing={0.75}>
                          <Typography
                            variant="body1"
                            lang="ja"
                            component="div"
                            sx={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: 1.5,
                              alignItems: 'baseline',
                              fontWeight: 600,
                              fontSize: WORD_CARD_JA_FONT_SIZE
                            }}
                          >
                            <Box component="span" lang="ja">
                              {renderRubyText(row.number!)}
                            </Box>
                            {row.ja && (
                              <Box component="span" lang="ja">
                                {renderRubyText(row.ja)}
                              </Box>
                            )}
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            {[row.numberMeaning, row.meaning].filter(Boolean).join(': ')}
                          </Typography>
                          {row.note && (
                            <Box
                              sx={[
                                subtleSurfaceSx,
                                {
                                  px: 1.25,
                                  py: 1,
                                  mt: 0.25
                                }
                              ]}
                            >
                              <Typography variant="body1" color="text.secondary">
                                {row.note}
                              </Typography>
                            </Box>
                          )}
                        </Stack>
                      )}

                      {!isStackedRow && (
                        <Box
                          sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                              xs: 'auto 1fr',
                              sm: 'auto auto 1fr'
                            },
                            gap: {
                              xs: 0.5,
                              sm: 1.5
                            },
                            alignItems: 'baseline'
                          }}
                        >
                          {row.number && (
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: 700,
                                fontVariantNumeric: 'tabular-nums'
                              }}
                            >
                              {rubyPlain(row.number)}
                            </Typography>
                          )}
                          {row.ja && (
                            <Typography
                              variant="body1"
                              lang="ja"
                              sx={{
                                fontWeight: 600,
                                fontSize: WORD_CARD_JA_FONT_SIZE
                              }}
                            >
                              {renderRubyText(row.ja)}
                            </Typography>
                          )}
                          <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{
                              gridColumn: {
                                xs: '1 / -1',
                                sm: 'auto'
                              }
                            }}
                          >
                            {row.meaning}
                          </Typography>
                          {row.note && (
                            <Typography
                              variant="body1"
                              color="text.secondary"
                              sx={{
                                gridColumn: '1 / -1',
                                mt: 0.5
                              }}
                            >
                              {row.note}
                            </Typography>
                          )}
                        </Box>
                      )}
                    </Paper>
                  );
                })}
              </Box>
              {block.notes?.map((note, index) => (
                <HintText key={index}>{note}</HintText>
              ))}
            </Stack>
          );
        })()}

      {block.kind === 'address' && (
        <Stack spacing={1.5}>
          {block.intro && (
            <Typography variant="body1" color="text.secondary">
              {renderRubyText(block.intro, { keepSpaces: true })}
            </Typography>
          )}
          <Paper
            elevation={0}
            sx={[
              subtleSurfaceSx,
              {
                p: {
                  xs: 2,
                  md: 2.5
                }
              }
            ]}
          >
            <Typography
              variant="body1"
              lang="ja"
              sx={{
                fontWeight: 500,
                fontSize: WORD_CARD_JA_FONT_SIZE,
                whiteSpace: 'pre-line'
              }}
            >
              {renderRubyText(block.sample.ja)}
            </Typography>
          </Paper>
          {block.parts && (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'auto 1fr'
                },
                gap: 1,
                alignItems: 'baseline'
              }}
            >
              {block.parts.map((part, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'contents'
                  }}
                >
                  <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {part.label}
                  </Typography>
                  <Typography variant="body1" lang="ja">
                    {renderRubyText(part.ja)}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
        </Stack>
      )}

      {block.kind === 'table' && (
        <Stack spacing={1.5}>
          {block.intro && (
            <Typography variant="body1" color="text.secondary">
              {renderRubyText(block.intro, { keepSpaces: true })}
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
              <Box component="col" sx={{ width: '33.33%' }} />
              <Box component="col" sx={{ width: '33.33%' }} />
              <Box component="col" sx={{ width: '33.34%' }} />
            </colgroup>
            <Box component="thead">
              <Box
                component="tr"
                sx={{
                  borderBottom: 1,
                  borderColor: 'divider'
                }}
              >
                {[block.columns.country, block.columns.person, block.columns.language].map(
                  (label, index) => (
                    <Box
                      component="th"
                      key={index}
                      scope="col"
                      sx={{
                        textAlign: 'left',
                        py: 1,
                        pl:
                          index === 0
                            ? 0
                            : {
                                xs: 0.75,
                                md: 1.5
                              },
                        pr:
                          index === 2
                            ? 0
                            : {
                                xs: 0.75,
                                md: 1.5
                              },
                        fontWeight: 600,
                        verticalAlign: 'bottom',
                        overflowWrap: 'break-word'
                      }}
                    >
                      <Typography variant="body1" component="span">
                        {label}
                      </Typography>
                    </Box>
                  )
                )}
              </Box>
            </Box>
            <Box component="tbody">
              {block.rows.map((row, rowIndex) => (
                <Box
                  component="tr"
                  key={rowIndex}
                  sx={{
                    borderBottom: 1,
                    borderColor: 'divider'
                  }}
                >
                  <Box
                    component="td"
                    sx={{
                      py: 1.25,
                      pr: {
                        xs: 0.75,
                        md: 1.5
                      },
                      verticalAlign: 'top',
                      overflowWrap: 'break-word'
                    }}
                  >
                    <ReferenceTableCell cell={row.country} speak />
                  </Box>
                  <Box
                    component="td"
                    sx={{
                      py: 1.25,
                      px: {
                        xs: 0.75,
                        md: 1.5
                      },
                      verticalAlign: 'top',
                      overflowWrap: 'break-word'
                    }}
                  >
                    <ReferenceTableCell cell={row.person} speak />
                  </Box>
                  <Box
                    component="td"
                    sx={{
                      py: 1.25,
                      pl: {
                        xs: 0.75,
                        md: 1.5
                      },
                      verticalAlign: 'top',
                      overflowWrap: 'break-word'
                    }}
                  >
                    <ReferenceTableLanguages cells={row.languages} />
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Stack>
      )}
    </Box>
  );
}
