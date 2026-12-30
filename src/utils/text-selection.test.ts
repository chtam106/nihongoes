import { afterEach, describe, expect, it } from 'vitest';
import { endsTextSelection, hasTextSelection } from './text-selection.ts';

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

describe('endsTextSelection', () => {
  afterEach(() => {
    window.getSelection()?.removeAllRanges();
    document.body.innerHTML = '';
  });

  it('stops the click that ends a drag, not Enter or Space', () => {
    document.body.innerHTML = '<div id="a">first</div>';
    const currentTarget = document.getElementById('a') as HTMLElement;
    const text = currentTarget.firstChild as Node;
    window.getSelection()?.setBaseAndExtent(text, 0, text, 3);

    expect(
      endsTextSelection({
        detail: 1,
        currentTarget
      })
    ).toBe(true);
    expect(
      endsTextSelection({
        detail: 0,
        currentTarget
      })
    ).toBe(false);
  });
});
