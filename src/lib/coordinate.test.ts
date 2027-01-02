import { describe, expect, it } from 'vitest';
import { coordinateError, parseCoordinate } from './coordinate';

describe('parseCoordinate', () => {
  it.each([
    ['42.65876', 42.65876],
    [' -0.61256 ', -0.61256],
    ['42,65876', 42.65876],
    ['0', 0],
    ['', null],
    ['  ', null],
  ])('reads %j as %j', (text, expected) => {
    expect(parseCoordinate(text)).toBe(expected);
  });

  it.each(['42.65876, 0.36963', '42.65876 N', '1e1', '0x10', '1.234.567', '-'])(
    'keeps the text %j, which is not one number',
    (text) => {
      expect(parseCoordinate(text)).toBe(text);
    }
  );
});

describe('coordinateError', () => {
  it.each([null, 0, 90, -90])('accepts %j as a latitude', (value) => {
    expect(coordinateError(value, 'Latitud', 90)).toBeUndefined();
  });

  it.each([90.00001, -91, '42.65876, 0.36963'])('rejects %j as a latitude', (value) => {
    expect(coordinateError(value, 'Latitud', 90)).toContain('Latitud');
  });
});
