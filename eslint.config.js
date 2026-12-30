import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores([
    'dist',
    'out',
    '.next*',
    'node_modules',
    'storybook-static',
    'next-env.d.ts',
    'tmp',
    'pdf',
    'coverage',
    // Working files of the learner agents, not in Git.
    '.learners'
  ]),
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  // Runs Prettier as an ESLint rule (`prettier/prettier`) and turns off rules
  // that conflict with Prettier - so formatting issues surface as lint errors.
  eslintPluginPrettierRecommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      '@stylistic': stylistic
    },
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser
    },
    rules: {
      semi: ['error', 'always'],
      'react-hooks/set-state-in-effect': 'error',
      // No parent-relative imports: use the @/ alias for cross-folder imports;
      // only same-folder './' (and downward) relative imports are allowed.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['../*', '../**'],
              message:
                'Avoid parent-relative imports (..). Use the @/ alias instead; only same-folder ./ imports are allowed.'
            }
          ]
        }
      ],
      '@stylistic/member-delimiter-style': [
        'error',
        {
          multiline: {
            delimiter: 'semi',
            requireLast: true
          },
          singleline: {
            delimiter: 'semi',
            requireLast: false
          }
        }
      ]
    }
  },
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: {
      globals: globals.node
    },
    rules: {
      semi: ['error', 'always']
    }
  },
  {
    // Every key of an object with two keys or more is on its own line (`{ vi, en }` texts first of
    // all). Only the break after `{` is asked for: Prettier then splits the keys and keeps them so.
    files: ['**/*.{ts,tsx,js,mjs}'],
    plugins: {
      '@stylistic': stylistic
    },
    rules: {
      '@stylistic/object-curly-newline': [
        'error',
        {
          ObjectExpression: {
            minProperties: 2,
            consistent: true
          }
        }
      ]
    }
  },
  ...storybook.configs['flat/recommended']
]);
