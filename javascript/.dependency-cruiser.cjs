'use strict';

// Dependency-cruiser config that triggers two rule violations on this fixture:
//   1. no-circular: src/module-a.js -> src/module-b.js -> src/module-c.js -> src/module-a.js
//   2. no-orphans:  src/orphan-utils.js is never imported.
//   3. not-to-test: src/module-a.js intentionally requires test/fixtures-helper.js
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment: 'Circular dependencies are forbidden.',
      from: {},
      to: { circular: true }
    },
    {
      name: 'no-orphans',
      severity: 'warn',
      comment: 'Orphan modules are unused dead code.',
      from: {
        orphan: true,
        pathNot: [
          '(^|/)\\.[^/]+\\.(js|cjs|mjs)$',
          '\\.d\\.ts$',
          '(^|/)tsconfig\\.json$',
          '(^|/)(?:babel|webpack)\\.config\\.(js|cjs|mjs)$'
        ]
      },
      to: {}
    },
    {
      name: 'not-to-test',
      severity: 'error',
      comment: 'Source files must not import test files.',
      from: { path: '^src' },
      to: { path: '^test' }
    },
    {
      name: 'no-non-package-json',
      severity: 'error',
      comment: 'Modules must be declared in package.json.',
      from: {},
      to: { dependencyTypes: ['npm-no-pkg', 'npm-unknown'] }
    }
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: false,
    includeOnly: '^(src|test)',
    reporterOptions: {
      dot: { collapsePattern: 'node_modules/[^/]+' }
    }
  }
};
