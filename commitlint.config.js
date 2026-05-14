/**
 * Conventional Commits configuration.
 * Allowed types follow the Angular convention plus `chore` and `revert`.
 *
 * Examples:
 *   feat(shell): add command palette
 *   fix(auth): clear error after successful login
 *   chore(deps): bump vite to 8.1
 */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build',
        'chore',
        'ci',
        'docs',
        'feat',
        'fix',
        'perf',
        'refactor',
        'revert',
        'style',
        'test',
      ],
    ],
    'subject-case': [0],
    'header-max-length': [2, 'always', 100],
  },
};
