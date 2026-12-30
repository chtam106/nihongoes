'use client';

import { useEffect, useRef, useState } from 'react';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import FormatListBulletedOutlinedIcon from '@mui/icons-material/FormatListBulletedOutlined';
import { Box, Backdrop, GlobalStyles, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  FLOATING_RAIL_EDGE_OPEN_SHADOW,
  FLOATING_RAIL_EDGE_SHADOW
} from '@/theme/floating-rail.ts';
import { replaceSectionHash } from '@/utils/scroll-to-hash.ts';
import { useIsClient } from '@/utils/use-is-client.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';

export type SectionNavItem = {
  id: string;
  label: string;
};

type SectionNavProps = {
  /** Keep the same array between renders. */
  items: readonly SectionNavItem[];
};

const TAB_WIDTH = 44;
const TAB_ICON_SIZE = 22;
const TAB_ARROW_ICON_SIZE = 22;
const TAB_TOUCH_MIN_HEIGHT = 44;
const TAB_TOGGLE_PY = 0.875;
const TAB_RADIUS = '10px 0 0 10px';
const TAB_CLOSED_RADIUS = '4px 0 0 4px';

const TAB_RAIL_BUTTON_SX = {
  width: TAB_WIDTH,
  px: 0,
  border: 'none',
  bgcolor: 'transparent',
  color: 'primary.main',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  WebkitTapHighlightColor: 'transparent',
  outline: 'none',
  '&:focus': {
    color: 'primary.main'
  },
  '&:active': {
    color: 'primary.main'
  },
  '&:disabled': {
    color: 'text.disabled',
    cursor: 'default'
  }
} as const;
const MENU_PADDING_Y = 1;
const MENU_PADDING_X = 1.5;
const MENU_ITEM_MIN_HEIGHT = 44;
const MENU_ITEM_PX = 2;
const MENU_ITEM_PY = 1;

function resolveScrollOffset() {
  return window.matchMedia('(min-width:900px)').matches ? 88 : 72;
}

function resolveActiveSectionId(items: readonly SectionNavItem[]) {
  if (items.length === 0) {
    return null;
  }

  const scrollLine = window.scrollY + resolveScrollOffset() + 12;
  let active = items[0].id;

  for (const item of items) {
    const element = document.getElementById(item.id);
    if (element && element.offsetTop <= scrollLine) {
      active = item.id;
    }
  }

  return active;
}

type SectionMenuProps = {
  items: readonly SectionNavItem[];
  activeId: string | null;
  onSelect: (id: string) => void;
};

function SectionMenu({ items, activeId, onSelect }: SectionMenuProps) {
  return (
    <Stack
      component="nav"
      spacing={0}
      role="menu"
      sx={{
        py: MENU_PADDING_Y,
        px: MENU_PADDING_X,
        width: 'max-content'
      }}
    >
      {items.map((item, itemIndex) => {
        const isActive = item.id === activeId;

        return (
          <Typography
            key={item.id}
            component="button"
            type="button"
            role="menuitem"
            aria-current={isActive ? 'location' : undefined}
            onClick={() => onSelect(item.id)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              px: MENU_ITEM_PX,
              py: MENU_ITEM_PY,
              minHeight: MENU_ITEM_MIN_HEIGHT,
              border: 'none',
              borderRadius: 0,
              bgcolor: 'transparent',
              color: isActive ? 'primary.main' : 'text.primary',
              font: 'inherit',
              fontSize: '1rem',
              fontWeight: isActive ? 600 : 500,
              lineHeight: 1.4,
              textAlign: 'left',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              WebkitTapHighlightColor: 'transparent',
              transition: 'color 0.15s ease',
              ...(itemIndex > 0 && {
                borderTop: (theme) =>
                  `1px solid ${alpha(
                    theme.palette.text.primary,
                    theme.palette.mode === 'light' ? 0.08 : 0.16
                  )}`
              }),
              '@media (hover: hover)': {
                '&:hover': { color: 'primary.main' }
              }
            }}
          >
            {item.label}
          </Typography>
        );
      })}
    </Stack>
  );
}

/** Fixed right-edge tab that opens an attached section jump menu for a long page. */
export function SectionNav({ items }: SectionNavProps) {
  const { t } = useTranslation();
  const isClient = useIsClient();
  const [preferences] = useUserPreferences();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const [activeId, setActiveId] = useState<string | null>(() => items[0]?.id ?? null);

  useEffect(() => {
    const updateActiveSection = () => {
      setActiveId(resolveActiveSectionId(items));
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [items]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleScroll = () => {
      setOpen(false);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
      capture: true
    });

    return () => {
      window.removeEventListener('scroll', handleScroll, { capture: true });
    };
  }, [open]);

  // The button that opened the menu is hidden while it is open: move the focus into the menu.
  useEffect(() => {
    if (open) {
      const menu = menuRef.current;
      const current = menu?.querySelector<HTMLElement>('[aria-current]');
      (current ?? menu?.querySelector<HTMLElement>('button'))?.focus({ preventScroll: true });
    }
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
  };

  const toggleMenu = () => {
    setOpen((previous) => !previous);
  };

  const scrollToSection = (id: string) => {
    setActiveId(id);
    replaceSectionHash(id);
    closeMenu();
  };

  const activeIndex = items.findIndex((item) => item.id === activeId);
  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex >= 0 && activeIndex < items.length - 1;

  const scrollToAdjacentSection = (direction: 'prev' | 'next') => {
    const index = items.findIndex((item) => item.id === activeId);
    const targetIndex = direction === 'prev' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= items.length) {
      return;
    }
    scrollToSection(items[targetIndex].id);
  };

  if (!isClient || !preferences.showSectionNav) {
    return null;
  }

  return (
    <Box className="no-print">
      {/* On a phone the button rests over the end of the page: the footer ends above it. */}
      <GlobalStyles
        styles={(theme) => ({
          [theme.breakpoints.down('md')]: {
            footer: {
              paddingBottom: `calc(${TAB_TOUCH_MIN_HEIGHT + 32}px + env(safe-area-inset-bottom)) !important`
            }
          }
        })}
      />
      <Backdrop
        open={open}
        onClick={closeMenu}
        invisible
        sx={{ zIndex: (theme) => theme.zIndex.fab - 1 }}
      />

      <Box
        // Mid-right on desktop. On a phone that spot covers the cards, so the
        // rail drops to the bottom-right corner with only the contents button.
        sx={{
          position: 'fixed',
          right: 0,
          top: {
            xs: 'auto',
            md: '50%'
          },
          bottom: {
            xs: 'calc(16px + env(safe-area-inset-bottom))',
            md: 'auto'
          },
          transform: {
            xs: 'none',
            md: 'translateY(-50%)'
          },
          zIndex: (theme) => theme.zIndex.fab
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: open ? 'minmax(0, max-content)' : `0px ${TAB_WIDTH}px`,
            alignItems: 'start',
            maxWidth: 'calc(100vw - 16px)',
            ...(open && {
              borderRadius: TAB_RADIUS,
              overflow: 'hidden',
              bgcolor: 'background.paper',
              boxShadow: FLOATING_RAIL_EDGE_OPEN_SHADOW
            })
          }}
        >
          <Box
            ref={menuRef}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                closeMenu();
                // The button is shown again after this render.
                requestAnimationFrame(() => toggleRef.current?.focus({ preventScroll: true }));
              }
            }}
            sx={{
              overflow: 'hidden',
              visibility: open ? 'visible' : 'hidden',
              minWidth: 0,
              maxHeight: open ? 'none' : 0,
              opacity: open ? 1 : 0,
              pointerEvents: open ? 'auto' : 'none'
            }}
          >
            <SectionMenu items={items} activeId={activeId} onSelect={scrollToSection} />
          </Box>

          <Stack
            spacing={0}
            sx={{
              alignSelf: 'start',
              width: TAB_WIDTH,
              display: open ? 'none' : 'flex',
              borderRadius: TAB_CLOSED_RADIUS,
              bgcolor: 'background.paper',
              boxShadow: FLOATING_RAIL_EDGE_SHADOW,
              overflow: 'hidden'
            }}
          >
            <Box
              component="button"
              type="button"
              aria-label={t('course.sectionNavPrevious')}
              disabled={!canGoPrev}
              onClick={() => scrollToAdjacentSection('prev')}
              sx={[
                TAB_RAIL_BUTTON_SX,
                {
                  display: {
                    xs: 'none',
                    md: 'flex'
                  },
                  minHeight: TAB_TOUCH_MIN_HEIGHT,
                  borderBottom: (theme) =>
                    `1px solid ${alpha(
                      theme.palette.text.primary,
                      theme.palette.mode === 'light' ? 0.08 : 0.16
                    )}`
                }
              ]}
            >
              <KeyboardArrowUpIcon sx={{ fontSize: TAB_ARROW_ICON_SIZE }} />
            </Box>

            <Box
              ref={toggleRef}
              component="button"
              type="button"
              aria-label={t('course.sectionNav')}
              aria-expanded={open}
              aria-haspopup="menu"
              onClick={toggleMenu}
              sx={[
                TAB_RAIL_BUTTON_SX,
                {
                  minHeight: TAB_TOUCH_MIN_HEIGHT,
                  py: TAB_TOGGLE_PY,
                  borderBottom: (theme) =>
                    `1px solid ${alpha(
                      theme.palette.text.primary,
                      theme.palette.mode === 'light' ? 0.08 : 0.16
                    )}`
                },
                // Alone on a phone: no divider under it.
                (theme) => ({ [theme.breakpoints.down('md')]: { borderBottom: 'none' } })
              ]}
            >
              <FormatListBulletedOutlinedIcon sx={{ fontSize: TAB_ICON_SIZE }} />
            </Box>

            <Box
              component="button"
              type="button"
              aria-label={t('course.sectionNavNext')}
              disabled={!canGoNext}
              onClick={() => scrollToAdjacentSection('next')}
              sx={[
                TAB_RAIL_BUTTON_SX,
                {
                  display: {
                    xs: 'none',
                    md: 'flex'
                  },
                  minHeight: TAB_TOUCH_MIN_HEIGHT
                }
              ]}
            >
              <KeyboardArrowDownIcon sx={{ fontSize: TAB_ARROW_ICON_SIZE }} />
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
