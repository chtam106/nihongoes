'use client';

import { useState, useSyncExternalStore } from 'react';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import GoogleIcon from '@mui/icons-material/Google';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';
import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  MenuList,
  Popover,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import {
  getAccountSyncSnapshot,
  getServerAccountSyncSnapshot,
  signInWithGoogle,
  signOut,
  subscribeAccountSync
} from '@/features/account-sync/account-sync.ts';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '@/constants/supabase.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import { hoverFillNoneSx } from '@/theme/hover.ts';

const AVATAR_SIZE = 28;
const MENU_WIDTH = 304;
const SYNC_CONFIGURED = !!SUPABASE_URL && !!SUPABASE_PUBLISHABLE_KEY;

/**
 * The account button in the header (sync runs on its own in the background).
 * Signed out: a person icon whose menu explains sync and offers Google
 * sign-in. Signed in: the Google picture (or the email initial) whose menu
 * shows the account and Sign out.
 */
export function AccountButton() {
  const { t } = useTranslation();
  const { status, email, avatar } = useSyncExternalStore(
    subscribeAccountSync,
    getAccountSyncSnapshot,
    getServerAccountSyncSnapshot
  );
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const signedIn = !!email && (status === 'idle' || status === 'syncing' || status === 'error');
  const [signingOut, setSigningOut] = useState(false);
  const [signOutFailed, setSignOutFailed] = useState(false);
  const close = () => {
    setAnchorEl(null);
    setSignOutFailed(false);
  };
  const handleSignOut = async () => {
    setSigningOut(true);
    setSignOutFailed(false);
    const done = await signOut().catch(() => false);
    setSigningOut(false);

    if (done) {
      close();
    } else {
      setSignOutFailed(true);
    }
  };

  if (!SYNC_CONFIGURED) {
    return null;
  }

  return (
    <>
      <Tooltip title={signedIn ? (email ?? '') : t('account.signIn')}>
        <IconButton
          onClick={(event) => setAnchorEl(event.currentTarget)}
          aria-label={signedIn ? t('account.menuLabel') : t('account.signIn')}
          aria-haspopup="dialog"
          aria-expanded={Boolean(anchorEl)}
          color="primary"
          sx={hoverFillNoneSx}
        >
          {signedIn && (
            <Avatar
              src={avatar ?? undefined}
              alt=""
              slotProps={{ img: { referrerPolicy: 'no-referrer' } }}
              sx={{
                width: AVATAR_SIZE,
                height: AVATAR_SIZE,
                bgcolor: 'primary.main',
                fontSize: '1rem'
              }}
            >
              {(email ?? '?').charAt(0).toUpperCase()}
            </Avatar>
          )}
          {!signedIn && <AccountCircleOutlined />}
        </IconButton>
      </Tooltip>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={close}
        slotProps={{
          paper: {
            role: 'dialog',
            'aria-label': signedIn ? t('account.menuLabel') : t('account.signIn')
          }
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        {!signedIn && (
          <Stack
            spacing={2}
            sx={{
              p: 2,
              width: MENU_WIDTH
            }}
          >
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {t('account.signInTitle')}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {t('account.signInBody')}
            </Typography>
            {status === 'error' && (
              <Typography variant="body1" color="error">
                {t('account.error')}
              </Typography>
            )}
            <Button
              variant="contained"
              fullWidth
              startIcon={<GoogleIcon />}
              disabled={status === 'loading' || status === 'signing-in'}
              onClick={() => void signInWithGoogle()}
              sx={{ minHeight: 44 }}
            >
              {status === 'signing-in' ? t('account.connecting') : t('account.signIn')}
            </Button>
          </Stack>
        )}

        {signedIn && (
          <Box sx={{ width: MENU_WIDTH }}>
            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: 'center',
                p: 2
              }}
            >
              <Avatar
                src={avatar ?? undefined}
                alt=""
                slotProps={{ img: { referrerPolicy: 'no-referrer' } }}
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'primary.main'
                }}
              >
                {(email ?? '?').charAt(0).toUpperCase()}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    overflowWrap: 'anywhere'
                  }}
                >
                  {email}
                </Typography>
              </Box>
            </Stack>
            {status === 'error' && (
              <Typography
                variant="body1"
                color="error"
                sx={{
                  px: 2,
                  pb: 2
                }}
              >
                {signOutFailed ? t('account.signOutFailed') : t('account.error')}
              </Typography>
            )}
            <Divider />
            <MenuList>
              <MenuItem disabled={signingOut} onClick={() => void handleSignOut()}>
                <ListItemIcon>
                  <LogoutOutlined />
                </ListItemIcon>
                <ListItemText>
                  {signingOut ? t('account.signingOut') : t('account.signOut')}
                </ListItemText>
              </MenuItem>
            </MenuList>
          </Box>
        )}
      </Popover>
    </>
  );
}
