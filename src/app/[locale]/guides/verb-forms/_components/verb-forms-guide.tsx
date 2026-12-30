'use client';

import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Box, Button, ButtonBase, Collapse, Link, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { AppLink } from '@/components/app-link';
import { CollapsibleSection } from '@/components/collapsible-section';
import { GrammarExampleSentence } from '@/components/grammar-example-sentence';
import { GrammarFormTables } from '@/components/grammar-form-table';
import { HintText } from '@/components/hint-text';
import { RubyProse } from '@/components/ruby-prose';
import type { VerbForm, VerbFormId, VerbFormsGuide } from '@/constants/guides/verb-forms.ts';
import { routes } from '@/constants/routes.ts';
import { splitChangedEnding } from '@/features/guides/changed-ending.ts';
import { rubySegmentsIn, withoutRuby, withTiedWaveDash } from '@/features/guides/sample-ruby.ts';
import { GROUP1_SOUND_ROWS, SOUND_ROW_NAMES } from '@/features/verb-practice/sound-rows.ts';
import { GUIDE_ANCHOR_SX, GuidePage, GuideSection } from '@/features/guides/guide-layout.tsx';
import {
  useVerbGroupRuleTexts,
  VerbGroup1Rules,
  VerbGroupsIdentify
} from '@/features/verb-practice/verb-guide.tsx';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { GrammarExample, GrammarFormTable, RubySegment } from '@/types/course.ts';
import { renderJapaneseText, renderRubyText } from '@/utils/japanese-text.tsx';
import { rubyPlain } from '@/utils/ruby-text.ts';

export type PatternLink = {
  lesson: number;
  /** The pattern as its lesson shows it. */
  label: string;
  ruby?: RubySegment[];
  href: string;
  meaning: string;
};

type VerbFormsGuideViewProps = {
  guide: VerbFormsGuide;
  /** The lesson page that teaches each form. */
  lessonHrefs: Record<string, string>;
  /** A sentence of a lesson for each form. */
  examples: Record<string, GrammarExample>;
  /** The grammar points that use each form, linked to their lessons. */
  patternLinks: Record<string, PatternLink[]>;
  /** The verb table of the plain forms, from its lesson. */
  plainTable: GrammarFormTable;
  plainHref: string;
};

/** How many patterns a card shows before `Xem thêm`. */
const PATTERNS_SHOWN = 3;

const SECONDARY_SX = { color: 'text.secondary' } as const;

const CELL_SX = {
  py: 1,
  px: {
    xs: 0.75,
    md: 1.5
  },
  textAlign: 'left',
  fontWeight: 400,
  // A word with furigana stands lower than one without: line the rows up on their text.
  verticalAlign: 'baseline',
  // A name breaks between its words only, never inside one (the page lets long words break).
  overflowWrap: 'normal',
  '&:first-child': { pl: 0 },
  '&:last-child': { pr: 0 }
} as const;

const ROW_SX = {
  borderBottom: 1,
  borderColor: 'divider'
} as const;

/** Shown from `md` only: a phone has room for the forms alone. */
const WIDE_CELL_SX = {
  display: {
    xs: 'none',
    md: 'table-cell'
  }
} as const;

const JA_FORM_SX = {
  fontWeight: 600,
  whiteSpace: 'nowrap'
} as const;

type JaFormProps = {
  /** Ruby markup. */
  text: string;
};

/** A conjugated form: one word, never broken across lines. */
function JaForm({ text }: JaFormProps) {
  return (
    <Typography component="span" variant="body1" lang="ja" sx={JA_FORM_SX}>
      {renderRubyText(text)}
    </Typography>
  );
}

type ChangedFormProps = {
  /** Ruby markup. */
  form: string;
  /** The form it is made from: what differs from it is drawn in the primary color. */
  base: string;
};

/** A conjugated form with the part that changed in the primary color: 書**かない**. */
function ChangedForm({ form, base }: ChangedFormProps) {
  const [same, changed] = splitChangedEnding(form, base);

  return (
    <Typography component="span" variant="body1" lang="ja" sx={JA_FORM_SX}>
      {same && renderRubyText(same)}
      {changed && (
        <Box component="span" sx={{ color: 'primary.main' }}>
          {renderRubyText(changed)}
        </Box>
      )}
    </Typography>
  );
}

type LessonLinkProps = {
  href: string;
  lesson: number;
};

function LessonLink({ href, lesson }: LessonLinkProps) {
  const { t } = useTranslation();

  return (
    <Link
      component={AppLink}
      to={href}
      color="primary"
      underline="hover"
      sx={{ whiteSpace: 'nowrap' }}
    >
      {t('course.lessonLabel', { number: lesson })}
    </Link>
  );
}

/** The cover of a chart cell: one size for every cell, whatever form is under it. */
const COVER_WIDTH = 56;
const COVER_HEIGHT = 36;

type AnswerCellProps = {
  /** Drawn as `?` until it is clicked. */
  hidden: boolean;
  /** Shows a covered form, covers a shown one. */
  onToggle: () => void;
  children: ReactNode;
};

/**
 * A cell of the chart, covered until it is clicked so a learner can test oneself; a click on the
 * shown form covers it again (per the user's choice). The form under the cover still takes its
 * place, so nothing moves when it shows, but the cover itself is the same box in every cell (per
 * the user's choice): its size must not give the length of the form away. It sits on the line of
 * the text, so the covers of a row line up with or without furigana.
 */
function AnswerCell({ hidden, onToggle, children }: AnswerCellProps) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'inline-block',
        minWidth: COVER_WIDTH
      }}
    >
      <ButtonBase
        component="span"
        onClick={onToggle}
        title={t('exercise.hideAnswer')}
        sx={{
          // Not `inline-flex`, which would lift the form off the line of its row.
          display: 'inline-block',
          verticalAlign: 'baseline',
          visibility: hidden ? 'hidden' : 'visible',
          borderRadius: 1,
          textAlign: 'left',
          '@media (hover: hover)': {
            '&:hover': { bgcolor: 'action.hover' }
          }
        }}
      >
        {children}
      </ButtonBase>
      {hidden && (
        <ButtonBase
          onClick={onToggle}
          aria-label={t('exercise.showAnswer')}
          sx={{
            position: 'absolute',
            left: 0,
            bottom: -6,
            width: COVER_WIDTH,
            height: COVER_HEIGHT,
            borderRadius: 1,
            bgcolor: 'action.hover',
            color: 'text.secondary',
            fontSize: '1rem',
            fontWeight: 600,
            // A finger gets more room than the box shows.
            '&::after': {
              content: '""',
              position: 'absolute',
              inset: '-6px -4px'
            }
          }}
        >
          ?
        </ButtonBase>
      )}
    </Box>
  );
}

type FormsChartProps = Pick<VerbFormsGuideViewProps, 'guide' | 'lessonHrefs'> & {
  /** Opens the card of a form before its link jumps there. */
  onOpenForm: (id: VerbFormId) => void;
};

/**
 * Every form of the three sample verbs, one row a form, with the changed endings marked. The
 * forms start covered and show one by one on a click (per the user's choice); the ます row, which
 * the others are made from, is always shown.
 */
function FormsChart({ guide, lessonHrefs, onOpenForm }: FormsChartProps) {
  const { t } = useTranslation();
  const [revealed, setRevealed] = useState<string[]>([]);
  const [masu] = guide.forms;
  const groupTitles = [
    t('verbPractice.guideGroup1Title'),
    t('verbPractice.guideGroup2Title'),
    t('verbPractice.guideGroup3Short')
  ];
  const columns = ['group1', 'group2', 'group3'] as const;

  return (
    <Box>
      <Box sx={{ overflowX: 'auto' }}>
        <Box
          component="table"
          sx={{
            width: '100%',
            borderCollapse: 'collapse'
          }}
        >
          <Box component="thead">
            <Box component="tr" sx={ROW_SX}>
              <Box component="th" scope="col" sx={CELL_SX}>
                <Typography variant="body1" component="span" sx={SECONDARY_SX}>
                  {t('guides.verbForms.formColumn')}
                </Typography>
              </Box>
              {guide.chart.samples.map((sample, index) => (
                <Box component="th" scope="col" key={sample.ja} sx={CELL_SX}>
                  <Typography
                    variant="body1"
                    component="span"
                    sx={[
                      SECONDARY_SX,
                      {
                        display: 'block',
                        whiteSpace: 'nowrap'
                      }
                    ]}
                  >
                    {groupTitles[index]}
                  </Typography>
                  <Typography
                    variant="body1"
                    component="span"
                    lang="ja"
                    sx={[
                      SECONDARY_SX,
                      {
                        display: 'block',
                        whiteSpace: 'nowrap'
                      }
                    ]}
                  >
                    {renderRubyText(sample.ja)}
                  </Typography>
                </Box>
              ))}
              <Box component="th" scope="col" sx={[CELL_SX, WIDE_CELL_SX]}>
                <Typography
                  variant="body1"
                  component="span"
                  sx={[SECONDARY_SX, { whiteSpace: 'nowrap' }]}
                >
                  {t('guides.verbForms.lessonColumn')}
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box component="tbody">
            {guide.forms.map((form) => (
              <Box component="tr" key={form.id} sx={ROW_SX}>
                <Box component="th" scope="row" sx={[CELL_SX, { p: 0 }]}>
                  <Link
                    href={`#${form.id}`}
                    onClick={() => onOpenForm(form.id)}
                    underline="none"
                    sx={{
                      display: 'block',
                      py: 1,
                      pr: {
                        xs: 0.75,
                        md: 1.5
                      },
                      color: 'text.primary'
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        display: 'block',
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px'
                      }}
                    >
                      <RubyProse text={form.short} />
                    </Box>
                    <Box component="span" sx={[SECONDARY_SX, { display: 'block' }]}>
                      {form.gloss}
                    </Box>
                  </Link>
                </Box>
                {columns.map((column) => {
                  const key = `${form.id}-${column}`;

                  return (
                    <Box component="td" key={column} sx={CELL_SX}>
                      <AnswerCell
                        hidden={form.id !== masu.id && !revealed.includes(key)}
                        onToggle={() =>
                          setRevealed((previous) =>
                            previous.includes(key)
                              ? previous.filter((item) => item !== key)
                              : [...previous, key]
                          )
                        }
                      >
                        <ChangedForm form={form.forms[column]} base={masu.forms[column]} />
                      </AnswerCell>
                    </Box>
                  );
                })}
                <Box component="td" sx={[CELL_SX, WIDE_CELL_SX]}>
                  <LessonLink href={lessonHrefs[form.id]} lesson={form.lesson} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

const GRID_CELL_SX = {
  py: 0.75,
  px: 0,
  textAlign: 'center',
  fontWeight: 400,
  border: 1,
  borderColor: 'divider'
} as const;

/**
 * Every sound a Group 1 verb can have before ます, in its five rows: find the sound in the い row
 * and read down its column.
 */
function SoundGrid() {
  const { t } = useTranslation();

  return (
    <Box
      component="table"
      sx={{
        width: '100%',
        maxWidth: 560,
        borderCollapse: 'collapse',
        tableLayout: 'fixed'
      }}
    >
      <Box component="tbody">
        {SOUND_ROW_NAMES.map((row) => (
          <Box
            component="tr"
            key={row}
            sx={
              row === 'い'
                ? (theme) => ({ bgcolor: alpha(theme.palette.primary.main, 0.06) })
                : undefined
            }
          >
            <Box
              component="th"
              scope="row"
              sx={[
                GRID_CELL_SX,
                {
                  width: 76,
                  whiteSpace: 'nowrap'
                }
              ]}
            >
              <Typography component="span" variant="body1" sx={SECONDARY_SX}>
                <RubyProse text={t('guides.verbForms.rowName', { row })} />
              </Typography>
            </Box>
            {GROUP1_SOUND_ROWS[row].map((sound, index) => (
              <Box component="td" key={GROUP1_SOUND_ROWS.い[index]} sx={GRID_CELL_SX}>
                <Typography component="span" variant="body1" lang="ja" sx={{ fontWeight: 600 }}>
                  {sound}
                </Typography>
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

type SoundColumnProps = {
  guide: VerbFormsGuide;
};

/**
 * The sound before ます of a Group 1 verb as one column of the kana chart: each row of sounds
 * with the forms made from it, then the two forms made from another form.
 */
function SoundColumn({ guide }: SoundColumnProps) {
  const { t } = useTranslation();
  const forms = Object.fromEntries(guide.forms.map((form) => [form.id, form]));
  const [masu] = guide.forms;

  return (
    <Stack spacing={2}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'auto minmax(0, 1fr)',
          columnGap: {
            xs: 1.5,
            md: 3
          }
        }}
      >
        {guide.rows.items.map((item, index) => (
          <Fragment key={item.row}>
            <Box
              sx={[
                {
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  minWidth: 76,
                  px: 1,
                  py: 1,
                  mt: index > 0 ? '-1px' : 0,
                  border: 1,
                  borderColor: 'divider',
                  textAlign: 'center'
                },
                item.forms.some((form) => form.id === masu.id) &&
                  ((theme) => ({ bgcolor: alpha(theme.palette.primary.main, 0.06) }))
              ]}
            >
              <Typography
                component="span"
                lang="ja"
                sx={{
                  display: 'block',
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  lineHeight: 1.3
                }}
              >
                {rubyPlain(item.stem).slice(-1)}
              </Typography>
              <Typography
                component="span"
                variant="body2"
                sx={[
                  SECONDARY_SX,
                  {
                    display: 'block',
                    whiteSpace: 'nowrap'
                  }
                ]}
              >
                <RubyProse text={t('guides.verbForms.rowName', { row: item.row })} />
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                alignContent: 'center',
                columnGap: 3,
                rowGap: 0.5,
                py: 1
              }}
            >
              {item.forms.map((form) => (
                <Box
                  key={form.id}
                  sx={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 1
                  }}
                >
                  <Typography
                    component="span"
                    variant="body1"
                    sx={[SECONDARY_SX, { whiteSpace: 'nowrap' }]}
                  >
                    → <RubyProse text={forms[form.id].short} />
                  </Typography>
                  <ChangedForm form={form.ja} base={masu.forms.group1} />
                </Box>
              ))}
            </Box>
          </Fragment>
        ))}
      </Box>
      <Box>
        <Typography variant="body1" sx={{ mb: 1 }}>
          <RubyProse text={guide.rows.gridIntro} />
        </Typography>
        <SoundGrid />
      </Box>
      <Stack spacing={0.75}>
        <Typography variant="body1">
          <RubyProse text={guide.rows.branchesIntro} />
        </Typography>
        {guide.rows.branches.map(({ from, to }) => (
          <Box
            key={to}
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              columnGap: 2
            }}
          >
            <Typography component="span" variant="body1" sx={SECONDARY_SX}>
              <RubyProse text={`${forms[from].name} → ${forms[to].name}`} />
            </Typography>
            <Box
              component="span"
              sx={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: 1
              }}
            >
              <JaForm text={forms[from].forms.group1} />
              <span aria-hidden>→</span>
              <ChangedForm form={forms[to].forms.group1} base={forms[from].forms.group1} />
            </Box>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}

type KuruFormsProps = {
  guide: VerbFormsGuide;
};

/**
 * The forms of 来ます in one closed list: the chart has one sample verb a group (per the user's
 * choice), and without this list a learner has to open every card to find them.
 */
function KuruForms({ guide }: KuruFormsProps) {
  const [masu] = guide.forms;

  return (
    <CollapsibleSection headingComponent="h3" title={<RubyProse text={guide.chart.kuruTitle} />}>
      <Box
        component="ul"
        sx={{
          m: 0,
          p: 0,
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
          columnGap: 3,
          rowGap: 0.75
        }}
      >
        {guide.forms.map((form) => (
          <Box
            component="li"
            key={form.id}
            sx={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 1
            }}
          >
            <Typography
              component="span"
              variant="body1"
              sx={[SECONDARY_SX, { whiteSpace: 'nowrap' }]}
            >
              <RubyProse text={form.short} />
            </Typography>
            <ChangedForm form={form.forms.kuru} base={masu.forms.kuru} />
          </Box>
        ))}
      </Box>
    </CollapsibleSection>
  );
}

type TextListProps = {
  /** Each may hold ruby markup. */
  items: string[];
};

function TextList({ items }: TextListProps) {
  return (
    <Box
      component="ul"
      sx={{
        m: 0,
        pl: 2.5,
        display: 'grid',
        rowGap: 0.75
      }}
    >
      {items.map((item) => (
        <Typography key={item} component="li" variant="body1">
          <RubyProse text={item} />
        </Typography>
      ))}
    </Box>
  );
}

type SubheadingProps = {
  children: string;
};

/** The label of a block inside a form's card. */
function Subheading({ children }: SubheadingProps) {
  return (
    <Typography
      component="h4"
      variant="body1"
      sx={{
        fontWeight: 600,
        mb: 0.75
      }}
    >
      {children}
    </Typography>
  );
}

type GroupRowsProps = {
  form: VerbForm;
  /** The form every row starts from: the ます form, or the one the form's rule names. */
  masu: VerbForm;
  /** How each group makes the form, in a few words next to its verb. */
  formulas: {
    group1?: string;
    group2?: string;
    group3?: string;
  };
};

/** The form made from the ます form, one row a group: the sample verb, then the rule. */
function GroupRows({ form, masu, formulas }: GroupRowsProps) {
  const { t } = useTranslation();
  const rows = [
    {
      title: t('verbPractice.guideGroup1Title'),
      pairs: [[masu.forms.group1, form.forms.group1]],
      formula: formulas.group1
    },
    {
      title: t('verbPractice.guideGroup2Title'),
      pairs: [[masu.forms.group2, form.forms.group2]],
      formula: formulas.group2
    },
    {
      title: t('verbPractice.guideGroup3Short'),
      pairs: [
        [masu.forms.group3, form.forms.group3],
        [masu.forms.kuru, form.forms.kuru]
      ],
      formula: formulas.group3
    }
  ];

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'auto minmax(0, 1fr)',
          md: 'auto auto minmax(0, 1fr)'
        },
        columnGap: {
          xs: 1.5,
          md: 3
        },
        alignItems: 'baseline'
      }}
    >
      {rows.map((row) => (
        <Fragment key={row.title}>
          <Typography
            component="span"
            variant="body1"
            sx={[
              SECONDARY_SX,
              {
                gridColumn: 1,
                py: 0.75,
                whiteSpace: 'nowrap'
              }
            ]}
          >
            {row.title}
          </Typography>
          <Box
            sx={{
              gridColumn: 2,
              py: 0.75
            }}
          >
            {row.pairs.map(([from, to]) => (
              <Box
                key={to}
                sx={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 1
                }}
              >
                <JaForm text={from} />
                <span aria-hidden>→</span>
                <ChangedForm form={to} base={from} />
              </Box>
            ))}
          </Box>
          {/*
            Every cell names its column: a row with no rule (Group 3, or a group whose rule is a
            chart below) must not let the next row slide into its place. Below `md` the rule
            sits under the verbs, and a row without one takes no line there.
          */}
          <Typography
            component="span"
            variant="body1"
            sx={[
              SECONDARY_SX,
              {
                gridColumn: {
                  xs: 2,
                  md: 3
                },
                display: {
                  xs: row.formula ? 'block' : 'none',
                  md: 'block'
                },
                pt: {
                  xs: 0,
                  md: 0.75
                },
                pb: 0.75
              }
            ]}
          >
            {row.formula && <RubyProse text={row.formula} />}
          </Typography>
        </Fragment>
      ))}
    </Box>
  );
}

type PracticeFormRulesProps = Pick<GroupRowsProps, 'form' | 'masu'> & {
  mode: NonNullable<VerbForm['practice']>;
};

const PRACTICE_TITLE_KEY = {
  te: 'verbPractice.teTitle',
  nai: 'verbPractice.naiTitle',
  dictionary: 'verbPractice.dictionaryTitle'
} as const;

/** A form with a practice page: its rules are the ones of that page's guide, shown shorter. */
function PracticeFormRules({ form, masu, mode }: PracticeFormRulesProps) {
  const { t } = useTranslation();
  const rules = useVerbGroupRuleTexts(mode);

  return (
    <Stack spacing={1.5}>
      <GroupRows form={form} masu={masu} formulas={rules} />
      <Box>
        <Typography component="h5" variant="body1" sx={[SECONDARY_SX, { mb: 0.75 }]}>
          {t('verbPractice.guideGroup1Title')}
        </Typography>
        <VerbGroup1Rules mode={mode} examples={false} />
      </Box>
      <Typography variant="body1">
        <Link
          component={AppLink}
          to={routes.practice.verbs[mode]}
          color="primary"
          underline="hover"
        >
          <RubyProse text={t(PRACTICE_TITLE_KEY[mode])} /> →
        </Link>
      </Typography>
    </Stack>
  );
}

type PatternListProps = {
  patterns: PatternLink[];
};

/** The grammar points that use a form: the first few, the others behind `Xem thêm`. */
function PatternList({ patterns }: PatternListProps) {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  // One pattern more is shown with the others: a button for a single line saves nothing.
  const shown = patterns.length - PATTERNS_SHOWN > 1 ? PATTERNS_SHOWN : patterns.length;
  const more = patterns.length - shown;
  const renderItems = (items: PatternLink[]) =>
    items.map((pattern) => (
      <Box
        component="li"
        key={pattern.href}
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          columnGap: 1.5,
          pb: 0.75
        }}
      >
        <Link
          component={AppLink}
          to={pattern.href}
          color="primary"
          underline="hover"
          lang="ja"
          sx={{ fontWeight: 600 }}
        >
          {renderJapaneseText(pattern.label, pattern.ruby, { keepSpaces: true })}
        </Link>
        <Typography component="span" variant="body1" sx={SECONDARY_SX}>
          <RubyProse text={pattern.meaning} />{' '}
          <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
            ({t('course.lessonLabel', { number: pattern.lesson })})
          </Box>
        </Typography>
      </Box>
    ));
  const listSx = {
    m: 0,
    p: 0,
    listStyle: 'none'
  } as const;

  return (
    <Box>
      <Subheading>{t('guides.verbForms.patterns')}</Subheading>
      <Box component="ul" sx={listSx}>
        {renderItems(patterns.slice(0, shown))}
      </Box>
      {more > 0 && (
        <>
          {/* Always in the page, closed until asked for. */}
          <Collapse in={showAll}>
            <Box component="ul" sx={listSx}>
              {renderItems(patterns.slice(shown))}
            </Box>
          </Collapse>
          <Button
            variant="text"
            aria-expanded={showAll}
            onClick={() => setShowAll(!showAll)}
            sx={{ ml: -0.5 }}
          >
            {showAll
              ? t('guides.verbForms.fewerPatterns')
              : t('guides.verbForms.morePatterns', { count: more })}
          </Button>
        </>
      )}
    </Box>
  );
}

type FormCardProps = {
  form: VerbForm;
  masu: VerbForm;
  /** The form its rule starts from (`form.from`), or the ます form. */
  base: VerbForm;
  lessonHref: string;
  example: GrammarExample;
  patterns: PatternLink[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** One form, closed to one line: opened, what it is for, how to make it, the patterns that use it. */
function FormCard({
  form,
  masu,
  base,
  lessonHref,
  example,
  patterns,
  open,
  onOpenChange
}: FormCardProps) {
  const { t } = useTranslation();
  const isBase = form.id === masu.id;

  return (
    <Box id={form.id} sx={GUIDE_ANCHOR_SX}>
      <CollapsibleSection
        headingComponent="h3"
        open={open}
        onOpenChange={onOpenChange}
        title={
          <Box
            component="span"
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              columnGap: 2
            }}
          >
            <span>
              <RubyProse text={form.name} />
            </span>
            <Box
              component="span"
              sx={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: 1,
                fontWeight: 400
              }}
            >
              <JaForm text={masu.forms.group1} />
              {!isBase && (
                <>
                  <span aria-hidden>→</span>
                  <ChangedForm form={form.forms.group1} base={masu.forms.group1} />
                </>
              )}
            </Box>
          </Box>
        }
      >
        <Stack spacing={2}>
          <Box>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                columnGap: 1.5,
                mb: 0.5
              }}
            >
              <Typography component="span" variant="body1" lang="ja" sx={SECONDARY_SX}>
                {renderRubyText(form.ja)}
              </Typography>
              <Box sx={{ ml: 'auto' }}>
                <LessonLink href={lessonHref} lesson={form.lesson} />
              </Box>
            </Box>
            <Typography variant="body1">
              <RubyProse text={form.use} />
            </Typography>
          </Box>

          <GrammarExampleSentence example={example} />

          <Box>
            <Subheading>{t('guides.verbForms.howToMake')}</Subheading>
            <Stack spacing={1}>
              {form.formulas?.all && (
                <Typography variant="body1">
                  <RubyProse text={form.formulas.all} />
                </Typography>
              )}
              {form.practice && <PracticeFormRules form={form} masu={masu} mode={form.practice} />}
              {!form.practice && !isBase && (
                <GroupRows form={form} masu={base} formulas={form.formulas ?? {}} />
              )}
            </Stack>
          </Box>

          {form.notes && (
            <Box>
              <Subheading>{t('guides.verbForms.notes')}</Subheading>
              <TextList items={form.notes} />
            </Box>
          )}

          {patterns.length > 0 && <PatternList patterns={patterns} />}
        </Stack>
      </CollapsibleSection>
    </Box>
  );
}

/**
 * The guide to the verb forms: the chart of all forms first, then how they are made. The sample
 * verbs show their furigana once, in the sentence that names them above the chart, and nowhere
 * after that, the column headings included (per the user's choice); the other words keep theirs.
 */
export function VerbFormsGuideView({
  guide: written,
  lessonHrefs,
  examples,
  patternLinks,
  plainTable,
  plainHref
}: VerbFormsGuideViewProps) {
  const { t } = useTranslation();
  const [openForms, setOpenForms] = useState<VerbFormId[]>([]);
  const sampleRuby = useMemo(
    () => rubySegmentsIn(written.chart.samples.map((sample) => sample.ja)),
    [written]
  );
  const guide = useMemo(
    () => withTiedWaveDash(withoutRuby(written, sampleRuby)),
    [written, sampleRuby]
  );
  const patterns = useMemo(
    () => withTiedWaveDash(withoutRuby(patternLinks, sampleRuby)),
    [patternLinks, sampleRuby]
  );
  const [masu] = guide.forms;
  const sections = useMemo(
    () => [
      {
        id: 'chart',
        label: guide.chart.title
      },
      {
        id: 'groups',
        label: guide.groups.title
      },
      {
        id: 'rows',
        label: guide.rows.title
      },
      {
        id: 'forms',
        label: guide.details.title
      },
      {
        id: 'plain',
        label: guide.plain.title
      }
    ],
    [guide]
  );
  const setFormOpen = (id: VerbFormId, open: boolean) =>
    setOpenForms((previous) =>
      open
        ? [...previous.filter((item) => item !== id), id]
        : previous.filter((item) => item !== id)
    );

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const form = guide.forms.find((item) => item.id === id);

    if (!form) return;
    // Open after hydration so server and client render the same closed cards first.
    const frame = requestAnimationFrame(() => {
      setOpenForms((previous) => (previous.includes(form.id) ? previous : [...previous, form.id]));
      document.getElementById(form.id)?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [guide]);

  return (
    <GuidePage title={t('guides.verbForms.title')} lead={guide.lead} sections={sections}>
      <GuideSection id="chart" title={guide.chart.title} intro={written.chart.intro}>
        <Typography variant="body1" sx={[SECONDARY_SX, { mb: 1 }]}>
          {guide.chart.legend}
        </Typography>
        <HintText sx={{ mb: 1 }}>{t('guides.verbForms.chartHint')}</HintText>
        <FormsChart
          guide={guide}
          lessonHrefs={lessonHrefs}
          onOpenForm={(id) => setFormOpen(id, true)}
        />
        <Box sx={{ mt: 2 }}>
          <TextList items={guide.chart.notes} />
        </Box>
        <Box sx={{ mt: 2 }}>
          <KuruForms guide={guide} />
        </Box>
      </GuideSection>

      <GuideSection id="groups" title={guide.groups.title} intro={guide.groups.intro}>
        <VerbGroupsIdentify />
      </GuideSection>

      <GuideSection id="rows" title={guide.rows.title} intro={guide.rows.intro}>
        <SoundColumn guide={guide} />
        <Box sx={{ mt: 2 }}>
          <TextList items={guide.rows.notes} />
        </Box>
      </GuideSection>

      <GuideSection id="forms" title={guide.details.title}>
        <Stack spacing={1.5}>
          {guide.forms.map((form) => (
            <FormCard
              key={form.id}
              form={form}
              masu={masu}
              base={guide.forms.find((item) => item.id === form.from) ?? masu}
              lessonHref={lessonHrefs[form.id]}
              example={examples[form.id]}
              patterns={patterns[form.id] ?? []}
              open={openForms.includes(form.id)}
              onOpenChange={(open) => setFormOpen(form.id, open)}
            />
          ))}
        </Stack>
      </GuideSection>

      <GuideSection id="plain" title={guide.plain.title} intro={guide.plain.intro}>
        <GrammarFormTables tables={[plainTable]} />
        <Typography variant="body1" sx={{ mt: 2 }}>
          <Link component={AppLink} to={plainHref} color="primary" underline="hover">
            {guide.plain.more} ({t('course.lessonLabel', { number: guide.plain.lesson })}) →
          </Link>
        </Typography>
      </GuideSection>
    </GuidePage>
  );
}
