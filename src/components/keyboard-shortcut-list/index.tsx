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
 * Keyboard shortcuts as equal-width key caps, with each shortcut on its own line.
 */
export function KeyboardShortcutList({ shortcuts }: KeyboardShortcutListProps) {
  return (
    <Box
      component="dl"
      sx={{
        m: 0,
        display: 'flex',
        flexDirection: 'column',
        rowGap: 0.75
      }}
    >
      {shortcuts.map((shortcut) => (
        // A div may group a dt with its dd inside a dl.
        <Box
          key={shortcut.keys}
          sx={{
            display: 'grid',
            gridTemplateColumns: '72px minmax(0, 1fr)',
            alignItems: 'center',
            columnGap: 1
          }}
        >
          <Box
            component="dt"
            sx={{
              m: 0,
              display: 'flex'
            }}
          >
            <Box
              component="kbd"
              sx={{
                width: '100%',
                height: 32,
                px: 0.75,
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 1,
                border: 1,
                borderColor: 'divider',
                borderBottomWidth: 2,
                bgcolor: 'grey.50',
                fontFamily: 'inherit',
                fontSize: '1rem',
                fontWeight: 600,
                lineHeight: 1,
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
            sx={{
              m: 0,
              whiteSpace: 'nowrap'
            }}
          >
            {shortcut.label}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
