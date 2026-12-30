import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const folder = 'src/content/colaboradores';
const localLogos = readdirSync(folder)
  .filter((file) => file.endsWith('.md'))
  .flatMap((file) => {
    const logo = readFileSync(`${folder}/${file}`, 'utf8').match(/^logo:\s*["']?(\/[^"'\s]+)/m)?.[1];
    return logo ? [{ file, logo }] : [];
  });

describe('Collaborator logos', () => {
  it.each(localLogos)('$file points to an existing file in public/', ({ logo }) => {
    expect(existsSync(`public${logo}`)).toBe(true);
  });
});
