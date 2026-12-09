import { describe, expect, it } from 'vitest';
import { wathen } from 'wathen';

describe('wathen', () => {
  it('should be a function', () => {
    expect(wathen).toBeTypeOf('function');
  });

  it('should estimate 100 for 10', () => {
    expect(Math.abs(wathen(100, 10) - 134)).toBeLessThanOrEqual(1);
  });

  it('should estimate 100 for 6', () => {
    expect(Math.abs(wathen(100, 6) - 120)).toBeLessThanOrEqual(1);
  });
});
