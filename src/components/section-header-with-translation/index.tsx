import type { ReactNode } from 'react';
import SubtitlesOffOutlined from '@mui/icons-material/SubtitlesOffOutlined';
import SubtitlesOutlined from '@mui/icons-material/SubtitlesOutlined';
import { Box, IconButton, Tooltip } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import { hideOnPrintSx } from '@/theme/print.ts';

type SectionHeaderWithTranslationToggleProps = {
  title: ReactNode;
  showTranslation: boolean;
  /** Shows the translation toggle; left out while the translation setting is off. */
  onToggle?: () => void;
  /** More icon buttons before the toggle (the dialogue read-all button). */
  action?: ReactNode;
};

/**
 * Title on the left and icon buttons on the right: the given action, then the show/hide
 * translation toggle (an icon, not a text link, per the user's choice).
 */
export function SectionHeaderWithTranslationToggle({
  title,
  showTranslation,
  onToggle,
  action
}: SectionHeaderWithTranslationToggleProps) {
  const { t } = useTranslation();
  const toggleLabel = showTranslation ? t('course.hideTranslation') : t('course.showTranslation');

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        columnGap: { xs: 1, sm: 2 },
        mb: 1.5
      }}
    >
      <Box sx={{ flex: '0 1 auto', minWidth: 0 }}>{title}</Box>
      <Box sx={[hideOnPrintSx, { display: 'flex', alignItems: 'center', gap: 0.5, my: -1 }]}>
        {action}
        {onToggle && (
          <Tooltip title={toggleLabel}>
            <IconButton
              aria-label={toggleLabel}
              aria-pressed={showTranslation}
              onClick={onToggle}
              sx={{ color: showTranslation ? 'secondary.main' : 'text.secondary' }}
            >
              {showTranslation && <SubtitlesOutlined />}
              {!showTranslation && <SubtitlesOffOutlined />}
            </IconButton>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}
