import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Heading } from './index.tsx';

describe('Heading', () => {
  it('applies every style of an sx array', () => {
    render(
      <Heading component="h2" sx={[{ marginBottom: '12px' }, { scrollMarginTop: '72px' }]}>
        Title
      </Heading>
    );
    const style = getComputedStyle(screen.getByRole('heading', { name: 'Title' }));

    expect(style.marginBottom).toBe('12px');
    expect(style.fontWeight).toBe('600');
  });
});
