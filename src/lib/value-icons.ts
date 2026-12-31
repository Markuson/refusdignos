/** Icons the client can choose for a value: the options of the admin panel and the drawings of ValueIcon.astro. */
export const VALUE_ICONS = [
  { value: 'montana', label: 'Montaña' },
  { value: 'personas', label: 'Personas' },
  { value: 'reciclaje', label: 'Reciclaje' },
  { value: 'corazon', label: 'Corazón' },
  { value: 'herramientas', label: 'Herramientas' },
  { value: 'casa', label: 'Casa' },
  { value: 'hoja', label: 'Hoja' },
] as const;

export type ValueIconName = (typeof VALUE_ICONS)[number]['value'];

export const DEFAULT_VALUE_ICON: ValueIconName = 'montana';

/** The icon of a stored value, or the default one if the value is not in the list. */
export function valueIconName(stored: string | undefined): ValueIconName {
  return VALUE_ICONS.find(({ value }) => value === stored)?.value ?? DEFAULT_VALUE_ICON;
}
