import { describe, expect, it } from 'vitest';
import proyectoPage from '../content/proyecto-page/index.json';
import { DEFAULT_VALUE_ICON, VALUE_ICONS, valueIconName } from './value-icons';

describe('valueIconName', () => {
  it.each(VALUE_ICONS.map(({ value }) => value))('keeps %j', (value) => {
    expect(valueIconName(value)).toBe(value);
  });

  it.each([undefined, '', '🏔️', 'toString'])('shows the default icon for %j', (value) => {
    expect(valueIconName(value)).toBe(DEFAULT_VALUE_ICON);
  });
});

describe('proyecto page content', () => {
  // The admin panel cannot open the page if a stored icon is not one of its options.
  it.each(proyectoPage.valores)('has an icon of the list for "$titulo"', ({ icono }) => {
    expect(VALUE_ICONS.map(({ value }) => value)).toContain(icono);
  });
});
