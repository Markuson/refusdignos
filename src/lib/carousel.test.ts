import { describe, expect, it } from 'vitest';
import { swipeStep, wrapIndex } from './carousel';

describe('wrapIndex', () => {
  it('moves one slide in each direction', () => {
    expect(wrapIndex(3, 1, 17)).toBe(4);
    expect(wrapIndex(3, -1, 17)).toBe(2);
  });

  it('wraps round at both ends', () => {
    expect(wrapIndex(16, 1, 17)).toBe(0);
    expect(wrapIndex(0, -1, 17)).toBe(16);
  });

  it('stays on the only slide', () => {
    expect(wrapIndex(0, 1, 1)).toBe(0);
    expect(wrapIndex(0, -1, 1)).toBe(0);
  });
});

describe('swipeStep', () => {
  it('goes forward when the finger moves left and back when it moves right', () => {
    expect(swipeStep(-80, 10)).toBe(1);
    expect(swipeStep(80, -10)).toBe(-1);
  });

  it('ignores taps and short movements', () => {
    expect(swipeStep(0, 0)).toBe(0);
    expect(swipeStep(-50, 0)).toBe(0);
    expect(swipeStep(50, 0)).toBe(0);
  });

  it('ignores a mostly vertical scroll', () => {
    expect(swipeStep(-80, 200)).toBe(0);
  });
});
