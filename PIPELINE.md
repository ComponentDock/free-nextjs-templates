# PIPELINE.md — run state

Single-writer pipeline for the Next.js template recreation. One template per
run; update this file at the end of every run.

## State

- **Iteration:** 1 (BOOTSTRAP)
- **Current template:** none — bootstrap run (scaffold + reference app port)
- **Reference app ported:** `apps/expando` (ColorLib "Accordion 05", React
  reference `/root/free-react-templates/apps/expando`) — ported as the working
  example; its `TEMPLATES.md` line stays `- [ ]` (bootstrap generates the whole
  checklist unchecked), the first run may flip it to `[x]`.
- **Last gates (bootstrap):** see below
- **Next action:** claim the first `- [ ]` in `TEMPLATES.md` and implement it
  spec-first (the first unchecked entries are the 404 Error category:
  drift/orbit/vista are React demo names — reuse those names 1:1).

## Gate results

Bootstrap run (2026-12-10), all run for real:

- `npx tsc --noEmit` → exit 0, 0 errors
- `npx eslint .` → exit 0, 0 errors
- `npx vitest run` → 8 test files, 48/48 tests passed; coverage 100%
  statements 27/27, branches 20/20, functions 15/15, lines 27/27
- `npm run build` → exit 0, Next.js 16.5.1 static export; `apps/expando/out/index.html` produced
- `npm run spec:validate` → 1 passed, 0 failed

## Top backlog (first `- [ ]` items in TEMPLATES.md)

1. Colorlib Error 404 1 → React name `drift`
2. Colorlib Error 404 10 → React name `orbit`
3. Colorlib Error 404 11 → React name `vista`

## Open decisions

- **Demo deploy target for the Next.js templates is NOT decided.** No deploy
  workflow, Surge/CNAME/domain config exists in this repo (out of scope for
  bootstrap). Decide before any template is marked deployable.

## Notes

- TEMPLATES.md generated from the React repo's checklist: same categories,
  order, entries and assigned names; every line `- [ ]`; React demo links
  labelled `react demo` (2927 of 2928 — Pricing Table 07 has no React demo yet).
- AGENTS.md could not be created by the bootstrap run: the workspace blocks
  writes to AGENTS.md without interactive approval. The binding rules live in
  `docs/conventions.md` + `docs/verification.md` + `docs/replication.md` for
  now; create AGENTS.md (mirroring those three docs + README) when a run has
  approval available.
