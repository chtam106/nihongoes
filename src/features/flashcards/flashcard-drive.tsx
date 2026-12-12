'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from 'react';
import CheckOutlined from '@mui/icons-material/CheckOutlined';
import CloudSyncOutlined from '@mui/icons-material/CloudSyncOutlined';
import EventRepeatOutlined from '@mui/icons-material/EventRepeatOutlined';
import GoogleIcon from '@mui/icons-material/Google';
import LockOutlined from '@mui/icons-material/LockOutlined';
import StyleOutlined from '@mui/icons-material/StyleOutlined';
import TuneOutlined from '@mui/icons-material/TuneOutlined';
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  Typography
} from '@mui/material';
import {
  EMPTY_FLASHCARD_STORE,
  FLASHCARD_COLLECTIONS_KEY,
  mergeFlashcardStores,
  sanitizeFlashcardStore
} from '@/constants/flashcards/collections.ts';
import {
  EMPTY_REVIEW_STORE,
  FLASHCARD_REVIEWS_KEY,
  mergeReviewStores,
  sanitizeReviewStore
} from '@/constants/flashcards/srs.ts';
import {
  createFlashcardFile,
  DRIVE_APPDATA_SCOPE,
  DriveApiError,
  findFlashcardFile,
  GOOGLE_EMAIL_SCOPE,
  readFlashcardFile,
  readGoogleEmail,
  updateFlashcardFile
} from '@/features/flashcards/google-drive.ts';
import { IconBadge } from '@/components/icon-badge';
import { elevatedSurfaceSx, subtleSurfaceSx } from '@/theme/surfaces.ts';
import { storageKey } from '@/constants/site.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import type { Locale } from '@/types/i18n.ts';
import type { GoogleTokenClient } from '@/types/google-identity.ts';
import {
  mergeSyncedSettings,
  readLocalSettings,
  writeLocalSettings
} from '@/utils/synced-settings.ts';
import {
  notifyStorageKey,
  readPersistedValue,
  usePersistentState,
  writeStorageItem
} from '@/utils/use-persistent-state.ts';

export type FlashcardDriveStatus =
  | 'unconfigured'
  | 'signed-out'
  | 'signing-in'
  | 'connected'
  | 'syncing'
  | 'error';

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? '';
const GIS_SCRIPT = 'https://accounts.google.com/gsi/client';
const SYNC_RESULT_MS = 2000;
const TOKEN_SKEW_SECONDS = 60;
const DEFAULT_TOKEN_SECONDS = 3600;

export type FlashcardSyncMode = 'drive' | 'local' | 'merge';

type SyncResult = 'ok' | 'aborted' | 'error';

type DriveSession = {
  token: string;
  expiresAt: number;
  fileId: string | null;
  email: string | null;
};

let driveSession: DriveSession | null = null;

function readDriveSession() {
  if (!driveSession || Date.now() >= driveSession.expiresAt) {
    driveSession = null;
    return null;
  }

  return driveSession;
}

function rememberDriveSession(token: string, expiresIn: number | undefined, fileId: string | null) {
  const seconds = Math.max(
    (expiresIn ?? DEFAULT_TOKEN_SECONDS) - TOKEN_SKEW_SECONDS,
    TOKEN_SKEW_SECONDS
  );

  driveSession = {
    token,
    expiresAt: Date.now() + seconds * 1000,
    fileId,
    email: driveSession?.token === token ? driveSession.email : null
  };
}

function rememberDriveEmail(token: string, email: string) {
  if (!driveSession || driveSession.token !== token) {
    return;
  }

  driveSession = { ...driveSession, email };
}

type FlashcardDriveContextValue = {
  status: FlashcardDriveStatus;
  email: string | null;
  signIn: () => void;
  signOut: () => void;
  sync: (mode: FlashcardSyncMode) => Promise<SyncResult>;
};

const FlashcardDriveContext = createContext<FlashcardDriveContextValue | null>(null);

function loadGis() {
  if (window.google?.accounts.oauth2) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-google-identity]');

    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('gis')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = GIS_SCRIPT;
    script.async = true;
    script.dataset.googleIdentity = 'true';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('gis'));
    document.head.appendChild(script);
  });
}

type FlashcardDriveProviderProps = {
  children: ReactNode;
};

export function FlashcardDriveProvider({ children }: FlashcardDriveProviderProps) {
  const restoredSession = GOOGLE_CLIENT_ID ? readDriveSession() : null;
  const [status, setStatus] = useState<FlashcardDriveStatus>(
    !GOOGLE_CLIENT_ID ? 'unconfigured' : restoredSession ? 'connected' : 'signed-out'
  );
  const tokenRef = useRef(restoredSession?.token ?? '');
  const fileIdRef = useRef<string | null>(restoredSession?.fileId ?? null);
  const [email, setEmail] = useState<string | null>(restoredSession?.email ?? null);
  const clientRef = useRef<GoogleTokenClient | null>(null);
  const onTokenRef = useRef<(token: string, expiresIn?: number) => void>(() => {});
  const onFailRef = useRef<() => void>(() => {});

  const fail = useCallback((next: FlashcardDriveStatus) => {
    tokenRef.current = '';
    fileIdRef.current = null;
    driveSession = null;
    setEmail(null);
    setStatus(next);
  }, []);

  const acceptToken = useCallback((token: string, expiresIn?: number) => {
    tokenRef.current = token;
    rememberDriveSession(token, expiresIn, fileIdRef.current);
    setEmail(null);
    setStatus('connected');
    void readGoogleEmail(token).then((nextEmail) => {
      if (!nextEmail || readDriveSession()?.token !== token) {
        return;
      }

      rememberDriveEmail(token, nextEmail);
      setEmail(nextEmail);
    });
  }, []);

  useEffect(() => {
    onTokenRef.current = acceptToken;
  }, [acceptToken]);

  useEffect(() => {
    onFailRef.current = () => fail('signed-out');
  }, [fail]);

  const tokenClient = useCallback(() => {
    if (clientRef.current) {
      return clientRef.current;
    }

    const googleIdentity = window.google?.accounts.oauth2;

    if (!googleIdentity) {
      throw new Error('gis');
    }

    clientRef.current = googleIdentity.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: `${DRIVE_APPDATA_SCOPE} ${GOOGLE_EMAIL_SCOPE}`,
      callback: (response) => {
        if (response.access_token) {
          onTokenRef.current(response.access_token, response.expires_in);
          return;
        }

        onFailRef.current();
      },
      error_callback: () => onFailRef.current()
    });

    return clientRef.current;
  }, []);

  const signOut = useCallback(() => {
    const token = tokenRef.current || readDriveSession()?.token || '';
    tokenRef.current = '';
    fileIdRef.current = null;
    driveSession = null;
    setEmail(null);
    setStatus('signed-out');

    if (token) {
      window.google?.accounts.oauth2.revoke(token, () => {});
    }
  }, []);

  const signIn = useCallback(() => {
    if (!GOOGLE_CLIENT_ID) {
      setStatus('unconfigured');
      return;
    }

    setStatus('signing-in');
    void loadGis().then(
      () => tokenClient().requestAccessToken(),
      () => fail('error')
    );
  }, [fail, tokenClient]);

  const sync = useCallback(
    (mode: FlashcardSyncMode) => {
      const token = readDriveSession()?.token ?? '';
      tokenRef.current = token;

      if (!token) {
        fileIdRef.current = null;
        setStatus('signed-out');
        return Promise.resolve<SyncResult>('aborted');
      }

      setStatus('syncing');

      return (async (): Promise<SyncResult> => {
        try {
          const local = readPersistedValue(
            FLASHCARD_COLLECTIONS_KEY,
            EMPTY_FLASHCARD_STORE,
            sanitizeFlashcardStore
          );
          const localReviews = readPersistedValue(
            FLASHCARD_REVIEWS_KEY,
            EMPTY_REVIEW_STORE,
            sanitizeReviewStore
          );
          const fileId = fileIdRef.current ?? (await findFlashcardFile(token));
          const remoteData = fileId
            ? await readFlashcardFile(token, fileId)
            : { store: EMPTY_FLASHCARD_STORE, reviews: EMPTY_REVIEW_STORE, settings: {} };
          const remote = remoteData.store;

          if (readDriveSession()?.token !== token) {
            return 'aborted';
          }

          const next =
            mode === 'drive'
              ? remote
              : mode === 'local'
                ? local
                : mergeFlashcardStores(local, remote);
          const nextReviews =
            mode === 'drive'
              ? remoteData.reviews
              : mode === 'local'
                ? localReviews
                : mergeReviewStores(localReviews, remoteData.reviews);
          const localSettings = readLocalSettings();
          // Replacing this browser keeps a setting the Drive copy does not have yet.
          const nextSettings =
            mode === 'local'
              ? localSettings
              : mode === 'drive'
                ? { ...localSettings, ...remoteData.settings }
                : mergeSyncedSettings(localSettings, remoteData.settings);
          const nextData = { store: next, reviews: nextReviews, settings: nextSettings };

          if (mode !== 'local') {
            writeStorageItem(FLASHCARD_COLLECTIONS_KEY, JSON.stringify(next));
            writeStorageItem(FLASHCARD_REVIEWS_KEY, JSON.stringify(nextReviews));
            writeLocalSettings(nextSettings).forEach(notifyStorageKey);
          }

          if (readDriveSession()?.token !== token) {
            return 'aborted';
          }

          if (mode !== 'drive') {
            const nextFileId = fileId ?? (await createFlashcardFile(token, nextData));

            if (fileId) {
              await updateFlashcardFile(token, fileId, nextData);
            }

            const session = readDriveSession();

            if (!session || session.token !== token) {
              return 'aborted';
            }

            fileIdRef.current = nextFileId;
            driveSession = { ...session, fileId: nextFileId };
          } else if (fileId) {
            const session = readDriveSession();

            if (!session || session.token !== token) {
              return 'aborted';
            }

            fileIdRef.current = fileId;
            driveSession = { ...session, fileId };
          }

          setStatus('connected');
          return 'ok';
        } catch (error: unknown) {
          if (readDriveSession()?.token !== token) {
            return 'aborted';
          }

          fail(error instanceof DriveApiError && error.status === 401 ? 'signed-out' : 'error');
          return 'error';
        }
      })();
    },
    [fail]
  );

  const value = useMemo(
    () => ({ status, email, signIn, signOut, sync }),
    [email, signIn, signOut, status, sync]
  );

  return <FlashcardDriveContext.Provider value={value}>{children}</FlashcardDriveContext.Provider>;
}

export function useFlashcardDrive() {
  const drive = useContext(FlashcardDriveContext);

  if (!drive) {
    throw new Error('useFlashcardDrive must be used within FlashcardDriveProvider');
  }

  return drive;
}

type SyncDialogPhase = 'closed' | 'choose' | 'loading' | 'done';

/** When this browser last synced with Drive (ms since epoch), 0 if never. */
const LAST_SYNC_KEY = storageKey('FLASHCARD_LAST_SYNC');

function sanitizeTimestamp(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
}

/** "5 phút trước" / "5 minutes ago", from seconds up to days. */
function timeAgo(timestamp: number, locale: Locale, now = Date.now()) {
  const seconds = Math.round((timestamp - now) / 1000);
  const format = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60]
  ];

  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) {
      return format.format(Math.round(seconds / size), unit);
    }
  }

  return format.format(0, 'second');
}

const SYNCED_ITEMS = [
  { icon: StyleOutlined, label: 'flashcards.driveWhatCollections' },
  { icon: EventRepeatOutlined, label: 'flashcards.driveWhatReviews' },
  { icon: TuneOutlined, label: 'flashcards.driveWhatSettings' },
  { icon: LockOutlined, label: 'flashcards.driveWhatPrivate' }
] as const;

const SYNC_CHOICES: { mode: FlashcardSyncMode; title: string; body: string }[] = [
  {
    mode: 'drive',
    title: 'flashcards.driveSyncFromDrive',
    body: 'flashcards.driveSyncFromDriveBody'
  },
  {
    mode: 'local',
    title: 'flashcards.driveSyncFromBrowser',
    body: 'flashcards.driveSyncFromBrowserBody'
  },
  {
    mode: 'merge',
    title: 'flashcards.driveSyncMerge',
    body: 'flashcards.driveSyncMergeBody'
  }
];

/**
 * The Sync page body: one centered card. Signed out it explains what syncs and
 * offers Google sign-in; connected it shows the account, when this browser last
 * synced, Sync (opens the merge/replace choice) and Sign out.
 */
export function FlashcardDriveConnect() {
  const { locale, t } = useTranslation();
  const [lastSync, setLastSync] = usePersistentState(LAST_SYNC_KEY, 0, sanitizeTimestamp);
  const { status, email, signIn, signOut, sync } = useFlashcardDrive();
  const [phase, setPhase] = useState<SyncDialogPhase>('closed');
  const [syncMode, setSyncMode] = useState<FlashcardSyncMode>('merge');
  const connected = status === 'connected' || status === 'syncing';

  useEffect(() => {
    if (phase !== 'done') {
      return;
    }

    const timer = setTimeout(() => setPhase('closed'), SYNC_RESULT_MS);

    return () => clearTimeout(timer);
  }, [phase]);

  const chooseSync = (mode: FlashcardSyncMode) => {
    setPhase('loading');
    void sync(mode).then((result) => {
      if (result === 'ok') {
        setLastSync(Date.now());
      }

      setPhase(result === 'ok' ? 'done' : 'closed');
    });
  };

  return (
    <Box
      sx={[
        elevatedSurfaceSx,
        {
          width: '100%',
          p: { xs: 3, sm: 4 },
          borderRadius: 4,
          display: 'grid',
          // Full width: what syncs on the left, the actions on the right; one column on a phone.
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 1fr)' },
          columnGap: 6,
          rowGap: 3,
          alignItems: 'center'
        }
      ]}
    >
      <Stack spacing={3} sx={{ alignItems: { xs: 'center', md: 'flex-start' } }}>
        {/* Phone: the badge tops the card. From md it moves above the actions (right column). */}
        <Box sx={{ display: { xs: 'block', md: 'none' } }}>
          <IconBadge>
            <CloudSyncOutlined />
          </IconBadge>
        </Box>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ textAlign: { xs: 'center', md: 'left' } }}
        >
          {t('flashcards.drivePageBody')}
        </Typography>

        <Stack component="ul" spacing={1.5} sx={{ p: 0, m: 0, listStyle: 'none', width: '100%' }}>
          {SYNCED_ITEMS.map(({ icon: Icon, label }) => (
            <Box
              component="li"
              key={label}
              sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, textAlign: 'left' }}
            >
              <Icon sx={{ color: 'primary.main', flexShrink: 0, mt: '2px' }} />
              <Typography variant="body1">{t(label)}</Typography>
            </Box>
          ))}
        </Stack>
      </Stack>

      {/* useFlexGap: the badge hidden on a phone must not leave a gap above the button. */}
      <Stack
        spacing={2}
        useFlexGap
        sx={{ alignItems: 'center', textAlign: 'center', width: '100%' }}
      >
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <IconBadge>
            <CloudSyncOutlined />
          </IconBadge>
        </Box>
        {status === 'signing-in' && (
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.driveLoading')}
          </Typography>
        )}
        {status === 'unconfigured' && (
          <Typography variant="body1" color="text.secondary">
            {t('flashcards.driveUnconfigured')}
          </Typography>
        )}
        {status === 'error' && (
          <Typography variant="body1" color="error">
            {t('flashcards.driveError')}
          </Typography>
        )}

        {(status === 'signed-out' || status === 'error') && (
          <Button
            variant="contained"
            size="large"
            fullWidth
            startIcon={<GoogleIcon />}
            onClick={signIn}
            sx={{ minHeight: 48 }}
          >
            {t('flashcards.driveSignIn')}
          </Button>
        )}

        {connected && (
          <Stack spacing={2} sx={{ width: '100%' }}>
            <Box
              sx={[
                subtleSurfaceSx,
                {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  p: 1.5,
                  borderRadius: 2,
                  textAlign: 'left'
                }
              ]}
            >
              <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                {(email ?? 'G').charAt(0).toUpperCase()}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                {email && (
                  <Typography variant="body1" sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}>
                    {email}
                  </Typography>
                )}
                <Typography variant="body1" color="text.secondary">
                  {lastSync > 0
                    ? t('flashcards.driveLastSync', { time: timeAgo(lastSync, locale) })
                    : t('flashcards.driveNeverSynced')}
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<CloudSyncOutlined />}
              onClick={() => {
                setSyncMode('merge');
                setPhase('choose');
              }}
              disabled={status === 'syncing'}
              sx={{ minHeight: 48 }}
            >
              {t('flashcards.driveSync')}
            </Button>
            <Button onClick={signOut} sx={{ alignSelf: 'center', color: 'text.secondary' }}>
              {t('flashcards.driveSignOut')}
            </Button>
          </Stack>
        )}
      </Stack>
      <Dialog
        open={phase !== 'closed'}
        onClose={() => {
          if (phase === 'loading') {
            return;
          }

          setPhase('closed');
        }}
        fullWidth
        maxWidth="sm"
      >
        {phase === 'choose' && (
          <>
            <DialogTitle sx={{ fontWeight: 600 }}>{t('flashcards.driveSync')}</DialogTitle>
            <DialogContent>
              <RadioGroup
                value={syncMode}
                onChange={(event) => setSyncMode(event.target.value as FlashcardSyncMode)}
              >
                {SYNC_CHOICES.map((choice) => (
                  <FormControlLabel
                    key={choice.mode}
                    value={choice.mode}
                    control={
                      <Radio
                        color="primary"
                        sx={{
                          color: 'primary.main',
                          '&:hover': { backgroundColor: 'transparent' }
                        }}
                      />
                    }
                    label={
                      <Box>
                        <Typography component="span" sx={{ display: 'block', fontWeight: 600 }}>
                          {t(choice.title)}
                        </Typography>
                        <Typography
                          component="span"
                          sx={{ display: 'block', color: 'text.secondary' }}
                        >
                          {t(choice.body)}
                        </Typography>
                      </Box>
                    }
                    sx={{ alignItems: 'flex-start', mx: 0 }}
                  />
                ))}
              </RadioGroup>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
              <Button
                variant="contained"
                onClick={() => chooseSync(syncMode)}
                sx={{ textTransform: 'none' }}
              >
                {t('flashcards.driveSync')}
              </Button>
            </DialogActions>
          </>
        )}
        {phase === 'loading' && (
          <DialogContent>
            <Stack spacing={2} sx={{ alignItems: 'center', py: 3 }}>
              <CircularProgress />
              <Typography variant="body1">{t('flashcards.driveSyncing')}</Typography>
            </Stack>
          </DialogContent>
        )}
        {phase === 'done' && (
          <DialogContent>
            <Stack spacing={2} sx={{ alignItems: 'center', py: 3, textAlign: 'center' }}>
              <IconBadge>
                <CheckOutlined />
              </IconBadge>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {t('flashcards.driveSyncDone')}
              </Typography>
            </Stack>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}
