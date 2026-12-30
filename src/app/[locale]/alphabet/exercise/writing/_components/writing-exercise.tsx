'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent
} from 'react';
import {
  Box,
  Button,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { alpha } from '@mui/material/styles';
import { focusVisibleSx } from '@/theme/focus.ts';
import CleaningServicesOutlinedIcon from '@mui/icons-material/CleaningServicesOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import UndoOutlinedIcon from '@mui/icons-material/UndoOutlined';
import type { AlphabetCell } from '@/constants/alphabet-charts.ts';
import {
  getAlphabetItems,
  hiraganaChartRows,
  katakanaChartRows
} from '@/constants/alphabet-charts.ts';
import { KanaDisplay } from '@/components/kana-display';
import { useTranslation } from '@/i18n/use-translation.ts';
import { ExercisePageLayout } from '@/features/alphabet/exercise/exercise-page-layout.tsx';
import { SEGMENT_BUTTON_STACK_SPACING } from '@/features/alphabet/exercise/control-styles.ts';
import { buttonSizedSelectSx } from '@/features/alphabet/exercise/control-styles.ts';
import type { Script } from '@/features/alphabet/exercise/exercise-quiz.ts';
import type { WritingMode } from '@/features/alphabet/exercise/exercise-preferences.ts';
import { useWritingExercisePreferences } from '@/features/alphabet/exercise/use-exercise-preferences.ts';
import { StrokeOrderDialog } from '@/components/stroke-order-dialog';
import { elevatedSurfaceSx } from '@/theme/surfaces.ts';

const PEN_WIDTH = 10;
const PEN_COLOR = '#101828';

/** A pen position as a fraction of the canvas width, so a stroke can be redrawn at any size. */
type StrokePoint = { x: number; y: number };

/** Draw a stroke, or the part of one given; a single point (a tap) is a dot. */
function drawStroke(ctx: CanvasRenderingContext2D, points: StrokePoint[], width: number) {
  const [first, ...rest] = points;
  if (!first) {
    return;
  }

  ctx.beginPath();

  if (rest.length === 0) {
    ctx.arc(first.x * width, first.y * width, PEN_WIDTH / 2, 0, Math.PI * 2);
    ctx.fillStyle = PEN_COLOR;
    ctx.fill();
    return;
  }

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = PEN_WIDTH;
  ctx.strokeStyle = PEN_COLOR;
  ctx.moveTo(first.x * width, first.y * width);
  rest.forEach((point) => ctx.lineTo(point.x * width, point.y * width));
  ctx.stroke();
}

/**
 * Run an action once per tap reliably across input types. On touch/pen the
 * action fires on `pointerup` (which lands on the first tap, unlike the
 * synthetic click over the canvas overlay), and the following click is
 * de-duplicated. The flag resets on every `pointerdown` so a missing click
 * never poisons the next tap. Mouse and keyboard fall through to `onClick`.
 */
function useTapAction(action: () => void) {
  const handledRef = useRef(false);

  const onPointerDown = useCallback(() => {
    handledRef.current = false;
  }, []);

  const onPointerUp = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === 'touch' || event.pointerType === 'pen') {
        handledRef.current = true;
        action();
      }
    },
    [action]
  );

  const onClick = useCallback(() => {
    if (handledRef.current) {
      handledRef.current = false;
      return;
    }

    action();
  }, [action]);

  return {
    onPointerDown,
    onPointerUp,
    onClick
  };
}

type WritingCanvasProps = {
  ariaLabel: string;
  clearLabel: string;
  undoLabel: string;
};

function WritingCanvas({ ariaLabel, clearLabel, undoLabel }: WritingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokesRef = useRef<StrokePoint[][]>([]);

  /** Fit the canvas to its size on screen and draw every stroke again. */
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    strokesRef.current.forEach((stroke) => drawStroke(ctx, stroke, width));
  }, []);

  const undoStroke = useCallback(() => {
    strokesRef.current.pop();
    redrawCanvas();
  }, [redrawCanvas]);

  const clearStrokes = useCallback(() => {
    strokesRef.current = [];
    redrawCanvas();
  }, [redrawCanvas]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    redrawCanvas();

    const observer = new ResizeObserver(() => {
      redrawCanvas();
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
    };
  }, [redrawCanvas]);

  /** Add the pen position to the stroke being written and draw only the new part. */
  const addPoint = useCallback((event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const stroke = strokesRef.current.at(-1);
    if (!canvas || !ctx || !stroke) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    stroke.push({
      x: (event.clientX - rect.left) / width,
      y: (event.clientY - rect.top) / width
    });
    drawStroke(ctx, stroke.slice(-2), width);
  }, []);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLCanvasElement>) => {
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      isDrawingRef.current = true;
      strokesRef.current.push([]);
      addPoint(event);
    },
    [addPoint]
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLCanvasElement>) => {
      if (!isDrawingRef.current) {
        return;
      }

      event.preventDefault();
      addPoint(event);
    },
    [addPoint]
  );

  const handlePointerUp = useCallback(() => {
    isDrawingRef.current = false;
  }, []);

  const undoTap = useTapAction(undoStroke);
  const clearTap = useTapAction(clearStrokes);

  return (
    <Box
      sx={[
        elevatedSurfaceSx,
        {
          width: '100%',
          overflow: 'hidden'
        }
      ]}
    >
      <Stack
        direction="row"
        spacing={1}
        sx={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          px: 1,
          py: 0.5,
          bgcolor: (theme) =>
            alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.08 : 0.2)
        }}
      >
        <IconButton
          aria-label={undoLabel}
          size="small"
          {...undoTap}
          sx={{ touchAction: 'manipulation' }}
        >
          <UndoOutlinedIcon sx={{ fontSize: 26 }} />
        </IconButton>
        <IconButton
          aria-label={clearLabel}
          size="small"
          {...clearTap}
          sx={{ touchAction: 'manipulation' }}
        >
          <CleaningServicesOutlinedIcon
            sx={{
              fontSize: 26,
              transform: 'rotate(30deg)'
            }}
          />
        </IconButton>
      </Stack>
      <Box
        component="canvas"
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        sx={{
          display: 'block',
          width: '100%',
          aspectRatio: '1 / 1',
          touchAction: 'none',
          bgcolor: '#ffffff'
        }}
      />
    </Box>
  );
}

type KanaSampleProps = {
  cell: AlphabetCell;
  onSelect: (cell: AlphabetCell) => void;
};

/** A reference glyph in the on-screen (gothic) font; tapping shows its stroke order. */
function KanaSample({ cell, onSelect }: KanaSampleProps) {
  const { t } = useTranslation();

  return (
    <Stack
      spacing={0.5}
      sx={{
        alignItems: 'center',
        width: {
          xs: 46,
          sm: 56
        }
      }}
    >
      <Box
        role="button"
        tabIndex={0}
        aria-label={t('exercise.strokeOrderOf', { char: cell.char })}
        onClick={() => onSelect(cell)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(cell);
          }
        }}
        sx={(theme) => ({
          width: {
            xs: 40,
            sm: 48
          },
          height: {
            xs: 40,
            sm: 48
          },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          borderRadius: 1,
          '&:focus-visible': focusVisibleSx(theme)
        })}
      >
        <KanaDisplay cell={cell} variant="chart" />
      </Box>
    </Stack>
  );
}

/** A shuffled list of all indices 0..length-1 (a fresh deck to draw from). */
function shuffledIndices(length: number): number[] {
  const order = Array.from({ length }, (_, i) => i);

  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  return order;
}

type RomajiPromptPracticeProps = {
  script: Script;
  rowIndex: number | 'all';
};

/** Show a random romaji prompt and let the user write the kana, then reveal it. */
function RomajiPromptPractice({ script, rowIndex }: RomajiPromptPracticeProps) {
  const { t } = useTranslation();
  const items = useMemo(() => {
    if (rowIndex === 'all') {
      return getAlphabetItems(script, 'seion');
    }

    const rows = script === 'hiragana' ? hiraganaChartRows : katakanaChartRows;
    return (rows[rowIndex]?.seion ?? []).filter((cell): cell is AlphabetCell => cell !== null);
  }, [script, rowIndex]);
  // Draw without replacement: each kana appears once per cycle, then the deck
  // reshuffles - so no character repeats until every other one has shown.
  const [draw, setDraw] = useState(() => {
    const deck = shuffledIndices(items.length);
    return {
      index: deck.pop() ?? 0,
      deck
    };
  });
  const [revealed, setRevealed] = useState(false);
  const [round, setRound] = useState(0);
  const [strokeOpen, setStrokeOpen] = useState(false);

  const cell = items[draw.index];

  const handleNext = () => {
    setDraw((previous) => {
      let deck = previous.deck;

      if (deck.length === 0) {
        deck = shuffledIndices(items.length);

        // Avoid repeating the just-shown kana right at the cycle boundary.
        if (deck.length > 1 && deck[deck.length - 1] === previous.index) {
          [deck[deck.length - 1], deck[0]] = [deck[0], deck[deck.length - 1]];
        }
      } else {
        deck = [...deck];
      }

      return {
        index: deck.pop() ?? previous.index,
        deck
      };
    });
    setRevealed(false);
    setRound((previous) => previous + 1);
  };

  if (!cell) {
    return null;
  }

  return (
    <Stack spacing={2} sx={{ alignItems: 'center' }}>
      <Stack spacing={0.5} sx={{ alignItems: 'center' }}>
        <Typography variant="overline" color="text.secondary">
          {t('exercise.writingRomajiPrompt')}
        </Typography>
        <Box sx={{ position: 'relative' }}>
          <Typography
            component="p"
            role="button"
            tabIndex={0}
            aria-label={t('exercise.strokeOrderOf', { char: cell.romaji })}
            onClick={() => setStrokeOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setStrokeOpen(true);
              }
            }}
            sx={(theme) => ({
              fontSize: {
                xs: 48,
                sm: 56
              },
              lineHeight: 1,
              fontWeight: 600,
              cursor: 'pointer',
              borderRadius: 1,
              '&:focus-visible': focusVisibleSx(theme)
            })}
          >
            {cell.romaji}
          </Typography>
          <Typography
            component="p"
            lang="ja"
            role="button"
            tabIndex={revealed ? 0 : -1}
            aria-hidden={!revealed}
            aria-label={t('exercise.strokeOrderOf', { char: cell.char })}
            onClick={() => {
              if (revealed) {
                setStrokeOpen(true);
              }
            }}
            onKeyDown={(event) => {
              if (revealed && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault();
                setStrokeOpen(true);
              }
            }}
            sx={{
              position: 'absolute',
              left: '100%',
              top: '50%',
              transform: 'translateY(-50%)',
              ml: 2,
              fontSize: {
                xs: 48,
                sm: 56
              },
              lineHeight: 1,
              visibility: revealed ? 'visible' : 'hidden',
              cursor: revealed ? 'pointer' : 'default',
              color: 'primary.main'
            }}
          >
            {cell.char}
          </Typography>
        </Box>
      </Stack>

      <WritingCanvas
        key={`${script}:${round}`}
        ariaLabel={t('exercise.writingCanvasAria')}
        clearLabel={t('exercise.writingClear')}
        undoLabel={t('exercise.writingUndo')}
      />

      <Stack direction="row" spacing={1.5} sx={{ width: '100%' }}>
        <Button
          variant="outlined"
          onClick={() => setRevealed((previous) => !previous)}
          sx={{ flex: 1 }}
        >
          {revealed ? t('exercise.writingHideAnswer') : t('exercise.writingReveal')}
        </Button>
        <Button variant="contained" onClick={handleNext} sx={{ flex: 1 }}>
          {t('exercise.writingNext')}
        </Button>
      </Stack>

      <StrokeOrderDialog cell={cell} open={strokeOpen} onClose={() => setStrokeOpen(false)} />
    </Stack>
  );
}

function WritingExercisePage() {
  const { t } = useTranslation();
  const { mode, setMode, script, setScript, row, setRow } = useWritingExercisePreferences();
  const [strokeCell, setStrokeCell] = useState<AlphabetCell | null>(null);

  const rows = useMemo(
    () => (script === 'hiragana' ? hiraganaChartRows : katakanaChartRows),
    [script]
  );
  // Row mode needs a concrete row; the shared "All" maps to the first row here.
  const rowModeIndex = row === 'all' ? 0 : row;
  const safeRowIndex = Math.min(rowModeIndex, rows.length - 1);
  const cells = useMemo(
    () => (rows[safeRowIndex]?.seion ?? []).filter((cell): cell is AlphabetCell => cell !== null),
    [rows, safeRowIndex]
  );

  const handleModeChange = (_event: MouseEvent<HTMLElement>, value: WritingMode | null) => {
    if (value) {
      setMode(value);
    }
  };
  const handleScriptChange = (_event: MouseEvent<HTMLElement>, value: Script | null) => {
    if (value) {
      setScript(value);
    }
  };
  const handleRowChange = (event: SelectChangeEvent<number>) => {
    setRow(Number(event.target.value));
  };
  const goToPreviousRow = () => setRow(Math.max(0, safeRowIndex - 1));
  const goToNextRow = () => setRow(Math.min(rows.length - 1, safeRowIndex + 1));

  const rowLabel = (rowCells: (AlphabetCell | null)[]) => {
    const first = rowCells.find((cell): cell is AlphabetCell => cell !== null);
    if (!first) {
      return t('exercise.rowDefault');
    }
    const name = first.romaji.charAt(0).toUpperCase() + first.romaji.slice(1);
    return t('exercise.rowLabel', {
      name,
      char: first.char
    });
  };

  return (
    <ExercisePageLayout kind="writing">
      <Box
        sx={{
          width: '100%',
          maxWidth: {
            xs: '100%',
            sm: 380,
            md: 420
          },
          mx: 'auto'
        }}
      >
        <Stack spacing={SEGMENT_BUTTON_STACK_SPACING}>
          <ToggleButtonGroup
            exclusive
            fullWidth
            color="primary"
            value={mode}
            onChange={handleModeChange}
            aria-label={t('exercise.writingMode')}
          >
            <ToggleButton value="row">{t('exercise.writingModeRow')}</ToggleButton>
            <ToggleButton value="romaji">{t('exercise.writingModeRomaji')}</ToggleButton>
          </ToggleButtonGroup>

          <ToggleButtonGroup
            exclusive
            fullWidth
            color="primary"
            value={script}
            onChange={handleScriptChange}
            aria-label={t('exercise.script')}
          >
            <ToggleButton value="hiragana">{t('nav.hiragana')}</ToggleButton>
            <ToggleButton value="katakana">{t('nav.katakana')}</ToggleButton>
          </ToggleButtonGroup>

          {mode === 'row' && (
            <FormControl fullWidth sx={buttonSizedSelectSx}>
              <InputLabel id="writing-row-select-label">{t('exercise.writingRow')}</InputLabel>
              <Select<number>
                labelId="writing-row-select-label"
                value={safeRowIndex}
                label={t('exercise.writingRow')}
                onChange={handleRowChange}
              >
                {rows.map((row, index) => (
                  <MenuItem key={index} value={index} lang="ja">
                    {rowLabel(row.seion)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          {mode === 'romaji' && (
            <FormControl fullWidth sx={buttonSizedSelectSx}>
              <InputLabel id="writing-romaji-row-select-label">
                {t('exercise.writingRow')}
              </InputLabel>
              <Select<number | 'all'>
                labelId="writing-romaji-row-select-label"
                value={row}
                label={t('exercise.writingRow')}
                onChange={(event) => setRow(event.target.value as number | 'all')}
              >
                <MenuItem value="all">{t('exercise.allRows')}</MenuItem>
                {rows.map((row, index) => (
                  <MenuItem key={index} value={index} lang="ja">
                    {rowLabel(row.seion)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          {mode === 'row' && (
            <>
              <Stack
                direction="row"
                spacing={{
                  xs: 0,
                  sm: 0.5
                }}
                sx={{ alignItems: 'center' }}
              >
                <IconButton
                  aria-label={t('exercise.writingPreviousRow')}
                  size="small"
                  disabled={safeRowIndex === 0}
                  onClick={goToPreviousRow}
                >
                  <ChevronLeftIcon sx={{ fontSize: 30 }} />
                </IconButton>
                <Stack
                  direction="row"
                  spacing={{
                    xs: 0.25,
                    sm: 0.75
                  }}
                  useFlexGap
                  sx={{
                    flex: 1,
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: 80
                  }}
                >
                  {cells.map((cell) => (
                    <KanaSample
                      key={`${script}:${cell.char}`}
                      cell={cell}
                      onSelect={setStrokeCell}
                    />
                  ))}
                </Stack>
                <IconButton
                  aria-label={t('exercise.writingNextRow')}
                  size="small"
                  disabled={safeRowIndex === rows.length - 1}
                  onClick={goToNextRow}
                >
                  <ChevronRightIcon sx={{ fontSize: 30 }} />
                </IconButton>
              </Stack>

              <WritingCanvas
                key={`${script}:${safeRowIndex}`}
                ariaLabel={t('exercise.writingCanvasAria')}
                clearLabel={t('exercise.writingClear')}
                undoLabel={t('exercise.writingUndo')}
              />
            </>
          )}

          {mode === 'romaji' && (
            <RomajiPromptPractice key={`${script}:${row}`} script={script} rowIndex={row} />
          )}
        </Stack>
      </Box>

      <StrokeOrderDialog
        cell={strokeCell}
        open={Boolean(strokeCell)}
        onClose={() => setStrokeCell(null)}
        cells={cells}
        onSelectCell={setStrokeCell}
      />
    </ExercisePageLayout>
  );
}

export default WritingExercisePage;
