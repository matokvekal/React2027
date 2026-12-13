import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [js.configs.recommended, reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // Unfinished exercises naturally contain unused variables: warn, don't fail.
      'no-unused-vars': ['warn', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^_' }],
      // Every exercise file exports a demo component plus helpers; that's intentional.
      'react-refresh/only-export-components': 'off',
      // New in eslint-plugin-react-hooks v7. It also flags the classic "set loading at the start of a
      // fetch effect" pattern that sections 8, 9 and 11 teach. Keep it visible as a warning, as a hint
      // to consider deriving state instead (EX-031, EX-044).
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
]);
