import type { ReactNode } from 'react';
import SubtitlesOffOutlined from '@mui/icons-material/SubtitlesOffOutlined';
import SubtitlesOutlined from '@mui/icons-material/SubtitlesOutlined';
import { Box, IconButton, Tooltip } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import { hideOnPrintSx } from '@/theme/print.ts';

type TranslationToggleActionsProps = {
  showTranslation: boolean;
  /** Shows the translation toggle; left out while the translation setting is off. */
  onToggle?: () => void;
  /** More icon buttons before the toggle (the dialogue read-all button). */
  action?: ReactNode;
  /** One column at the right of a block, centered on its height. */
  vertical?: boolean;
};

/** The given action, then the show/hide translation toggle (an icon, per the user's choice). */
export function TranslationToggleActions({
  showTranslation,
  onToggle,
  action,
  vertical = false
}: TranslationToggleActionsProps) {
  const { t } = useTranslation();
  const toggleLabel = showTranslation ? t('course.hideTranslation') : t('course.showTranslation');

  return (
    <Box
      sx={[
        hideOnPrintSx,
        {
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          my: -1
        },
        vertical && {
          flexDirection: 'column',
          gap: 0,
          my: -1,
          mr: -1
        }
      ]}
    >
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
  );
}

type SectionHeaderWithTranslationToggleProps = TranslationToggleActionsProps & {
  title: ReactNode;
};

/** Title on the left and the icon buttons on the right. */
export function SectionHeaderWithTranslationToggle({
  title,
  ...actions
}: SectionHeaderWithTranslationToggleProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        columnGap: {
          xs: 1,
          sm: 2
        },
        mb: 1.5
      }}
    >
      <Box
        sx={{
          flex: '0 1 auto',
          minWidth: 0
        }}
      >
        {title}
      </Box>
      <TranslationToggleActions {...actions} />
    </Box>
  );
}
