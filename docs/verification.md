# Verification — gates, coverage, FAST_MODE

Every change must pass the gates. This document defines them, the commands,
the failure policy, and the coverage contract.

## The gates (run all four before every push)

```bash
npx tsc --noEmit        # 0 errors
npx eslint .            # 0 errors
npx vitest run          # all pass, 100% coverage thresholds met
npm run build           # succeeds; static export produces apps/<app>/out/
```

Or, scoped to one app (FAST_MODE — the local critical path):

```bash
bash scripts/verify-app.sh <app>   # typecheck + lint + 100% coverage tests + next build
```

`npm run gate` runs the same chain repo-wide (typecheck → lint →
test:coverage → build). The same chain can be run locally at any time.

**FAST_MODE** (folded in here rather than a separate doc — this repo has no CI
yet, so the "full gate in CI" split from the React pipeline does not apply):
the local gate is per-app (`scripts/verify-app.sh <app>`, ~1–3 min) so template
throughput is not gated on rebuilding every app; the repo-wide
`npm run gate` is run on demand (bootstrap, scaffold changes, before releases)
and MUST be green whenever the root config, `packages/ui`, or shared tooling
changes. When this repo grows to dozens of apps and gains CI, split the full
gate into a merge gate + nightly sweep like the React pipeline.

## Failure policy

- **Never ignore a failing check.**
- **Never disable a check** (no eslint-disable to silence, no `it.skip`, no
  lowered coverage thresholds, no `ts-ignore`).
- Diagnose the root cause, fix the implementation, re-run the chain.
- If a check is wrong about valid code, fix the configuration — with
  justification, not suppression.

## Coverage semantics

- Thresholds: 100% statements, branches, functions, lines (root
  `vitest.config.ts`, v8 provider, enabled from config so all workspaces share
  a single coverage provider).
- Included: `apps/*/src/**`, `packages/*/src/**`.
- Excluded, with justification (each is framework- or test-generated, no
  executable product code):
  - `**/*.test.*`, `**/__tests__/**`, `**/test/**` — test code itself;
  - `**/*.config.*` — workspace/tool configuration (vitest, next, tsconfig);
  - `**/*.css` — stylesheets, no executable statements;
  - `**/*.d.ts` — TypeScript declaration files, including Next.js's
    generated `next-env.d.ts` (framework-generated ambient types).
- Barrel re-export files (e.g. `packages/ui/src/index.ts`) may show 0% with no
  executable statements — cosmetic, does not affect the 100% aggregate.

## Static export validity

`npm run build` must succeed with `output: 'export'` — this fails the build if
an app uses server-only APIs (`cookies()`, `headers()`, route handlers,
server actions) or dynamic routes needing a server. Fix by porting to static
patterns; never flip `output` off.

## Spec validation

```bash
npm run spec:validate   # openspec validate --specs
```

Run after creating or editing any spec. A failing spec blocks the change.

## Security checks

- No secrets in code, configs, or docs (`.env*` is gitignored).
- New dependencies require justification (see rule 6 in `AGENTS.md` —
  reuse `packages/ui`, avoid new deps).
