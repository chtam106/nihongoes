'use client';

import { useEffect, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import { STORAGE_FAILED_EVENT } from '@/utils/use-persistent-state.ts';

/**
 * Says so when the browser refuses to save (its storage is full or blocked). It stays until closed:
 * a new collection or a review grade is otherwise lost while the page looks as if it were saved.
 */
export function StorageWarning() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);

    window.addEventListener(STORAGE_FAILED_EVENT, show);
    return () => window.removeEventListener(STORAGE_FAILED_EVENT, show);
  }, []);

  return (
    <Snackbar
      className="no-print"
      open={open}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'center'
      }}
    >
      <Alert severity="error" closeText={t('common.close')} onClose={() => setOpen(false)}>
        {t('common.storageFailed')}
      </Alert>
    </Snackbar>
  );
}
