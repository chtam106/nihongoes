'use client';

import { useState, type ReactNode } from 'react';
import { Box, Link, Typography } from '@mui/material';
import { FuriganaText } from '@/components/furigana-text';
import { HintText } from '@/components/hint-text';
import { DetailsDialog, DetailsTrigger } from '@/components/kanji-gloss';
import { useTranslation } from '@/i18n/use-translation.ts';
import { rubyTextParts, type RubyText } from '@/utils/ruby-text.ts';
import { scrollToHashTarget } from '@/utils/scroll-to-hash.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';

/** Textbook handwriting-style fonts where the device has one, else the site's font. */
const TEXTBOOK_FONT =
  '"UD Digi Kyokasho N-R", "UD Digi Kyokasho NK-R", "YuKyokasho", "Klee", "Noto Sans JP Variable", "Noto Sans JP", sans-serif';

type SheetProps = {
  /** Target of the section menu and of links to this part. */
  id: string;
  children: ReactNode;
};

/** One part of the unit, straight on the page: no card around it (per the user's choice). */
export function Sheet({ id, children }: SheetProps) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        scrollMarginTop: {
          xs: 72,
          md: 88
        },
        '& [lang="ja"]': { fontFamily: TEXTBOOK_FONT }
      }}
    >
      {children}
    </Box>
  );
}

type SheetLinkProps = {
  /** The `id` of a `Sheet`. */
  to: string;
  children: ReactNode;
};

/** A link inside a note to another part of the unit; Back returns to where the learner was. */
export function SheetLink({ to, children }: SheetLinkProps) {
  return (
    <Link
      href={`#${to}`}
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          return;
        }

        // No `#` in the address: Back to an entry with one goes to that part, not to where the
        // learner had scrolled since, so a second link lost their place in the exercise.
        event.preventDefault();
        window.history.pushState(null, '', window.location.pathname + window.location.search);
        scrollToHashTarget(`#${to}`);
      }}
      sx={{ whiteSpace: 'nowrap' }}
    >
      {children}
    </Link>
  );
}

type SheetKanjiBoxProps = {
  kanji: string;
};

/** The framed row with every kanji of the unit, at the top of its first page. */
export function SheetKanjiBox({ kanji }: SheetKanjiBoxProps) {
  // On a phone a long row breaks into even lines of seven, not twelve kanji and two left over.
  const even = [...kanji].length > 10;

  return (
    <Box
      lang="ja"
      sx={{
        border: 1,
        borderColor: 'text.primary',
        display: {
          xs: even ? 'grid' : 'flex',
          sm: 'flex'
        },
        gridTemplateColumns: 'repeat(7, 1fr)',
        justifyItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'center',
        columnGap: {
          xs: 0.5,
          sm: 2
        },
        px: 1,
        py: 0.75,
        fontSize: {
          xs: '1.375rem',
          sm: '1.875rem'
        },
        lineHeight: 1.4
      }}
    >
      {[...kanji].map((char) => (
        <span key={char}>{char}</span>
      ))}
    </Box>
  );
}

type HeaderKanji = {
  char: string;
  /**
   * Vietnamese page only. An English page, or a page with the Hán-Việt setting off, shows the
   * meanings in its place, with nothing to open.
   */
  hanViet?: string;
  meanings: readonly string[];
};

type HeaderKanjiDetailsProps = {
  kanji: HeaderKanji;
};

/** What the tooltip and the modal of a Hán-Việt name show. */
function HeaderKanjiDetails({ kanji }: HeaderKanjiDetailsProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}
    >
      <Box
        lang="ja"
        sx={{
          fontSize: '2.5rem',
          lineHeight: 1.1
        }}
      >
        {kanji.char}
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 600 }}>{kanji.hanViet}</Typography>
        <Typography>{kanji.meanings.join(', ')}</Typography>
      </Box>
    </Box>
  );
}

/** `yen (Japanese money)` -> `yen`: under a kanji there is room for the meaning only. */
const withoutNote = (meaning: string) => meaning.replace(/ \([^)]*\)/g, '');

type HeaderKanjiCellProps = {
  number?: number;
  char: string;
  /** Under the kanji: its Hán-Việt, or its meanings while that is not shown. */
  name: string;
};

function HeaderKanjiCell({ number, char, name }: HeaderKanjiCellProps) {
  return (
    <>
      {number !== undefined && (
        <Box
          component="span"
          aria-hidden
          sx={{
            display: 'block',
            fontSize: '0.75rem',
            lineHeight: 1.1,
            color: 'text.secondary'
          }}
        >
          {number}
        </Box>
      )}
      <Box
        component="span"
        lang="ja"
        sx={{
          display: 'block',
          fontSize: '1.75rem',
          lineHeight: 1.3
        }}
      >
        {char}
      </Box>
      <Box
        component="span"
        sx={{
          display: 'block',
          fontWeight: 600
        }}
      >
        {name}
      </Box>
    </>
  );
}

type SheetHeaderProps = {
  /** Kept apart from the label by a gap: the `1` of `1 漢字博士`. */
  labelPrefix?: string;
  /** Black label on the left: `1-A`, `漢字博士`. */
  label: RubyText;
  /** Vietnamese name of the page, for a page with no kanji row. */
  title?: string;
  kanji?: readonly HeaderKanji[];
  /** Number of the first kanji in the series; left out, no kanji is numbered (a unit about numbers). */
  firstNumber?: number;
};

/**
 * The header band of a page: black label, then each kanji taught with its meanings, or (a setting)
 * its Hán-Việt name, which opens them.
 * With a title, the heading is the label and the title: `漢字博士` alone says nothing to a machine.
 */
export function SheetHeader({
  labelPrefix,
  label,
  title,
  kanji = [],
  firstNumber
}: SheetHeaderProps) {
  const { t } = useTranslation();
  const [{ showHanViet }] = useUserPreferences();
  const [open, setOpen] = useState<HeaderKanji | null>(null);
  // The meaning opens from the Hán-Việt name; without that name it is already on the page.
  const hasDetails = showHanViet && kanji.some((item) => item.hanViet);
  // `TRƯỜNG, TRƯỞNG` needs more room than a fourth of a phone.
  const longName = kanji.some((item) => (item.hanViet?.length ?? 0) > 9);

  return (
    <Box sx={{ mb: 3 }}>
      <Box
        component={title ? 'h2' : 'div'}
        sx={{
          m: 0,
          fontSize: 'inherit',
          fontWeight: 'inherit',
          display: 'flex',
          border: 2,
          borderColor: 'grey.800'
        }}
      >
        <Typography
          component={title ? 'span' : 'h2'}
          lang="ja"
          sx={{
            bgcolor: 'grey.800',
            color: 'common.white',
            display: 'flex',
            alignItems: 'center',
            px: {
              xs: 1.5,
              sm: 2
            },
            py: 1,
            fontSize: '1.375rem',
            fontWeight: 700,
            lineHeight: 1.3,
            whiteSpace: 'nowrap',
            '& ruby rt': { color: 'inherit !important' }
          }}
        >
          <span>
            {labelPrefix && (
              <Box component="span" sx={{ mr: '0.4em' }}>
                {labelPrefix}
              </Box>
            )}
            <FuriganaText {...rubyTextParts(label)} />
          </span>
        </Typography>{' '}
        <Box
          component={title ? 'span' : 'div'}
          sx={{
            flex: 1,
            minWidth: 0,
            display: 'grid',
            gridTemplateColumns: title
              ? '1fr'
              : {
                  // A phone fits four Hán-Việt names in a row, but only three meanings.
                  // Four kanji make two even rows, not three and a lone one.
                  xs:
                    kanji.length === 4
                      ? 'repeat(2, 1fr)'
                      : `repeat(${hasDetails && !longName && kanji.length > 5 ? 4 : 3}, 1fr)`,
                  sm: `repeat(${Math.min(kanji.length, 7)}, 1fr)`
                },
            alignItems: title ? 'center' : 'start',
            textAlign: 'center',
            columnGap: {
              xs: 0.5,
              sm: 1.5
            },
            rowGap: 1.5,
            px: 0.5,
            py: 1
          }}
        >
          {title && (
            <Typography component="span" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
          )}
          {kanji.map((item, index) => {
            const number = firstNumber === undefined ? undefined : firstNumber + index;

            if (!showHanViet || !item.hanViet) {
              return (
                <Box key={item.char} sx={{ minWidth: 0 }}>
                  <HeaderKanjiCell
                    number={number}
                    char={item.char}
                    name={item.meanings.map(withoutNote).join(', ')}
                  />
                </Box>
              );
            }

            return (
              <DetailsTrigger
                key={item.char}
                title={<HeaderKanjiDetails kanji={item} />}
                onOpen={() => setOpen(item)}
                sx={{
                  display: 'block',
                  minWidth: 0,
                  borderRadius: 1
                }}
              >
                <HeaderKanjiCell number={number} char={item.char} name={item.hanViet} />
              </DetailsTrigger>
            );
          })}
        </Box>
      </Box>
      {hasDetails && <HintText sx={{ mt: 1 }}>{t('kanjiN5.meaningHint')}</HintText>}
      <DetailsDialog open={open !== null} onClose={() => setOpen(null)} label={open?.hanViet}>
        {open && <HeaderKanjiDetails kanji={open} />}
      </DetailsDialog>
    </Box>
  );
}

/** A run of kana, kanji and full-width digits (３人兄弟) inside a Vietnamese or English sentence. */
const JAPANESE_RUN = /([\u3041-\u30ff\u3400-\u9fff々\uff10-\uff19]+)/;

type WholeJapaneseProps = {
  text: string;
};

/** A note with every Japanese word kept on one line: a reading cut in two (し / がつ) is hard to read. */
export function WholeJapanese({ text }: WholeJapaneseProps) {
  return text.split(JAPANESE_RUN).map((part, index) =>
    index % 2 === 1 ? (
      <Box key={index} component="span" lang="ja" sx={{ whiteSpace: 'nowrap' }}>
        {part}
      </Box>
    ) : (
      part.replace(/(Bài|Unit|phần|section) (?=\d)/g, '$1\u00a0')
    )
  );
}

type SheetNoteProps = {
  lines: readonly ReactNode[];
  /** No space below: for a note that ends a group. */
  flush?: boolean;
};

/** What a teacher would add to the page: a short explanation, straight on the sheet. */
export function SheetNote({ lines, flush = false }: SheetNoteProps) {
  return (
    <Box
      sx={{
        mt: 2,
        mb: flush ? 0 : 2
      }}
    >
      {lines.map((line, index) => (
        <Typography key={index} sx={{ '& + &': { mt: 1 } }}>
          {typeof line === 'string' ? <WholeJapanese text={line} /> : line}
        </Typography>
      ))}
    </Box>
  );
}

/** A piece of a hint: plain text, or a link to another part of the unit. */
export type HintPart<T = string> = {
  text: T;
  /** The `id` of a `Sheet`. */
  to?: string;
};

type HintLineProps = {
  parts: readonly HintPart[];
};

/** A note with links to other parts of the unit, as one line of a `SheetNote`. */
export function HintLine({ parts }: HintLineProps) {
  return parts.map(({ text, to }, index) =>
    to ? (
      <SheetLink key={index} to={to}>
        {text}
      </SheetLink>
    ) : (
      <WholeJapanese key={index} text={text} />
    )
  );
}

/** A one-line note that may link to other parts of the unit: "If you forget, go back to 2-A". */
export function SheetHint({ parts }: HintLineProps) {
  return <SheetNote lines={[<HintLine key="hint" parts={parts} />]} />;
}

type SheetSectionProps = {
  numeral: string;
  title: RubyText;
  /** What the Japanese heading means. */
  meaning: string;
  action?: ReactNode;
  children: ReactNode;
};

/** A numbered part of a page: `Ⅰ. 読み方`. */
export function SheetSection({ numeral, title, meaning, action, children }: SheetSectionProps) {
  return (
    <Box sx={{ '& + &': { mt: 4 } }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          columnGap: 1.5,
          mb: 1.5
        }}
      >
        <Box
          component="h3"
          sx={{
            m: 0,
            fontSize: 'inherit',
            fontWeight: 'inherit',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            columnGap: 1.5
          }}
        >
          <Typography
            component="span"
            lang="ja"
            sx={{
              fontSize: '1.125rem',
              fontWeight: 700,
              lineHeight: 1.8
            }}
          >
            {numeral}. <FuriganaText {...rubyTextParts(title)} />
          </Typography>{' '}
          <Typography component="span" color="text.secondary">
            {meaning}
          </Typography>
        </Box>
        {action && (
          <Box
            sx={{
              ml: 'auto',
              display: 'flex',
              gap: 2
            }}
          >
            {action}
          </Box>
        )}
      </Box>
      {children}
    </Box>
  );
}
