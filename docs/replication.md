# Replication — building templates close to identical

How to recreate a ColorLib template faithfully in Next.js. **Every template
implementation MUST follow this process** — the original is the reference, not
the imagination.

## Reference sources (all self-serve, no manual steps)

For any template slug in `TEMPLATES.md`:

1. **Primary reference: the React repo's app source.**
   `/root/free-react-templates/apps/<new-name>/` already implemented this
   design faithfully (React 19 + Vite + Tailwind 4). Port it section-for-section
   (layout, copy, colors, fonts, responsive behaviour), converting:
   - react-router (`<Link>`, `useNavigate`) → `next/link`, `next/navigation`
   - `index.html` entry (title, meta, font `<link>`s) → `app/layout.tsx`
     `metadata` export + `<head>` elements
   - `src/main.tsx` / `src/App.tsx` → `app/layout.tsx` + `app/page.tsx` +
     `src/components/*` (interactive pieces get `'use client'`)
   - `import.meta.env` → `process.env.NEXT_PUBLIC_*` (static export inlines
     these at build time)
   - Vite-specific config (`injectUiSource()` plugin, `vite.config.ts`) →
     `postcss.config.mjs` + explicit `@source` lines in `globals.css`
   Keep static export valid: no server-only APIs, no dynamic routes that need
   a server.
2. **Live preview DOM** — fetch and analyze:
   `https://preview.colorlib.com/theme/<slug>/`
   (e.g. Maze → https://preview.colorlib.com/theme/maze/)
   - This is the REAL rendered template: section order, headings, copy,
     buttons, forms, links. Parse it (curl + grep, or the browser for a visual).
3. **Screenshot** — already in `TEMPLATES.md` next to each item
   (`![preview](https://colorlib.com/wp/wp-content/uploads/sites/2/...jpg)`).
   Open it in the browser and describe the visual design (colors, layout,
   aesthetic) before writing any code.
4. **CSS tokens** — fetch the stylesheet(s) referenced by the preview HTML
   (usually `css/main.css`) and extract:
   - brand colors (`background: #...` on `.banner-area`, `.newsletter-area`, etc.)
   - font family (e.g. `font-family: "Poppins", sans-serif`)
   - button/link styling (radius, padding, hover)
   - section backgrounds (solid, gradient, image)

## Fidelity rules

- **Name it differently**: every recreation MUST get a NEW, original name that
  differs from the ColorLib source (folder `apps/<new-name>`, package
  `@free-nextjs-templates/<new-name>`). Never reuse the source slug/name (e.g.
  ColorLib "Thepetcare" → "Vetly"). The mapping is recorded in the spec and PR:
  `apps/<new-name>` recreates `https://colorlib.com/wp/template/<slug>/`.
  Names are assigned in `TEMPLATES.md` and shared 1:1 with the React repo.
- Match section structure + order 1:1.
- Match the **design tokens**: brand color(s), font, button shapes, spacing
  rhythm, dark/light treatment. Put the brand color in `@theme` and use it via
  Tailwind classes.
- Match **layout**: split heroes, column counts, grid patterns.
- **Never copy assets** (images, fonts files, icons, CSS files). Use:
  - placeholder images: `https://picsum.photos/seed/<template>-<n>/<w>/<h>`
    (deterministic per template)
  - system/Google fonts via `<link>` in `app/layout.tsx`
  - icons from `lucide-react`
- Copy text is fine to paraphrase, but keep the same _kind_ of content
  (headline + subtext + CTA, card title + blurb + link, etc.).
- If the preview is unreachable, fall back to the React app source + screenshot
  as the reference and say so in the PR description.

## Workflow per template

1. Port the React app source; fetch preview HTML + CSS if anything is
   ambiguous; extract structure + tokens (document them in the spec).
2. View the screenshot (browser) and note the visual design in the spec.
3. Write/update `openspec/specs/template-<name>/spec.md` with the REAL section
   list and scenarios.
4. TDD: tests → implementation → 100% coverage.
5. PR/commit description must include: source template, preview URL, design
   tokens used, and what differs (renames, placeholder images, framework
   conversions).
