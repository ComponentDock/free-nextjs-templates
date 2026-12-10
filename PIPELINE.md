# PIPELINE.md — run state

Single-writer pipeline for the Next.js template recreation. One template per
run; update this file at the end of every run.

## State

- **Iteration:** 2
- **Current template:** `drift` — DONE (Colorlib Error 404 1, React reference
  `/root/free-react-templates/apps/drift`), spec at
  `openspec/specs/template-drift/spec.md`, `TEMPLATES.md` line flipped `[x]`.
- **Reference app ported:** `apps/expando` (ColorLib "Accordion 05") — its
  `TEMPLATES.md` line was flipped `[x]` in iteration 2 (bootstrap allowed it).
- **Last gates (iteration 2):** see below
- **Next action:** claim the first `- [ ]` in `TEMPLATES.md`
  (Colorlib Error 404 10 → `orbit`) and implement it spec-first, porting
  section-for-section from `/root/free-react-templates/apps/<name>`.

## Gate results

Iteration 2 — `drift` (2026-12-10), all run for real:

- `bash scripts/verify-app.sh drift` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/drift` → 5 test files, 9/9 passed; coverage 100%
    statements 16/16, branches 2/2, functions 10/10, lines 15/15
  - `next build` (drift) → exit 0, `apps/drift/out/index.html` produced
- Full repo `npx vitest run` → 13 test files, 57/57 passed; coverage 100%
  statements 43/43, branches 22/22, functions 25/25, lines 42/42
- Full `npm run build` → exit 0 (expando + drift static exports)
- `npm run spec:validate` → 2 passed, 0 failed
- `grep -ri colorlib apps/drift/` → clean

Bootstrap run (2026-12-10), all run for real:

- `npx tsc --noEmit` → exit 0, 0 errors
- `npx eslint .` → exit 0, 0 errors
- `npx vitest run` → 8 test files, 48/48 tests passed; coverage 100%
  statements 27/27, branches 20/20, functions 15/15, lines 27/27
- `npm run build` → exit 0, Next.js 16.5.1 static export; `apps/expando/out/index.html` produced
- `npm run spec:validate` → 1 passed, 0 failed

## Top backlog (first `- [ ]` items in TEMPLATES.md)

1. Colorlib Error 404 10 → React name `orbit`
2. Colorlib Error 404 11 → React name `vista`
3. Colorlib Error 404 12 → React name `tears`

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
