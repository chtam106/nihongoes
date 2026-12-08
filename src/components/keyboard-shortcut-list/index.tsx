import { Fragment } from 'react';
import { Box, Typography } from '@mui/material';

export type KeyboardShortcut = {
  /** The key as printed on the keyboard: `Space`, `1`, `→`. */
  keys: string;
  label: string;
};

type KeyboardShortcutListProps = {
  shortcuts: readonly KeyboardShortcut[];
};

/**
 * Keyboard shortcuts as key caps, each with what it does. The keys share one
 * grid column, so every cap is as wide as the widest one.
 */
export function KeyboardShortcutList({ shortcuts }: KeyboardShortcutListProps) {
  return (
    <Box
      component="dl"
      sx={{
        m: 0,
        display: 'grid',
        gridTemplateColumns: 'max-content minmax(0, 1fr)',
        columnGap: 1.5,
        rowGap: 1,
        alignItems: 'center'
      }}
    >
      {shortcuts.map((shortcut) => (
        <Fragment key={shortcut.keys}>
          <Box component="dt" sx={{ m: 0, display: 'flex' }}>
            <Box
              component="kbd"
              sx={{
                flex: 1,
                minWidth: 40,
                px: 1,
                py: 0.25,
                borderRadius: 1,
                border: 1,
                borderColor: 'divider',
                borderBottomWidth: 2,
                bgcolor: 'grey.50',
                fontFamily: 'inherit',
                fontSize: '1rem',
                fontWeight: 600,
                lineHeight: 1.5,
                textAlign: 'center',
                color: 'text.primary'
              }}
            >
              {shortcut.keys}
            </Box>
          </Box>
          <Typography component="dd" variant="body1" color="text.secondary" sx={{ m: 0 }}>
            {shortcut.label}
          </Typography>
        </Fragment>
      ))}
    </Box>
  );
}
