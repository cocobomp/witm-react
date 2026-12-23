import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^([A-Z_]|motion$)', argsIgnorePattern: '^[A-Z]' }],
    },
  },
  {
    // A context and its hook live in one file; these effects follow an outside
    // change (a save, a page change), with one extra render at most.
    files: ['src/contexts/*.jsx', 'src/components/admin/SaveBar.jsx', 'src/components/layout/Header.jsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
      'react-hooks/set-state-in-effect': 'off',
    },
  },
  {
    // Serverless functions, their modules and their tests run on Node.
    files: ['api/**/*.js', 'server/**/*.js', 'test/**/*.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    // One-off scripts run from a terminal.
    files: ['scripts/**/*.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    // Cloudflare Pages Functions run on Workers.
    files: ['functions/**/*.js'],
    languageOptions: {
      globals: { ...globals.serviceworker, HTMLRewriter: 'readonly' },
    },
  },
])
