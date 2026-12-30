import { afterEach, describe, expect, it } from 'vitest';
import { hasTextSelection } from './text-selection.ts';

describe('hasTextSelection', () => {
  afterEach(() => {
    window.getSelection()?.removeAllRanges();
    document.body.innerHTML = '';
  });

  it('counts only text highlighted inside the element', () => {
    document.body.innerHTML = '<p>question</p><div id="a">first</div><div id="b">second</div>';
    const [a, b] = ['a', 'b'].map((id) => document.getElementById(id) as HTMLElement);
    const select = (from: Node, to: Node) =>
      window.getSelection()?.setBaseAndExtent(from, 0, to, 3);

    expect(hasTextSelection(a)).toBe(false);

    select(a.firstChild as Node, a.firstChild as Node);
    expect(hasTextSelection(a)).toBe(true);
    expect(hasTextSelection(b)).toBe(false);

    select(a.firstChild as Node, b.firstChild as Node);
    expect(hasTextSelection(a)).toBe(false);
    expect(hasTextSelection(b)).toBe(false);
  });
});
