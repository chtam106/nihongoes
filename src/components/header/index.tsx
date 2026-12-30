import { Suspense, lazy } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import { AppBar, Badge, Box, IconButton, Stack, Toolbar } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Brand } from '@/components/brand';
import { LastPageSaver } from '@/components/history-button';
import { LanguageSwitcher } from '@/components/language-switcher';
import { OptionalPart } from '@/components/optional-part';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useDueReviewCount } from '@/features/flashcards/use-due-review-count.ts';

const AccountButton = lazy(() =>
  import('@/components/account-button').then((module) => ({ default: module.AccountButton }))
);
const AppSettings = lazy(() =>
  import('@/components/app-settings').then((module) => ({ default: module.AppSettings }))
);

type HeaderProps = {
  drawerWidth: number;
  mobileOpen: boolean;
  onToggleMobile: () => void;
};

export function Header({ drawerWidth, mobileOpen, onToggleMobile }: HeaderProps) {
  const { t } = useTranslation();
  // On mobile the menu (and its due-count badge) is hidden: flag due cards on the button.
  const due = useDueReviewCount();
  const openMenuLabel =
    due > 0
      ? `${t('nav.openMenu')} (${t('flashcards.reviewDueBadge', { count: due })})`
      : t('nav.openMenu');

  return (
    <AppBar
      className="no-print"
      position="fixed"
      elevation={0}
      sx={{
        color: 'text.primary',
        bgcolor: (muiTheme) => alpha(muiTheme.palette.background.paper, 0.85),
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.035), 0 2px 8px rgba(0, 0, 0, 0.025)'
      }}
    >
      <Toolbar
        sx={{
          gap: {
            xs: 1.5,
            md: 0
          },
          px: {
            xs: 2,
            sm: 4,
            md: 0
          },
          alignItems: 'center'
        }}
      >
        <IconButton
          edge="start"
          onClick={onToggleMobile}
          aria-label={mobileOpen ? t('nav.closeMenu') : openMenuLabel}
          aria-expanded={mobileOpen}
          color="primary"
          sx={{
            display: {
              xs: 'inline-flex',
              md: 'none'
            }
          }}
        >
          {mobileOpen && <CloseIcon />}
          {!mobileOpen && (
            <Badge color="error" variant="dot" invisible={due === 0} overlap="circular">
              <MenuIcon />
            </Badge>
          )}
        </IconButton>
        <Box
          aria-hidden
          sx={{
            display: {
              xs: 'none',
              md: 'block'
            },
            width: drawerWidth,
            flexShrink: 0
          }}
        />
        <Box
          sx={{
            flexGrow: 1,
            minWidth: 0,
            width: '100%',
            maxWidth: { md: 1200 },
            mx: { md: 'auto' }
          }}
        >
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              alignItems: 'center',
              px: { md: 6 }
            }}
          >
            <LastPageSaver />
            <Brand showTagline={false} showLogo={false} />
            <Box sx={{ flexGrow: 1 }} />
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: {
                  xs: 0.5,
                  sm: 1.5
                }
              }}
            >
              <LanguageSwitcher />
              <OptionalPart>
                <Suspense
                  fallback={
                    <Box
                      sx={{
                        width: 92,
                        height: 40
                      }}
                      aria-hidden
                    />
                  }
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5
                    }}
                  >
                    <AppSettings />
                    <AccountButton />
                  </Box>
                </Suspense>
              </OptionalPart>
            </Box>
          </Stack>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
