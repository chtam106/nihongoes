'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import CheckOutlined from '@mui/icons-material/CheckOutlined';
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined';
import { IconButton } from '@mui/material';
import { useTranslation } from '@/i18n/use-translation.ts';
import { copyToClipboard } from '@/utils/clipboard.ts';

const COPIED_MS = 800;

type CopyButtonProps = {
  text: string;
  size?: 'small' | 'medium';
};

/** Copies `text` to the clipboard; the icon turns into a check for a moment. */
export function CopyButton({ text, size = 'small' }: CopyButtonProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    copyToClipboard(text);
    setCopied(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopied(false);
    }, COPIED_MS);
  };

  return (
    <IconButton
      className="no-print"
      onClick={handleClick}
      size={size}
      aria-label={copied ? t('common.copied') : t('common.copy')}
    >
      {copied && <CheckOutlined fontSize="inherit" />}
      {!copied && <ContentCopyOutlined fontSize="inherit" />}
    </IconButton>
  );
}
