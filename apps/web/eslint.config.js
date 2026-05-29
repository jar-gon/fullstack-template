import js from '@eslint/js';
import globals from 'globals';
import vue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';
import prettierSkipFormatting from '@vue/eslint-config-prettier/skip-formatting';
import autoImportConfig from './.eslintrc-auto-import.json' with { type: 'json' };

export default [
  {
    ignores: [
      '*.sh',
      '*.md',
      '*.woff',
      '*.ttf',
      'node_modules/**',
      '.vscode/**',
      '.idea/**',
      'dist/**',
      'public/**',
      'docs/**',
      'src/assets/**',
      '.husky/**',
      '.local/**',
      'bin/**',
      'Dockerfile',
      '**/*.d.ts',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...vue.configs['flat/recommended'],
  prettierSkipFormatting,
  {
    files: ['**/*.{js,cjs,mjs,ts,tsx,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...autoImportConfig.globals,
        definePage: 'readonly',
        SimpleForm: 'readonly',
        SimpleTable: 'readonly',
      },
    },
    rules: {
      'sort-imports': ['error', { ignoreCase: true, ignoreDeclarationSort: true, allowSeparatedGroups: true }],
      'prefer-destructuring': ['error', { object: true, array: false }],
      'no-var': 'error',
      'prefer-const': 'error',
      'no-duplicate-imports': 'error',
      'default-case': 'error',
      'no-useless-escape': 'error',
      'no-unneeded-ternary': 'error',
      'no-use-before-define': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    rules: {
      'vue/multi-word-component-names': 'off',
      'vue/attributes-order': 'error',
      'vue/attribute-hyphenation': 'error',
      'vue/v-on-event-hyphenation': ['error', 'always', { autofix: true }],
      'vue/component-definition-name-casing': ['error', 'PascalCase'],
      'vue/component-name-in-template-casing': ['error', 'kebab-case', { registeredComponentsOnly: false }],
    },
  },
];
