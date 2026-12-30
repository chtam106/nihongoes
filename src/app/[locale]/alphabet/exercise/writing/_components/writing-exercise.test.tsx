import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EXERCISE_STORAGE_KEYS } from '@/features/alphabet/exercise/exercise-preferences.ts';
import { messagesIn } from '@/i18n/messages/index.ts';
import WritingExercisePage from './writing-exercise.tsx';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({}),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
  permanentRedirect: vi.fn()
}));

const ctx = {
  setTransform: vi.fn(),
  fillRect: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn()
};
let width = 300;
let resize: () => void = () => {};

beforeEach(() => {
  width = 300;
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        resize = callback;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
  vi.spyOn(HTMLCanvasElement.prototype, 'clientWidth', 'get').mockImplementation(() => width);
  vi.spyOn(HTMLCanvasElement.prototype, 'clientHeight', 'get').mockImplementation(() => width);
  vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockImplementation(
    () => new DOMRect(0, 0, width, width)
  );
  HTMLCanvasElement.prototype.setPointerCapture = vi.fn();
});

afterEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function renderPage() {
  render(
    <NextIntlClientProvider locale="en" messages={messagesIn('en')}>
      <WritingExercisePage />
    </NextIntlClientProvider>
  );
}

function tap(x: number, y: number) {
  const canvas = screen.getByRole('img', { name: 'Writing canvas' });
  // jsdom has no PointerEvent coordinates, a mouse event of the same type carries them.
  fireEvent(
    canvas,
    new MouseEvent('pointerdown', {
      bubbles: true,
      clientX: x,
      clientY: y
    })
  );
  fireEvent(canvas, new MouseEvent('pointerup', { bubbles: true }));
}

describe('writing canvas', () => {
  it('draws a dot for a tap and one undo takes it away', async () => {
    renderPage();
    tap(150, 60);
    expect(ctx.arc).toHaveBeenLastCalledWith(150, 60, 5, 0, Math.PI * 2);

    await userEvent.click(screen.getByRole('button', { name: 'Undo last stroke' }));
    ctx.arc.mockClear();
    act(() => resize());
    expect(ctx.arc).not.toHaveBeenCalled();
  });

  it('draws the strokes again at the new size and can still undo them', async () => {
    renderPage();
    tap(150, 60);
    tap(30, 30);
    ctx.arc.mockClear();
    width = 600;
    act(() => resize());
    expect(ctx.arc.mock.calls.map(([x, y]) => [x, y])).toEqual([
      [300, 120],
      [60, 60]
    ]);

    ctx.arc.mockClear();
    await userEvent.click(screen.getByRole('button', { name: 'Undo last stroke' }));
    expect(ctx.arc.mock.calls.map(([x, y]) => [x, y])).toEqual([[300, 120]]);
  });

  it.each(['Next row', 'Katakana'])('starts blank after %s', async (name) => {
    renderPage();
    tap(150, 60);
    await userEvent.click(screen.getByRole('button', { name }));
    ctx.arc.mockClear();
    act(() => resize());
    expect(ctx.arc).not.toHaveBeenCalled();
  });
});

describe('writing exercise', () => {
  it('still asks a kana when the saved row does not exist', () => {
    window.localStorage.setItem(
      EXERCISE_STORAGE_KEYS.writing,
      JSON.stringify({
        mode: 'romaji',
        script: 'hiragana',
        row: 99
      })
    );
    renderPage();

    expect(screen.getByRole('button', { name: /^Stroke order of [a-z]+$/ })).toBeVisible();
    expect(screen.getByRole('combobox')).toHaveTextContent('All rows');
  });

  it('names the stroke order dialog and keeps the focus on an arrow at both ends', async () => {
    renderPage();
    await userEvent.click(screen.getByRole('button', { name: 'Stroke order of え' }));
    const dialog = within(screen.getByRole('dialog', { name: 'Stroke order' }));

    await userEvent.click(dialog.getByRole('button', { name: 'Next character' }));
    const previous = dialog.getByRole('button', { name: 'Previous character' });
    await waitFor(() => expect(previous).toHaveFocus());

    for (let step = 0; step < 4; step += 1) {
      await userEvent.click(previous);
    }
    expect(dialog.getByRole('button', { name: 'Next character' })).toHaveFocus();
  });
});
