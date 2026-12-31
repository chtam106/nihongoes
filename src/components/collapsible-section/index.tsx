'use client';

import { useId, useState, type ReactNode } from 'react';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import { Box, ButtonBase, Collapse, Paper, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Heading } from '@/components/heading';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';

type CollapsibleSectionProps = {
  title: ReactNode;
  children: ReactNode;
  /** The level of the title of a card (`h2` by default), when it sits under an `h2` already. */
  headingComponent?: 'h2' | 'h3';
  /** Start open (default closed, so a page of reference info stays short). */
  defaultOpen?: boolean;
  /** Set both to open it from outside (the listening player's transcript button). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Called once it has finished opening. */
  onOpened?: () => void;
  /**
   * Inside a card already (a lesson conversation's transcript): no card of its own, no side
   * padding, and a 16px regular-weight `h4` title in place of the 18px bold `h2`.
   */
  plain?: boolean;
  /**
   * An icon button on the heading row while it is open (the transcript's translation toggle),
   * left of the chevron, which keeps its place open or closed; laid over the row, never inside
   * the button that opens it. `plain` only.
   */
  actions?: ReactNode;
};

/** The chevron's width, the row's gap before it and an icon button's width, in px. */
const CHEVRON_WIDTH = 24;
const ROW_GAP = 8;
const ACTION_WIDTH = 40;
/** Between the action's icon and the chevron, so the two do not read as one (per the user's choice). */
const ACTION_GAP = 24;

/**
 * A white card whose heading row opens and closes its content (chevron on the right), for
 * background information a page keeps out of the way until asked for.
 */
export function CollapsibleSection({
  title,
  children,
  headingComponent = 'h2',
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  onOpened,
  plain = false,
  actions
}: CollapsibleSectionProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const open = controlledOpen ?? ownOpen;
  const contentId = useId();
  const sidePadding = plain
    ? 0
    : {
        xs: 2,
        md: 3
      };
  const heading = (
    <ButtonBase
      aria-expanded={open}
      aria-controls={contentId}
      onClick={() => {
        setOwnOpen(!open);
        onOpenChange?.(!open);
      }}
      sx={[
        {
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          px: sidePadding,
          py: plain ? 1 : 2,
          textAlign: 'left',
          borderRadius: 'inherit'
        },
        // In a card, the row reads as a button: a light sakura tint on hover (no ripple).
        plain && {
          flex: 1,
          minWidth: 0,
          mx: -1,
          px: 1,
          borderRadius: 1,
          '@media (hover: hover)': {
            '&:hover': { bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04) }
          }
        }
      ]}
    >
      {plain && (
        <Typography component="h4" variant="body1">
          {title}
        </Typography>
      )}
      {!plain && (
        <Heading component={headingComponent} scale="collapse">
          {title}
        </Heading>
      )}
      {plain && actions && (
        <Box
          aria-hidden
          sx={{
            // The action button, then its gap to the chevron (minus the row's own gap).
            width: ACTION_WIDTH + ACTION_GAP - ROW_GAP,
            flexShrink: 0,
            ml: 'auto'
          }}
        />
      )}
      <ExpandMoreOutlinedIcon
        sx={{
          flexShrink: 0,
          color: plain ? 'primary.main' : 'text.secondary',
          transition: 'transform 0.2s ease',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)'
        }}
      />
    </ButtonBase>
  );
  const content = (
    <Collapse in={open} onEntered={onOpened}>
      <Box
        id={contentId}
        sx={{
          px: sidePadding,
          pb: plain
            ? 0
            : {
                xs: 2,
                md: 3
              }
        }}
      >
        {children}
      </Box>
    </Collapse>
  );

  if (plain) {
    return (
      <Box>
        <Box sx={{ position: 'relative' }}>
          {heading}
          {open && actions && (
            <Box
              sx={{
                position: 'absolute',
                // Over the spacer: the icon of the 40px button ends `ACTION_GAP` before the chevron.
                right: `${CHEVRON_WIDTH + ACTION_GAP - (ACTION_WIDTH - CHEVRON_WIDTH) / 2}px`,
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'flex'
              }}
            >
              {actions}
            </Box>
          )}
        </Box>
        {content}
      </Box>
    );
  }

  return (
    <Paper elevation={0} sx={elevatedSurfaceSx}>
      {heading}
      {content}
    </Paper>
  );
}
