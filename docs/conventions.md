# Conventions

Consistent patterns for structure, naming, components, and error handling.

## File structure

- One template = one app folder: `apps/<template-name>/` (kebab-case, matches
  the template name; e.g. `apps/aurora`). Never two templates in one folder.
- **Templates get NEW, original names** — never reuse the ColorLib source name.
  The app folder/package is the NEW name; the source mapping
  (`colorlib.com/wp/template/<slug>/`) is recorded in the spec and PR.
- **New templates must NOT reference ColorLib anywhere in the app code**
  (source files, comments, data, CSS token notes, READMEs). The provenance
  lives ONLY in the spec (`openspec/specs/template-<name>/`), `TEMPLATES.md`,
  and the PR. No `colorlib.com` / `preview.colorlib.com` strings in `apps/*` —
  user-facing or not. Replace provenance comments with design-token notes
  (e.g. "brand palette: #e3c4a8 tan").
- **Every template's footer MUST link `https://www.componentdock.com/`**
  (branded as "Component Dock") — e.g. a "Made with Component Dock" / "More
  templates at Component Dock" line. This replaces any external/attribution
  links in the footer.
- **When creating a new app/workspace, ALWAYS run `npm install` at the repo
  root before committing** so `package-lock.json` registers the new workspace.
  This repo COMMITS `package-lock.json` (unlike the React pipeline's bun.lock
  rule — that rule does not apply here).
- **Never pin an exact React version in an app's `package.json`.** Every app
  declares `"react": "latest"` / `"react-dom": "latest"`. An exact pin while
  the monorepo hoists a newer version installs a second React copy and the
  build renders a blank page that still returns HTTP 200. Check with
  `find apps -maxdepth 3 -type d -name react -path '*node_modules*'` (only
  legitimate hits are none).
- App source layout (Next.js App Router, static export):
  - `next.config.mjs` — `output: 'export'` (static export; no server-only APIs)
  - `postcss.config.mjs` — `@tailwindcss/postcss`
  - `tsconfig.json` — extends `../../tsconfig.base.json`
  - `src/app/layout.tsx` — root layout: `<html>/<body>`, `metadata` export
    (title/description), Google Fonts `<link>`s, imports `globals.css`
  - `src/app/globals.css` — `@import 'tailwindcss'`, `@custom-variant dark`,
    `@theme` tokens, and explicit `@source` lines covering both the app root
    (`@source "../.."`) and `../../packages/ui/src` (Tailwind v4 only auto-scans
    within the app folder — shared `packages/ui` classes would otherwise be
    dropped, same failure mode as the React pipeline's `injectUiSource()`)
  - `src/app/page.tsx` — composes the template's sections (server component
    unless interactivity requires `'use client'`)
  - `src/components/` — section components (`Navbar.tsx`, `Hero.tsx`, ...);
    interactive components carry `'use client'`
  - `src/test/setup.ts` — jest-dom import
- Shared UI lives in `packages/ui/src/` with a `cn.ts` utility and an
  `index.ts` barrel (public API).
- Specs: `openspec/specs/template-<name>/spec.md`.
- Docs: `docs/` (replication, conventions, verification). Repo state:
  `PIPELINE.md` at the root.

## Naming

| Thing              | Convention                   | Example                             |
| ------------------ | ---------------------------- | ----------------------------------- |
| Files/dirs         | kebab-case                   | `apps/aurora`, `contact-form.tsx`   |
| Components         | PascalCase                   | `Navbar`, `ServiceCard`             |
| Functions/vars     | camelCase                    | `handleSubmit`, `isLoading`         |
| Props interfaces   | `XxxProps`                   | `ButtonProps`                       |
| Workspace packages | `@free-nextjs-templates/*`   | `@free-nextjs-templates/aurora`     |
| Test files         | colocated `*.test.tsx`       | `Button.test.tsx` next to source    |
| Git commits        | conventional                 | `feat:`, `fix:`, `test:`, `chore:`  |

## Component patterns

- Function components with typed props (`interface XxxProps`), no default prop
  spreads that lose types.
- Interactive components use the React `useState` patterns below and carry
  `'use client'`; `layout.tsx` / `page.tsx` stay server components when they
  need no interactivity.
- Class names: always through `cn()` from `packages/ui` (clsx + tailwind-merge)
  so variants and overrides compose predictably. Variant maps are typed
  `Record<Variant, string>`.
- Accessibility: semantic elements (`<button>`, `<nav>`, `<main>`, `<label
  htmlFor>`), `aria-label` on icon-only controls, `aria-expanded` on toggles,
  focus-visible rings on interactive elements.
- Dark mode: `dark:` utilities only (class-based variant via
  `@custom-variant dark` in `globals.css`); toggling flips a `.dark` class on
  `document.documentElement` and effects clean up after themselves.

## Effects and derived state

React Compiler rules (`react(purity)`, `react(set-state-in-effect)`) are
errors in this repo. Render the value instead of writing it back from an
effect:

- **Animation fallbacks** (count-ups, reveals): when the browser API that
  drives the animation is missing — `IntersectionObserver` /
  `requestAnimationFrame`, which includes jsdom — derive the final value during
  render rather than `setState`-ing it from the effect:
  `const shown = typeof IntersectionObserver === 'undefined' ? value : display`.
- **Mount-time anchors** (countdown targets): read the clock once in a lazy
  initializer — `const [target] = useState(() => Date.now() + offset)` — never
  `Date.now()`/`Math.random()` in the render body or in a `useMemo`.
- **Prop-driven resets**: adjust during render with a previous-value guard
  (`const [wasOpen, setWasOpen] = useState(open); if (wasOpen !== open) {
  setWasOpen(open); setSubmitted(false) }`) instead of an effect on the prop.
- **Document readiness** (preloaders): keep the `load` listener but derive
  `const hidden = loaded || document.readyState === 'complete'`.

## Error handling

- Forms: validate with zod schemas + react-hook-form patterns where needed;
  show per-field errors; block submit until valid.
- Async actions: try/catch with a user-facing error message; never swallow
  errors silently (log via console.error at minimum).
- Never use `any`; prefer typed error narrowing (`unknown` + type guard).
- Empty/loading/error states for every data-driven section.

## Testing conventions

- Vitest + Testing Library, jsdom, `globals: true` (RTL auto-cleanup).
- Query like a user: `getByRole`, `getByLabelText`, `getByText`; `user-event`
  for interactions.
- One `describe` per component; scenario-style `it` blocks mirroring the spec's
  Gherkin scenarios.
- Coverage must stay 100% lines/functions/branches/statements. If a line is
  genuinely untestable, prefer restructuring over exclusion; only framework
  files are excluded (documented in `docs/verification.md`).

## Git workflow

- Small atomic commits with conventional messages.
- **Push rules:** `git add -A` (never stage `.env`, `node_modules`, `.next`,
  `out`), commit with `git -c core.hooksPath=/dev/null commit -m "<type>:
  <summary>"`, push with `git push --no-verify origin main`. Never force-push,
  never rewrite pushed history. If rejected: `git pull --rebase --no-verify
  origin main`, re-run gates, push again.
- `TEMPLATES.md` statuses: `[ ]` not started · `[~]` in progress · `[x]` done.
  Claim early (commit `[~]` on main before starting), flip to `[x]` when the
  gates are green and pushed.
- Keep `PIPELINE.md` current: iteration count, current template, last gate
  results, top backlog.
