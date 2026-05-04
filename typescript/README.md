# whitebox-ts-fixture-full

End-to-end TypeScript fixture exercising every whitebox metric the Testable
platform's wb-cpu-worker computes for TypeScript.

## Layout

```
typescript/
  package.json            pnpm-managed; vulnerable deps for pnpm-audit
  tsconfig.json           strict TS
  vitest.config.ts        vitest + v8 coverage
  biome.json              biome lint rules
  .eslintrc.json          ts-eslint with sonarjs + security plugins
  stryker.conf.json       mutation testing config
  src/
    calculator.ts         branchy logic, mutation target, lizard CC trigger
    high-cognitive.ts     cognitive complexity >= 15 for sonarjs
    security.ts           eval, dynamic RegExp, unsafe regex
    utils.ts              clean helpers
    duplicate-a.ts        clone pair A (jscpd-ts)
    duplicate-b.ts        clone pair B (jscpd-ts)
    data-flow.ts          multi-def/multi-use across scopes
    orphan.ts             not imported (orphan)
    lint-bait.ts          biome diagnostics: any, unused, double equals, etc.
  tests/
    calculator.test.ts    ~70% coverage of calculator.ts
    utils.test.ts         smoke
    security.test.ts      one path
```

## Whitebox metric coverage

| Metric                | Trigger                                                  |
|-----------------------|----------------------------------------------------------|
| biome                 | `lint-bait.ts` deliberate diagnostics                    |
| ts-eslint-sonarjs     | `high-cognitive.ts` cognitive complexity >= 15           |
| ts-eslint-security    | `security.ts` eval, dynamic RegExp, unsafe regex         |
| jscpd-ts              | `duplicate-a.ts` and `duplicate-b.ts` near-identical     |
| lizard                | `calculator.evaluate` CC ~12+                            |
| pnpm-audit            | `lodash@4.17.20`, `minimist@1.2.5`, `axios@0.21.0`       |
| git-churn             | covered by repo history                                  |
| vitest-coverage       | `tests/` covers ~70% of `calculator.ts`                  |
| stryker-ts            | `stryker.conf.json` mutates `calculator.ts`              |
| ts-coverage-delta     | git-churn + coverage                                     |
| ts-path-coverage      | branchy code in `calculator.ts` / `data-flow.ts`         |
| ts-all-defs-uses      | `data-flow.ts` multi-def/multi-use                       |

## Commands

```sh
pnpm install
pnpm test:coverage     # vitest with coverage
pnpm lint              # biome
pnpm lint:eslint       # eslint sonarjs + security
pnpm mutate            # stryker
pnpm audit             # pnpm-audit
```

Do NOT run `pnpm install` from the fixture in CI — the metric workers do that
themselves.
