import { describe, expect, it } from 'vitest';
import { createCollection, MAX_NAME_LENGTH } from './collections.ts';

describe('collection names', () => {
  it('drop an emoji the length limit would cut in half', () => {
    const [collection] = createCollection([], `${'a'.repeat(MAX_NAME_LENGTH - 1)}😀`, { id: 'x' });

    expect(collection.name).toBe('a'.repeat(MAX_NAME_LENGTH - 1));
  });
});
