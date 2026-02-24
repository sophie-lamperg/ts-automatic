import eslint from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
import prettier from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tseslint from 'typescript-eslint';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default tseslint.config(
  {
    ignores: [
      'node_modules/',
      'dist/',
      'playwright-report/',
      'playwright-test-results/',
      'launch-html/',
      'devops/',
      '.husky/',
      'pipeline-yamls/',
      '*.yml'
    ]
  },

  eslint.configs.recommended,
  ...tseslint.configs.recommended,

  // -------------------------------------------------------------------
  // 🔥 Playwright TypeScript strict config
  // -------------------------------------------------------------------
  {
    files: ['./playwright/**/*.ts', './playwrightConfigProjects/**/*.ts', './playwright.config.ts'],

    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir: __dirname
      }
    },

    plugins: {
      import: importPlugin
    },

    rules: {
      // ---------------------------
      // TypeScript strict rules
      // ---------------------------
      '@typescript-eslint/await-thenable': 'warn',
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-confusing-void-expression': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-misused-promises': 'warn',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unnecessary-condition': 'warn',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'warn',
      '@typescript-eslint/no-unused-expressions': ['error', { allowTernary: true }],
      '@typescript-eslint/no-unused-vars': ['error', { ignoreRestSiblings: true }],
      '@typescript-eslint/prefer-nullish-coalescing': 'warn',

      // ---------------------------
      // General JS rules
      // ---------------------------
      'arrow-body-style': ['warn', 'as-needed'],
      // ---------------------------
      // Import rules
      // ---------------------------
      'import/no-duplicates': 'error',
      'import/no-extraneous-dependencies': [
        'error',
        {
          devDependencies: ['**/*.ts', '**/*.tsx', 'playwright.config.ts']
        }
      ],
      'import/no-relative-packages': 'error',
      'import/no-self-import': 'error',
      'import/no-unresolved': 'error',
      'import/no-useless-path-segments': 'error',
      'no-duplicate-imports': 'error',

      // ---------------------------
      // Import path rules
      // ---------------------------
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['../**'],
              message: 'Relative parent imports are not allowed. Use absolute or alias paths instead.'
            }
          ]
        }
      ],

      // ---------------------------
      // Perfectionist sorting rules
      // ---------------------------

      'prefer-const': ['error', { destructuring: 'all' }],
      'prefer-spread': 'warn'
    },

    settings: {
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx']
        },
        typescript: {
          alwaysTryTypes: true,
          project: ['./tsconfig.json']
        }
      }
    }
  },

  // -----------------------------
  // prettier plugin
  // -----------------------------
  prettier,
  {
    rules: {
      'prettier/prettier': [
        'error',
        {
          endOfLine: 'lf',
          printWidth: 150,
          singleQuote: true,
          tabWidth: 2,
          trailingComma: 'none'
        }
      ]
    }
  }
);
