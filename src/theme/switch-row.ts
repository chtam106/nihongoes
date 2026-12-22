/**
 * A settings row: the label on the left and a small `Switch` at the right edge
 * (`FormControlLabel` with `labelPlacement="start"`).
 */
export const SWITCH_LABEL_SX = {
  mx: 0,
  my: 0,
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  '& .MuiSwitch-root': {
    mr: '-6px'
  }
} as const;
