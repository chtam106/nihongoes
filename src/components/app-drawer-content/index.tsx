import { useCallback, useEffect, useState } from 'react';
import { RubyProse } from '@/components/ruby-prose';
import { AppLink as NavLink } from '@/components/app-link';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Box,
  Collapse,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography
} from '@mui/material';
import { alpha, type Theme } from '@mui/material/styles';
import { useBarePathname, usePageLocale } from '@/i18n/use-locale-path.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { VOCABULARY_PATH } from '@/constants/courses/levels.ts';
import type { ReviewKind } from '@/constants/flashcards/collections.ts';
import { REVIEW_KINDS, REVIEW_KIND_PATHS } from '@/constants/flashcards/review-kinds.ts';
import { rubyPlain } from '@/utils/ruby-text.ts';
import { useDueReviewCount } from '@/features/flashcards/use-due-review-count.ts';
import type { CourseLevel } from '@/constants/courses/types.ts';
import {
  isNavGroupActive,
  loadCourseLessonNavItems,
  navGroupsIn,
  REVIEW_NAV_GROUP_PATH,
  type NavItem
} from '@/constants/nav-items.ts';

const NAV_ROW_PY = 1.5;

type DueReviewBadgeProps = {
  /** One review list; leave it out to count both. */
  kind?: ReviewKind;
};

/**
 * Review cards due today, as a small sakura dot after the menu label (no
 * number; the count is in its label for screen readers). Hidden at 0.
 */
function DueReviewBadge({ kind }: DueReviewBadgeProps) {
  const { t } = useTranslation();
  const due = useDueReviewCount(kind);

  if (due === 0) {
    return null;
  }

  return (
    <Box
      component="span"
      role="img"
      aria-label={t('flashcards.reviewDueBadge', { count: due })}
      sx={{
        ml: 1,
        width: 8,
        height: 8,
        borderRadius: '50%',
        display: 'inline-block',
        flexShrink: 0,
        bgcolor: 'primary.main'
      }}
    />
  );
}

function navDividerBorder(theme: Theme) {
  return `1px solid ${alpha(
    theme.palette.text.primary,
    theme.palette.mode === 'light' ? 0.08 : 0.16
  )}`;
}

const HOVER_TRANSPARENT_SX = {
  '&:hover': {
    bgcolor: 'transparent',
    '@media (hover: none)': { bgcolor: 'transparent' }
  },
  '&.Mui-selected:hover': {
    bgcolor: 'transparent',
    '@media (hover: none)': { bgcolor: 'transparent' }
  }
} as const;

const NAV_ITEM_HOVER_SX = {
  bgcolor: 'transparent',
  '&:hover': {
    bgcolor: 'transparent',
    '@media (hover: none)': { bgcolor: 'transparent' },
    '& .MuiListItemIcon-root': { color: 'primary.main' },
    '& .MuiListItemText-primary': { color: 'primary.main' }
  },
  '&.Mui-selected': {
    bgcolor: 'transparent',
    '& .MuiListItemIcon-root': { color: 'primary.main' },
    '& .MuiListItemText-primary': { color: 'primary.main' }
  },
  '&.Mui-selected:hover': {
    bgcolor: 'transparent',
    '@media (hover: none)': { bgcolor: 'transparent' },
    '& .MuiListItemIcon-root': { color: 'primary.main' },
    '& .MuiListItemText-primary': { color: 'primary.main' }
  }
} as const;

type NavItemIconProps = {
  item: Pick<NavItem, 'icon' | 'symbol'>;
};

function NavItemIcon({ item }: NavItemIconProps) {
  const Icon = item.icon;

  if (Icon) {
    return <Icon fontSize="small" />;
  }

  return (
    <Typography
      variant="body1"
      component="span"
      lang="ja"
      sx={{
        // As wide as a small icon, so glyphs and icons line up.
        minWidth: 20,
        textAlign: 'center',
        fontWeight: 600
      }}
    >
      {item.symbol}
    </Typography>
  );
}

type NavLabelProps = {
  /** May hold ruby markup. */
  label: string;
};

/**
 * Label of a menu row, two lines at most. A hidden copy with a line height 8px
 * taller sets the height: it replaces the text margin of a one-line row (same
 * height as before) and gives a two-line row 8px more space around the text.
 */
function NavLabel({ label }: NavLabelProps) {
  return (
    <Box
      component="span"
      data-label={rubyPlain(label)}
      sx={{
        display: 'grid',
        alignItems: 'center',
        '&::before': {
          content: 'attr(data-label)',
          gridArea: '1 / 1',
          visibility: 'hidden',
          lineHeight: 'calc(1lh + 8px)',
          maxHeight: '2lh',
          overflow: 'hidden'
        }
      }}
    >
      <Box
        component="span"
        sx={{
          gridArea: '1 / 1',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}
      >
        <RubyProse text={label} />
      </Box>
    </Box>
  );
}

type AppDrawerContentProps = {
  onNavigate: () => void;
};

export function AppDrawerContent({ onNavigate }: AppDrawerContentProps) {
  const logicalPathname = useBarePathname();
  const locale = usePageLocale();
  const navGroups = navGroupsIn(locale);
  const { t } = useTranslation();
  const [courseChildrenByLevel, setCourseChildrenByLevel] = useState<
    Partial<Record<CourseLevel, NavItem[]>>
  >({});
  const [loadingLevels, setLoadingLevels] = useState<Partial<Record<CourseLevel, boolean>>>({});
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      navGroups.map((group) => [group.path, isNavGroupActive(group, logicalPathname)])
    )
  );

  // The menu stays mounted from page to page: open the group of the page reached by a link too.
  const [openedFor, setOpenedFor] = useState(logicalPathname);

  if (openedFor !== logicalPathname) {
    const active = navGroups.filter((group) => isNavGroupActive(group, logicalPathname));

    setOpenedFor(logicalPathname);
    setExpandedGroups((previous) => ({
      ...previous,
      ...Object.fromEntries(active.map((group) => [group.path, true]))
    }));
  }

  const ensureCourseChildren = useCallback(
    async (level: CourseLevel) => {
      if (courseChildrenByLevel[level] || loadingLevels[level]) {
        return;
      }

      setLoadingLevels((previous) => ({
        ...previous,
        [level]: true
      }));

      try {
        const children = await loadCourseLessonNavItems(level, locale);
        setCourseChildrenByLevel((previous) => ({
          ...previous,
          [level]: children
        }));
      } finally {
        setLoadingLevels((previous) => ({
          ...previous,
          [level]: false
        }));
      }
    },
    [courseChildrenByLevel, loadingLevels, locale]
  );

  const toggleGroup = (path: string, level?: CourseLevel) => {
    const isExpanded = expandedGroups[path] ?? false;

    setExpandedGroups((previous) => ({
      ...previous,
      [path]: !isExpanded
    }));

    if (!isExpanded && level) {
      void ensureCourseChildren(level);
    }
  };

  useEffect(() => {
    navGroups.forEach((group) => {
      if (!group.courseLevel) {
        return;
      }

      if (expandedGroups[group.path]) {
        void ensureCourseChildren(group.courseLevel);
      }
    });
  }, [expandedGroups, ensureCourseChildren, navGroups]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}
    >
      <List
        className="hide-scrollbar"
        disablePadding
        sx={(muiTheme) => {
          const dividerInset = muiTheme.spacing(2);

          return {
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            minHeight: 0,
            '& > .nav-group-item': {
              position: 'relative'
            },
            '& > .nav-group-item + .nav-group-item::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: dividerInset,
              right: dividerInset,
              borderTop: navDividerBorder(muiTheme)
            },
            '& > .nav-group-item:last-child::after': {
              content: '""',
              position: 'absolute',
              bottom: 0,
              left: dividerInset,
              right: dividerInset,
              borderBottom: navDividerBorder(muiTheme)
            }
          };
        }}
      >
        {navGroups.map((group) => {
          const groupLabel = group.label ?? t(group.labelKey ?? '');
          const isExpanded = expandedGroups[group.path] ?? false;
          const dynamicChildren = group.courseLevel
            ? (courseChildrenByLevel[group.courseLevel] ?? [])
            : [];
          const children = group.courseLevel ? dynamicChildren : group.children;
          const hasChildren = group.courseLevel ? true : children.length > 0;
          const isLoadingChildren = group.courseLevel ? loadingLevels[group.courseLevel] : false;
          const isAlphabetGroup = group.labelKey === 'nav.alphabet';
          const isGroupHighlighted =
            logicalPathname === group.path ||
            // A page under a row with no rows of its own (an exercise, a test, a quiz).
            (!hasChildren && logicalPathname.startsWith(`${group.path}/`)) ||
            // One vocabulary page a course, one row in the menu for them all.
            (group.path.startsWith(`${VOCABULARY_PATH}/`) &&
              logicalPathname.startsWith(`${VOCABULARY_PATH}/`));

          return (
            <Box
              key={group.path}
              component="li"
              className="nav-group-item"
              sx={{
                listStyle: 'none',
                p: 0,
                m: 0
              }}
            >
              {hasChildren && (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    borderRadius: 0,
                    bgcolor: 'transparent',
                    pr: 2,
                    '&:hover .MuiListItemText-primary, &:hover .MuiListItemIcon-root, &:hover .MuiIconButton-root':
                      {
                        color: 'primary.main'
                      }
                  }}
                >
                  {group.toggleOnly && (
                    <ListItemButton
                      aria-expanded={isExpanded}
                      onClick={() => toggleGroup(group.path, group.courseLevel)}
                      sx={{
                        flex: 1,
                        py: NAV_ROW_PY,
                        borderRadius: 0,
                        ...NAV_ITEM_HOVER_SX
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <NavItemIcon item={group} />
                      </ListItemIcon>
                      <ListItemText primary={<NavLabel label={groupLabel} />} sx={{ my: 0 }} />
                    </ListItemButton>
                  )}
                  {!group.toggleOnly && (
                    <ListItemButton
                      component={NavLink}
                      to={group.path}
                      selected={isGroupHighlighted}
                      onClick={onNavigate}
                      sx={{
                        flex: 1,
                        py: NAV_ROW_PY,
                        borderRadius: 0,
                        ...NAV_ITEM_HOVER_SX
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <NavItemIcon item={group} />
                      </ListItemIcon>
                      <ListItemText primary={<NavLabel label={groupLabel} />} sx={{ my: 0 }} />
                      {group.path === REVIEW_NAV_GROUP_PATH && <DueReviewBadge />}
                    </ListItemButton>
                  )}

                  <IconButton
                    size="small"
                    // The whole row already toggles a toggle-only group: one tab stop is enough.
                    tabIndex={group.toggleOnly ? -1 : undefined}
                    color={isGroupHighlighted ? 'primary' : 'default'}
                    aria-label={
                      isExpanded
                        ? t('nav.collapse', { label: groupLabel })
                        : t('nav.expand', { label: groupLabel })
                    }
                    aria-expanded={isExpanded}
                    onClick={() => toggleGroup(group.path, group.courseLevel)}
                    sx={{
                      bgcolor: 'transparent',
                      ...HOVER_TRANSPARENT_SX
                    }}
                  >
                    {isExpanded && <ExpandLessIcon fontSize="small" />}
                    {!isExpanded && <ExpandMoreIcon fontSize="small" />}
                  </IconButton>
                </Box>
              )}
              {!hasChildren && (
                <ListItemButton
                  component={NavLink}
                  to={group.path}
                  selected={isGroupHighlighted}
                  onClick={onNavigate}
                  sx={{
                    py: NAV_ROW_PY,
                    borderRadius: 0,
                    ...NAV_ITEM_HOVER_SX
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <NavItemIcon item={group} />
                  </ListItemIcon>
                  <ListItemText primary={<NavLabel label={groupLabel} />} sx={{ my: 0 }} />
                </ListItemButton>
              )}

              {hasChildren && (
                <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                  <List
                    component="div"
                    disablePadding
                    sx={(muiTheme) => {
                      const insetLeft = isAlphabetGroup
                        ? `calc(${muiTheme.spacing(7)} + 32px)`
                        : `calc(${muiTheme.spacing(2)} + 40px)`;
                      const insetRight = muiTheme.spacing(1);

                      return {
                        mt: 0.5,
                        pl: 0,
                        '& .MuiListItemButton-root': {
                          position: 'relative'
                        },
                        '& .MuiListItemButton-root + .MuiListItemButton-root::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: insetLeft,
                          right: insetRight,
                          borderTop: navDividerBorder(muiTheme)
                        }
                      };
                    }}
                  >
                    {isLoadingChildren && (
                      <Box
                        sx={{
                          px: 2,
                          py: 1
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          {t('common.loading')}
                        </Typography>
                      </Box>
                    )}
                    {!isLoadingChildren &&
                      children.map((child) => (
                        <ListItemButton
                          key={child.path}
                          component={NavLink}
                          to={child.path}
                          selected={
                            logicalPathname === child.path ||
                            logicalPathname.startsWith(`${child.path}/`)
                          }
                          onClick={onNavigate}
                          sx={{
                            pl: isAlphabetGroup ? 7 : 2,
                            py: NAV_ROW_PY,
                            borderRadius: 0,
                            minHeight: 56,
                            ...NAV_ITEM_HOVER_SX
                          }}
                        >
                          <ListItemIcon
                            sx={{
                              minWidth: isAlphabetGroup ? 32 : 40
                            }}
                          >
                            <NavItemIcon item={child} />
                          </ListItemIcon>
                          <ListItemText
                            primary={<NavLabel label={child.label ?? t(child.labelKey ?? '')} />}
                            sx={{ my: 0 }}
                            slotProps={{
                              primary: {
                                variant: 'body2',
                                sx: {
                                  lineHeight: 1.35
                                }
                              }
                            }}
                          />
                          {REVIEW_KINDS.filter(
                            (kind) => REVIEW_KIND_PATHS[kind] === child.path
                          ).map((kind) => (
                            <DueReviewBadge key={kind} kind={kind} />
                          ))}
                        </ListItemButton>
                      ))}
                  </List>
                </Collapse>
              )}
            </Box>
          );
        })}
      </List>
    </Box>
  );
}

export default AppDrawerContent;
