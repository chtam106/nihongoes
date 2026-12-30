import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import type { ListeningKind } from '@/types/listening.ts';

type ListeningKindTagProps = {
  kind: ListeningKind;
  /** The course lesson after which the exercise can be followed, on the right of the same line. */
  afterLesson?: number;
};

/**
 * The last line of an exercise card: what kind of listening it is, as small sakura text with no
 * fill or border, the same for every kind (per the user's choice), and right beside it the course
 * lesson it comes after (`Sau bài 16`, per the user's choice, 29/12/2026), so a learner knows which
 * exercises are within reach. The JLPT types keep their official name. The card is a flex column, so
 * the lines of one row line up at the foot.
 */
export function ListeningKindTag({ kind, afterLesson }: ListeningKindTagProps) {
  const t = useTranslations('listening');

  return (
    <Box
      component="span"
      sx={{
        mt: 'auto',
        pt: 1,
        display: 'flex',
        gap: 1.5,
        fontSize: '0.75rem',
        fontWeight: 500,
        lineHeight: 1.5,
        whiteSpace: 'nowrap'
      }}
    >
      <Box component="span" sx={{ color: 'primary.main' }}>
        <RubyProse text={t(`kinds.${kind}`)} />
      </Box>
      {afterLesson !== undefined && (
        <Box component="span" sx={{ color: 'text.secondary' }}>
          {t('afterLesson', { lesson: afterLesson })}
        </Box>
      )}
    </Box>
  );
}
