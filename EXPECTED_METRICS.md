# Expected Metrics — JavaScript + TypeScript Whitebox Test Bed

## 1. Overview

This repository is a deterministic, dual-language (JavaScript + TypeScript) test bed for the Testable `wb-cpu-worker` whitebox-metrics pipeline. Each project is hand-shaped to trip every analyzer in its language toolchain (lint, complexity, duplication, dependency graph, SCA, coverage, mutation, dataflow) so that a calibration scan produces a known fingerprint. Concrete, intentional code smells live in named source files (e.g. `discount-engine.js`, `high-cognitive.ts`, `insecure-handlers.js`) so that drift in the pipeline — a missing rule, a renamed metric, a regressed default — surfaces immediately when actual output is diffed against this document.

## 2. How to run

| Project | Command sequence |
|---------|------------------|
| JavaScript | `cd javascript && npm install && npm run lint && npm run coverage && npm run mutation && npm run duplicates && npm run audit && npm run graph-circular && npm run depcruise && npm run lizard` |
| TypeScript | `cd typescript && pnpm install && pnpm exec biome check src && pnpm exec eslint src && pnpm test --coverage && pnpm exec stryker run && pnpm exec jscpd src && pnpm audit` |

Both projects must be installed (`node_modules/` populated) before phase-2b build-required metrics (coverage, mutation, dataflow) will produce values.

---

## 3. Expected JavaScript metric output

### 3.1 lizard (cyclomatic complexity, NLOC, debt)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `cyclomatic_complexity` | `discount-engine.js::applyDiscount` | 12 | Nested if/else chain over tier × coupon × member-status |
| `cyclomatic_complexity` | `high-cognitive.js::classify` | 14 | Nested ternaries + 3-level switch |
| `cyclomatic_complexity` | `insecure-handlers.js::dispatch` | 6 | if/else around eval/exec branches |
| `cyclomatic_complexity` | `lint-violations.js::main` | 4 | Loose `==` and console branches |
| `cyclomatic_complexity_max` | project | 14 | `high-cognitive.js::classify` |
| `cyclomatic_complexity_avg` | project | 5.8 | Weighted across ~16 functions |
| `nloc` | project | ~340 | Sum of 9 src files |
| `lizard.debt_points` | `discount-engine.js::applyDiscount` | 4 | CC > 10 over threshold |
| `lizard.debt_points` | `high-cognitive.js::classify` | 6 | CC > 10 + length |
| `lizard.debt_points_total` | project | 10 | Sum across functions over threshold |

### 3.2 eslint (core rules)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `eslint.no-console` | `lint-violations.js` | 2 | `console.log` calls |
| `eslint.eqeqeq` | `lint-violations.js` | 1 | Loose `==` comparison |
| `eslint.no-unused-vars` | `lint-violations.js` | 2 | Two declared-and-unused locals |
| `eslint.no-eval` | `insecure-handlers.js` | 1 | Direct `eval(userInput)` |
| `eslint.no-implicit-globals` | `orphan-utils.js` | 1 | Bare top-level assignment |
| total ESLint violations | project | ~7 | — |

### 3.3 eslint-plugin-sonarjs (cognitive complexity)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `sonarjs.cognitive-complexity` | `high-cognitive.js::classify` | 18 | Nested ternaries, switch, early returns |
| `sonarjs.cognitive-complexity` | `discount-engine.js::applyDiscount` | 12 | Nested branches |
| `sonarjs.max-switch-cases` | `high-cognitive.js` | 1 | Switch with > default case threshold |
| `sonarjs.no-duplicate-string` | `discount-engine.js` | 1 | Repeated literal `"GOLD"` |
| total sonarjs violations | project | ~3-4 | — |

### 3.4 eslint-plugin-security

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `eslint-security.detect-eval-with-expression` | `insecure-handlers.js` | 1 | `eval(userInput)` |
| `eslint-security.detect-child-process` | `insecure-handlers.js` | 1 | `child_process.exec(userInput)` |
| `eslint-security.detect-non-literal-regexp` | `insecure-handlers.js` | 1 | `new RegExp(userInput)` |
| `eslint-security.detect-non-literal-require` | `insecure-handlers.js` | 1 | `require(variable)` |
| total eslint-security hits | project | 4 | — |

### 3.5 jscpd (copy-paste detector)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `jscpd.duplication` | project | 1 clone (~32 lines) | `duplicate-block-a.js` ↔ `duplicate-block-b.js` |
| `jscpd.duplication_pct` | project | 7-9% | ~32 / ~340 NLOC |

### 3.6 npm-audit

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `npm-audit.sca.known_cve_count` | project | 6-9 | Across lodash 4.17.20, minimist 1.2.5, axios 0.21.0 + transitive |
| `npm-audit.<advisory_id>` (lodash prototype-pollution) | lodash | 1 (high) | CVE-2020-8203 / GHSA |
| `npm-audit.<advisory_id>` (minimist proto-pollution) | minimist | 1 (critical) | CVE-2021-44906 |
| `npm-audit.<advisory_id>` (axios SSRF/leak) | axios | 1-2 (high/moderate) | CVE-2020-28168, CVE-2023-45857 (transitive) |

### 3.7 osv-scanner

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `osv-scanner.vulnerability_count` | project | 8-12 | Same packages as npm-audit, broader DB |
| `osv-scanner.<vuln_id>` (e.g. `GHSA-jf85-cpcp-j695`) | lodash | 1 | Reported per vuln |

### 3.8 madge (module graph)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `madge.module_count` | project | 9 | All `src/*.js` |
| `madge.edge_count` | project | 5-7 | Internal requires |
| `madge.orphan_count` | project | 1 | `orphan-utils.js` |
| `madge.circular_cycle_count` | project | 1 | `module-a → module-b → module-c → module-a` |
| `madge.circular_cycle` | cycle | length 3 | Same |

### 3.9 dependency-cruiser

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `depcruise.module_count` | project | 9 | Same modules |
| `depcruise.dependency_count` | project | 5-7 | Same edges |
| `depcruise.orphan_count` | project | 1 | `orphan-utils.js` |
| `depcruise.invalid_module_count` | project | 1 | Cycle violation flagged |
| `depcruise.no-circular` | rule | 3 | One per edge in the 3-cycle |
| `depcruise.violation_count` | project | 3-4 | Cycle + orphan rule (if enabled) |

### 3.10 npm-outdated / libyear

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `package_outdated` | lodash | true | 4.17.20 vs 4.17.21+ |
| `package_outdated` | minimist | true | 1.2.5 vs 1.2.8+ |
| `package_outdated` | axios | true | 0.21.0 vs 1.x |
| `dependency_outdated_count` | project | 6-9 | Includes devDeps drift |
| `dependency_major_outdated_count` | project | 1-3 | axios 0.x → 1.x is major |
| `package_drift_years` | axios | ~3-5 years | Calendar drift |
| `dependency_drift_total_years` | project | ~6-12 years | Range — see Caveats |

### 3.11 npm-view / npm-ls / cyclonedx-npm / license-checker

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `npm_ls.dependency_count` | project | 200-400 | Full transitive tree |
| `npm_ls.<pkg>` | per direct dep | 1 each | Listed |
| `cyclonedx.component_count` | SBOM | 200-400 | Same as npm_ls |
| `license.MIT` | project | majority (~85%) | MIT-licensed deps |
| `license.ISC` | project | several | nyc, glob, etc. |
| `license.Apache-2.0` | project | a few | Stryker, etc. |
| `license_count` | project | 4-7 distinct | — |

### 3.12 pydriller (code churn)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `code_churn` | per file | 0 | First commit; see Caveats |

### 3.13 nyc-mocha (line/branch/fn/stmt coverage)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `nyc.lines_coverage` | project | ~35-40% | Only `discount-engine.js` and `high-cognitive.js` are under test |
| `nyc.lines_coverage` | `discount-engine.js` | ~70% | Targeted tests |
| `nyc.lines_coverage` | `high-cognitive.js` | ~25% | One smoke test |
| `nyc.lines_coverage` | `insecure-handlers.js` | 0% | Untested |
| `nyc.lines_coverage` | `duplicate-block-a.js` | 0% | Untested |
| `nyc.branches_coverage` | `discount-engine.js` | ~65% | Some branches missed |
| `nyc.functions_coverage` | `discount-engine.js` | ~80% | Most fns hit |
| `nyc.statements_coverage` | `discount-engine.js` | ~70% | — |
| `nyc.line_uncovered` | `discount-engine.js` | 8-12 lines | Specific branches |

### 3.14 js-path-coverage

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `total_paths` | `discount-engine.js` | 18-24 | Combinatorial branch paths |
| `covered_paths` | `discount-engine.js` | 12-16 | ~70% |
| `path_coverage_pct` | project | ~55-65% | Across covered files |
| `js_path.file_path_coverage_pct` | `discount-engine.js` | ~70% | — |
| `js_path.file_path_coverage_pct` | `high-cognitive.js` | ~15-20% | One test only |

### 3.15 js-all-defs-uses (dataflow)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `total_defs` | `discount-engine.js` | 20-30 | Locals + params |
| `covered_defs` | `discount-engine.js` | 14-22 | ~70% |
| `all_definition_coverage_pct` | project | ~60-70% | — |
| `total_def_use_pairs` | `discount-engine.js` | 30-50 | Reaching defs |
| `covered_def_use_pairs` | `discount-engine.js` | ~22-35 | — |
| `all_uses_coverage_pct` | project | ~60-70% | — |

### 3.16 coverage_delta

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `coverage_delta_metric` | project | 0.0 | First scan, no baseline |

### 3.17 stryker-js (mutation)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `stryker.mutation_score` | project | ~75-82% | Targeting `discount-engine.js` |
| `stryker.<mutator>` Killed (ArithmeticOperator, etc.) | `discount-engine.js` | ~30-45 | Per Stryker default mutators |
| `stryker.<mutator>` Survived | `discount-engine.js` | ~6-10 | Branches without assertion strength |
| `stryker.<mutator>` NoCoverage | `high-cognitive.js`, others | ~20-40 | Untested files |
| total mutants generated | project | ~60-100 | Stryker-version-dependent — see Caveats |

---

## 4. Expected TypeScript metric output

### 4.1 biome

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `biome.suspicious.noExplicitAny` | `lint-bait.ts` | 2-3 | Explicit `any` |
| `biome.correctness.noUnusedVariables` | `lint-bait.ts` | 2 | Declared, never read |
| `biome.style.noVar` | `lint-bait.ts` | 1 | `var` declaration |
| `biome.suspicious.noDoubleEquals` | `lint-bait.ts` | 1 | `==` |
| `biome.security.noDangerouslySetInnerHtml` | n/a | 0 | Not a React project |
| total biome diagnostics | project | ~6-8 | — |

### 4.2 ts-eslint-sonarjs

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `ts-eslint-sonarjs.cognitive-complexity` | `high-cognitive.ts::classify` | 17 | Nested ternaries + switch |
| `ts-eslint-sonarjs.cognitive-complexity` | `calculator.ts::compute` | 11 | Nested branches |
| `ts-eslint-sonarjs.no-duplicate-string` | `calculator.ts` | 1 | Repeated literal |
| total ts-eslint-sonarjs hits | project | ~2-3 | — |

### 4.3 ts-eslint-security

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `ts-eslint-security.detect-eval-with-expression` | `security.ts` | 1 | `eval(input)` |
| `ts-eslint-security.detect-non-literal-regexp` | `security.ts` | 1 | `new RegExp(input)` |
| total ts-eslint-security hits | project | 2 | — |

### 4.4 jscpd-ts

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `jscpd_ts.DUPLICATION` | project | 1 clone (~28 lines) | `duplicate-a.ts` ↔ `duplicate-b.ts` |
| `jscpd_ts.duplication_pct` | project | 8-11% | ~28 / ~260 NLOC |

### 4.5 lizard (TS)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `cyclomatic_complexity` | `calculator.ts::compute` | 10 | Branchy arithmetic dispatch |
| `cyclomatic_complexity` | `high-cognitive.ts::classify` | 13 | Nested ternaries/switch |
| `cyclomatic_complexity_max` | project | 13 | `high-cognitive.ts::classify` |
| `cyclomatic_complexity_avg` | project | 5.2 | Across ~12 functions |
| `nloc` | project | ~260 | 9 src files |
| `lizard.debt_points_total` | project | 6-8 | Two functions over threshold |

### 4.6 pnpm-audit

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `pnpm_audit.critical` | project | 1 | minimist 1.2.5 proto-pollution |
| `pnpm_audit.high` | project | 2-3 | lodash 4.17.20, axios 0.21.0 |
| `pnpm_audit.moderate` | project | 1-2 | axios transitive |
| `pnpm_audit.low` | project | 0-1 | — |
| `pnpm_audit.info` | project | 0 | — |

### 4.7 git-churn

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `code_churn` | per file | 0 | No history; see Caveats |

### 4.8 vitest-coverage

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `ts.coverage.lines_pct` | project | ~40-45% | 3 of 9 src files tested |
| `ts.coverage.lines_pct` | `calculator.ts` | ~70% | Targeted tests |
| `ts.coverage.lines_pct` | `utils.ts` | ~80% | Smoke tests cover most |
| `ts.coverage.lines_pct` | `security.ts` | ~30% | One path |
| `ts.coverage.lines_pct` | `high-cognitive.ts` | 0% | Untested |
| `ts.coverage.lines_pct` | `data-flow.ts` | 0% | Untested |
| `ts.coverage.branches_pct` | project | ~35-40% | — |
| `ts.coverage.statements_pct` | project | ~40-45% | — |
| `ts.coverage.functions_pct` | project | ~50-55% | — |
| `vitest.file_lines_coverage` | `calculator.ts` | ~70% | Per-file passthrough |

### 4.9 stryker-ts

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `ts.mutation.score` | project | ~70-78% | Targeting `calculator.ts` |
| `ts.mutation.killed_count` | project | ~25-40 | Default mutators |
| `ts.mutation.survived_count` | project | ~6-10 | Weak assertions on edge cases |
| total mutants | project | ~50-80 | Stryker-version-dependent |

### 4.10 ts-coverage-delta

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `ts.coverage.delta_pct` | project | 0.0 | No baseline |
| `ts.coverage.delta_file_pct` | per file | 0.0 | No baseline |

### 4.11 ts-path-coverage

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `ts.coverage.path_pct` | project | 0.0 | Stub — see Caveats |

### 4.12 ts-all-defs-uses (dataflow)

| Metric | Scope | Expected value | Trigger |
|--------|-------|----------------|---------|
| `ts.def_total` | `data-flow.ts` | 18-26 | Multi-scope defs |
| `ts.def_with_refs` | `data-flow.ts` | 12-18 | Most used |
| `ts.dataflow.all_defs_coverage_pct` | project | 0% (data-flow untested) → ~50-60% across tested files | Mixed |
| `ts.dataflow.all_uses_coverage_pct` | project | ~50-60% | Across `calculator.ts`, `utils.ts` |

---

## 5. Severity-rolled summary

| Project | Critical | High | Moderate | Low | Info |
|---------|----------|------|----------|-----|------|
| JavaScript (npm-audit + eslint-security) | 1 | 3-4 | 2-3 | 0-1 | 0 |
| TypeScript (pnpm-audit + ts-eslint-security) | 1 | 2-3 | 1-2 | 0-1 | 0 |

JS critical: minimist proto-pollution. JS high: lodash, axios SSRF/leak, eval/exec eslint-security. TS critical: minimist proto-pollution. TS high: lodash, axios.

---

## 6. Per-file fingerprint

### JavaScript

| File | Metrics it contributes to |
|------|---------------------------|
| `src/discount-engine.js` | lizard CC/debt, sonarjs cognitive, nyc coverage, js-path-coverage, js-all-defs-uses, stryker mutation (primary target) |
| `src/high-cognitive.js` | lizard CC/debt (max), sonarjs cognitive-complexity, sonarjs max-switch-cases, partial nyc coverage |
| `src/insecure-handlers.js` | eslint no-eval, all 4 eslint-security rules, 0% coverage |
| `src/duplicate-block-a.js` | jscpd duplication source A, 0% coverage |
| `src/duplicate-block-b.js` | jscpd duplication source B, 0% coverage |
| `src/module-a.js` | madge cycle node, depcruise no-circular violation |
| `src/module-b.js` | madge cycle node, depcruise no-circular violation |
| `src/module-c.js` | madge cycle node, depcruise no-circular violation |
| `src/orphan-utils.js` | madge orphan, depcruise orphan, eslint no-implicit-globals |
| `src/lint-violations.js` | eslint no-console, eqeqeq, no-unused-vars |
| `package.json` | npm-audit, osv-scanner, npm-outdated, libyear, npm-view, npm-ls, cyclonedx-npm, license-checker |

### TypeScript

| File | Metrics it contributes to |
|------|---------------------------|
| `src/calculator.ts` | lizard CC, ts-eslint-sonarjs cognitive, vitest coverage, ts-all-defs-uses, stryker (primary mutation target) |
| `src/high-cognitive.ts` | lizard CC max, ts-eslint-sonarjs cognitive-complexity, 0% coverage |
| `src/security.ts` | ts-eslint-security detect-eval, detect-non-literal-regexp, partial coverage |
| `src/utils.ts` | vitest coverage (~80%), helper |
| `src/duplicate-a.ts` | jscpd-ts duplication source A |
| `src/duplicate-b.ts` | jscpd-ts duplication source B |
| `src/data-flow.ts` | ts-all-defs-uses primary subject, 0% coverage |
| `src/orphan.ts` | Unused module — surfaces in dependency graph if a TS depcruise rule is on |
| `src/lint-bait.ts` | biome noExplicitAny, noUnusedVariables, noVar, noDoubleEquals |
| `package.json` | pnpm-audit |

---

## 7. Caveats

- **CVE counts drift with the advisory database.** Numbers above for `npm-audit.sca.known_cve_count`, `osv-scanner.vulnerability_count`, and `pnpm_audit.<severity>` are estimates as of late-2025 advisory data. Re-pull the DB before treating an exact count as a regression.
- **Stryker mutant totals depend on Stryker version and active mutator set.** The expected `stryker.mutation_score` is robust (~75-82% JS, ~70-78% TS) but raw `stryker.<mutator>` Killed/Survived counts will swing ±15 across minor Stryker versions.
- **Path coverage:** `js-path-coverage` is the only path-coverage source for the JavaScript pipeline. The TypeScript `ts-path-coverage` analyzer is currently a stub that always reports `ts.coverage.path_pct = 0.0`; a non-zero value indicates the analyzer was upgraded.
- **libyear values drift with calendar time.** `package_drift_years` and `dependency_drift_total_years` are reported as ranges (e.g. `~2-4 years`, `~6-12 years`) rather than point values because the upstream "current" version moves. A scan a year from now will read higher.
- **pydriller / git-churn requires real git history.** On a fresh clone with a single commit, `code_churn` will be 0 for every file. Populate history (or run after merging real changes) before treating churn metrics as meaningful.
- **Coverage delta metrics** (`coverage_delta_metric`, `ts.coverage.delta_pct`, `ts.coverage.delta_file_pct`) require a stored prior-run baseline. First-scan values are 0.0 by design.
- **License set** depends on the resolved transitive tree. The `license.<type>` table reflects typical npm-ecosystem dependency licenses; exotic licenses (e.g. `CC-BY-4.0`, `BSD-2-Clause`) may appear at low counts.
