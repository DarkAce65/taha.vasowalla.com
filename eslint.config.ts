import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { createNodeResolver, importX } from 'eslint-plugin-import-x';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  {
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver(), createNodeResolver()],
    },
  },
  globalIgnores(['dist/*', 'old/*']),
  js.configs.recommended,
  {
    extends: [importX.flatConfigs.recommended],
    languageOptions: { globals: globals.browser },
    rules: {
      eqeqeq: 'warn',
      'guard-for-in': 'error',
      'import-x/first': 'warn',
      'import-x/newline-after-import': 'warn',
      'import-x/no-named-as-default': 'off',
      'import-x/no-named-as-default-member': 'off',
      'import-x/order': [
        'warn',
        {
          'newlines-between': 'always',
          groups: ['builtin', 'external', ['internal', 'parent'], 'sibling', 'index'],
          pathGroups: [
            { pattern: '{uikit,uikit/**}', group: 'external', position: 'before' },
            { pattern: '~/**', group: 'internal' },
          ],
          pathGroupsExcludedImportTypes: ['uikit'],
          alphabetize: { order: 'asc', caseInsensitive: false },
        },
      ],
      'no-console': 'off',
      'no-duplicate-imports': 'warn',
      'no-multiple-empty-lines': ['warn', { max: 1 }],
      'no-shadow': 'error',
      'no-use-before-define': ['error', 'nofunc'],
      'no-var': 'error',
      'object-shorthand': 'warn',
      'one-var': ['warn', 'never'],
      'prefer-const': 'warn',
      'prefer-template': 'warn',
      'sort-imports': ['warn', { ignoreDeclarationSort: true }],
      'spaced-comment': ['warn', 'always', { markers: ['/'] }],
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommendedTypeChecked, importX.flatConfigs.typescript],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { projectService: true },
    },
    rules: {
      '@typescript-eslint/explicit-function-return-type': ['warn', { allowExpressions: true }],
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', caughtErrors: 'none' },
      ],
      '@typescript-eslint/restrict-template-expressions': ['warn', { allowNever: true }],
    },
  },
]);
