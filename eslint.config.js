import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import { reactRefresh } from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['dist', 'e2e', 'playwright-report', 'test-results', 'Hemant5241']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite({
        allowExportNames: ['useUI', 'useCart', 'useWishlist'],
      }),
    ],
    languageOptions: {
      ecmaVersion: 2023,
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
