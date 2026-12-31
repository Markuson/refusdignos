import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MAX_LATITUDE, MAX_LONGITUDE } from '../lib/coordinate';

const folder = 'src/content/refugios';
const positions = readdirSync(folder)
  .filter((file) => file.endsWith('.md'))
  .flatMap((file) => {
    const group = readFileSync(`${folder}/${file}`, 'utf8').match(
      /^localizacion:\r?\n((?:[ \t]+.*\r?\n)+)/m
    )?.[1];
    if (!group) return [];
    const number = (key: string) => {
      const value = group.match(new RegExp(`^\\s+${key}:\\s*(\\S+)`, 'm'))?.[1];
      return value === undefined ? undefined : Number(value);
    };
    return [{ file, lat: number('lat'), lng: number('lng') }];
  });

describe('Refuge positions', () => {
  it.each(positions)('$file has valid numbers', ({ lat = 0, lng = 0 }) => {
    expect(Math.abs(lat)).toBeLessThanOrEqual(MAX_LATITUDE);
    expect(Math.abs(lng)).toBeLessThanOrEqual(MAX_LONGITUDE);
  });
});
