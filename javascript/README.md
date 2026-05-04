# whitebox-js-fixture-full

Comprehensive JavaScript fixture that triggers **every** whitebox metric the
Testable platform's `wb-cpu-worker` computes for JavaScript.

## Setup

```bash
npm install
```

The committed `package-lock.json` is a placeholder — `npm install` will
regenerate the real lockfile. `npm-audit`, `osv-scanner`, `cyclonedx-npm`,
`npm-ls`, and `npm-outdated` all need that real lockfile.

## Run individual metrics

```bash
npm test               # mocha
npm run coverage       # nyc + mocha (json-summary, lcov, cobertura)
npm run mutation       # stryker (mutates src/discount-engine.js)
npm run duplicates     # jscpd
npm run audit          # npm audit
npm run ls             # npm ls --all
npm run sbom           # cyclonedx-npm
npm run licenses       # license-checker
npm run osv            # osv-scanner (needs binary on PATH)
npm run outdated       # npm outdated
npm run libyear        # libyear
npm run lint           # eslint (uses /opt/tools/whitebox config)
npm run graph          # madge graph
npm run graph-circular # madge --circular
npm run graph-orphans  # madge --orphans
npm run depcruise      # dependency-cruiser
npm run lizard         # lizard (cyclomatic + NLOC, requires `pip install lizard`)
```

## Metrics covered

| Metric                     | Trigger                                                                  |
| -------------------------- | ------------------------------------------------------------------------ |
| lizard                     | `src/high-cognitive.js` (CC >= 10) and `src/lint-violations.js` (NLOC>=50) |
| ESLint core                | `src/lint-violations.js` (no-unused-vars, no-console, eqeqeq)            |
| eslint-plugin-sonarjs      | `src/high-cognitive.js` cognitive complexity >= 15                       |
| eslint-plugin-security     | `src/insecure-handlers.js` (eval, RegExp, exec, dynamic require, allocUnsafe) |
| jscpd                      | `src/duplicate-block-a.js` and `src/duplicate-block-b.js` (35 identical lines) |
| npm-audit / osv-scanner    | lodash 4.17.20, minimist 1.2.5, axios 0.21.0 (known CVEs)                |
| madge circular             | `module-a -> module-b -> module-c -> module-a`                           |
| madge orphan               | `src/orphan-utils.js` not imported anywhere                              |
| dependency-cruiser         | same circular cycle + no-orphans + not-to-test rule                      |
| nyc-mocha coverage         | `test/discount-engine.test.js` covers ~70% of `discount-engine.js`       |
| stryker mutation           | mutates `src/discount-engine.js`; tests kill ~80%                        |
| npm-outdated / libyear     | pinned old versions in `dependencies`                                    |
| npm-ls / cyclonedx / license-checker | automatic from lockfile                                        |
| js-path-coverage / defs-uses | partial coverage of `discount-engine.js` leaves gaps                   |

## Notes

- All sources are CommonJS (`require` / `module.exports`).
- Tests use `assert` from `node:assert/strict`.
- `node_modules/` is intentionally not committed.
