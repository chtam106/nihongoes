'use client';

import { usePageLocale } from '@/i18n/use-locale-path.ts';
import { Suspense, useEffect, useMemo, useState, type SyntheticEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import AddOutlined from '@mui/icons-material/AddOutlined';
import DeleteOutlined from '@mui/icons-material/DeleteOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import MoreHorizOutlined from '@mui/icons-material/MoreHorizOutlined';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import {
  Box,
  Button,
  ButtonBase,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  LinearProgress,
  ListItemIcon,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import { DialogCloseButton } from '@/components/dialog-close-button';
import { Heading } from '@/components/heading';
import { HintText } from '@/components/hint-text';
import { AppLink as RouterLink } from '@/components/app-link';
import { PageContainer } from '@/components/page-container';
import type { ResolvableFlashcard } from '@/constants/flashcards/card-item.ts';
import {
  isClipCard,
  isDefaultCollectionId,
  isEphemeralUntitled,
  MAX_NAME_LENGTH,
  type DefaultCollection,
  type FlashcardCollection
} from '@/constants/flashcards/collections.ts';
import { groupDefaultCollections } from '@/constants/flashcards/default-collection-groups.ts';
import {
  FlashcardDefaultsProvider,
  useFlashcardDefaults
} from '@/features/flashcards/flashcard-defaults.tsx';
import { useFlashcardCollections } from '@/features/flashcards/use-flashcard-collections.ts';
import { useFlashcardReviews } from '@/features/flashcards/use-flashcard-reviews.ts';
import { useRouter } from 'next/navigation';
import { pathInLocale } from '@/i18n/locale.ts';
import { useTranslation } from '@/i18n/use-translation.ts';
import {
  flashcardCollectionHref,
  flashcardsListPath,
  parseFlashcardsListTabParam,
  FLASHCARDS_LIST_TAB_QUERY,
  type FlashcardsListTab
} from './flashcards-list-tab.ts';
import { focusVisibleSx } from '@/theme/focus.ts';
import { coarsePressResetSx } from '@/theme/hover.ts';
import { keyboardHintSx, touchHintSx } from '@/theme/keyboard-hint.ts';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';

type CollectionsGridProps = {
  collections: FlashcardCollection[];
  listTab: FlashcardsListTab;
  allowRename: boolean;
  allowDelete: boolean;
  onRename?: (collection: FlashcardCollection) => void;
  onDelete?: (collection: FlashcardCollection) => void;
};

type CollectionMenuProps = {
  collection: FlashcardCollection;
  onRename?: (collection: FlashcardCollection) => void;
  onDelete?: (collection: FlashcardCollection) => void;
};

/** Rename and delete for a custom collection, behind one ⋯ button. */
function CollectionMenu({ collection, onRename, onDelete }: CollectionMenuProps) {
  const { t } = useTranslation();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const choose = (action?: (collection: FlashcardCollection) => void) => {
    setAnchor(null);
    action?.(collection);
  };

  return (
    <>
      <IconButton
        aria-label={t('flashcards.collectionMenu', { name: collection.name })}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{
          flexShrink: 0,
          mt: 1,
          mr: 1
        }}
      >
        <MoreHorizOutlined />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        {onRename && (
          <MenuItem onClick={() => choose(onRename)}>
            <ListItemIcon>
              <EditOutlined fontSize="small" />
            </ListItemIcon>
            {t('flashcards.rename')}
          </MenuItem>
        )}
        {onDelete && (
          <MenuItem onClick={() => choose(onDelete)}>
            <ListItemIcon>
              <DeleteOutlined fontSize="small" />
            </ListItemIcon>
            {t('flashcards.delete')}
          </MenuItem>
        )}
      </Menu>
    </>
  );
}

function CollectionsGrid({
  collections,
  listTab,
  allowRename,
  allowDelete,
  onRename,
  onDelete
}: CollectionsGridProps) {
  const { t } = useTranslation();
  const { defaults, extraCards } = useFlashcardDefaults();
  // The built-in collections hold every card there is, so counting needs no lesson.
  const knownIds = useMemo(
    () =>
      new Set([
        ...defaults.flatMap(({ cards }) => cards.map((card) => card.id)),
        ...extraCards.map((card) => card.id)
      ]),
    [defaults, extraCards]
  );
  const { store: reviews } = useFlashcardReviews();

  if (collections.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary">
        {t('flashcards.empty')}
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: 'grid',
        width: '100%',
        minWidth: 0,
        gridTemplateColumns: {
          xs: 'minmax(0, 1fr)',
          md: 'repeat(2, minmax(0, 1fr))',
          lg: 'repeat(3, minmax(0, 1fr))'
        },
        gap: 1.5
      }}
    >
      {collections.map((collection) => {
        const studyCards = collection.cards.filter(
          (card) => isClipCard(card) || knownIds.has(card.id)
        );
        const count = studyCards.length;
        const inReview = studyCards.filter((card) => card.id in reviews.cards).length;

        return (
          <Paper
            key={collection.id}
            elevation={0}
            sx={[
              elevatedSurfaceSx,
              {
                display: 'flex',
                alignItems: 'flex-start',
                minWidth: 0
              }
            ]}
          >
            <Box
              component={RouterLink}
              to={flashcardCollectionHref(collection.id, listTab)}
              sx={(theme) => ({
                flex: 1,
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 0.25,
                py: 1.5,
                px: 2,
                border: 0,
                bgcolor: 'transparent',
                color: 'inherit',
                font: 'inherit',
                textAlign: 'left',
                cursor: 'pointer',
                textDecoration: 'none',
                WebkitTapHighlightColor: 'transparent',
                '&:focus': { outline: 'none' },
                '&:focus-visible': focusVisibleSx(theme)
              })}
            >
              <Typography
                component="span"
                sx={{
                  fontWeight: 600,
                  maxWidth: '100%',
                  overflowWrap: 'anywhere'
                }}
              >
                {collection.name}
              </Typography>
              <Typography component="span" color="text.secondary">
                {t('flashcards.count', { count })}
                {inReview > 0 && ` · ${t('flashcards.inReviewCount', { count: inReview })}`}
              </Typography>
              {inReview > 0 && (
                <LinearProgress
                  variant="determinate"
                  value={(inReview / count) * 100}
                  aria-label={t('flashcards.inReviewCount', { count: inReview })}
                  sx={{
                    alignSelf: 'stretch',
                    mt: 1,
                    height: 4,
                    borderRadius: 2
                  }}
                />
              )}
            </Box>
            {(allowRename || allowDelete) && (
              <CollectionMenu
                collection={collection}
                onRename={allowRename ? onRename : undefined}
                // Nothing to delete: it is not saved, and would be back at once.
                onDelete={allowDelete && !isEphemeralUntitled(collection) ? onDelete : undefined}
              />
            )}
          </Paper>
        );
      })}
    </Box>
  );
}

type CollectionGroupProps = {
  title: string;
  collections: FlashcardCollection[];
  defaultOpen?: boolean;
};

function CollectionGroup({ title, collections, defaultOpen = false }: CollectionGroupProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Stack spacing={1.5}>
      <Heading component="h2" scale="collapse">
        <ButtonBase
          onClick={() => setOpen((previous) => !previous)}
          aria-expanded={open}
          aria-label={
            open ? t('nav.collapse', { label: title }) : t('nav.expand', { label: title })
          }
          sx={(theme) => ({
            '--button-rest-bg': theme.palette.grey[100],
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 1,
            px: 2,
            py: 1.5,
            borderRadius: 2,
            bgcolor: 'grey.100',
            textAlign: 'left',
            color: 'inherit',
            font: 'inherit',
            WebkitTapHighlightColor: 'transparent',
            '&:focus': { outline: 'none' },
            '&:focus-visible': focusVisibleSx(theme),
            '@media (hover: hover) and (pointer: fine)': {
              '&:hover': { color: 'primary.main' }
            },
            ...coarsePressResetSx
          })}
        >
          <Box component="span">
            {title} ({collections.length})
          </Box>
          {open && <ExpandLess color="primary" />}
          {!open && <ExpandMore color="primary" />}
        </ButtonBase>
      </Heading>
      <Collapse in={open} unmountOnExit>
        <CollectionsGrid
          collections={collections}
          listTab="default"
          allowRename={false}
          allowDelete={false}
        />
      </Collapse>
    </Stack>
  );
}

type FlashcardsPageProps = {
  defaults: readonly DefaultCollection[];
  extraCards: readonly ResolvableFlashcard[];
};

type FlashcardsViewProps = {
  /** The tab named in the address, `null` when it names none. */
  tabFromUrl: FlashcardsListTab | null;
};

/**
 * `useSearchParams` leaves a static page out of the server HTML up to the nearest `Suspense`. The
 * fallback is the same page on its first tab, so the HTML a crawler gets has the heading, the
 * intro and the groups of built-in collections, and a reader sees no change when the tab is read.
 */
export function FlashcardsPage({ defaults, extraCards }: FlashcardsPageProps) {
  return (
    <FlashcardDefaultsProvider defaults={defaults} extraCards={extraCards}>
      <Suspense fallback={<FlashcardsView tabFromUrl="mine" />}>
        <FlashcardsViewFromUrl />
      </Suspense>
    </FlashcardDefaultsProvider>
  );
}

function FlashcardsViewFromUrl() {
  const searchParams = useSearchParams();

  return (
    <FlashcardsView
      tabFromUrl={parseFlashcardsListTabParam(searchParams.get(FLASHCARDS_LIST_TAB_QUERY))}
    />
  );
}

function FlashcardsView({ tabFromUrl }: FlashcardsViewProps) {
  const locale = usePageLocale();
  const { t } = useTranslation();
  const router = useRouter();
  const { collections, create, rename, remove } = useFlashcardCollections();
  const mine = collections.filter((collection) => !isDefaultCollectionId(collection.id));
  const builtin = collections.filter((collection) => isDefaultCollectionId(collection.id));
  const defaultGroups = useMemo(() => groupDefaultCollections(builtin, locale), [builtin, locale]);
  const listTab = tabFromUrl ?? 'mine';

  useEffect(() => {
    if (tabFromUrl !== null) {
      return;
    }

    router.replace(pathInLocale(flashcardsListPath('mine'), locale), { scroll: false });
  }, [locale, router, tabFromUrl]);

  const handleListTabChange = (_event: SyntheticEvent, value: FlashcardsListTab) => {
    // Not `router.replace`: on this static page the router keeps the query the page was opened with,
    // so after a reload on `?tab=mine` the tabs did nothing. `useSearchParams` follows this call.
    window.history.replaceState(null, '', pathInLocale(flashcardsListPath(value), locale));
  };
  const [draft, setDraft] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState<FlashcardCollection | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [renameOpen, setRenameOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<FlashcardCollection | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleCreate = () => {
    if (!draft.trim()) {
      return;
    }

    create(draft);
    setCreateOpen(false);
  };

  const handleRename = () => {
    if (!renameTarget || !renameValue.trim()) {
      return;
    }

    rename(renameTarget.id, renameValue);
    setRenameOpen(false);
  };

  const handleDelete = () => {
    if (!pendingDelete) {
      return;
    }

    remove(pendingDelete.id);
    setDeleteOpen(false);
  };

  const openRename = (collection: FlashcardCollection) => {
    setRenameTarget(collection);
    setRenameValue(collection.name);
    setRenameOpen(true);
  };

  const openDelete = (collection: FlashcardCollection) => {
    setPendingDelete(collection);
    setDeleteOpen(true);
  };

  return (
    <PageContainer bottomGutter>
      <Stack spacing={3}>
        <Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 1.5
            }}
          >
            <Heading component="h1">{t('flashcards.title')}</Heading>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: 'center',
                ml: 'auto'
              }}
            >
              <Tooltip title={t('flashcards.newCollection')}>
                <IconButton
                  color="primary"
                  aria-label={t('flashcards.newCollection')}
                  onClick={() => setCreateOpen(true)}
                >
                  <AddOutlined />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {t('flashcards.intro')}
          </Typography>
        </Box>

        <Box>
          <Tabs
            value={listTab}
            onChange={handleListTabChange}
            variant="scrollable"
            scrollButtons={false}
            sx={{
              mb: 2,
              borderBottom: 1,
              borderColor: 'divider',
              '& .MuiTab-root': {
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600
              }
            }}
          >
            <Tab value="mine" label={`${t('flashcards.myCollections')} (${mine.length})`} />
            <Tab value="default" label={t('flashcards.defaultCollections')} />
          </Tabs>

          {listTab === 'mine' && (
            <Stack spacing={2} role="tabpanel" aria-label={t('flashcards.myCollections')}>
              <Box>
                <HintText sx={keyboardHintSx}>{t('flashcards.saveHint')}</HintText>
                <HintText sx={touchHintSx}>{t('flashcards.saveHintTouch')}</HintText>
              </Box>
              <CollectionsGrid
                collections={mine}
                listTab="mine"
                allowRename
                allowDelete
                onRename={openRename}
                onDelete={openDelete}
              />
            </Stack>
          )}

          {/* Always in the page, hidden while the other tab shows: the names of the built-in
              groups are then in the HTML whichever tab opens first. */}
          <Stack
            spacing={2.5}
            role="tabpanel"
            aria-label={t('flashcards.defaultCollections')}
            sx={{ display: listTab === 'default' ? 'flex' : 'none' }}
          >
            {defaultGroups.map((group) => (
              <CollectionGroup
                key={group.key}
                title={group.title}
                collections={group.collections}
              />
            ))}
          </Stack>
        </Box>
      </Stack>

      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        slotProps={{
          transition: {
            onExited: () => setDraft('')
          }
        }}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle
          sx={{
            fontWeight: 600,
            pr: 7
          }}
        >
          {t('flashcards.newCollection')}
        </DialogTitle>
        <DialogCloseButton onClick={() => setCreateOpen(false)} />
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            size="small"
            label={t('flashcards.collectionName')}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                event.preventDefault();
                handleCreate();
              }
            }}
            slotProps={{ htmlInput: { maxLength: MAX_NAME_LENGTH } }}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions
          sx={{
            px: 3,
            pb: 2
          }}
        >
          <Button onClick={() => setCreateOpen(false)} sx={{ textTransform: 'none' }}>
            {t('flashcards.cancel')}
          </Button>
          <Button
            variant="contained"
            onClick={handleCreate}
            disabled={!draft.trim()}
            sx={{ textTransform: 'none' }}
          >
            {t('flashcards.create')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={renameOpen}
        onClose={() => setRenameOpen(false)}
        slotProps={{
          transition: {
            onExited: () => {
              setRenameTarget(null);
              setRenameValue('');
            }
          }
        }}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle
          sx={{
            fontWeight: 600,
            pr: 7
          }}
        >
          {t('flashcards.renameTitle')}
        </DialogTitle>
        <DialogCloseButton onClick={() => setRenameOpen(false)} />
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            size="small"
            label={t('flashcards.collectionName')}
            value={renameValue}
            onChange={(event) => setRenameValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                event.preventDefault();
                handleRename();
              }
            }}
            slotProps={{ htmlInput: { maxLength: MAX_NAME_LENGTH } }}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions
          sx={{
            px: 3,
            pb: 2
          }}
        >
          <Button onClick={() => setRenameOpen(false)} sx={{ textTransform: 'none' }}>
            {t('flashcards.cancel')}
          </Button>
          <Button
            variant="contained"
            onClick={handleRename}
            disabled={!renameValue.trim()}
            sx={{ textTransform: 'none' }}
          >
            {t('flashcards.save')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        slotProps={{
          transition: {
            onExited: () => setPendingDelete(null)
          }
        }}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle
          sx={{
            fontWeight: 600,
            pr: 7
          }}
        >
          {t('flashcards.deleteTitle')}
        </DialogTitle>
        <DialogCloseButton onClick={() => setDeleteOpen(false)} />
        <DialogContent>
          <Typography variant="body1" sx={{ overflowWrap: 'anywhere' }}>
            {t('flashcards.deleteBody', { name: pendingDelete?.name ?? '' })}
          </Typography>
        </DialogContent>
        <DialogActions
          sx={{
            px: 3,
            pb: 2
          }}
        >
          <Button onClick={() => setDeleteOpen(false)} sx={{ textTransform: 'none' }}>
            {t('flashcards.cancel')}
          </Button>
          <Button variant="contained" onClick={handleDelete} sx={{ textTransform: 'none' }}>
            {t('flashcards.delete')}
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
}

export default FlashcardsPage;
