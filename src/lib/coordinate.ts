export const MAX_LATITUDE = 90;
export const MAX_LONGITUDE = 180;

/** A text is what the editor typed when it is not a valid number. It cannot be saved. */
export type Coordinate = number | string | null;

/** The number in a text, `null` if it is empty, or the same text if it is not one decimal number. */
export function parseCoordinate(text: string): Coordinate {
  const trimmed = text.trim();
  if (!trimmed) return null;
  return /^[+-]?\d+(?:[.,]\d+)?$/.test(trimmed) ? Number(trimmed.replace(',', '.')) : text;
}

/** Message for the editor, or `undefined` if the value can be saved. */
export function coordinateError(value: Coordinate, label: string, max: number): string | undefined {
  if (value === null) return undefined;
  if (typeof value === 'string') return `${label} debe ser un solo número, por ejemplo 42.65876.`;
  if (Math.abs(value) > max) return `${label} debe estar entre -${max} y ${max}.`;
  return undefined;
}
