import { describe, expect, it } from 'vitest';
import { clampIndex } from './photo-viewer';

describe('clampIndex', () => {
  it('moves one photo in each direction', () => {
    expect(clampIndex(1, 1, 8)).toBe(2);
    expect(clampIndex(1, -1, 8)).toBe(0);
  });

  it('stops at both ends', () => {
    expect(clampIndex(7, 1, 8)).toBe(7);
    expect(clampIndex(0, -1, 8)).toBe(0);
  });

  it('stays on the only photo', () => {
    expect(clampIndex(0, 1, 1)).toBe(0);
    expect(clampIndex(0, -1, 1)).toBe(0);
  });
});
