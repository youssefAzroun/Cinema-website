import prettier from 'eslint-config-prettier';

export default [
  {
    ignores: ['dist/', 'node_modules/', 'coverage/'],
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        document: 'readonly',
        window: 'readonly',
        fetch: 'readonly',
      },
    },
    rules: {
      'no-var': 'error',
      'prefer-const': 'error',
      'no-unused-vars': 'error',
      'no-dupe-keys': 'error',
      'no-console': ['error', { allow: ['error', 'warn'] }],
      camelcase: 'error',
      'id-denylist': ['error', 'arr', 'temp', 'x'],
    },
  },
  prettier,
];
