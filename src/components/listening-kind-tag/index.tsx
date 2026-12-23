import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import type { ListeningKind } from '@/types/listening.ts';

type ListeningKindTagProps = {
  kind: ListeningKind;
};

/**
 * What kind of listening an exercise is, on the last line of its card: small sakura text with no
 * fill or border, the same for every kind (per the user's choice). The JLPT types keep their
 * official name. The card is a flex column, so the tags of one row line up at the foot.
 */
export function ListeningKindTag({ kind }: ListeningKindTagProps) {
  const t = useTranslations('listening');

  return (
    <Box
      component="span"
      sx={{
        mt: 'auto',
        pt: 1,
        fontSize: '0.75rem',
        fontWeight: 500,
        lineHeight: 1.5,
        whiteSpace: 'nowrap',
        color: 'primary.main'
      }}
    >
      {t(`kinds.${kind}`)}
    </Box>
  );
}
