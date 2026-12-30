import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import astro from 'eslint-plugin-astro';

export default [
  {
    ignores: [
      '**/dist/',
      '**/.astro/',
      '**/.vercel/',
      '**/node_modules/',
      '.claude/',
      '_bmad/',
      '_bmad-output/',
      '.v6-v7-migration-backup-*/',
    ],
  },
  js.configs.recommended,
  ...tsPlugin.configs['flat/recommended'],
  ...astro.configs['flat/recommended'],
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['**/*.cjs', 'scripts/**'],
    languageOptions: {
      globals: {
        Blob: 'readonly',
        FormData: 'readonly',
        console: 'readonly',
        fetch: 'readonly',
        module: 'writable',
        process: 'readonly',
        setTimeout: 'readonly',
      },
    },
  },
  {
    // Astro's documented way to load its generated types.
    files: ['src/env.d.ts', 'keystatic.config.ts'],
    rules: { '@typescript-eslint/triple-slash-reference': 'off' },
  },
];
