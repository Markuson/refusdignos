import { describe, expect, it } from 'vitest';
import { formatAltitude, knownValue } from './refugio';

describe('knownValue', () => {
  it('returns the value when there is one', () => {
    expect(knownValue('8 personas')).toBe('8 personas');
  });

  it.each([undefined, '', '  ', 'COMPLETAR'])('treats %j as missing', (value) => {
    expect(knownValue(value)).toBeUndefined();
  });
});

describe('formatAltitude', () => {
  it.each([
    ['1265m', '1265 m'],
    ['1320', '1320 m'],
    ['1640 m', '1640 m'],
    ['1.640m', '1.640 m'],
  ])('shows %j as %j', (altitude, expected) => {
    expect(formatAltitude(altitude)).toBe(expected);
  });

  it.each(['Unos 1600 m', '1600-1700 m', '1640 msnm', 'Por confirmar'])(
    'leaves %j unchanged',
    (altitude) => {
      expect(formatAltitude(altitude)).toBe(altitude);
    }
  );
});
