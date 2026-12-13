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
 * Keyboard shortcuts as key caps, each with what it does, flowing side by side and
 * wrapping to the next line when the row is full, so the list stays a few lines short.
 */
export function KeyboardShortcutList({ shortcuts }: KeyboardShortcutListProps) {
  return (
    <Box component="dl" sx={{ m: 0, display: 'flex', flexWrap: 'wrap', columnGap: 2, rowGap: 1 }}>
      {shortcuts.map((shortcut) => (
        // A div may group a dt with its dd inside a dl.
        <Box key={shortcut.keys} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Box component="dt" sx={{ m: 0, display: 'flex' }}>
            <Box
              component="kbd"
              sx={{
                minWidth: 28,
                px: 0.75,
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
          <Typography
            component="dd"
            variant="body1"
            color="text.secondary"
            sx={{ m: 0, whiteSpace: 'nowrap' }}
          >
            {shortcut.label}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
