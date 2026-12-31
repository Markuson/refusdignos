export const MAX_LATITUDE = 90;
export const MAX_LONGITUDE = 180;

/** `null` for an empty text, `NaN` for a text that is not one decimal number. A decimal comma is valid. */
export function parseCoordinate(text: string): number | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  return /^[+-]?\d+(?:[.,]\d+)?$/.test(trimmed) ? Number(trimmed.replace(',', '.')) : NaN;
}

/** Message for the editor, or `undefined` if the value can be saved. */
export function coordinateError(
  value: number | null,
  label: string,
  max: number
): string | undefined {
  if (value === null) return undefined;
  if (Number.isNaN(value)) return `${label} debe ser un solo número, por ejemplo 42.65876.`;
  if (Math.abs(value) > max) return `${label} debe estar entre -${max} y ${max}.`;
  return undefined;
}
