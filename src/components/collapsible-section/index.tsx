'use client';

import { useId, useState, type ReactNode } from 'react';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import { Box, ButtonBase, Collapse, Paper } from '@mui/material';
import { Heading } from '@/components/heading';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';

type CollapsibleSectionProps = {
  title: ReactNode;
  children: ReactNode;
  /** Start open (default closed, so a page of reference info stays short). */
  defaultOpen?: boolean;
  /** Set both to open it from outside (the listening player's transcript button). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Called once it has finished opening. */
  onOpened?: () => void;
};

/**
 * A white card whose heading row opens and closes its content (chevron on the right), for
 * background information a page keeps out of the way until asked for.
 */
export function CollapsibleSection({
  title,
  children,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  onOpened
}: CollapsibleSectionProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const open = controlledOpen ?? ownOpen;
  const contentId = useId();

  return (
    <Paper elevation={0} sx={elevatedSurfaceSx}>
      <ButtonBase
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => {
          setOwnOpen(!open);
          onOpenChange?.(!open);
        }}
        sx={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          px: {
            xs: 2,
            md: 3
          },
          py: 2,
          textAlign: 'left',
          borderRadius: 'inherit'
        }}
      >
        <Heading component="h2" scale="collapse">
          {title}
        </Heading>
        <ExpandMoreOutlinedIcon
          sx={{
            flexShrink: 0,
            color: 'text.secondary',
            transition: 'transform 0.2s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)'
          }}
        />
      </ButtonBase>
      <Collapse in={open} onEntered={onOpened}>
        <Box
          id={contentId}
          sx={{
            px: {
              xs: 2,
              md: 3
            },
            pb: {
              xs: 2,
              md: 3
            }
          }}
        >
          {children}
        </Box>
      </Collapse>
    </Paper>
  );
}
