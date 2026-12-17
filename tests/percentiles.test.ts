import { describe, expect, it } from 'vitest';
import { percentile } from '../shared/domain/percentiles';

describe('percentile', () => {
  it('uses nearest-rank without averaging', () => {
    const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(percentile(values, 50)).toBe(5);
    expect(percentile(values, 85)).toBe(9);
    expect(percentile(values, 95)).toBe(10);
  });

  it('handles empty and singleton', () => {
    expect(percentile([], 50)).toBe(0);
    expect(percentile([7], 95)).toBe(7);
  });
});
