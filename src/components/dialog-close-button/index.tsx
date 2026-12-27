'use client';

import CloseOutlined from '@mui/icons-material/CloseOutlined';
import { IconButton } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';

type DialogCloseButtonProps = {
  onClick: () => void;
};

/** The close icon in a modal's top-right corner. Give the title `pr: 7` so it stays clear of it. */
export function DialogCloseButton({ onClick }: DialogCloseButtonProps) {
  const { t } = useTranslation();

  return (
    <IconButton
      aria-label={t('common.close')}
      onClick={onClick}
      sx={{
        position: 'absolute',
        top: 12,
        right: 12
      }}
    >
      <CloseOutlined />
    </IconButton>
  );
}
