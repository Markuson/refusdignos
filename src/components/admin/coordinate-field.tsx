/**
 * coordinateField: custom Keystatic field for a latitude or a longitude.
 *
 * `fields.number()` shows at most three decimals and writes the rounded number
 * back as soon as the editor leaves the field, which moves a refuge up to 50 m.
 * This field keeps the number exactly as typed. Only for the /keystatic admin.
 */

import { useId, useState } from 'react';
import { coordinateError, parseCoordinate, type Coordinate } from '../../lib/coordinate';

interface CoordinateFieldOptions {
  label: string;
  /** Largest valid absolute value, in degrees. */
  max: number;
}

interface InputProps {
  value: Coordinate;
  onChange: (value: Coordinate) => void;
  autoFocus: boolean;
  forceValidation: boolean;
}

function toText(value: Coordinate): string {
  return value === null ? '' : String(value);
}

/** Keystatic also restores unsaved drafts with it, so an invalid text comes back as it was typed. */
function parseStored(value: unknown): Coordinate {
  if (value === undefined || value === null) return null;
  return typeof value === 'number' ? value : String(value);
}

function CoordinateInput({
  value,
  onChange,
  autoFocus,
  label,
  max,
}: InputProps & CoordinateFieldOptions) {
  const id = useId();
  const [draft, setDraft] = useState(() => toText(value));
  // The form can change the value on its own, for example to discard the changes.
  const text = parseCoordinate(draft) === value ? draft : toText(value);
  const error = coordinateError(value, label, max);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        color: 'var(--kui-color-foreground-neutral)',
        fontFamily: 'var(--kui-typography-font-family-base)',
      }}
    >
      <label htmlFor={id} style={{ fontSize: '14px', fontWeight: 600 }}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        autoFocus={autoFocus}
        value={text}
        aria-invalid={error !== undefined}
        aria-describedby={error && `${id}-error`}
        onChange={(event) => {
          setDraft(event.target.value);
          onChange(parseCoordinate(event.target.value));
        }}
        style={{
          maxWidth: '240px',
          padding: '8px 10px',
          border: `1px solid var(--kui-color-alias-border-${error ? 'invalid' : 'idle'})`,
          borderRadius: '4px',
          background: 'var(--kui-color-background-canvas)',
          color: 'inherit',
          fontFamily: 'inherit',
          fontSize: '14px',
        }}
      />
      {error && (
        <p
          id={`${id}-error`}
          style={{ margin: 0, color: 'var(--kui-color-foreground-critical)', fontSize: '12px' }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function coordinateField({ label, max }: CoordinateFieldOptions) {
  return {
    kind: 'form' as const,
    formKind: undefined,
    label,
    defaultValue: (): Coordinate => null,
    parse: parseStored,
    serialize: (value: Coordinate) => ({ value: value ?? undefined }),
    // Keystatic blocks the save when `validate` throws.
    validate(value: Coordinate): Coordinate {
      const error = coordinateError(value, label, max);
      if (error) throw new Error(error);
      return value;
    },
    reader: { parse: parseStored },
    Input: (props: InputProps) => <CoordinateInput {...props} label={label} max={max} />,
  };
}
