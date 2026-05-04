# testjavascript-typescript

Deterministic JavaScript and TypeScript fixtures for calibrating the Testable
**wb-cpu-worker** whitebox-metric pipeline. Each project is hand-crafted so that
every analyzer in the pipeline produces a non-empty, predictable result.

## Layout

```
.
├── EXPECTED_METRICS.md   # Predicted output for every metric, per project
├── javascript/           # Node.js + mocha + nyc + stryker + jscpd + madge + ...
└── typescript/           # pnpm + vitest + biome + stryker + ts-eslint + ...
```

## Running the JavaScript project

```sh
cd javascript
npm install                 # generates the real package-lock.json
npm run lint                # eslint core + sonarjs + security
npm run coverage            # nyc + mocha
npm run mutation            # stryker
npm run duplicates          # jscpd
npm run audit               # npm audit (CVEs)
npm run graph               # madge graph
npm run graph-circular      # madge cycles
npm run depcruise           # dependency-cruiser violations
npm run lizard              # lizard CC + NLOC (requires `pip install lizard`)
npm run sbom                # cyclonedx SBOM
npm run licenses            # license-checker
npm run libyear             # version drift in years
npm run outdated            # npm outdated
npm run osv                 # osv-scanner (requires osv-scanner on PATH)
```

## Running the TypeScript project

```sh
cd typescript
pnpm install
pnpm exec biome check src   # biome diagnostics
pnpm exec eslint src        # ts-eslint-sonarjs + ts-eslint-security
pnpm test -- --coverage     # vitest + v8 coverage
pnpm exec stryker run       # stryker mutation
pnpm exec jscpd src         # duplication
pnpm audit                  # CVEs
```

## What's exercised

See **EXPECTED_METRICS.md** for the full per-tool, per-file expected output, the
severity-rolled summary, and the per-file fingerprint that maps each `src/`
file to the metrics it contributes to.

## Caveats

- `package-lock.json` (JS) and `pnpm-lock.yaml` (TS) are not committed; run
  `npm install` / `pnpm install` to materialise them. SBOM, audit, ls, outdated
  and licenses all require a real lockfile.
- Vulnerable dependency pins (`lodash@4.17.20`, `minimist@1.2.5`, `axios@0.21.0`)
  are intentional. Do not use this repo as a starting point for any real code.
- pydriller / git-churn need real history; values are 0 on the first scan.
