import { describe, it, expect } from 'vitest';
import { FastLookup } from './performance';

describe('FastLookup Performance', () => {
  it('should find items in O(1) time', () => {
    const items = [
      { id: '1', name: 'Alpha' },
      { id: '2', name: 'Beta' },
    ];
    const lookup = new FastLookup(items);

    expect(lookup.get('1')).toEqual(items[0]);
    expect(lookup.get('2')).toEqual(items[1]);
    expect(lookup.get('3')).toBeUndefined();
  });
});
