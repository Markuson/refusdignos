import { describe, expect, it } from 'vitest';
import { formatAltitude, knownValue, mapPosition } from './refugio';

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

describe('mapPosition', () => {
  it.each([
    { lat: 42.65876, lng: 0.36963 },
    { lat: 0, lng: 0.36963 },
    { lat: 42.65876, lng: 0 },
  ])('keeps %j', (stored) => {
    expect(mapPosition(stored)).toEqual(stored);
  });

  it.each([undefined, null, {}, { lat: 42.65876 }, { lng: 0 }, { lat: null, lng: 0.36963 }])(
    'has no position for %j',
    (stored) => {
      expect(mapPosition(stored)).toBeUndefined();
    }
  );
});
