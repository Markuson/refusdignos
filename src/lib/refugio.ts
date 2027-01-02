const PLACEHOLDER = 'COMPLETAR';

/** The value of an optional refuge field, or `undefined` if it is empty or still a placeholder. */
export function knownValue(value: string | undefined): string | undefined {
  const text = value?.trim();
  return text && text !== PLACEHOLDER ? value : undefined;
}

/** `1265m` and `1265` become `1265 m`. Text that is not a plain number stays as it is. */
export function formatAltitude(altitude: string): string {
  const number = /^\s*(\d+(?:[.,]\d+)*)\s*m?\s*$/i.exec(altitude)?.[1];
  return number ? `${number} m` : altitude;
}

export interface Position {
  lat: number;
  lng: number;
}

/** The position of a refuge, or `undefined` if one of its two numbers is missing. `0` is a number. */
export function mapPosition(
  stored: { lat?: number | null; lng?: number | null } | null | undefined
): Position | undefined {
  const { lat, lng } = stored ?? {};
  return typeof lat === 'number' && typeof lng === 'number' ? { lat, lng } : undefined;
}
