'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import { Box, Collapse, Paper, Stack, Typography } from '@mui/material';
import { CollapsibleSection } from '@/components/collapsible-section';
import { Heading } from '@/components/heading';
import { RubyProse } from '@/components/ruby-prose';
import { inLocale } from '@/i18n/bilingual.ts';
import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { subtleSurfaceSx } from '@/theme/surfaces.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { renderRubyText } from '@/utils/japanese-text.tsx';
import {
  GROUP1_TE_EXCEPTION,
  GROUP2_EXAMPLES,
  GROUP2_EXCEPTIONS,
  GROUP2_EXCEPTIONS_NOTE,
  GROUP3_EXAMPLES,
  GROUP3_IDENTIFY_MAIN,
  GROUP3_RULES,
  GROUP3_SHIMASU_GROUP1,
  GROUP3_SHIMASU_LEAD,
  GROUP3_SHIMASU_NOTE,
  LISTS_SHIMASU_GROUP1,
  verbListSentence,
  type GuideVerb
} from './guide-texts.ts';
import { soundShifts } from './sound-rows.ts';
import type { VerbMode } from './verbs.ts';

/** Group 1 て-form endings: [ending before ます, replacement, example]. */
const GROUP1_TE_ROWS: [string, string, string][] = [
  ['〜います・〜ちます・〜ります', '〜って', 'かいます → かって'],
  ['〜みます・〜びます・〜にます', '〜んで', 'のみます → のんで'],
  ['〜きます', '〜いて', 'かきます → かいて'],
  ['〜ぎます', '〜いで', 'およぎます → およいで'],
  ['〜します', '〜して', 'はなします → はなして']
];

/** Group 1 ない-form sound shift: い-row sound before ます → あ-row sound. */
const GROUP1_NAI_SHIFTS = soundShifts('あ');

/** Group 1 dictionary-form sound shift: い-row sound before ます → う-row sound. */
const GROUP1_DICTIONARY_SHIFTS = soundShifts('う');

type GuideMode = Exclude<VerbMode, 'te'>;

const GROUP1_EXAMPLES: Record<GuideMode, string[]> = {
  nai: [
    'かきます → かか + ない → かかない',
    'のみます → のま + ない → のまない',
    'あいます → あわ + ない → あわない'
  ],
  dictionary: ['かきます → かく', 'のみます → のむ', 'あいます → あう', 'まちます → まつ']
};

/** Capitalized mode used in i18n keys (guideGroup2TeRule, guideGroup2DictionaryRule, ...). */
const KEY_SUFFIX: Record<VerbMode, string> = {
  te: 'Te',
  nai: 'Nai',
  dictionary: 'Dictionary'
};

const rowSx = {
  px: 1.25,
  py: 0.75,
  borderRadius: 1.5,
  bgcolor: 'action.hover'
} as const;

type GuideTextProps = {
  /** May hold ruby markup. */
  text: string;
};

function JaLine({ text }: GuideTextProps) {
  return (
    <Typography lang="ja" variant="body2" sx={{ fontWeight: 600 }}>
      {renderRubyText(text, { keepSpaces: true })}
    </Typography>
  );
}

function Note({ text }: GuideTextProps) {
  return (
    <Typography variant="body2" color="text.secondary">
      <RubyProse text={text} />
    </Typography>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <Typography
      variant="caption"
      sx={{
        fontWeight: 700,
        color: 'text.secondary'
      }}
      component="p"
    >
      {children}
    </Typography>
  );
}

type GroupSectionProps = {
  title: string;
  /** How to spot a verb of the group. */
  identify: string;
  children: ReactNode;
};

function GroupSection({ title, identify, children }: GroupSectionProps) {
  const { t } = useTranslation();
  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      <Label>{t('verbPractice.guideIdentifyLabel')}</Label>
      <Note text={identify} />
      <Label>{t('verbPractice.guideChangeLabel')}</Label>
      {children}
    </Stack>
  );
}

/**
 * How to tell the three groups apart, in pieces: the rule of each group, then the verbs that
 * break it. The guide of a practice page reads them as one paragraph a group, the guides page as
 * a table and two lists, so the words are written once.
 */
function useVerbGroups() {
  const { t } = useTranslation();
  const locale = usePageLocale();

  return {
    group1: {
      title: t('verbPractice.guideGroup1Title'),
      main: t('verbPractice.guideGroup1Identify')
    },
    group2: {
      title: t('verbPractice.guideGroup2Title'),
      main: t('verbPractice.guideGroup2Identify'),
      lead: t('verbPractice.guideGroup2ExceptionsLead'),
      verbs: inLocale(GROUP2_EXCEPTIONS, locale),
      note: GROUP2_EXCEPTIONS_NOTE[locale]
    },
    group3: {
      title: t('verbPractice.guideGroup3Title'),
      shortTitle: t('verbPractice.guideGroup3Short'),
      main: GROUP3_IDENTIFY_MAIN[locale],
      lead: GROUP3_SHIMASU_LEAD[locale],
      verbs: inLocale(GROUP3_SHIMASU_GROUP1, locale),
      note: GROUP3_SHIMASU_NOTE[locale]
    }
  };
}

type VerbListProps = {
  verbs: GuideVerb[];
};

/** The verbs of an exception list, one a cell, each with what it means when the list says so. */
function VerbList({ verbs }: VerbListProps) {
  return (
    <Box
      component="ul"
      sx={{
        m: 0,
        p: 0,
        listStyle: 'none',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: 1
      }}
    >
      {verbs.map((verb) => (
        <Box component="li" key={`${verb.ja}-${verb.meaning ?? ''}`} sx={rowSx}>
          <Typography component="span" lang="ja" variant="body2" sx={{ fontWeight: 600 }}>
            {renderRubyText(verb.ja)}
          </Typography>
          {verb.meaning && (
            <Typography
              component="span"
              variant="body2"
              sx={{
                display: 'block',
                color: 'text.secondary'
              }}
            >
              {verb.meaning}
            </Typography>
          )}
        </Box>
      ))}
    </Box>
  );
}

const IDENTIFY_CELL_SX = {
  py: 1,
  textAlign: 'left',
  verticalAlign: 'baseline',
  fontWeight: 400
} as const;

/**
 * How to tell the three verb groups apart, for the guides page: one line a group, then the two
 * lists of verbs to memorize, closed until asked for.
 */
export function VerbGroupsIdentify() {
  const { group1, group2, group3 } = useVerbGroups();
  const rows = [
    {
      title: group1.title,
      text: group1.main
    },
    {
      title: group2.title,
      text: group2.main
    },
    {
      title: group3.shortTitle,
      text: group3.main
    }
  ];

  return (
    <Stack spacing={2}>
      <Box
        component="table"
        sx={{
          width: '100%',
          borderCollapse: 'collapse'
        }}
      >
        <Box component="tbody">
          {rows.map((row) => (
            <Box
              component="tr"
              key={row.title}
              sx={{
                borderBottom: 1,
                borderColor: 'divider'
              }}
            >
              <Box
                component="th"
                scope="row"
                sx={[
                  IDENTIFY_CELL_SX,
                  {
                    pr: 2,
                    whiteSpace: 'nowrap'
                  }
                ]}
              >
                <Typography component="span" variant="body2" sx={{ fontWeight: 600 }}>
                  {row.title}
                </Typography>
              </Box>
              <Box component="td" sx={IDENTIFY_CELL_SX}>
                <Typography component="span" variant="body2">
                  <RubyProse text={row.text} />
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      <CollapsibleSection title={<RubyProse text={group2.lead} />} headingComponent="h3">
        <Stack spacing={1.5}>
          <VerbList verbs={group2.verbs} />
          <Note text={group2.note} />
        </Stack>
      </CollapsibleSection>
      <CollapsibleSection title={<RubyProse text={group3.lead} />} headingComponent="h3">
        <Stack spacing={1.5}>
          <VerbList verbs={group3.verbs} />
          <Note text={group3.note} />
        </Stack>
      </CollapsibleSection>
    </Stack>
  );
}

/** URL hash that opens the guide, so lessons can link straight to it. */
export const VERB_GUIDE_HASH = 'guide';

type VerbGroup1RulesProps = {
  mode: VerbMode;
  /** Also show the worked examples (default). The guides page has its own, on its sample verb. */
  examples?: boolean;
};

/** How a Group 1 verb makes the form: the rule, its chart of sounds and the exceptions. */
export function VerbGroup1Rules({ mode, examples = true }: VerbGroup1RulesProps) {
  const { t } = useTranslation();
  const locale = usePageLocale();
  const suffix = KEY_SUFFIX[mode];

  if (mode === 'te') {
    return (
      <Stack spacing={0.75}>
        <Note text={t('verbPractice.guideGroup1TeRule')} />
        {GROUP1_TE_ROWS.map(([ending, result, example]) => (
          <Box
            key={ending}
            sx={{
              ...rowSx,
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr auto',
                sm: '1.3fr auto 1.2fr'
              },
              alignItems: 'center',
              gap: {
                xs: 0.5,
                sm: 1.5
              }
            }}
          >
            <JaLine text={ending} />
            <Typography
              lang="ja"
              variant="body2"
              sx={{
                fontWeight: 700,
                color: 'primary.main'
              }}
            >
              → {result}
            </Typography>
            <Typography
              lang="ja"
              variant="body2"
              sx={{
                color: 'text.secondary',
                gridColumn: {
                  xs: '1 / -1',
                  sm: 'auto'
                }
              }}
            >
              {example}
            </Typography>
          </Box>
        ))}
        <Note text={GROUP1_TE_EXCEPTION[locale]} />
      </Stack>
    );
  }

  return (
    <Stack spacing={0.75}>
      <Note text={t(`verbPractice.guideGroup1${suffix}Rule`)} />
      <Box
        sx={{
          ...rowSx,
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: 2,
          rowGap: 0.5
        }}
      >
        {(mode === 'nai' ? GROUP1_NAI_SHIFTS : GROUP1_DICTIONARY_SHIFTS).map(([from, to]) => (
          <Typography
            key={from}
            lang="ja"
            variant="body2"
            sx={{
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}
          >
            {from} →{' '}
            <Box
              component="span"
              sx={{
                color: 'primary.main',
                fontWeight: 700
              }}
            >
              {to}
            </Box>
          </Typography>
        ))}
      </Box>
      {examples && (
        <Box sx={rowSx}>
          {GROUP1_EXAMPLES[mode].map((line) => (
            <JaLine key={line} text={line} />
          ))}
        </Box>
      )}
      {mode === 'nai' && (
        <>
          <Note text={t('verbPractice.guideGroup1NaiNote')} />
          <Note text={t('verbPractice.guideGroup1NaiException')} />
        </>
      )}
      {mode === 'dictionary' && <Note text={t('verbPractice.guideGroup1DictionaryException')} />}
    </Stack>
  );
}

/** How a Group 2 and a Group 3 verb make the form, one line each. */
export function useVerbGroupRuleTexts(mode: VerbMode) {
  const { t } = useTranslation();
  const locale = usePageLocale();

  return {
    group2: t(`verbPractice.guideGroup2${KEY_SUFFIX[mode]}Rule`),
    group3: GROUP3_RULES[mode][locale]
  };
}

type VerbGuideRulesProps = {
  mode: VerbMode;
};

/** How to make a form from the ます form, group by group, for the guide of a practice page. */
function VerbGuideRules({ mode }: VerbGuideRulesProps) {
  const { group1, group2, group3 } = useVerbGroups();
  const rules = useVerbGroupRuleTexts(mode);
  const group3Identify = LISTS_SHIMASU_GROUP1[mode]
    ? `${group3.main} ${verbListSentence(group3.lead, group3.verbs)} ${group3.note}`
    : group3.main;

  return (
    <Stack spacing={2.5}>
      <GroupSection title={group1.title} identify={group1.main}>
        <VerbGroup1Rules mode={mode} />
      </GroupSection>

      <GroupSection
        title={group2.title}
        identify={`${group2.main} ${verbListSentence(group2.lead, group2.verbs)} ${group2.note}`}
      >
        <Note text={rules.group2} />
        <Box sx={rowSx}>
          {GROUP2_EXAMPLES[mode].map((line) => (
            <JaLine key={line} text={line} />
          ))}
        </Box>
      </GroupSection>

      <GroupSection title={group3.title} identify={group3Identify}>
        <Note text={rules.group3} />
        <Box sx={rowSx}>
          {GROUP3_EXAMPLES[mode].map((line) => (
            <JaLine key={line} text={line} />
          ))}
        </Box>
      </GroupSection>
    </Stack>
  );
}

type VerbGuideProps = {
  mode: VerbMode;
};

/** Collapsible "how to conjugate" guide shown above the verb quiz. */
export function VerbGuide({ mode }: VerbGuideProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.location.hash !== `#${VERB_GUIDE_HASH}`) return;
    // Open after hydration so server and client render the same closed state first.
    const frame = requestAnimationFrame(() => {
      setOpen(true);
      rootRef.current?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const suffix = KEY_SUFFIX[mode];

  return (
    <Paper
      ref={rootRef}
      id={VERB_GUIDE_HASH}
      elevation={0}
      sx={[
        subtleSurfaceSx,
        {
          p: {
            xs: 2,
            md: 2.5
          },
          scrollMarginTop: 80
        }
      ]}
    >
      <Box
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-controls="verb-guide-content"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setOpen((value) => !value);
          }
        }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          cursor: 'pointer'
        }}
      >
        <Heading scale="collapse" component="h2">
          {t(`verbPractice.guide${suffix}Title`)}
        </Heading>
        <ExpandMoreOutlinedIcon
          sx={{
            color: 'text.secondary',
            transition: 'transform 0.2s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)'
          }}
        />
      </Box>
      <Collapse in={open}>
        <Box id="verb-guide-content" sx={{ mt: 2 }}>
          <VerbGuideRules mode={mode} />
        </Box>
      </Collapse>
    </Paper>
  );
}
