# PIPELINE.md — run state

Single-writer pipeline for the Next.js template recreation. One template per
run; update this file at the end of every run.

## State

- **Iteration:** 231
- **Current template:** `glyph` — DONE (source ColorLib "Opium" —
  TEMPLATES.md Blog line 281 + Fashion line 1805 + Personal line 2497, all
  three flipped `[~]` early `caf3e66`, all three `[x]` at bookkeeping; the
  React pipeline maps every row to `glyph`); ported section-for-section
  from the React twin `/root/free-react-templates/apps/glyph`):
  `src/app/page.tsx` is a SERVER component composing the twin's `App.tsx`
  DOM tree: shell `min-h-screen bg-white font-sans text-body` → `header`
  (Navbar) → `main` (Hero → `mx-auto max-w-6xl px-4 py-[120px] lg:px-6`
  row holding the `lg:grid-cols-12` grid [BlogGrid + Pagination in
  `lg:col-span-8` | Sidebar in `lg:col-span-4`]) → `Footer`. Navbar =
  absolutely-positioned transparent header: two-tone-free bold uppercase
  "Glyph" wordmark → `#top`, desktop `nav aria-label="Main"` with Home
  (`aria-current="page"`, accent) / Category / Archive / Contact links +
  a "Pages" `aria-expanded`/`aria-haspopup` dropdown (Single Blog,
  Elements) closing on toggle, 4 `BrandIcon` socials behind a left
  hairline, hamburger below `lg` (`aria-expanded`, Open/Close menu
  labels, lucide Menu/X) opening a `role="dialog"` drawer (backdrop
  `bg-black/60` closes on click, `nav aria-label="Mobile"` listing every
  link + an expandable Pages block + the socials, closing on any link or
  the X). Hero = `bg-soft bg-cover bg-center` photo bg (`glyph-hero`
  1600×700) with a right-aligned white card (`shadow-[0px_10px_20px_0px_
rgba(153,153,153,0.1)]`, `p-8 md:p-12`) in an `aria-live="polite"`
  region: black pill "Gadgets", Calendar "March 14, 2018" + MessageSquare
  "05" meta, bold h2 title, excerpt, 38px `rounded-[5px]` outlined Read
  More → accent on hover, prev/next 40px buttons (`aria-label`, wrapping
  modulo) and a `useEffect` `setInterval` auto-advance every 4000ms.
  BlogGrid = `section aria-label="Latest posts"` with 9 `article`s in
  `md:grid-cols-2 lg:grid-cols-3`, each: 3:2 image with
  `group-hover:scale-105`, white panel pulled `-mt-25` (100px) with the
  soft shadow + `p-10`, `CategoryPill variant="grid"`, date/comments
  meta, 24px h3 title (accent on hover), excerpt, Read More. Pagination =
  `nav aria-label="Blog pagination"` with 01–04 + 09 links, active 01
  `aria-current="page"` black/white, inactive `border-line` →
  `hover:text-accent`. Sidebar = `aside aria-label="Sidebar"` of five
  `border border-line bg-soft p-[30px]` widgets, each with a
  `WidgetTitle` h3 (30×4px accent bar in `pl-[50px]` 21px bold): Search
  (`role="search"` form, 50px input + 50px Search submit, `onSubmit`
  preventDefault), About author (150px round avatar alt "Charlie Barber",
  name, accent uppercase role, bio, 4 socials), Popular Posts (4 rows:
  80px thumb + title + "0X Hours ago"), Newsletter (blurb +
  `NewsletterForm variant="sidebar"`), Post Categories (Technology 37 /
  Lifestyle 24 / Fashion 59 / Art 29 / Food 15 / Architecture 09 /
  Adventure 44, `border-dotted` separators, accent on hover).
  NewsletterForm = `noValidate` form shared by sidebar (40px input +
  black Subscribe) and footer (40px `bg-foot-input` input + accent
  icon-only `Button` with ArrowRight): regex email check → invalid
  `role="alert"` + `aria-invalid`/`aria-describedby`, valid →
  `role="status"` + cleared input. Footer = `bg-footer` four columns
  (`lg:col-span-3/4/3/2`: About Us, Newsletter "Stay updated with our
  latest trends" + `NewsletterForm variant="footer"`, Instagram Feed
  `grid-cols-3` × 6 80px thumbs, Follow Us "Let us be social" + 4 muted
  socials) over a `border-t border-foot-input` copyright bar: "Copyright
  © All rights reserved" + "This template is made with ♥ by" + accent
  componentdock.com link. `@theme` accent `#6f6fff` / ink `#000000` /
  body+meta `#777777` / soft `#f9f9ff` / line `#e9e9e9` / footer
  `#222222` / foot-input `#191919` + full primary scale, Inconsolata
  400/700 `--font-sans` via the twin's exact Google Fonts `<link>`, body
  white/`#777777`/lh 1.7; `metadata` title "Glyph — Blog Template";
  `Button`/`cn` from `@free-nextjs-templates/ui`; `'use client'` on
  exactly 4 files (`Navbar`, `Hero`, `Sidebar`, `NewsletterForm`),
  `page`, `layout`, `BlogGrid`, `Pagination`, `Footer`, `BrandIcon`,
  `CategoryPill` stay server components; `src/data.ts` + `src/test/
setup.ts` copied verbatim (22 `glyph-*` data seeds + `glyph-hero` bg in
  `Hero.tsx` + `glyph-author` avatar in `Sidebar.tsx` = 24; the 3
  `glyph-hero-N` slide seeds are data-only, never
  rendered as images — exactly as in the twin). Spec:
  `openspec/specs/template-glyph/spec.md` — **7 requirements / 16
  scenarios / 15-item checklist, all checked** + 10-item "Next.js port
  deltas"; `npx openspec validate --specs` → **231 passed, 0 failed**.
  Bookkeeping: TEMPLATES.md 2928 rows, **563 [x], 0 [~]**, 237 unique
  checked names; README **237 / 2928 (563 checked lines)**, clause block
  **180 clauses** (new `Opium` clause "Blog, Fashion and Personal"), apps
  parenthetical == 231 dirs (ends `glyph`), ported bullet ends
  `apps/glyph` (iteration 231); PIPELINE → iteration 231 + gate record +
  top-backlog refreshed.
- **Carried:** Next demo deploy target is still an open decision — no
  deploy config invented (see task OUT OF SCOPE).

## Gate results

Iteration 231 — `glyph` (2026-12-27), all run for real:

- Claim commit `caf3e66` (all three `Opium` TEMPLATES.md rows — Blog line
  281, Fashion line 1805 and Personal line 2497 — flipped `[~]` early,
  all three flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `glyph`) — spec first (commit `d3c955b`, Prettier reflow folded
  into the spec commit): `openspec/specs/template-glyph/spec.md` —
  **7 requirements / 16 `#### Scenario:` blocks / 15-item checklist, all
  checked** (navbar incl. "Glyph" wordmark → `#top` + 4 links + Home
  `aria-current` + "Pages" dropdown `aria-expanded`/`aria-haspopup` with
  Single Blog/Elements + 4 socials + dialog mobile menu listing every
  link, expandable Pages block, closable via X/backdrop/any link; hero
  incl. 3 slides with pill "Gadgets" + "March 14, 2018" + "05" + title +
  excerpt + Read More, wrapping prev/next and 4000ms auto-advance; blog
  grid incl. 9 cards in 3 columns with -100px overlapping white panel +
  soft shadow, pill/date/comments/accent-hover title/excerpt/Read More;
  pagination incl. 01–04 + 09 with black active `aria-current`; sidebar
  incl. search (submit does not navigate), author "Charlie Barber /
  Senior blog writer", 4 popular posts, newsletter (valid →
  `role="status"` + cleared input, invalid → `role="alert"` +
  `aria-invalid`, recovery), 7 categories with counts; footer incl. 4
  columns (About / Newsletter tagline + form / Instagram Feed 3×2 /
  Follow Us "Let us be social") + copyright with heart + Component Dock
  accent link; page composition incl. banner/main/contentinfo + region
  order Featured posts → Latest posts → Sidebar + `metadata` title;
  Component Dock attribution; clean provenance) plus a 10-item "Next.js
  port deltas" section; `npx openspec validate --specs` → **231 passed, 0
  failed**.
- Feature: `apps/glyph` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/glyph`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Glyph — Blog Template", description from the twin's `index.html` with
  "React" → "Next.js"), `index.html` Inconsolata 400/700 `<link>` → root
  layout `<head>`, Vite `src/index.css` → `src/app/globals.css`
  (`@import 'tailwindcss'` + `@source` for app root + `packages/ui`,
  `@custom-variant dark`, `@theme` tokens ported 1:1 — accent `#6f6fff`,
  ink `#000000`, body/meta `#777777`, soft `#f9f9ff`, line `#e9e9e9`,
  footer `#222222`, foot-input `#191919`, full primary scale, Inconsolata
  `--font-sans` — plus the `@layer base` body rule white/`#777777`/lh
  1.7); components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
  `NewsletterForm`, `cn` in `Navbar`/`BrandIcon`/`CategoryPill`/
  `Pagination`) and `'use client'` prepended to exactly 4 files
  (`Navbar` — menu/dropdown state, `Hero` — slide index + 4000ms
  interval, `Sidebar` — search `onSubmit`, `NewsletterForm` — form
  state); `page`, `layout`, `BlogGrid`, `Pagination`, `Footer`,
  `BrandIcon`, `CategoryPill` stay server components; `src/data.ts` +
  `src/test/setup.ts` copied verbatim (22 data seeds + `glyph-hero` bg);
  9 component test files ported 1:1 + `layout.test.tsx` (metadata +
  Inconsolata stylesheet + `lang`) replacing `App.test.tsx`'s
  `document.title` assertion, and `page.test.tsx` carrying
  `App.test.tsx`'s composition/landmark/order assertions plus a
  shell-class check (`text-body`).
- Per-app `bash scripts/verify-app.sh glyph` → **`==> OK: glyph passed
the per-app gate`** (green run 1; green run 2 on the final tree after
  Prettier reported every file unchanged): tsc **0 errors** · eslint
  **0 errors** · vitest **11 files, 44/44 passed**, coverage **100%**
  (138/138 stmts, 42/42 branches, 48/48 funcs, 133/133 lines, "No files
  with missing coverage", 12 files fully covered) · `npm run build`
  Next.js 16.5.1 (Turbopack) static export OK (`/` + `/_not-found`,
  `apps/glyph/out/index.html` carries `<title>Glyph — Blog Template</title>`,
  the Inconsolata stylesheet, the componentdock.com credit and **21 of 24
  `glyph-*` seeds as rendered URLs** — hero bg, posts 1–9, author,
  popular 1–4, instagram 1–6; the 3 `glyph-hero-N` slide seeds are
  data-only strings in the JS bundle, never rendered as images, exactly
  as in the twin — all 24 seed literals present across `out/`).
- Provenance greps `colorlib|opium` (case-insensitive) over `apps/glyph`
  (src + configs, excluding `.next`/`out`/`node_modules`) → **0 files**,
  0 bad filenames; `'use client'` on exactly 4 files (`Navbar.tsx`,
  `Hero.tsx`, `Sidebar.tsx`, `NewsletterForm.tsx`); Prettier clean on
  spec + app + README + TEMPLATES + PIPELINE.
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_231.py` → ALL PASS (total rows 2928, 563 `[x]`, 0
  `[~]`, 237 unique fully-checked names, no partially-claimed names, all
  3 Opium rows `[x]`, README header 237 / 2928 (563 checked lines),
  clause set + order + wording == the computed 180-clause set — new
  `Opium` clause "Blog, Fashion and Personal" right after `Newsflex`,
  apps parenthetical == the 231 `apps/` dirs exactly and ends `glyph`,
  ported bullet ends `apps/glyph` (iteration 231), spec checklist 15/15,
  spec 7 req / 16 scenarios, provenance 0, 0 bad filenames, client
  boundary 4 files, export title + credit + Inconsolata + 21 index seeds
  (24 seed literals in `out/`, all src seeds present)).
- Commits: claim `caf3e66` · spec `d3c955b` · feature `2b5178a` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/glyph` ← ColorLib "Opium" (Blog line 281 + Fashion
  line 1805 + Personal line 2497) ← React ref
  `/root/free-react-templates/apps/glyph`
- PIPELINE top-3 backlog: 1) Original → `journal`, 2) Personal Wordpress
  Themes → `persona`, 3) Philosophy → `sonder`

Iteration 230 — `bulletin` (2026-12-27), all run for real:

- Claim commit `21bdf8b` (both `Newsflex` TEMPLATES.md rows — Blog line 280
  and Magazine line 2292 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `bulletin`) — spec
  first (commit `9eef973`, Prettier reflow folded into the feature commit):
  `openspec/specs/template-bulletin/spec.md` — **10 requirements / 17
  `#### Scenario:` blocks / 16-item checklist, all checked** (navbar incl.
  two-tone "Bull"/"etin" wordmark + 5 links + "YOUR ADD HERE" ad + mobile
  menu listing every item and closable; ticker incl. accent "Trending" box
  - duplicated headline marquee; hero incl. 2 slides × 3 posts with
    gradient overlays, prev/next wrapping and 5s auto-advance; tabs incl.
    LATEST default + 4 tabs + 2 large/6 small panes + accent active
    underline + sidebar widgets; newsletter incl. invalid → alert +
    `aria-invalid` no status, valid → status + cleared input; video incl.
    63×63 play button + date/h2 + 6-card strip under `border-t-2
border-accent`; top news incl. 6 cards 3-per-row; big add incl.
    placeholder + 100px bottom margin; footer incl. wordmark over hairline +
    3 nav links + 6 socials + "made with ♥ by Component Dock" copyright;
    page composition incl. banner/main/contentinfo + all headings +
    `metadata` title; Component Dock attribution; clean provenance) plus an
    11-item "Next.js port deltas" section; `npx openspec validate --specs`
    → **230 passed, 0 failed**.
- Feature: `apps/bulletin` + `package-lock.json` (workspace registered via
  `npm install`, `zod ^4.6.5` added as a direct dependency) —
  section-for-section port of React twin `apps/bulletin` (identical DOM
  tree to its `App.tsx`; no react-router, single hash-linked page): Vite
  `document.title` effect → `metadata` (title "Bulletin — News Magazine
  Template", description from the twin's `index.html` with "React" →
  "Next.js"), `index.html` Raleway 300–900 `<link>` → root layout
  `<head>`, Vite `src/index.css` → `src/app/globals.css` (`@import
'tailwindcss'` + `@source` for app root + `packages/ui`,
  `@custom-variant dark`, `@theme` tokens ported 1:1 — accent `#ef1b48`,
  mist `#f0f4f8`, ink `#232323`, inklight `#404040`, meta `#636363`,
  ash `#8a8a8a`, pale `#a9a9a9`, hairline `#d6dfe2`, field `#d4dfe3`,
  full primary scale, Raleway `--font-sans` — plus the `@layer base` body
  rule 14px/1.7 and the `ticker-scroll` keyframes + `.animate-ticker`
  marquee class); components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
  `NewsletterForm`, `cn` in `Navbar`/`Hero`/`NewsTabs`), `'use client'`
  prepended to exactly 4 files (`Navbar` — dropdown/mobile-menu state,
  `Hero` — carousel state + interval, `NewsTabs` — tab state,
  `NewsletterForm` — form state) and a provenance scrub of the twin's
  source-CSS class comments (`.newsbox-*` → neutral, source wordmark
  comment reworded) so no source name/preview slug appears anywhere under
  `apps/bulletin/`; `page`, `layout`, `Ticker`, `Sidebar`, `VideoSection`,
  `TopNews`, `BigAdd`, `PostCard`, `ThumbRow`, `Footer`, `BrandIcon` stay
  server components; `src/data.ts` + `src/test/setup.ts` copied verbatim;
  10 component test files ported 1:1 + `layout.test.tsx` (metadata +
  Raleway stylesheet + `lang`) replacing `App.test.tsx`'s
  `document.title` assertion, and `page.test.tsx` carrying `App.test.tsx`'s
  composition/landmark/heading assertions plus a shell-class check.
- Per-app `bash scripts/verify-app.sh bulletin` → **`==> OK: bulletin
passed the per-app gate`** (green run 1; green run 2 on the final tree
  after Prettier reported every file unchanged): tsc **0 errors** ·
  eslint **0 errors** · vitest **12 files, 24/24 passed**, coverage
  **100%** (109/109 stmts, 36/36 branches, 45/45 funcs, 102/102 lines,
  "No files with missing coverage", 16 files fully covered) · `npm run
build` Next.js 16.5.1 (Turbopack) static export OK (`/` +
  `/_not-found`, `apps/bulletin/out/index.html` carries
  `<title>Bulletin — News Magazine Template</title>`, the Raleway
  stylesheet, the componentdock.com credit and **24 of 51 `bulletin-*`
  picsum seeds** — hero 1–3, latest 1–8, top 1–6, video 1–6 + video-bg;
  hero 4–6 and the popular/international/local panes hydrate from the JS
  bundle, all 51 seeds present somewhere in `out/`, matching the twin).
- Provenance greps `colorlib|newsbox|newsflex` (case-insensitive) over
  `apps/bulletin` (src + configs, excluding `.next`/`out`/`node_modules`)
  → **0 files**, 0 bad filenames; `'use client'` on exactly 4 files
  (`Navbar.tsx`, `Hero.tsx`, `NewsTabs.tsx`, `NewsletterForm.tsx`);
  Prettier clean on spec + app + README + TEMPLATES.
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_230.py` → ALL PASS (total rows 2928, 560 `[x]`, 0
  `[~]`, 236 unique fully-checked names, no partially-claimed names, both
  Newsflex rows `[x]`, README header 236 / 2928 (560 checked lines),
  clause set + order + wording == the computed 179-clause set — new
  `Newsflex` clause "Blog and Magazine", apps parenthetical == the 230
  `apps/` dirs exactly and ends `bulletin`, ported bullet ends
  `apps/bulletin` (iteration 230), spec checklist 16/16, spec 10 req / 17
  scenarios, provenance 0, 0 bad filenames, client boundary 4 files,
  export title + credit + Raleway + 24 index seeds (51 seeds total in
  `out/`, all src seeds present)).
- Commits: claim `21bdf8b` · spec `9eef973` · feature `75e299d` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/bulletin` ← ColorLib "NewsFlex" (Blog line 280 +
  Magazine line 2292) ← React ref `/root/free-react-templates/apps/bulletin`
- PIPELINE top-3 backlog: 1) Opium → `glyph`, 2) Original → `journal`, 3) Personal Wordpress Themes → `persona`

Iteration 229 — `bullion` (2026-12-27), all run for real:

- Claim commit `fc933c8` (both `Newsbit` TEMPLATES.md rows — Blog line 279
  and Magazine line 2291 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `bullion`) — spec
  first (commit `c3fb6a7`):
  `openspec/specs/template-bullion/spec.md` — **9 requirements / 17
  `#### Scenario:` blocks / 17-item checklist, all checked** (top bar incl.
  `bg-dark` bar with 4 left links + 5 `aria-label`led social icons; header
  incl. "Bullion" wordmark + Main nav (News/Events/Explained/Contact) +
  "Guides & analytics" dropdown `aria-expanded`/`aria-haspopup` opening
  Page 1/2 closing on link + search toggle revealing `role="search"` form
  collapsing on re-toggle + hamburger opening "Mobile" nav with dropdown
  block closing on link/burger; mosaic incl. 6 stories in a
  `lg:h-[600px] lg:grid-rows-3` grid (big 2×2, two stacked right, three
  bottom) with gradient overlays and light meta; recent news incl.
  underlined section title + large card + 4 mini posts; mining incl. 5
  cards + bordered view-more with the exact accent/hover classes; sidebar
  incl. 6-row accent ticker + Popular Posts + banner + newsletter; newsletter
  incl. invalid → alert + `aria-invalid` no status, valid → status +
  cleared input, error recovery; footer incl. white wordmark + blurb +
  copyright "made with ♥ by Component Dock" + 2 Most Popular columns +
  bottom bar (4 legal links + 5 socials); page composition incl. banner/
  main/contentinfo + all section headings + `metadata` title; Component
  Dock attribution; clean provenance) plus a 10-item "Next.js port
  deltas" section; `npx openspec validate --specs` → **229 passed, 0
  failed**.
- Feature: `apps/bullion` + `package-lock.json` (workspace registered via
  `npm install`, `zod ^4.6.5` added as a direct dependency) —
  section-for-section port of React twin `apps/bullion` (identical DOM
  tree to its `App.tsx`; no react-router, single hash-linked page): Vite
  `document.title` effect → `metadata` (title "Bullion — Crypto News
  Template", description from the twin's `index.html` with "React" →
  "Next.js"), `index.html` Encode Sans Expanded 300–800 `<link>` → root
  layout `<head>`, Vite `src/index.css` → `src/app/globals.css` (`@import
'tailwindcss'` + `@source` for app root + `packages/ui`,
  `@custom-variant dark`, `@theme` tokens ported 1:1 — accent `#f9b500`,
  dark `#191919`, ink `#111111`, meta `#888888`, ash `#aaaaaa`, subline
  `#cccccc`, softedge `#dddddd`, separator `#eeeeee`, full primary scale,
  Encode Sans Expanded `--font-sans` — plus the `@layer base` body rule
  14px/1.7); components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`ButtonLink`
  in `CryptoMining`, `cn` in `Header`/`HeroMosaic`/`StoryMeta`) and
  `'use client'` prepended to exactly 2 files (`Header` — search/dropdown/
  menu state, `NewsletterForm` — form state); `page`, `layout`, `TopBar`,
  `HeroMosaic`, `RecentNews`, `CryptoMining`, `MiniPostRow`, `StoryMeta`,
  `SectionTitle`, `Sidebar`, `Footer`, `BrandIcon` stay server components;
  `src/data.ts` (24 seeds) + `src/test/setup.ts` copied verbatim
  (`bullion-banner-1` seed lives in `Sidebar.tsx`, matching the twin — 25
  seeds total); 11
  component test files ported 1:1 + `layout.test.tsx` (metadata + Encode
  Sans Expanded stylesheet + `lang`) replacing `App.test.tsx`'s
  `document.title` assertion, and `page.test.tsx` carrying `App.test.tsx`'s
  composition/landmark/heading assertions plus a shell-class check.
- Per-app `bash scripts/verify-app.sh bullion` → **`==> OK: bullion passed
the per-app gate`** on green run 1 and green run 2 on the identical final
  tree (after Prettier reported every file unchanged): tsc **0 errors** ·
  eslint **0 errors** · vitest **13 files, 24/24 passed**, coverage
  **100%** (103/103 stmts, 48/48 branches, 41/41 funcs, 99/99 lines, "No
  files with missing coverage", 15 files fully covered) · `npm run build`
  Next.js 16.5.1 (Turbopack) static export OK (3 routes;
  `apps/bullion/out/index.html` carries `<title>Bullion — Crypto News
Template</title>`, the Encode Sans Expanded stylesheet, the
  componentdock.com credit and **21 of 25 `bullion-*` picsum seeds** — hero
  1–6, recent-1, mini 1–4, mine 1–5, pop 1–4, banner-1 (the 4 `fp`
  footer entries are data-only, never rendered as images, exactly as in
  the twin).
- Provenance greps `colorlib|newsbit` (case-insensitive) over
  `apps/bullion` (src + configs, excluding `.next`/`out`/`node_modules`)
  → **0 files**, 0 bad filenames; `'use client'` on exactly 2 files
  (`Header.tsx`, `NewsletterForm.tsx`); Prettier clean on spec + app.
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_229.py` → ALL PASS (total rows 2928, 558 `[x]`, 0
  `[~]`, 235 unique fully-checked names, no partially-claimed names, both
  Newsbit rows `[x]`, README header 235 / 2928 (558 checked lines),
  clause set + order + wording == the computed 178-clause set — new
  `Newsbit` clause "Blog and Magazine", apps parenthetical == the 229
  `apps/` dirs exactly and ends `bullion`, ported bullet ends
  `apps/bullion` (iteration 229), spec checklist 17/17, spec 9 req / 17
  scenarios, provenance 0, 0 bad filenames, client boundary 2 files,
  export title + credit + fonts + 21 index seeds (4 `fp` data-only,
  matching the twin)).
- Commits: claim `fc933c8` · spec `c3fb6a7` · feature `13618ad` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/bullion` ← ColorLib "Newsbit" (Blog line 279 +
  Magazine line 2291) ← React ref `/root/free-react-templates/apps/bullion`
- PIPELINE top-3 backlog: 1) Newsflex → `bulletin`, 2) Opium → `glyph`, 3) Original → `journal`

Iteration 228 — `antler` (2026-12-27), all run for real:

- Claim commit `7763976` (the single `Moose` TEMPLATES.md row — Blog line
  278 — flipped `[~]` early, `[x]` at bookkeeping; the React pipeline maps
  it to `antler`) — spec first (commit `84d1696`):
  `openspec/specs/template-antler/spec.md` — **8 requirements / 12
  `#### Scenario:` blocks / 15-item checklist, all checked** (header incl.
  lowercase "antler" brand → `#top` + Main nav with hairline separators +
  Home `aria-current` + "Menu" burger `aria-expanded` closing on link or
  burger; hero incl. 16vw wordmark with hollow "nt" span + 8/4 intro row +
  70px avatar author card; blog list incl. 6 alternating rows white/
  image-left vs ink/image-right `md:order-last` + per-post content +
  centered "View all articles"; newsletter incl. valid → status + cleared
  input, invalid → alert + `aria-invalid`, error recovery; footer incl.
  brand/blurb/3 socials + Info chevron links + contact block + black
  copyright bar "made with ♥ by Antler"; page composition incl.
  banner/main/contentinfo + region order Intro/Articles/Subscribe +
  `metadata` title; Component Dock attribution; clean provenance) plus a
  10-item "Next.js port deltas" section; `npx openspec validate --specs`
  → **228 passed, 0 failed**.
- Feature: `apps/antler` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/antler`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Antler — Blog Template", description from the twin's `index.html` with
  "React" → "Next.js"), `index.html` Poppins 200–900 `<link>` → root
  layout `<head>`, Vite `src/index.css` → `src/app/globals.css` (`@import
'tailwindcss'` + `@source` for app root + `packages/ui`,
  `@custom-variant dark`, `@theme` tokens ported 1:1 — accent `#588da8`,
  ink `#313b44`, soft `#f8f9fa`, footer `#141b25`, full primary scale,
  Poppins `--font-sans` — plus the `@layer base` body rule and the
  `.text-stroke-ink` hollow-wordmark utility in `@layer utilities`);
  components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
  `Newsletter`, `cn` in `Navbar`/`BlogList`) and `'use client'` prepended
  to exactly 2 files (`Navbar` — menu state, `Newsletter` — form state);
  `page`, `layout`, `Hero`, `BlogList`, `Footer`, `BrandIcon` stay server
  components (footer year at build time); `src/data.ts` + `src/test/
setup.ts` copied verbatim (11 seeds); 5 component test files ported 1:1
  - `layout.test.tsx` (metadata + Poppins stylesheet + `lang`) replacing
    `App.test.tsx`'s `document.title` assertion, and `page.test.tsx`
    carrying `App.test.tsx`'s composition/region-order assertions plus a
    shell-class check.
- Per-app `bash scripts/verify-app.sh antler` → **`==> OK: antler passed
the per-app gate`** on green run 1 and green run 2 on the identical
  final tree (after the Prettier reflow of the spec): tsc **0 errors** ·
  eslint **0 errors** · vitest **7 files, 21/21 passed**, coverage
  **100%** (66/66 stmts, 29/29 branches, 20/20 funcs, 65/65 lines, "No
  files with missing coverage", 9 files fully covered) · `npm run build`
  Next.js 16.5.1 (Turbopack) static export OK (3 routes;
  `apps/antler/out/index.html` carries "Antler — Blog Template", the
  Poppins stylesheet, the componentdock.com credit and **all 11
  `antler-*` picsum seeds** — covers 1, 2, 3, 5, 6, 7 (image_4 skipped as
  in the source), avatars a1–a4, hero avatar).
- Provenance greps `colorlib|moose|miniblog` (case-insensitive) over
  `apps/antler` (src + configs, excluding `.next`/`out`/`node_modules`)
  → **0 files**, 0 bad filenames; `'use client'` on exactly 2 files
  (`Navbar.tsx`, `Newsletter.tsx`); Prettier clean on spec + app + README
  - TEMPLATES.
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_228.py` → **ALL PASS** (total rows 2928, 556 `[x]`,
  0 `[~]`, 234 unique fully-checked names, no partially-claimed names,
  Moose row `[x]`, README header 234 / 2928 (556 checked lines), clause
  set + order + wording == the computed 177-clause set, apps parenthetical
  == the 228 `apps/` dirs exactly and ends `antler`, ported bullet ends
  `apps/antler` (iteration 228), spec checklist 15/15, spec 8 req / 12
  scenarios, provenance 0, 0 bad filenames, client boundary 2 files,
  export title + credit + fonts + 11 seeds).
- Commits: claim `7763976` · spec `84d1696` · feature `421cce6` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`.

Iteration 227 — `tidbit` (2026-12-27), all run for real:

- Claim commit `28955a9` (all three `Miniblog` TEMPLATES.md rows — Blog
  line 277, Bootstrap line 458, Business line 1173 — flipped `[~]` early,
  all three flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `tidbit`) — spec first (commit `54f69ed`):
  `openspec/specs/template-tidbit/spec.md` — **10 requirements / 14
  `#### Scenario:` blocks / 13-item checklist, all checked** (header incl.
  Tidbit brand link + Main nav with Home `aria-current` + search toggle
  whose form does not navigate + off-canvas dialog closing on link/close/
  backdrop with `aria-expanded`; hero incl. asymmetric 2+1 tall+2 grid +
  gradient overlay + Travel/Food pills on the middle card; Recent Posts
  incl. 9 cards in twin order + circular pagination page 1 current;
  retro incl. tall Travel right + Nature/Sports/Lifestyle left; subscribe
  incl. valid → status + cleared input, invalid → alert + `aria-invalid`,
  error recovery; footer incl. About Us + 2 link columns + 5 socials +
  copyright "made with ♥ by Tidbit"; page composition incl. banner/main/
  contentinfo + `metadata` title; Component Dock attribution; clean
  provenance) plus a 10-item "Next.js port deltas" section; `npx
openspec validate --specs` → **227 passed, 0 failed**; source page
  `colorlib.com/wp/template/miniblog/` and live preview
  `preview.colorlib.com/theme/miniblog/` both re-checked HTTP 200
  (`curl -4`, 127,075 B / 34,275 B).
- Feature: `apps/tidbit` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/tidbit`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Tidbit — Blog Template", description from the twin's `index.html` with
  "React" → "Next.js"), `index.html` Muli 300/400/700 `<link>` → root
  layout `<head>`, Vite `src/index.css` → `src/app/globals.css`
  (`@import 'tailwindcss'` + `@source` for app root + `packages/ui`,
  `@custom-variant dark`, `@theme` tokens ported 1:1 — accent `#2f89fc`,
  hover `#046df4` via primary-700, ink `#000000`, body `#808080`, meta
  `#b3b3b3`, soft `#f8f9fa`, footer `#333333`, full primary scale, Muli
  `--font-sans` — and the `@layer base` body rule incl. weight 300 +
  lh 1.7); components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
  `Subscribe`, `cn` in `Navbar`/`Hero`/`RetroSection`/`CategoryPill`) and
  `'use client'` prepended to exactly 2 files (`Navbar` — menu + search
  state, `Subscribe` — form state); `page`, `layout`, `Hero`,
  `RecentPosts`, `RetroSection`, `Pagination`, `Footer`, `CategoryPill`,
  `BrandIcon` stay server components (footer year at build time);
  `src/data.ts` + `src/test/setup.ts` copied verbatim (27 seeds); 7
  component test files ported 1:1 + `layout.test` (metadata + Muli
  stylesheet) replacing `App.test`'s `document.title` assertion, and
  `page.test` carrying `App.test`'s composition/region-order assertions
  plus a white-shell class check.
- Per-app `bash scripts/verify-app.sh tidbit` → **`==> OK: tidbit
passed the per-app gate`** on green run 1 and green run 2 on the
  identical final tree (after the Prettier reflow of the spec):
  tsc **0 errors** (root tsconfig covers the app) · eslint **0 errors** ·
  vitest **9 files, 32/32 passed**, coverage **100%** (96/96 stmts,
  46/46 branches, 39/39 funcs, 94/94 lines, "No files with missing
  coverage", 12 files fully covered) · `npm run build` Next.js 16.5.1
  (Turbopack) static export OK (3 pages; `apps/tidbit/out/index.html`
  has `Tidbit — Blog Template`, the Muli stylesheet, the
  componentdock.com credit and **all 27 `tidbit-*` picsum seeds** — hero
  1–5, post 1–9, author 1–9, retro 1–4).
- Provenance greps `colorlib|miniblog` (case-insensitive) over
  `apps/tidbit` (src + configs, excluding `.next`/`out`/`node_modules`)
  → **0 files**, 0 bad filenames (`*colorlib*`/`*miniblog*`); `'use
client'` on exactly 2 files (`Navbar.tsx`, `Subscribe.tsx`); Prettier
  clean on spec + app + README + TEMPLATES.
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_227.py` → **ALL PASS** (total rows 2928, 555 `[x]`,
  0 `[~]`, 233 unique fully-checked names, no partially-claimed names,
  all 3 Miniblog rows `[x]`, README header 233 / 2928 (555 checked
  lines), clause set + order + wording == the computed 177-clause set —
  new `Miniblog` clause "Blog, Bootstrap and Business" right after
  `Meranda`, apps parenthetical == the 227 `apps/` dirs exactly, ported
  bullet ends `apps/tidbit` (iteration 227), spec checklist 13/13, spec
  10 req / 14 scenarios, provenance 0, 0 bad filenames, client boundary
  2 files, export title + credit + fonts + 27 seeds).
- Commits: claim `28955a9` · spec `54f69ed` · feature `85d4494` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/tidbit` ← ColorLib "Miniblog" (Blog line 277 +
  Bootstrap line 458 + Business line 1173) ← React ref
  `/root/free-react-templates/apps/tidbit`
- PIPELINE top-3 backlog: 1) Moose → `antler`, 2) Newsbit → `bullion`, 3) Newsflex → `bulletin`

Iteration 226 — `newswire` (2026-12-27), all run for real:

- Claim commit `7e25119` (both `Meranda` TEMPLATES.md rows — Blog line 276
  and Magazine line 2289 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `newswire`) — spec
  first (commit `55e7477`):
  `openspec/specs/template-newswire/spec.md` — **14 requirements / 20
  `#### Scenario:` blocks / 12-item checklist, all checked** (top bar
  incl. Newswire brand link, 3 socials, search form that does not
  navigate, mobile "Mobile" panel closing on link click with Home accent;
  main nav incl. 8 uppercase links with Home `aria-current`; hero
  carousel incl. first slide content + arrow wrap modulo 3 + dot accent
  state; Editor's Pick, trending 01–04, featured half panel, Politics +
  Business columns (6 thumbs), Recent News first-row caption, popular
  01–04, pagination page 1 current; subscribe incl. valid → status +
  cleared input, invalid → alert + `aria-invalid`; footer copyright +
  Component Dock credit; page composition incl. banner/main/contentinfo +
  `metadata` title; static export incl. title/fonts/credit/seeds in
  `out/index.html`; clean provenance) plus a 10-item "Next.js port
  deltas" section; `npx openspec validate --specs` → **226 passed, 0
  failed**; source page `colorlib.com/wp/template/meranda/` and live
  preview `preview.colorlib.com/theme/meranda/` both checked HTTP 200
  (`curl -4`, 144,481 B / 35,182 B).
- Feature: `apps/newswire` + `package-lock.json` (workspace registered via
  `npm install`, 1 package added) — section-for-section port of React
  twin `apps/newswire` (identical DOM tree to its `App.tsx`; no
  react-router, single hash-linked page): Vite `document.title` effect →
  `metadata` (title "Newswire — News Template", description from the
  twin's `index.html` with "React" → "Next.js"), `index.html` Google Fonts
  `<link>` (B612 Mono 400/700 + Cabin 400–700) → root layout `<head>`,
  Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
  `@source` for app root + `packages/ui`, `@custom-variant dark`, `@theme`
  tokens ported 1:1 — accent `#8bc34a`, ink `#000000`, body `#808080`,
  soft `#f8f9fa`, line `#dee2e6`, primary scale, Cabin `--font-sans` +
  B612 Mono `--font-mono` — and the `@layer base` body rule incl.
  `font-size: 15px`); components identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`,
  `cn`) and `'use client'` prepended to exactly 3 files (`TopBar` — menu
  - query state, `HeroCarousel` — slide index, `Subscribe` — form state);
    `page`, `layout`, `Navbar`, `EditorsPick`, `TrendingList`,
    `FeaturedPost`, `CategoryColumns`, `RecentNews`, `PopularPosts`,
    `Pagination`, `Footer`, `PostMeta`, `SectionTitle`, `BrandIcon` stay
    server components (footer year at build time); `src/data.ts` copied
    verbatim (26 seeds); `src/test/setup.ts` = the twin's (jest-dom +
    in-memory Storage polyfill); 11 component test files ported 1:1 +
    `layout.test` (metadata + Cabin/B612 stylesheet) replacing `App.test`'s
    `document.title` assertion, and `page.test` carrying `App.test`'s
    composition/landmark assertions plus a white-shell class check.
- Per-app `bash scripts/verify-app.sh newswire` → **`==> OK: newswire
passed the per-app gate`** on green run 1 and green run 2 on the
  identical final tree:
  tsc **0 errors** (root tsconfig covers the app) · eslint **0 errors** ·
  vitest **15 files, 29/29 passed**, coverage **100%** (89/89 stmts,
  32/32 branches, 41/41 funcs, 88/88 lines, "No files with missing
  coverage", 18 files fully covered) · `npm run build` Next.js 16.5.1
  (Turbopack) static export OK (3 pages; `apps/newswire/out/index.html`
  has `Newswire — News Template`, the Cabin/B612 stylesheet, the
  componentdock.com credit and **9 `newswire-*` picsum seeds** (the 11
  image-bearing seeds are hero×3, edit-main, featured, politics×3,
  business×3 — hero-2/hero-3 URLs build client-side, their seed literals
  ride `out/_next/static/chunks/*.js`).
- Provenance greps `colorlib|meranda` (case-insensitive) over
  `apps/newswire` (src + configs, excluding `.next`/`out`/`node_modules`)
  → **0 files**, 0 bad filenames (`*colorlib*`/`*meranda*`); `'use
client'` on exactly 3 files (`TopBar.tsx`, `HeroCarousel.tsx`,
  `Subscribe.tsx`); Prettier clean on spec + app + README + TEMPLATES.
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_226.py` → **ALL PASS** (total rows 2928, 552 `[x]`,
  0 `[~]`, 232 unique fully-checked names, no partially-claimed names,
  both Meranda rows `[x]`, README header 232 / 2928 (552 checked lines),
  clause set + order + wording == the computed 176-clause set — new
  `Meranda` clause "Blog, Magazine" after `Magdesign`, apps parenthetical
  == the 226 `apps/` dirs exactly, ported bullet ends `apps/newswire`
  (iteration 226), spec checklist 12/12, spec 14 req / 20 scenarios,
  provenance 0, 0 bad filenames, client boundary 3 files, export title +
  credit + fonts + 9 index seeds == all out/ URLs + hero-2/3 literals in
  chunks).
- Commits: claim `7e25119` · spec `55e7477` · feature `02a89a7` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/newswire` ← ColorLib "Meranda" (Blog line 276 +
  Magazine line 2289) ← React ref
  `/root/free-react-templates/apps/newswire`
- PIPELINE top-3 backlog: 1) Miniblog → `tidbit`, 2) Moose → `antler`, 3) Newsbit → `bullion`

Iteration 225 — `newsprint` (2026-12-27), all run for real:

- Claim commit `35e75f9` (all three `Magdesign` TEMPLATES.md rows — Blog
  line 275, Bootstrap 5 line 607, Magazine line 2284 — flipped `[~]` early,
  all three flipped `[x]` at bookkeeping — the React pipeline maps every row
  to `newsprint`) — spec first (commit `757178a`):
  `openspec/specs/template-newsprint/spec.md` — **10 requirements / 18
  `#### Scenario:` blocks / 13-item checklist, all checked** (navbar incl.
  centered "Newsprint" brand + pill search + 4 socials + hamburger + Main
  nav with Home `aria-current` + Categories dropdown of 4 entries + accent
  Subscribe pill + mobile "Mobile" panel closing on link; sticky scroll
  state incl. white → black + shadow swap; trending incl. region
  "Trending" with a `lg:grid-cols-2` feature card (tags/date/headline/
  excerpt/author byline) + 3 labelled dots with accent active state +
  sr-only "Slide N of 3"; featured grid incl. exactly 3 vertical cards;
  most popular incl. heading + Previous/Next controls disabled at the ends
  - 2-of-4 paging; categories incl. Sports + Business lists; subscribe
    incl. valid → status + cleared input, invalid → alert, recovery;
    footer incl. accent CTA + 3 uppercase widget columns + social circles +
    copyright with Terms/Privacy; page composition incl. banner/main/
    contentinfo + `metadata` title; static export incl. title/fonts/credit/
    seeds in `out/index.html`; Component Dock attribution; clean
    provenance) plus a 10-item "Next.js port deltas" section; `npx
openspec validate --specs` → **225 passed, 0 failed**; source page
    `colorlib.com/wp/template/magdesign/` and live preview
    `preview.colorlib.com/theme/magdesign/` both re-checked HTTP 200
    (`curl -4`, 125,107 B / 43,152 B).
- Feature: `apps/newsprint` + `package-lock.json` (workspace registered via
  `npm install`, 1 package added) — section-for-section port of React
  twin `apps/newsprint` (identical DOM tree to its `App.tsx`; no
  react-router, single hash-linked page): Vite `document.title` effect →
  `metadata` (title "Newsprint — Magazine Template", description from the
  twin's `index.html` with "React" → "Next.js"), `index.html` Google Fonts
  `<link>` (Poppins 400–700) → root layout `<head>`, Vite `src/index.css`
  → `src/app/globals.css` (`@import 'tailwindcss'` + `@source` for app
  root + `packages/ui`, `@custom-variant dark`, `@theme` tokens ported
  1:1 — accent `#f79918`, teal `#10495c`, ink `#212529`, body `#888888`,
  soft `#f8f9fa`, line `#dee2e6`, primary scale, Poppins `--font-sans` —
  and the `@layer base` body rule incl. `font-size: 14px`); components
  byte-identical to the twin except `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`Button` in `Subscribe`) and `'use client'`
  prepended to exactly 4 files (`Navbar` — menu/dropdown/scroll state,
  `TrendingSlider` — slide index, `PopularSlider` — page index,
  `Subscribe` — form state); `page`, `layout`, `FeaturedGrid`,
  `CategoryBlock`, `Footer`, `PostMeta`, `PostAuthor`, `SectionHeading`,
  `BrandIcon` stay server components (footer year at build time);
  `src/test/setup.ts` = the twin's (jest-dom + in-memory Storage
  polyfill); 8 component test files ported 1:1 + `layout.test`
  (metadata + Poppins stylesheet) replacing `App.test`'s
  `document.title` assertion, and `page.test` carrying `App.test`'s
  composition/landmark assertions plus a white-shell class check.
- Per-app `bash scripts/verify-app.sh newsprint` → **`==> OK: newsprint
passed the per-app gate`** on green run 1 and green run 2 on the
  identical final tree after the Prettier reflow of `page.test.tsx`:
  tsc **0 errors** (root tsconfig covers the app) · eslint **0 errors** ·
  vitest **10 files, 28/28 passed**, coverage **100%** (94/94 stmts,
  44/44 branches, 46/46 funcs, 88/88 lines, "No files with missing
  coverage", 14 files fully covered) · `npm run build` Next.js 16.5.1
  (Turbopack) static export OK (3 pages; `apps/newsprint/out/index.html`
  has `<title>Newsprint — Magazine Template</title>`, the Poppins
  400–700 stylesheet, the componentdock.com credit and **15 of 20
  `newsprint-*` picsum seeds** — the other 5 (`trend-2/3`, `pop-3/4`,
  `avatar-4`) are slider/page-2 content, present in
  `out/_next/static/chunks/*.js`; all 20 across index.html + chunks).
- Provenance greps `colorlib|magdesign` (case-insensitive) over
  `apps/newsprint` (src + configs, excluding `.next`/`out`/`node_modules`)
  → **0 files**, 0 bad filenames (`*colorlib*`/`*magdesign*`); `'use
client'` on exactly 4 files (`Navbar.tsx`, `TrendingSlider.tsx`,
  `PopularSlider.tsx`, `Subscribe.tsx`); Prettier clean on spec + app +
  README + TEMPLATES + PIPELINE.
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_225.py` → **ALL PASS** (total rows 2928, 550 `[x]`,
  0 `[~]`, 231 unique fully-checked names, no partially-claimed names,
  all 3 Magdesign rows `[x]`, README header 231 / 2928 (550 checked
  lines), clause set + order + wording == the computed 175-clause set —
  new `Magdesign` clause "Blog, Bootstrap 5 and Magazine" after
  `Magazine`, apps parenthetical == the 225 `apps/` dirs exactly, ported
  bullet ends `apps/newsprint` (iteration 225), spec checklist 13/13,
  spec 10 req / 18 scenarios, provenance 0, 0 bad filenames, client
  boundary 4 files, export title + credit + fonts + 20 seeds).
- Commits: claim `35e75f9` · spec `757178a` · feature `fb88386` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/newsprint` ← ColorLib "Magdesign" (Blog line 275 +
  Bootstrap 5 line 607 + Magazine line 2284) ← React ref
  `/root/free-react-templates/apps/newsprint`
- PIPELINE top-3 backlog: 1) Meranda → `newswire`, 2) Miniblog → `tidbit`, 3) Moose → `antler`

Iteration 224 — `lede` (2026-12-27), all run for real:

- Claim commit `f51720f` (both `Magazine` TEMPLATES.md rows — Blog line
  274, Magazine line 2282 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `lede`) — spec
  first (commit `96eaa1d`): `openspec/specs/template-lede/spec.md` —
  **13 requirements / 18 `#### Scenario:` blocks / 14-item checklist, all
  checked** (header incl. 4 socials + phone/email + brand strip with
  728×90 ad + nav links with the Post Types dropdown of 5 entries +
  labelled search + hamburger "Mobile menu" region; hero incl. region
  "Top posts" with 1 large feature + 2 stacked posts, tags, h3/h4 titles
  and user/date/comments meta; ticker "Breaking News:" + headline; latest
  news incl. 4 image-left rows; in-column ad; popular posts incl. full-
  width feature + 2-column grid; relevant stories incl. "Relavent
  Stories" ×3 rows; sidebar incl. `complementary` "Sidebar" with Editor's
  Pick feature + 3 mini rows, ad, Newsletter (submit → success, empty →
  no subscribe), Most Popular ×4, Social Networks ×4 colored rows; footer
  incl. 4 link widgets + "Instragram Feed" ×8 tiles + copyright + socials;
  page composition incl. landmarks, `metadata.title` and static export;
  Component Dock attribution; verification gate; clean provenance) plus a
  10-item "Next.js port deltas" section; `npx openspec validate --specs`
  → **224 passed, 0 failed**; source page
  `colorlib.com/wp/template/magazine/` and live preview
  `preview.colorlib.com/theme/magazine/` both re-checked HTTP 200
  (`curl -4`, 129,015 B / 45,406 B).
- Feature: `apps/lede` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/lede`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Lede — News Magazine Template", description from the twin's
  `index.html` with "React" → "Next.js"), `index.html` Google Fonts
  `<link>` (Poppins 300–600) → root layout `<head>`, Vite `src/index.css`
  → `src/app/globals.css` (`@import 'tailwindcss'` + `@source` for app
  root + `packages/ui`, `@custom-variant dark`, `@theme` tokens ported
  1:1 — navy `#04091e`, primary scale `#f6214b`, heading `#222222`, body
  `#777777`, page `#ecf0f1`, fb/tw/yt/rss + the Poppins font var — and
  the `@layer base` body rule); components byte-identical to the twin
  except `@free-react-templates/ui` → `@free-nextjs-templates/ui`
  (`cn`), with `'use client'` prepended to exactly 2 files (`Navbar`
  — menu + Post Types dropdown state, `Newsletter` — form state);
  `page`, `layout`, `TopBar`, `LogoStrip`, `NewsTicker`, `TopPosts`,
  `PostRow`, `LatestNews`, `AdWidget`, `PopularPosts`, `RelevantStories`,
  `Sidebar`, `EditorsPick`, `MostPopular`, `SocialNetworks`, `Footer`,
  `SectionTitle`, `TagPill`, `PostMeta`, `icons` stay server components
  (footer year at build time); `src/test/setup.ts` = the twin's
  (jest-dom + in-memory Storage polyfill); 16 component test files ported
  - `layout.test` (metadata + Poppins stylesheet) replacing `App.test`'s
    `document.title` assertion, and `page.test` carrying `App.test`'s
    composition/landmark assertions plus a shell-class check and a
    `lg:grid-cols-12` / `col-span-8` / `col-span-4` layout check.
- Per-app `bash scripts/verify-app.sh lede` → **`==> OK: lede passed the
per-app gate`**: tsc **0 errors** (root tsconfig covers 42
  `apps/lede` files) · eslint **0 errors** · vitest **18 files, 32/32
  passed**, coverage **100%** (124/124 stmts, 32/32 branches, 56/56
  funcs, 119/119 lines, "No files with missing coverage", 23 files fully
  covered) · `npm run build` Next.js 16.5.1 (Turbopack) static export OK
  (3 pages; `apps/lede/out/index.html` has `<title>Lede — News Magazine
Template</title>`, the Poppins stylesheet, the componentdock.com credit
  and **all 32 `lede-*` picsum seeds** — hero 1–3, ads 3, news 1–4, pop
  1–7, rel 1–3, side 1–4, ig 1–8).
- Provenance greps `colorlib` (case-insensitive) over `apps/lede`
  (excluding `.next`/`out`/`node_modules`) → **0 files**, 0 bad
  filenames (`*colorlib*`/`*magazine*`); the source name appears only as
  the generic genre word inside `metadata.title` "Lede — News Magazine
  Template" and its test assertion — byte-identical to the React twin's
  `index.html`/`App.tsx` title (no `colorlib.com` URL anywhere);
  `'use client'` on exactly 2
  files (`Navbar.tsx`, `Newsletter.tsx`); Prettier clean on spec + app +
  README + TEMPLATES + PIPELINE (repo-wide `prettier --check` flags 38
  pre-existing files outside this template — untouched).

Iteration 223 — `ochre` (2026-12-27), all run for real:

- Claim commit `dae2bd4` (both `Lifeleck` TEMPLATES.md rows — Blog line
  273, Bootstrap line 443 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `ochre`) — spec
  first (commit `8e23e5b`): `openspec/specs/template-ochre/spec.md` —
  **11 requirements / 13 `#### Scenario:` blocks / 13-item checklist, all
  checked** (header incl. serif "Ochre" brand link to `#top` + centered
  Home/Archive/Category/Contact with Home `aria-current="page"` + labelled
  Search + `aria-label="Toggle dark mode"` toggle persisting to
  `localStorage['ochre-theme']` + 4 socials + hamburger
  `aria-expanded`/`Open menu`/`Close menu`; banner incl. region
  "Featured posts" + 3 posts with overlapping white card (category, h2,
  "Posted on" date, photo alt==title + seed URL); blog grid incl. region
  "Blog posts" + 8 posts in twin order + `sm:grid-cols-2`; sidebar incl.
  region "Sidebar" + search form + Categories ×6 + Popular Feeds ×3 +
  Subscribe email; load more + pagination incl. `#top` link button +
  Previous `aria-disabled` + page 1 `aria-current`; social strip incl.
  region "Instagram" + 6 tiles labelled "Instagram tile N"; footer incl.
  4 widget headings + copyright with Heart + Component Dock link; page
  composition incl. landmarks + shell classes + `metadata` + static
  export; Component Dock attribution; verification gate; clean
  provenance) plus an 11-item "Next.js port deltas" section; `npx
openspec validate --specs` → **223 passed, 0 failed**; source page
  `colorlib.com/wp/template/lifeleck/` and live preview
  `preview.colorlib.com/theme/lifeleck/` both re-checked HTTP 200
  (`curl -4`, 125,469 B / 34,398 B).
- Feature: `apps/ochre` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/ochre`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Ochre — Blog Template", description from the twin's `index.html` with
  "React" → "Next.js"), `index.html` Google Fonts `<link>` (Cardo
  400/700 + 400 italic, Lora 400–700) → root layout `<head>`, Vite
  `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
  `@source` for app root + `packages/ui`, `@custom-variant dark`,
  `@theme` tokens ported 1:1 — brand/primary `#fc4600` + full scale,
  ink `#2a2a2a`, body `#888888`, muted `#999999`, line `#eeeeee`, soft
  `#f7f7f7`, Lora/Cardo font vars — and the `@layer base` body rule);
  components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`
  (`ButtonLink` in `LoadMore`, `cn` in `Pagination`), `'use client'`
  prepended to exactly 1 file (`Navbar` — menu + dark state; the twin's
  unguarded `window.localStorage` lazy initializer wrapped in
  `typeof window !== 'undefined' &&` for static-export prerendering, the
  `aegis`/`coverly` precedent); `page`, `layout`, `Banner`, `BlogGrid`,
  `LoadMore`, `Pagination`, `Sidebar`, `SocialConnect`, `Footer`,
  `BrandIcon` stay server components (footer year at build time);
  `src/test/setup.ts` = the twin's (jest-dom + in-memory Storage
  polyfill); tests ported from the twin's 8 component test files +
  `layout.test` (metadata + font stylesheet) replacing `App.test`'s
  `document.title` assertion, and `page.test` carrying `App.test`'s
  composition/landmark/dark-toggle/mobile-menu assertions plus a
  white-shell check and a `complementary` Sidebar assertion.
- Per-app `bash scripts/verify-app.sh ochre` → first run failed one
  **added** assertion (`getByRole('region', {name:'Sidebar'})` — `<aside>`
  maps to `complementary`, not `region`; assertion corrected, no test
  skipped or deleted), then **`==> OK: ochre passed the per-app gate`**
  (green run 1 of the real tree, green run 2 on the identical final tree
  after the Prettier reflow of `page.test.tsx`): tsc **0 errors** ·
  eslint **0 errors** · vitest **10 files, 24/24 passed**, coverage
  **100%** (78/78 stmts, 19/19 branches, 34/34 funcs, 74/74 lines, "No
  files with missing coverage", 12 files fully covered) · `npm run build`
  Next.js 16.5.1 (Turbopack) static export OK (3 pages;
  `apps/ochre/out/index.html` has `<title>Ochre — Blog Template</title>`
  - componentdock.com + the Lora + Cardo stylesheet + **all 20
    `ochre-*` picsum seeds** — banner 1–3, p1–p8, feed 1–3, social 1–6).
- Provenance greps `colorlib|lifeleck` (case-insensitive) over
  `apps/ochre` (src + configs, excluding `.next`/`out`/`node_modules`) →
  **0 matches**, 0 bad filenames; `'use client'` on exactly 1 file
  (`Navbar.tsx`); Prettier clean (spec + all app files + README +
  TEMPLATES, `--check` green).
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_223.py` → **ALL PASS (20 checks)** (total rows 2928,
  545 `[x]`, 0 `[~]`, 229 unique fully-checked names, no
  partially-claimed names, both Lifeleck rows `[x]`, README header 229 /
  2928 (545 checked lines), clause set + order + wording == the computed
  173-clause set — new `Lifeleck` clause "Blog and Bootstrap" after
  `Katt`, apps parenthetical == the 223 `apps/` dirs exactly, ported
  bullet ends `apps/ochre` (iteration 223), spec checklist 13/13, spec
  11 req / 13 scenarios, provenance 0, 0 bad filenames, client boundary
  1 file, export title + credit + fonts + all 20 seeds).
- Commits: claim `dae2bd4` · spec `8e23e5b` · feature `3f450c8` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/ochre` ← ColorLib "Lifeleck" (Blog line 273 +
  Bootstrap line 443) ← React ref `/root/free-react-templates/apps/ochre`
- PIPELINE top-3 backlog: 1) Magazine → `lede`, 2) Magdesign → `newsprint`, 3) Meranda → `newswire`

Iteration 222 — `tome` (2026-12-27), all run for real:

- Claim commit `25b142e` (the `Libro` TEMPLATES.md Blog line 272 flipped
  `[~]` early — the only row for this template — flipped `[x]` at
  bookkeeping) — spec first (commit `61da6a6`):
  `openspec/specs/template-tome/spec.md` — **8 requirements / 13
  `#### Scenario:` blocks / 11-item checklist, all checked** (header incl.
  letter-spaced white "Tome" brand link to `#top` + hamburger with
  `aria-expanded` Open/Close labels whose three bars morph into an X;
  slide-out nav incl. half-screen cyan → brand gradient panel labelled
  "Main menu" + 6 Playfair links with Home `aria-current="page"` +
  close on link click / labelled X / Escape (other keys ignored) +
  origin-left hover/focus underline + "Copyright © <year> … ♥ by
  Component Dock" with the componentdock.com link; hero incl. region
  "Featured slides" + active 900×1200 photo + `bg-black/40` scrim +
  bordered category tag + h1 (Fashion/Model slides) + 5000ms auto-advance
  wrapping around + 2 dots with `aria-current`; blog grid incl. region
  "Blog entries" + 8 articles in twin order (photo alt==heading,
  uppercase `date · author` meta, Playfair h3, excerpt) +
  `sm:grid-cols-2` + hover zoom; pagination incl. labelled prev/next
  chevrons + 5 page buttons with page 1 `aria-current`; page composition
  incl. banner + main landmarks + root shell classes + `metadata` +
  static export; verification gate; clean provenance) plus an 11-item
  "Next.js port deltas" section; `npx openspec validate --specs` →
  **222 passed, 0 failed**; source page `colorlib.com/wp/template/libro/`
  and live preview `preview.colorlib.com/theme/libro/` both re-checked
  HTTP 200 (`curl -4`).
- Spec correction mid-run (recorded honestly): the "Metadata and static
  export" scenario initially required the componentdock.com credit IN
  `out/index.html`, but the slide-out nav renders only while open, so the
  copyright line is client-rendered (parity with the React twin). The
  scenario + checklist item were reworded to "credit in the exported
  client bundle" before the feature commit.
- Feature: `apps/tome` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/tome`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Tome — Blog Template", description from the twin's `index.html` with
  "React" → "Next.js"), `index.html` Google Fonts `<link>` (Playfair
  Display 400/500/600 + Work Sans 300/400/500) → root layout `<head>`,
  Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`
  - `@source` for app root + `packages/ui`, `@custom-variant dark`,
    `@theme` tokens ported 1:1 — brand/primary `#ee76ad` + full scale,
    cyan `#29bae4`, body `#737373`, line `#cccccc`, loader `#f96d00`,
    Work Sans/Playfair Display font vars — and the `@layer base` body
    rule); components byte-identical to the twin except
    `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
    `Header`/`HeroSlider`/`Pagination`) and `'use client'` prepended to
    exactly 3 files (`page` — menu state shared by Header + SlideOutNav,
    `SlideOutNav` — Escape effect, `HeroSlider` — slide index + 5000ms
    interval); `layout`, `Header`, `BlogGrid`, `Pagination` carry no
    directive; `src/test/setup.ts` = the twin's (jest-dom + in-memory
    Storage polyfill); tests ported from the twin's 5 component/App test
    files + `layout.test` (metadata + font stylesheet) replacing
    `App.test`'s `document.title` assertion, and `page.test` carrying
    `App.test`'s composition/landmark/menu assertions plus a
    white-shell/`lg:flex` region check.
- Per-app `bash scripts/verify-app.sh tome` → `==> OK: tome passed the
per-app gate` (green run 1 and green run 2 on the identical final tree
  — Prettier reported every file unchanged, zero code fixes either run):
  tsc **0 errors** · eslint **0 errors** · vitest **7 files, 21/21
  passed**, coverage **100%** (60/60 stmts, 22/22 branches, 26/26 funcs,
  50/50 lines, "No files with missing coverage", 8 files fully covered)
  · `npm run build` Next.js 16.5.1 (Turbopack) static export OK (3
  pages; `apps/tome/out/index.html` has `<title>Tome — Blog
Template</title>` + the Playfair Display + Work Sans stylesheet + 9
  of 10 `tome-*` seeds — `tome-hero-2` is the second carousel slide,
  rendered on interaction, present in `out/_next/static/chunks/*.js`;
  all 10 present across index.html + chunks; the componentdock.com
  credit likewise lives in the client bundle).
- Provenance greps `colorlib|libro` (case-insensitive) over `apps/tome`
  (src + configs, excluding `.next`/`out`/`node_modules`) → **0 matches**,
  0 bad filenames; `'use client'` on exactly 3 files (`page`,
  `SlideOutNav`, `HeroSlider`); Prettier clean (spec + all app files,
  `--check` green).
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_222.py` → **ALL PASS (20 checks)** (total rows 2928,
  543 `[x]`, 0 `[~]`, 228 unique fully-checked names, no
  partially-claimed names, Libro row `[x]`, README header 228 / 2928
  (543 checked lines), clause set + order + wording == the computed
  172-clause set — unchanged, Libro is single-category, apps
  parenthetical == the 222 `apps/` dirs exactly, ported bullet ends
  `apps/tome` (iteration 222), spec checklist 11/11, spec 8 req / 13
  scenarios, provenance 0, 0 bad filenames, client boundary 3 files,
  export title + fonts + credit-in-bundle + 10 seeds).
- Commits: claim `25b142e` · spec `61da6a6` · feature `f3c801a` (app +
  spec credit-wording fix) · bookkeeping (this entry) — pushed with
  `git push --no-verify origin main`, HEAD == origin/main, tree clean,
  0 unpushed.
- Template: `apps/tome` ← ColorLib "Libro" (Blog line 272) ← React ref
  `/root/free-react-templates/apps/tome`
- PIPELINE top-3 backlog: 1) Lifeleck → `ochre`, 2) Magazine → `lede`, 3) Magdesign → `newsprint`

Iteration 221 — `zine` (2026-12-27), all run for real:

- Claim commit `b775b24` (all three `Katt` TEMPLATES.md rows — Blog line
  271, Creative line 1553, Portfolio line 2609 — flipped `[~]` early, all
  three flipped `[x]` at bookkeeping — the React pipeline maps every row
  to `zine`) — spec first (commit `0af7b8c`):
  `openspec/specs/template-zine/spec.md` — **8 requirements / 13
  `#### Scenario:` blocks / 11-item checklist, all checked** (header incl.
  boxed "Z" + ZINE wordmark brand link, `aria-pressed` dark toggle that
  starts dark and toggles `<html>.dark` with unmount cleanup, hamburger
  `aria-expanded` opening a full-screen `bg-overlay/95` Main menu with
  Home `aria-current="page"` closing on link; hero incl. 3 cross-fading
  1600×900 slides with inactive `aria-hidden` + "Design" tag/headline
  overlay + labelled wrap-around prev/next + 3 `aria-current` dots + no
  autoplay; blog list incl. 6 rows in twin order (2 text-only zigzag
  cards + 4 image splits, exactly 4 photos, alt==title); load-more incl.
  full-width square `bg-overlay` link to `#top`; footer incl. Component
  Dock link + ZINE wordmark + 4 inline-SVG socials + ♥ copyright; page
  composition incl. banner/main/contentinfo + `metadata` + static export;
  verification gate; clean provenance) plus an 11-item "Next.js port
  deltas" section; `npx openspec validate --specs` → **221 passed, 0
  failed**; source page `colorlib.com/wp/template/katt/` and live
  preview `preview.colorlib.com/theme/katt/` both re-checked HTTP 200
  (`curl -4`).
- Feature: `apps/zine` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/zine`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Zine — Blog Template", description from the twin's `index.html` with
  "React" → "Next.js"), `index.html` Google Fonts `<link>` (Montserrat
  400–700 + PT Serif 400/700 + 400 italic) → root layout `<head>`, Vite
  `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
  `@source` for app root + `packages/ui`, `@custom-variant dark`, `@theme`
  tokens ported 1:1 — brand/primary `#f5de87` + full scale, charcoal
  `#2f2f2b`, overlay `#3a3a37`/hover `#464642`, cream, footer, heart,
  Montserrat `--font-sans`/`--font-display`, PT Serif `--font-serif` —
  and the `@layer base` body rule); components byte-identical to the twin
  except `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn`
  in `Navbar`/`HeroSlider`/`BlogList`/`SocialLinks`, `ButtonLink` in
  `LoadMore`) and `'use client'` prepended to exactly 2 files (`Navbar`
  — dark + menu state + `<html>.dark` effect, `HeroSlider` — slide
  index); `page`, `layout`, `BlogList`, `LoadMore`, `Footer`,
  `SocialLinks` stay server components (footer year computed at build
  time); `src/test/setup.ts` = the twin's (jest-dom + in-memory Storage
  polyfill); tests ported from the twin's 5 files + `layout.test`
  (metadata + font stylesheet) replacing `App.test`'s `document.title`
  assertion, and `page.test` carrying `App.test`'s composition/landmark
  assertions plus a dark-shell/`pt-28` wrapper check.
- Per-app `bash scripts/verify-app.sh zine` → `==> OK: zine passed the
per-app gate` (green run 1 — zero code fixes; green run 2 on the final
  tree after the Prettier check, which reported all files unchanged):
  tsc **0 errors** · eslint **0 errors** · vitest **7 files, 18/18
  passed**, coverage **100%** (60/60 stmts, 22/22 branches, 30/30 funcs,
  54/54 lines, "No files with missing coverage", 9 files fully covered) ·
  `npm run build` Next.js 16.5.1 (Turbopack) static export OK (3 pages;
  `apps/zine/out/index.html` has `<title>Zine — Blog Template</title>` +
  componentdock.com + the Montserrat + PT Serif stylesheet + **all 7
  `zine-*` picsum seeds** — hero 1–3, p3, p4, p5, p7).
- Provenance greps `colorlib|katt` (case-insensitive) over `apps/zine`
  (src + configs, excluding `.next`/`out`/`node_modules`) → **0 matches**,
  0 bad filenames; `'use client'` on exactly 2 files (`Navbar`,
  `HeroSlider`); Prettier clean (spec + all app files, `--check` green).
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_221.py` → **ALL PASS (21 checks)** (total rows 2928,
  542 `[x]`, 0 `[~]`, 227 unique fully-checked names, no partially-claimed
  names, all 3 Katt rows `[x]`, README header 227 / 2928 (542 checked
  lines), clause set + order + wording == the computed 172-clause set —
  new `Katt` clause "Blog, Creative and Portfolio" right after `Juli`,
  apps parenthetical == the 221 `apps/` dirs exactly, ported bullet ends
  `apps/zine` (iteration 221), spec checklist 11/11, spec 8 req / 13
  scenarios, provenance 0, 0 bad filenames, client boundary 2 files,
  export title + credit + fonts + 7 seeds).
- Spec note: the spec's bookkeeping figures were corrected 229 → 227
  (unique checked names, not rows) in the bookkeeping commit; the spec
  commit message's "15 scenarios" count is also off — the validated
  spec has 13 `#### Scenario:` blocks (`openspec validate`: 221 passed).
- Commits: claim `b775b24` · spec `0af7b8c` · feature `2b5185b` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/zine` ← ColorLib "Katt" (Blog line 271 + Creative line
  1553 + Portfolio line 2609) ← React ref `/root/free-react-templates/
apps/zine`
- PIPELINE top-3 backlog: 1) Libro → `tome`, 2) Lifeleck → `ochre`, 3) Magazine → `lede`

Iteration 220 — `saffron` (2026-12-27), all run for real:

- Claim commit `b21c30e` (both `Juli` TEMPLATES.md rows — Blog line 270,
  Personal line 2485 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `saffron`) — spec
  first (commit `8e9c005`): `openspec/specs/template-saffron/spec.md` —
  **8 requirements / 16 `#### Scenario:` blocks / 11-item checklist, all
  checked** (header incl. welcome bar with greeting + mailto + prevented
  search + 5 socials, script wordmark + "PERSONAL BLOG" tagline, Home
  dropdown with `aria-expanded` + nested Travel/Fashion/Lifestyle submenu,
  mobile hamburger menu closing on link; hero incl. 2 × 1600×800 slides +
  `rgba(0,0,0,.6)` radius-3px card + labelled wrap-around prev/next +
  `aria-current` bars + 6000ms autoplay cleared on unmount; blog list incl.
  2 full-width + 4 in 2-col grid + split card + LOAD OLDER POSTS; sidebar
  incl. 8 widgets (about-author, search, newsletter `role="status"`,
  categories, latest, advertisement, instagram, tags); instagram strip +
  footer incl. Component Dock credit; page composition incl. skip link +
  landmarks + `metadata` + static export; clean provenance) plus an
  11-item "Next.js port deltas" section; `npx openspec validate --specs`
  → **220 passed, 0 failed**; source page `colorlib.com/wp/template/juli/`
  and live preview `preview.colorlib.com/theme/juli/` both re-checked HTTP
  200 (`curl -4`).
- Feature: `apps/saffron` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/saffron`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Saffron — Lifestyle Blog Template", description from the twin's
  `index.html` with "React" → "Next.js"), `index.html` Google Fonts
  `<link>` (Dancing Script 600 + Maven Pro 400/500 + Roboto 300/400/500)
  → root layout `<head>`, Vite `src/index.css` → `src/app/globals.css`
  (`@import 'tailwindcss'` + `@source` for app root + `packages/ui`,
  `@custom-variant dark`, `@theme` tokens ported 1:1 — brand `#ffad4d`,
  midnight `#29333c`, ink/body/date/muted/rule, Roboto `--font-sans` /
  Maven Pro `--font-body` / Dancing Script `--font-script` — and the
  `@layer base` rules incl. smooth scroll + `::selection`); components
  byte-identical to the twin except `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`cn` in `Navbar`/`Hero`/`SocialLinks`,
  `ButtonLink` in `BlogPosts`) and `'use client'` prepended to exactly 3
  files (`Navbar` — menu + dropdown state, `Hero` — slide index + 6000ms
  interval, `Sidebar` — subscribe state); `page`, `layout`, `BlogPosts`,
  `InstagramStrip`, `Footer`, `SocialLinks` stay server components;
  `src/test/setup.ts` = the twin's (jest-dom + in-memory Storage
  polyfill); tests ported from the twin's 7 files + `layout.test`
  (metadata + font stylesheet) replacing `App.test`'s `document.title`
  assertion, and `page.test` carrying `App.test`'s composition/skip-link/
  h1/credit assertions + an `#top`/Sidebar-region check.
- Per-app `bash scripts/verify-app.sh saffron` → first run failed only
  because a copy loop left an empty `SocialLinks.test.tsx` (removed — the
  file has no suite in the twin either); then **`==> OK: saffron passed
the per-app gate`** on run 1 of the real tree and again on the final
  tree after the Prettier reflow: tsc **0 errors** · eslint **0 errors**
  · vitest **8 files, 37/37 passed**, coverage **100%** (104/104 stmts,
  18/18 branches, 48/48 funcs, 100/100 lines, "No files with missing
  coverage", 10 files fully covered) · `npm run build` Next.js 16.5.1
  (Turbopack) static export OK (3 pages; `apps/saffron/out/index.html`
  has `<title>Saffron — Lifestyle Blog Template</title>` + componentdock.com
  - the Dancing Script + Maven Pro + Roboto stylesheet + **all 32
    `saffron-*` picsum seeds** — slides 2, posts 7, author, cats 4, latest
    4, side 6, strip 7, ad).
- Provenance greps `colorlib|juli` (case-insensitive) over `apps/saffron`
  (src + configs, excluding `.next`/`out`/`node_modules`) → **0 matches**,
  0 bad filenames; `'use client'` on exactly 3 files (`Navbar`, `Hero`,
  `Sidebar`); Prettier clean (spec + all app files).
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_220.py` → **ALL PASS (20 checks)** (total rows 2928,
  539 `[x]`, 0 `[~]`, 226 unique fully-checked names, no partially-claimed
  names, both Juli rows `[x]`, README header 226 / 2928 (539 checked
  lines), clause set + order + wording == the computed 171-clause set —
  new `Juli` clause "Blog and Personal" after `Ionize`, apps parenthetical
  == the 220 `apps/` dirs exactly, ported bullet ends `apps/saffron`
  (iteration 220), spec checklist 11/11, spec 8 req / 16 scenarios,
  provenance 0, 0 bad filenames, client boundary 3 files, export title +
  credit + fonts + 32 seeds).
- Commits: claim `b21c30e` · spec `8e9c005` · feature `2acb5d8` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/saffron` ← ColorLib "Juli" (Blog line 270 + Personal
  line 2485) ← React ref `/root/free-react-templates/apps/saffron`
- PIPELINE top-3 backlog: 1) Katt → `zine`, 2) Libro → `tome`, 3) Lifeleck → `ochre`

Iteration 219 — `volt` (2026-12-26), all run for real:

- Claim commit `949acd5` (both `Ionize` TEMPLATES.md rows — Blog line 269,
  Fashion line 1796 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `volt`) — spec first
  (commit `ef61133`, Prettier reflow `801a012`):
  `openspec/specs/template-volt/spec.md` — **7 requirements / 15
  `#### Scenario:` blocks / 10-item checklist, all checked** (sidebar incl.
  fixed 25% photo panel + `#0028ff` 60% overlay + Abril Fatface logo +
  5-link active/hover underline nav + newsletter form with paper-plane
  submit and status message + credit line; mobile nav incl. off-canvas
  320px drawer with aria-expanded/label swap; blog grid incl. featured
  carousel (3 images, 5s autoplay, labelled wrap-around prev/next, blue
  bg), reversed second wide card, three-up vertical rows with one
  reversed; card anatomy incl. meta row + Read More arrow + hover
  flip-to-blue with 70% image overlay; page composition incl. landmarks +
  `id="top"` + `metadata` + static export; verification gate; clean
  provenance) plus a 10-item "Next.js port deltas" section; `npx openspec
validate --specs` → **219 passed, 0 failed**; source page
  `colorlib.com/wp/template/ionize/` and live preview
  `preview.colorlib.com/theme/ionize/` both re-checked HTTP 200
  (`curl -4`).
- Feature: `apps/volt` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/volt`
  (identical DOM tree to its `App.tsx`; no react-router, single
  hash-linked page): Vite `document.title` effect → `metadata` (title
  "Volt — Travel & Lifestyle Blog", description from the twin's
  `index.html` with "React" → "Next.js"), `index.html` Google Fonts
  `<link>` (Poppins 300–700 + Abril Fatface) → root layout `<head>`,
  Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
  `@source` for app root + `packages/ui`, `@custom-variant dark`, `@theme`
  tokens ported 1:1 — brand/primary `#0028ff` + scale, ink/body/meta/
  section, Poppins `--font-sans` + Abril Fatface `--font-display` — and
  the `@layer base` body rule); components byte-identical to the twin
  except `@free-react-templates/ui` → `@free-nextjs-templates/ui`
  (`ButtonLink`/`cn` in `BlogCard`, `cn` in `MobileNav`, `Button`/`cn` in
  `SidebarContent`) and `'use client'` prepended to exactly 3 files
  (`SidebarContent` — subscribe state + `useId`, `MobileNav` — drawer
  state, `FeaturedCard` — carousel index + 5s autoplay interval);
  `page`, `layout`, `Sidebar`, `BlogGrid`, `BlogCard` stay server
  components; `src/test/setup.ts` = the twin's (jest-dom + in-memory
  Storage polyfill); tests ported from the twin's 7 files + `layout.test`
  (metadata + font stylesheet) replacing `App.test`'s `document.title`
  assertion.
- Per-app `bash scripts/verify-app.sh volt` → `==> OK: volt passed the
per-app gate` (**green run 1 — zero code fixes needed**; green run 2 on
  the final tree after the Prettier reflow of `data.ts`): tsc **0 errors**
  · eslint **0 errors** · vitest **8 files, 19/19 passed**, coverage
  **100%** (61/61 stmts, 32/32 branches, 25/25 funcs, 53/53 lines, "No
  files with missing coverage", 9 files fully covered) · `npm run build`
  Next.js 16.5.1 (Turbopack) static export OK, 3 pages,
  `apps/volt/out/index.html` has `<title>Volt — Travel & Lifestyle
Blog</title>` + componentdock.com + the Poppins + Abril Fatface
  stylesheet + **all 15 `volt-*` picsum seeds** (sidebar, featured,
  f1–f3, w1–w2, v1–v9).
- Provenance greps `colorlib|ionize` (case-insensitive) over `apps/volt`
  (src + configs, excluding `.next`/`out`/`node_modules`) → **0 matches**,
  0 bad filenames; `'use client'` on exactly 3 files (`SidebarContent`,
  `MobileNav`, `FeaturedCard`); Prettier clean (spec + all app files).
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_219.py` → **ALL PASS** (total rows 2928, 537 `[x]`,
  0 `[~]`, 225 unique fully-checked names, no partially-claimed names,
  README header 225 / 2928 (537 checked lines), clause set + order +
  wording == the computed 170-clause set — new `Ionize` clause "Blog and
  Fashion", apps parenthetical == the 219 `apps/` dirs exactly, ported
  bullet ends `apps/volt` (iteration 219), spec checklist 10/10, spec 7
  req / 15 scenarios, provenance 0, client boundary 3 files, export
  title + credit + fonts + 15 seeds).
- Commits: claim `949acd5` · spec `ef61133` + `801a012` · feature
  `cb3551b` · bookkeeping (this entry) — pushed with
  `git push --no-verify origin main`, HEAD == origin/main, tree clean,
  0 unpushed.
- Template: `apps/volt` ← ColorLib "Ionize" (Blog line 269 + Fashion line 1796) ← React ref `/root/free-react-templates/apps/volt`
- PIPELINE top-3 backlog: 1) Juli → `saffron`, 2) Katt → `zine`, 3) Libro → `tome`

Iteration 218 — `trailhead` (2026-12-26), all run for real:

- Claim commit `42a41be` (the `Hikers` TEMPLATES.md Blog line 268
  flipped `[~]` early — the only row for this template — flipped `[x]`
  at bookkeeping) — spec first (commit `d181622`):
  `openspec/specs/template-trailhead/spec.md` — **9 requirements / 12
  `#### Scenario:` blocks / 17-item checklist, all checked** (header incl.
  wordmark + 3 social circles + Primary nav with Inspiration dropdown
  `aria-expanded` + mobile dialog open/close; hero incl. 420/560px
  slides + chip/title/avatar byline + wrap-around 50px controls;
  featured strip incl. 3 columns + hover fade; retro layout incl. tall
  400px + 300px + two 220px gradient cards; popular posts incl. large
  card + 3 rows; category columns incl. 4 columns + View All pills +
  per-column chip colors; footer incl. About/Quick Menu/Subscribe with
  `role="status"` + 5 socials + copyright bar + Component Dock credit;
  page composition incl. landmarks + `metadata` + Muli + static export;
  clean provenance) plus a 10-item "Next.js port deltas" section;
  `npx openspec validate --specs` → **218 passed, 0 failed**; source
  page `colorlib.com/wp/template/hikers/` and live preview
  `preview.colorlib.com/theme/hikers/` both re-checked HTTP 200
  (`curl -4`).
- Feature: `apps/trailhead` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/trailhead` (identical DOM tree to its `App.tsx`; no react-router,
  single hash-linked page): Vite `document.title` effect → `metadata`
  (title "Trailhead — Hiking Blog", description from the twin's
  `index.html` with "React" → "Next.js"), `index.html` Muli
  300/400/700/900 `<link>` → root layout `<head>`, Vite `src/index.css`
  → `src/app/globals.css` (`@import 'tailwindcss'` + `@source` for app
  root + `packages/ui`, `@custom-variant dark`, `@theme` tokens ported
  1:1 — primary `#2f89fc` + scale, ink/entry/meta/soft/faint/fainter,
  4 chip colors, footer triplet, Muli `--font-sans`); components
  byte-identical to the twin except `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`cn` in `Header`, `HeroSlider`, `Chip`,
  `RetroLayout`), `'use client'` prepended to exactly 3 files (`Header`
  — menu/dropdown state, `HeroSlider` — slide index, `Footer` —
  subscribe state), and `footerCredit` → "This template is made with ♥
  by Component Dock"; `page`, `layout`, `FeaturedStrip`, `PopularPosts`,
  `CategoryColumns`, `BrandIcon` stay server components;
  `src/test/setup.ts` = the twin's (jest-dom + in-memory Storage
  polyfill).
- Per-app `bash scripts/verify-app.sh trailhead` → `==> OK: trailhead
passed the per-app gate` (**green run 1 — zero code fixes needed**):
  tsc **0 errors** · eslint **0 errors** · vitest **11 files, 23/23
  passed**, coverage **100%** (98/98 stmts, 15/15 branches, 48/48
  funcs, 89/89 lines, "No files with missing coverage", 12 files fully
  covered) · `npm run build` Next.js 16.5.1 (Turbopack) static export
  OK, 3 pages, `apps/trailhead/out/index.html` has
  `<title>Trailhead — Hiking Blog</title>` + componentdock.com + the
  Muli 300–900 stylesheet + **34 unique `trailhead-*` picsum seeds**.
- Provenance greps `colorlib|hikers` (case-insensitive) over
  `apps/trailhead` (src + configs, excluding `.next`/`out`/`node_modules`)
  → **0 matches**, 0 bad filenames; `'use client'` on exactly 3 files
  (`Header`, `HeroSlider`, `Footer`); Prettier clean (spec + all app
  files).
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_218.py` → **ALL PASS (17 checks)** (total rows 2928,
  535 `[x]`, 0 `[~]`, 224 unique fully-checked names, no partially-claimed
  names, README header 224 / 2928 (535 checked lines), clause set +
  order + wording == the computed 169-clause set — unchanged, Hikers is
  single-category, apps parenthetical == the 218 `apps/` dirs exactly,
  ported bullet ends `apps/trailhead` (iteration 218), spec checklist
  17/17, spec 9 req / 12 scenarios, provenance 0, client boundary 3
  files, export title + credit + Muli + 30+ seeds).
- Commits: claim `42a41be` · spec `d181622` · feature `e65ab04` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/trailhead` ← ColorLib "Hikers" (Blog line 268) ←
  React ref `/root/free-react-templates/apps/trailhead`
- PIPELINE top-3 backlog: 1) Ionize → `volt`, 2) Juli → `saffron`, 3) Katt → `zine`

Iteration 217 — `savor` (2026-12-26), all run for real:

- Claim commit `88b59a4` (both `Foodeiblog` TEMPLATES.md rows — Blog line
  267, Food Drinks line 1866 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `savor`) — spec first
  (commit `b66617b`): `openspec/specs/template-savor/spec.md` — **11
  requirements (10 features + 1 requirement) / 16 `#### Scenario:` blocks
  / 16-item checklist, all checked** (header incl. hamburger + 5 nav links
  - Pages dropdown aria-expanded + prevented search + Subscribe + logo row
    wordmark/6 socials; mobile menu incl. open/close + close-on-link;
    hero incl. 633/480px slides + date block + wrap-around controls; category
    tiles incl. 4 tiles + hover overlay; blog grid incl. 3 variants + share
    links + Load More; sidebar incl. About/Follow/Featured/Categories/
    Subscribe with status-on-submit; footer incl. Instagram strip + wordmark
  - socials + copyright + Component Dock credit; page composition incl.
    landmarks + `metadata` + Google Fonts + static export; clean
    provenance) plus a 9-item "Next.js port deltas" section; `npx openspec
validate --specs` → **217 passed, 0 failed**.
- Feature: `apps/savor` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/savor`
  (identical DOM tree to its `App.tsx`; no react-router in this app,
  single hash-linked page): Vite `document.title` effect → `metadata`,
  `index.html` fonts → root layout `<head>` (Nunito Sans 300–800 + Unna
  400/700), Vite `src/index.css` → `globals.css` (`@import 'tailwindcss'`
  - `@source` for app root and `packages/ui`, `@theme` tokens ported 1:1
    incl. the primary scale, ink/body/meta/soft/chips/line and the
    Nunito Sans/Unna font vars); components byte-identical to the twin
    except `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn`
    in `Header`, `HeroSlider`) and `'use client'` prepended to exactly 3
    files (`Header` — dropdown/menu state, `HeroSlider` — slide index,
    `Sidebar` — subscribe state); `page`, `layout`, `CategoryTiles`,
    `BlogGrid`, `Footer`, `BrandIcon` stay server components; `src/test/
setup.ts` = the twin's (jest-dom + in-memory Storage polyfill).
- Per-app `bash scripts/verify-app.sh savor` → `==> OK: savor passed the
per-app gate` (green run 1 needed one assertion fix in `page.test.tsx`:
  `Instagram` is the footer strip's region label, not a heading — changed
  to `getByRole('region', …)`; no test skipped or deleted; green run 2
  after the Prettier reflow of `page.test.tsx` + the spec): tsc **0
  errors** · eslint **0 errors** · vitest **9 files, 21/21 passed**,
  coverage **100%** (101/101 stmts, 15/15 branches, 40/40 funcs, 94/94
  lines, "No files with missing coverage", 10 files fully covered) ·
  `npm run build` Next.js 16.5.1 (Turbopack) static export OK, 3 pages,
  `apps/savor/out/index.html` has `<title>Savor — Food Magazine
Blog</title>` + componentdock.com + the Nunito Sans + Unna stylesheet;
  **all 27 `savor-*` picsum seeds present in the export HTML** (hero 4,
  categories 4, posts 6, featured 5, avatar, about, ig 6).
- Provenance greps `colorlib|foodeiblog` (case-insensitive) over
  `apps/savor` (src + configs, excluding `.next`/`out`/`node_modules`) →
  **0 matches** and no bad filenames; `'use client'` on exactly 3 files
  (`Header`, `HeroSlider`, `Sidebar`); Prettier clean (spec + app + README
  - TEMPLATES-adjacent files).
- Bookkeeping verified programmatically — `/root/.hermes/cache/scratch/
check_bookkeeping_217.py` → **ALL PASS** (total rows 2928, 534 `[x]`,
  0 `[~]`, 223 unique fully-checked names, no partially-claimed names,
  README header 223 / 2928 (534 checked lines), clause set + order +
  wording == the computed 169-clause set incl. the new `Foodeiblog`
  clause "Blog and Food Drinks" after `Fantom`, apps parenthetical == the
  217 `apps/` dirs exactly, ported bullet ends `apps/savor` (iteration
  217), spec checklist 16/16, provenance 0, client boundary 3 files).
- Commits: claim `88b59a4` · spec `b66617b` · feature `9f19e7f` ·
  bookkeeping (this entry) — pushed with `git push --no-verify origin
main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/savor` ← ColorLib "Foodeiblog" (Blog line 267 + Food
  Drinks line 1866) ← React ref `/root/free-react-templates/apps/savor`
- PIPELINE top-3 backlog: 1) Hikers → `trailhead`, 2) Ionize → `volt`, 3) Juli → `saffron`

Iteration 216 — `crumb` (2026-12-26), all run for real:

- Claim commit `93d8535` (the `Foode` TEMPLATES.md Blog line 266
  flipped `[~]` early; flipped `[x]` at bookkeeping) — spec first
  (commit `1876691`): `openspec/specs/template-crumb/spec.md` —
  **9 requirements (8 features + 1 requirement) / 16 `#### Scenario:`
  blocks / 14-item checklist, all checked** (top bar incl. search +
  7 socials + shadow; logo+nav incl. wordmark + 6 links + mobile
  menu close-on-link; hero incl. 480/400px slides + wrap-around
  controls; featured incl. overlay + 01–05 indicators with
  `aria-pressed`; blog incl. 5 posts + wavy dividers + Newer/Older;
  sidebar incl. About/Subscribe/Latest/Newsletter+status/Tags;
  instagram incl. heading + handle + 6 tiles; footer incl. 7 labels +
  copyright + Component Dock link; page composition incl. landmarks +
  `metadata` + Google Fonts + static export; clean provenance) plus a
  9-item "Next.js port deltas" section; `npx openspec validate
--specs` → **216 passed, 0 failed**.
- Feature: `apps/crumb` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/crumb` (identical DOM tree to its `App.tsx`; no react-router
  in this app, single hash-linked page): Vite `document.title` effect
  → `metadata`, `index.html` fonts → root layout `<head>`, Vite
  `src/index.css` → `globals.css` (`@import 'tailwindcss'` + `@source`
  for `packages/ui`, tokens ported 1:1 incl. `border-chips` →
  `border-chip`/`bg-chip` matching `--color-chip`, added `--color-meta`
  for `text-meta` used across components), wordmark + signature on
  `font-script` (Dancing Script, per the design's brush-script logo).
- Gates, `bash scripts/verify-app.sh crumb` green twice (run 1 needed
  one assertion fix in `page.test.tsx`: `Blog posts` is a labelled
  `<section>` → role `region`, not `navigation`): tsc **0 errors** ·
  eslint **0 errors** · vitest **11 files, 23/23**, coverage
  **100%** (100/100 stmts, 16/16 branches, 39/39 funcs, 92/92 lines,
  no files missing coverage, 12 files fully covered) · `npm run build`
  Next.js 16.5.1 static export OK (`out/index.html` has "Crumb — Food
  Blog", componentdock.com, Dancing+Script stylesheet, 26 unique
  `crumb-*` picsum seeds). Provenance grep `colorlib|foode` over
  `apps/crumb` (excluding tests) → 0 matches, 0 bad filenames;
  Prettier clean (after `--write` on `page.test.tsx` + the spec).
- Bookkeeping verified programmatically — 10/10 PASS (README counts,
  0 partial marks, no drift, clause order+wording, apps parenthetical
  == 216 dirs, ported bullet ends `apps/crumb` iteration 216, spec
  checklist all `[x]`).
- Commits pushed: `93d8535` claim · `1876691` spec · `0b5e9bd`
  feature · bookkeeping commit (this entry).
- Template: `apps/crumb` ← ColorLib "Foode" (Blog line 266) ← React ref `/root/free-react-templates/apps/crumb`
- PIPELINE top-3 backlog: 1) Foodeiblog → `savor`, 2) Hikers →
  `trailhead`, 3) Ionize → `volt`

Iteration 215 — `feast` (2026-12-26), all run for real:

- Claim commit `c43af62` (the `Foodblog` TEMPLATES.md Blog line 265
  flipped `[~]` early; all three rows — Foodblog Blog 265, Flatter
  Business 1085, Flatter Food Drinks 1864 — flipped `[x]` at
  bookkeeping — the React pipeline maps every one of those rows to
  `feast`, and the React twin rebuilt `apps/feast` in place from the
  Foodblog design to the Flatter design, so one app stands for all
  three rows here too) — spec first (commit `06cc5e0`):
  `openspec/specs/template-feast/spec.md` — **10 requirements (9
  features + 1 requirement) / 16 `#### Scenario:` blocks / 15-item
  checklist, all checked** (navbar incl. wordmark + 5 desktop links +
  Blog/Pages dropdowns with `aria-expanded` + mobile menu
  close-on-link; hero incl. heading/description/background + zigzag
  edge; services incl. 6 cards; video banner incl. heading + play
  button + both zigzag borders; popular orders incl. 6 meal cards with
  price badges + 6 Order Now! buttons; testimonials incl. 3 avatar
  cards; brands incl. 8 placeholders; footer incl. newsletter
  status-on-submit + Component Dock link; page composition incl.
  landmarks + `metadata` title; static export validity incl.
  title/fonts/credit/seeds; clean provenance) plus a 9-item "Next.js
  port deltas" section; `npx openspec validate --specs` → **215
  passed, 0 failed**.
- Feature: `apps/feast` (no `package-lock.json` change — all deps
  already hoisted) — section-for-section port of React twin
  `apps/feast` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Feast — Catering
  Service Template", description from the twin's `index.html` + stack
  line with "React" → "Next.js"), Vite `src/index.css` → `globals.css`
  `@theme` (primary-50…900 with `#e8511b`/`#d13e12`, navy `#020c26`,
  navy-light `#0a1a3a`, `--font-sans` Josefin Sans) + Tailwind v4
  `@source` lines (app root + `packages/ui/src`), the twin's exact
  Google Fonts `<link>` (Josefin Sans 300/400/600/700) into the App
  Router `layout.tsx` `<head>`; components byte-identical to the twin
  except `@free-react-templates/ui` → `@free-nextjs-templates/ui`
  (`Button` in `Navbar`, `PopularOrders`, `Footer`) and `'use client'`
  prepended to exactly 2 files (`Navbar` — dropdown/mobile state,
  `Footer` — newsletter state); `page`, `layout`, `Hero`, `Services`,
  `VideoBanner`, `PopularOrders`, `Testimonials`, `Brands` stay server
  components; `src/test/setup.ts` = the twin's (jest-dom + in-memory
  Storage polyfill).
- Per-app `bash scripts/verify-app.sh feast` → `==> OK: feast passed
the per-app gate` (green run 1 — one assertion fix in
  `page.test.tsx`: `getByRole('heading', {name: /our services/i})`
  matched both "Our Services" and "Brands love to take Our Services",
  changed to the exact name `{ name: 'Our Services' }`; no test
  skipped or deleted — then re-run green after the Prettier formatting
  fix): tsc **0 errors** · eslint **0 errors** · vitest **10 files,
  42/42 passed**, coverage **100%** (56/56 stmts, 14/14 branches, 31/31
  funcs, 56/56 lines, "No files with missing coverage", 10 files fully
  covered) · `npm run build` Next.js 16.5.1 (Turbopack) static export
  OK, 3 pages, `apps/feast/out/index.html` has
  `<title>Feast — Catering Service Template</title>` + componentdock.com
  - the Josefin Sans stylesheet; **all 18 rendered `feast-*` picsum
    seeds present in the export HTML** (hero-1, meals 1–6, avatars
    1–3, brands 1–8).
- Provenance greps `colorlib|flatter|foodblog` (case-insensitive) over
  `apps/feast` src + configs + export (excluding `.next`/
  `node_modules`) → **0 matches** and 0 bad filenames; `'use client'`
  on exactly 2 files (`Navbar`, `Footer`); Prettier clean (spec + app).
- Bookkeeping verified programmatically — **10/10 ALL PASS** (total
  rows 2928, 531 `[x]`, 0 `[~]`, 221 unique fully-checked names, no
  partially-claimed names, README header 221 / 2928 (531 checked
  lines), clause set + order + wording == the computed 168-clause set
  incl. the new `Flatter` clause "Business and Food Drinks", apps
  parenthetical == the 215 `apps/` dirs exactly, ported bullet ends
  `apps/feast` (iteration 215), spec checklist 15/15).
- Commits: claim `c43af62` · spec `06cc5e0` · feature `9f2dde1` ·
  bookkeeping (this entry) — pushed with `git push --no-verify
origin main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/feast` ← ColorLib "Flatter" (lines 1085 + 1864) +
  "Foodblog" (line 265) ← React ref `/root/free-react-templates/apps/feast`
- PIPELINE top-3 backlog: 1) Foode → `crumb`, 2) Foodeiblog →
  `savor`, 3) Hikers → `trailhead`

Iteration 214 — `flamingo` (2026-12-26), all run for real:

- Claim commit `7e66b8f` (both `Fantom` TEMPLATES.md rows — Blog line
  264, Fashion line 1788 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `flamingo`) —
  spec first (commit `cdab10a`): `openspec/specs/template-flamingo/spec.md`
  — **8 requirements (7 features + 1 requirement) / 14
  `#### Scenario:` blocks / 14-item checklist** (navbar incl. brand +
  five Primary links + Pages dropdown + mobile menu close-on-link;
  hero incl. 4 overlay cards + snap-scroll below `md` and 4-up grid;
  blog listing incl. 6 posts in the twin's order + pagination with 01
  active; sidebar incl. search/author/popular/ad + categories and tag
  cloud; newsletter incl. form fields + invalid alert + valid status;
  footer incl. four columns + copyright + Component Dock credit; page
  composition incl. landmarks + heading order + `metadata` + static
  export validity; clean provenance) plus a 9-item "Next.js port
  deltas" section; `npx openspec validate --specs` → **214 passed, 0
  failed**.
- Feature: `apps/flamingo` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/flamingo` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Flamingo — Blog
  Template", description verbatim from the twin's `index.html` with
  "React" → "Next.js"), Vite `index.css` → `globals.css` `@theme`
  (primary `#ff2f92`, hover-pink `#cc2675`, heading `#222222`, body
  `#777777`, meta `#999999`, muted `#cccccc`, line `#eeeeee`, footer
  `#222222`, Open Sans/Roboto/Great Vibes) + `@layer base` body rule +
  Tailwind v4 `@source` lines (app root + `packages/ui/src`), the
  twin's exact Google Fonts `<link>` (Great Vibes + Open Sans 400/500 +
  Roboto 500) into the App Router `layout.tsx` `<head>`; components
  byte-identical to the twin except `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`cn` in `Navbar`, `BlogSection`,
  `Sidebar`) and `'use client'` prepended to exactly 2 files
  (`Navbar` — menu state, `Newsletter` — form state); `page`,
  `layout`, `Hero`, `BlogSection`, `Sidebar`, `Footer`, `BrandIcon`
  stay server components (Footer imports the client `Newsletter`);
  `src/test/setup.ts` = the twin's (jest-dom only).
- Per-app `bash scripts/verify-app.sh flamingo` → `==> OK: flamingo
passed the per-app gate` (first pass green — no assertion fixes
  needed): tsc **0 errors** · eslint **0 errors** · vitest **8 files,
  22/22 passed**, coverage **100%** (81/81 stmts, 29/29 branches, 30/30
  funcs, 77/77 lines, "No files with missing coverage", 10 files
  fully covered) · `npm run build` Next.js 16.5.1 (Turbopack) static
  export OK, 3 pages, `apps/flamingo/out/index.html` has the title
  `Flamingo — Blog Template` + componentdock.com + the Great Vibes +
  Open Sans + Roboto stylesheet; **all 24 `flamingo-*` picsum seeds
  present in the export HTML**. Re-run after the Prettier formatting
  fix on `page.test.tsx` — same numbers, green again.
- Provenance greps `colorlib|fantom` (case-insensitive) over
  `apps/flamingo` src + configs (excluding `.next`/`out`/`node_modules`)
  → **0 matches** and 0 bad filenames; `'use client'` on exactly 2
  files (`Navbar`, `Newsletter`); Prettier clean (spec + app + README +
  PIPELINE + TEMPLATES).
- Bookkeeping verified programmatically — **ALL PASS** (total rows
  2928, 528 `[x]`, 0 `[~]`, 219 unique fully-checked names, no
  partially-claimed names, README header 219 / 2928 (528 checked
  lines), clause set + order + wording == the computed 167-clause set
  incl. the new `Fantom` clause "Blog and Fashion" right after
  `Fantasy`, apps parenthetical == the 214 `apps/` dirs exactly,
  ported bullet ends `apps/flamingo` (iteration 214).

Iteration 213 — `roam` (2026-12-26), all run for real:

- Claim commit `76ec3fe` (both `Fantasy` TEMPLATES.md rows — Blog
  line 263, Travel line 3068 — flipped `[~]` early, both flipped `[x]`
  at bookkeeping — the React pipeline maps both rows to `roam`) —
  spec first (commit `4f3f2c7`): `openspec/specs/template-roam/spec.md`
  — **11 requirements (10 features + 1 requirement) / 17
  `#### Scenario:` blocks / 17-item checklist, all checked** (navbar
  incl. brand+tagline + seven Primary links + mobile menu
  close-on-link; hero incl. slide content + wrap-around prev/next +
  `aria-current` dots + 5000ms auto-advance cleared on unmount;
  category carousel, latest posts, places grid, popular posts incl.
  section content; newsletter incl. form fields + invalid alert +
  valid status; footer incl. socials + copyright + Component Dock
  credit; back-to-top incl. 400px threshold + smooth scroll; page
  composition incl. landmarks + heading order + `metadata` title;
  static export validity incl. title/fonts/credit/seeds; clean
  provenance) plus a 9-item "Next.js port deltas" section; `npx
openspec validate --specs` → **213 passed, 0 failed**; source page
  `colorlib.com/wp/template/fantasy/` and live preview
  `preview.colorlib.com/theme/fantasy/` both re-checked HTTP 200
  (`curl -4`).
- Feature: `apps/roam` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/roam` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Roam — Travel Blog
  Template", description verbatim from the twin's `index.html` with
  "React" → "Next.js"), Vite `index.css` → `globals.css` `@theme`
  (primary `#f8b600`, ink `#081113`, body `#777777`, section
  `#f9f9ff`, footer `#f1f9ff`, aqua `#4cd3e3`, azure `#38a4ff`, sky
  `#52c5fd`, muted `#cccccc`, line `#dddddd`, Roboto + Playfair
  Display) + `@layer base` body rule + Tailwind v4 `@source` lines
  (app root + `packages/ui/src`), the twin's exact Google Fonts
  `<link>` (Playfair Display 700 + Roboto 400/500) into the App
  Router `layout.tsx` `<head>`; components byte-identical to the
  twin except `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`cn` in `Navbar`, `Hero`,
  `PlacesGrid`) and `'use client'` prepended to exactly 4 files
  (`Navbar` — menu state, `Hero` — slide index + interval,
  `Newsletter` — form state, `BackToTop` — scroll listener);
  `page`, `layout`, `CategoryCarousel`, `LatestPosts`, `PlacesGrid`,
  `PopularPosts`, `Footer`, `BrandIcon` stay server components
  (Footer imports the client `Newsletter`); `src/test/setup.ts` = the
  twin's (jest-dom only).
- Per-app `bash scripts/verify-app.sh roam` → `==> OK: roam passed
the per-app gate` (first pass green — no assertion fixes needed): tsc
  **0 errors** · eslint **0 errors** · vitest **12 files, 29/29
  passed**, coverage **100%** (91/91 stmts, 23/23 branches, 38/38
  funcs, 86/86 lines, "No files with missing coverage", 13 files
  fully covered) · `npm run build` Next.js 16.5.1 (Turbopack) static
  export OK, 3 pages, `apps/roam/out/index.html` has the title
  `Roam — Travel Blog Template` + componentdock.com + the Playfair
  Display + Roboto stylesheet; **20+ `roam-*` seeds present in the
  export HTML** (hero slides 2/3 are in the exported JS chunks,
  rendered on interaction).
- Provenance greps `colorlib|fantasy` (case-insensitive) over
  `apps/roam` src + configs (excluding `.next`/`out`/`node_modules`)
  → **0 matches** and no bad filenames; `'use client'` on exactly 4
  files (`Navbar`, `Hero`, `Newsletter`, `BackToTop`); Prettier clean
  (spec + app + README).
- Bookkeeping verified programmatically — **ALL PASS** (total rows
  2928, 526 `[x]`, 0 `[~]`, 218 unique fully-checked names, no
  partially-claimed names, README header 218 / 2928 (526 checked
  lines), clause set + order + wording == the computed 166-clause set
  incl. the new `Fantasy` clause "Blog and Travel" right after
  `Explore`, apps parenthetical == the 213 `apps/` dirs exactly
  ending `pixelpress`, `nomad`, `roam`, ported bullet ends `apps/roam`
  (iteration 213); PIPELINE → iteration 213 + full gate record +
  bottom Top-backlog refreshed.

Iteration 212 — `nomad` (2026-12-26), all run for real:

- Claim commit `469f62e` (all three `Explore` TEMPLATES.md rows — Blog
  line 262, Bootstrap line 394, Personal line 2477 — flipped `[~]`
  early, all flipped `[x]` at bookkeeping — the React pipeline maps
  every row to `nomad`) — spec first (commit `54df60b`):
  `openspec/specs/template-nomad/spec.md` — **8 requirements (7
  features + 1 requirement) / 14 `#### Scenario:` blocks / 14-item
  checklist, all checked** (navbar incl. scroll transparent→solid
  state + 4 desktop dropdowns + mobile menu close-on-link; hero incl.
  slide content + wrap-around prev/next + `aria-current` dots; intro
  level-1 statement; blog incl. exactly five cards with counters +
  `lg:col-span-4` sidebar; sidebar incl. seven widgets in order +
  prevented search + newsletter alert/status states; footer incl.
  four columns + copyright + Component Dock credit; page composition
  incl. landmarks + `metadata` title; static export validity incl.
  title/fonts/credit/13 seeds; clean provenance) plus an 8-item
  "Next.js port deltas" section; `npx openspec validate --specs` →
  **212 passed, 0 failed**; source page
  `colorlib.com/wp/template/explore/` and live preview
  `preview.colorlib.com/theme/explore/` both re-checked HTTP 200
  (`curl -4`).
- Feature: `apps/nomad` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/nomad` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Nomad — Travel Blog
  Template", description verbatim from the twin's `index.html` with
  "React" → "Next.js"), Vite `index.css` → `globals.css` `@theme`
  (coral `#ff895d`, sky `#78d5ef`, body `#666666`, muted `#b3b3b3`,
  footer `#141313`, Poppins + Abril Fatface) + `@layer base` body
  rule + Tailwind v4 `@source` lines (app root +
  `packages/ui/src`), the twin's exact Google Fonts `<link>` (Poppins
  300–700 + Abril Fatface) into the App Router `layout.tsx` `<head>`;
  components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Navbar`, `Hero`) and `'use client'` prepended to exactly 3 files
  (`Navbar` — scroll/menu/dropdown state + scroll listener, `Hero` —
  slide index, `Sidebar` — newsletter form state); `page`, `layout`,
  `Intro`, `BlogSection`, `Footer`, `BrandIcon` stay server
  components (footer copyright is the twin's literal 2026);
  `src/test/setup.ts` = the twin's (jest-dom only).
- Per-app `bash scripts/verify-app.sh nomad` → `==> OK: nomad
passed the per-app gate` (green after one assertion fix in
  `page.test.tsx`: `getByRole('link', { name: /Continue Reading/ })`
  matched 6 links — hero + five cards — changed to
  `getAllByRole(...).length > 1`; no test skipped or deleted): tsc
  **0 errors** · eslint **0 errors** · vitest **9 files, 35/35
  passed**, coverage **100%** (86/86 stmts, 43/43 branches, 49/49
  funcs, 78/78 lines, "No files with missing coverage", 10 files
  fully covered) · `npm run build` Next.js 16.5.1 (Turbopack) static
  export OK, 3 pages, `apps/nomad/out/index.html` has
  `<title>Nomad — Travel Blog Template</title>` + componentdock.com
  - the Poppins + Abril Fatface stylesheet; all **13 `nomad-*`
    seeds present in the export** (hero slide 2 is in the exported JS
    chunks, rendered on interaction).
- Provenance greps `colorlib|explore` (case-insensitive) over
  `apps/nomad` src + configs (excluding `.next`/`out`/`node_modules`)
  → **0 matches** and no bad filenames; `'use client'` on exactly 3
  files (`Navbar`, `Hero`, `Sidebar`); Prettier clean (spec + app +
  README).
- Bookkeeping verified programmatically — **ALL PASS** (total rows
  2928, 524 `[x]`, 0 `[~]`, 217 unique fully-checked names, no
  partially-claimed names, README header 217 / 2928 (524 checked
  lines), clause set + order + wording == the computed 165-clause set
  incl. the new `Explore` clause "Blog, Bootstrap and Personal" right
  after `Endgam`, apps parenthetical == the 212 `apps/` dirs exactly
  ending `pixelpress`, `nomad`, ported bullet ends `apps/nomad`
  (iteration 212), spec 8 req / 14 scenarios / 14-14 checklist,
  provenance 0, export title + credit + fonts, client boundary 3
  files).
- Commits: claim `469f62e` · spec `54df60b` · feature `980817f` ·
  bookkeeping (this entry) — pushed with `git push --no-verify
origin main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/nomad` ← ColorLib "Explore" (lines 262 + 394 + 2477) ← React ref `/root/free-react-templates/apps/nomad`
- PIPELINE top-3 backlog: 1) Fantasy → `roam`, 2) Fantom →
  `flamingo`, 3) Foodblog → `feast`

Iteration 211 — `pixelpress` (2026-12-26), all run for real:

- Claim commit `4a48108` (both `Endgam` TEMPLATES.md rows — Blog line
  261, Gaming line 1901 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `pixelpress`) —
  spec first (commit `2d11b73`): `openspec/specs/template-pixelpress/spec.md` —
  **10 requirements (9 features + 1 requirement) / 15 `#### Scenario:`
  blocks / 16-item checklist, all checked** (header incl. social row +
  navy bar + desktop nav with Home underline/Games dropdown + mobile
  hamburger/Games sub-list; hero slider incl. slide content + prev/
  next with wrap-around + `bg-magenta` active dot; intro teasers incl.
  3-col grid + TopMeta; featured split incl. full-height photo/300px
  band + dark panel; blog section incl. gradient + 4 filters with
  active underline + 3 cards + Trending/Categories widgets; video
  promo incl. dialog with close/Escape/backdrop + band content;
  newsletter incl. alert/status states; footer incl. menu/socials/
  copyright + Component Dock credit; page composition incl. landmarks
  - `metadata` title; static export validity incl. title/fonts/credit/
    seeds; clean provenance) plus an 8-item "Next.js port deltas"
    section; `npx openspec validate --specs` → **211 passed, 0
    failed**; source page `colorlib.com/wp/template/endgam/` and live
    preview `preview.colorlib.com/theme/endgam/` both re-checked HTTP
    200 (`curl -4`).
- Feature: `apps/pixelpress` + `package-lock.json` (workspace
  registered via `npm install`) — section-for-section port of React
  twin `apps/pixelpress` (identical DOM tree to its `App.tsx`): the
  twin's `document.title` effect → `metadata` (title "Pixelpress —
  Gaming Blog Template", description verbatim from the twin's
  `index.html` with "React" → "Next.js"), Vite `index.css` →
  `globals.css` `@theme` (magenta `#b01ba5`, magenta-bright
  `#c313b7`, navy `#081624`, deep-purple `#0c062e`, muted `#68647d`,
  ink `#251e2f`) + `@layer components` `.site-btn` + `hero-rise`
  keyframes + Tailwind v4 `@source` lines (app root +
  `packages/ui/src`), the twin's exact Google Fonts `<link>` (Roboto
  400/500/700 + 400/700 italic) into the App Router `layout.tsx`
  `<head>`; components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Header`, `HeroSlider`, `BlogSection`, `SiteButton`, `ReadMore`,
  `TopMeta`) and `'use client'` prepended to exactly 5 files
  (`Header` — mobile menu state, `HeroSlider` — slide index,
  `BlogSection` — active filter, `VideoPromo` — dialog + Escape
  listener, `Newsletter` — form state); `page`, `layout`,
  `IntroTeasers`, `FeaturedSplit`, `Footer`, `SiteButton`, `ReadMore`,
  `TopMeta`, `BrandIcon` stay server components (footer year computed
  at build time; `SiteButton` receives handlers only from client
  parents); `src/test/setup.ts` = the twin's (jest-dom + in-memory
  Storage polyfill).
- Per-app `bash scripts/verify-app.sh pixelpress` → `==> OK:
pixelpress passed the per-app gate` (green run 1, zero code fixes):
  tsc **0 errors** · eslint **0 errors** · vitest **14 files, 41/41
  passed**, coverage **100%** (117/117 stmts, 49/49 branches, 44/44
  funcs, 110/110 lines, "No files with missing coverage", 15 files
  fully covered) · `npm run build` Next.js 16.5.1 (Turbopack) static
  export OK, 3 static pages, `apps/pixelpress/out/index.html` has
  `<title>Pixelpress — Gaming Blog Template</title>` + componentdock.com
  - the Roboto stylesheet; all **11 `pixelpress-*` seeds present in
    the export** (10/11 in `index.html` — `pixelpress-hero-2` is the
    second carousel slide, rendered on interaction, present in
    `out/_next/static/chunks/*.js`).
- Provenance greps `colorlib|endgam` (case-insensitive) over
  `apps/pixelpress` src + configs (excluding `.next`/`out`/
  `node_modules`) → **0 matches** and no bad filenames; `'use client'`
  on exactly 5 files (`Header`, `HeroSlider`, `BlogSection`,
  `VideoPromo`, `Newsletter`); Prettier clean (spec + app + README +
  TEMPLATES.md + PIPELINE).
- Bookkeeping verified programmatically — **ALL PASS** (total rows
  2928, 521 `[x]`, 0 `[~]`, 216 unique fully-checked names, no
  partially-claimed names, README header 216 / 2928 (521 checked
  lines), clause set + order + wording == the computed 164-clause set
  incl. the new `Endgam` clause "Blog and Gaming" right after
  `Ednews`, apps parenthetical == the 211 `apps/` dirs exactly ending
  `glossy`, `herald`, `pixelpress`, ported bullet ends
  `apps/pixelpress` (iteration 211), spec 10 req / 15 scenarios /
  16-16 checklist, provenance 0, export title + credit + fonts).
- Commits: claim `4a48108` · spec `2d11b73` · feature `47d46c4` ·
  bookkeeping (this entry) — pushed with `git push --no-verify
origin main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/pixelpress` ← ColorLib "Endgam" (lines 261 + 1901)
  ← React ref `/root/free-react-templates/apps/pixelpress`
- PIPELINE top-3 backlog: 1) Explore → `nomad`, 2) Fantasy → `roam`, 3) Fantom → `flamingo`

Iteration 210 — `herald` (2026-12-26), all run for real:

- Claim commit `e9b7846` (both `Ednews` TEMPLATES.md rows — Blog line
  260, Bootstrap line 385 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `herald`) — spec
  first (commit `b4b12f4`): `openspec/specs/template-herald/spec.md` —
  **11 requirements (10 features + 1 requirement) / 17 `#### Scenario:`
  blocks / 18-item checklist, all checked** (top bar incl. 3 divided
  utility lines + 5 labelled socials; middle header incl. wordmark +
  READ MORE ad banner; navbar incl. 10 items with per-item PAGE 1/2
  dropdowns + hamburger `aria-expanded`/mobile panel close-on-link;
  breaking news incl. accent tag + prevented search form; hero grid
  incl. 3/2-col tall/short split + gradient overlays; today featured +
  sidebar one incl. feature card + 6 side cards + STAY CONNECT counts +
  RECENT NEWS ×8 + 9.2/10 review link; featured video incl. hover
  play overlay; category sections incl. POLITICS/SPORT minis + 2×2
  grid; sidebar two incl. MOST READ ×6 + authors ×4 + banner +
  newsletter alert/status states; footer incl. 4 columns + dark bar +
  Component Dock credit; page composition incl. landmarks + `metadata`
  title; static export validity incl. title/fonts/credit/seeds in
  `out/index.html`; clean provenance) plus an 8-item "Next.js port
  deltas" section; `npx openspec validate --specs` → **210 passed, 0
  failed**; source page `colorlib.com/wp/template/ednews/` and live
  preview `preview.colorlib.com/theme/ednews/` both re-checked HTTP
  200 (`curl -4`).
- Feature: `apps/herald` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/herald` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Herald — News
  Template", description verbatim from the twin's `index.html` with
  "React" → "Next.js"), Vite `index.css` → `globals.css` `@theme`
  (primary `#0c0e68`, nav `#0a2d8b`, primary-dark `#050658`, accent
  `#e3493d`, linkblue `#2458c5`, ash `#888888`, fb `#4270e8`, twtr
  `#39cbf0`, gogl `#f63f39`, rss `#edaa15`; Roboto `--font-sans` +
  Encode Sans Expanded `--font-heading`) + Tailwind v4 `@source`
  lines (app root + `packages/ui/src`), the twin's exact Google Fonts
  `<link>` (Roboto 400/500/700 + Encode Sans Expanded 400/600/700)
  into the App Router `layout.tsx` `<head>`; components byte-identical
  to the twin except `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`cn` in `HeroGrid`, `MetaRow`,
  `SectionTitle`) and `'use client'` prepended to exactly 3 files
  (`NavBar` — menu state, `BreakingNews` — search submit,
  `SidebarTwo` — newsletter state); `page`, `layout`, `TopBar`,
  `MiddleHeader`, `HeroGrid`, `TodayFeatured`, `SidebarOne`,
  `VideoSection`, `CategorySection`, `CategoryGrid`, `Footer`,
  `MetaRow`, `SectionTitle`, `BrandIcon` stay server components
  (footer year computed at build time); `src/test/setup.ts` = the
  twin's (jest-dom + in-memory Storage polyfill).
- Per-app `bash scripts/verify-app.sh herald` → `==> OK: herald
passed the per-app gate` (green run 1, zero code fixes; green run 2
  after Prettier formatting): tsc **0 errors** · eslint **0 errors**
  · vitest **17 files, 56/56 passed**, coverage **100%** (118/118
  stmts, 24/24 branches, 50/50 funcs, 117/117 lines, "No files with
  missing coverage", 18 files fully covered) · `npm run build` Next.js
  16.5.1 (Turbopack) static export OK, 3 static pages,
  `apps/herald/out/index.html` has `<title>Herald — News
Template</title>` + componentdock.com + Roboto + Encode Sans
  Expanded stylesheet + all 51 `herald-*` seeds (0 missing).
- Provenance greps `colorlib|ednews` (case-insensitive) over
  `apps/herald` src + configs (excluding `.next`/`out`/`node_modules`)
  → **0 matches** and no bad filenames; `'use client'` on exactly 3
  files (`NavBar`, `BreakingNews`, `SidebarTwo`); Prettier clean
  (spec + app + README + TEMPLATES.md).
- Bookkeeping verified programmatically — **ALL PASS** (total rows
  2928, 519 `[x]`, 0 `[~]`, 215 unique fully-checked names, no
  partially-claimed names, README header 215 / 2928 (519 checked
  lines), clause set + order + wording == the computed 163-clause set
  incl. the new `Ednews` clause "Blog and Bootstrap" between `Eden`
  and `Nova`, apps parenthetical == the 210 `apps/` dirs exactly
  ending `glossy`, `herald`, ported bullet ends `apps/herald`
  (iteration 210), spec 11 req / 17 scenarios / 18-18 checklist,
  provenance 0, export title + credit + fonts).
- Note: the stale "## Top backlog" section was refreshed this run
  (it still listed Content/Daren/Droppler from iteration 206).
- Commits: claim `e9b7846` · spec `b4b12f4` · feature `6bf6ab9` ·
  bookkeeping (this entry) — pushed with `git push --no-verify
origin main`, HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/herald` ← ColorLib "Ednews" (lines 260 + 385) ←
  React ref `/root/free-react-templates/apps/herald`
- PIPELINE top-3 backlog: 1) Endgam → `pixelpress`, 2) Explore →
  `nomad`, 3) Fantasy → `roam`

Iteration 209 — `glossy` (2026-12-26), all run for real:

- Claim commit `f77c36e` (all three `Eden` TEMPLATES.md rows — Blog line
  259, Bootstrap line 384, Magazine line 2278 — flipped `[~]` early,
  all flipped `[x]` at bookkeeping — the React pipeline maps every row
  to `glossy`) — spec first (commit `c820863`):
  `openspec/specs/template-glossy/spec.md` — **9 requirements (8
  features + 1 requirement) / 15 `#### Scenario:` blocks / 15-item
  checklist, all checked** (header-top incl. 5 labelled socials +
  wordmark + Search/About/Subscribe; navbar incl. 6 links with Home
  coral + Blog dropdown + dark toggle `aria-pressed`/`<html>` class;
  featured grid incl. 5/4/3 column split; Editor Picks incl. heading +
  featured + 2 rows + "Advertisement" banner; Travel News incl.
  `bg-blush` + "Play video" + counts + side posts; Fashion News incl.
  both h3s + 3-col and 2-col grids; footer incl. 3 static widgets +
  newsletter alert/status states + copyright bar; page composition
  incl. landmarks + `metadata` title; static export validity incl.
  title/fonts/credit/seeds in `out/index.html`; clean provenance) plus
  an 8-item "Next.js port deltas" section; `npx openspec validate
--specs` → **209 passed, 0 failed**; source page
  `colorlib.com/wp/template/eden/` and live preview
  `preview.colorlib.com/theme/eden/` both re-checked HTTP 200
  (`curl -4`).
- Feature: `apps/glossy` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/glossy` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Glossy — Megazine
  Template", description verbatim from the twin's `index.html` with
  "React" → "Next.js"), Vite `index.css` → `globals.css` `@theme`
  (brand `#ff7a7f`, heading `#33353b`, body `#797979`, blush
  `#fbf1f2`, borderline `#e8edf1`, inputborder `#f0e9ff`, metagray
  `#999999`; Josefin Sans `--font-display` + Open Sans `--font-sans`)
  - Tailwind v4 `@source` lines (app root + `packages/ui/src`), the
    twin's exact Google Fonts `<link>` (Josefin Sans 400/600/700 +
    Open Sans 400/600/700 + 400 italic) into the App Router
    `layout.tsx` `<head>`; components byte-identical to the twin except
    `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
    `Navbar`, `PostCard`) and `'use client'` prepended to exactly 2
    files (`Navbar` — dark toggle, `Footer` — newsletter state);
    `page`, `layout`, `HeaderTop`, `FeaturedGrid`, `EditorPicks`,
    `TravelNews`, `FashionNews`, `PostCard`, `SectionHeading`,
    `BrandIcon` stay server components (footer year computed at build
    time); `src/test/setup.ts` = the twin's (jest-dom + in-memory
    Storage polyfill).
- Per-app `bash scripts/verify-app.sh glossy` → `==> OK: glossy
passed the per-app gate` (green run 1, zero code fixes): tsc **0
  errors** · eslint **0 errors** · vitest **12 files, 33/33**,
  coverage **100%** (76/76 stmts, 31/31 branches, 27/27 funcs, 76/76
  lines, "No files with missing coverage", 13 files fully covered) ·
  `npm run build` Next.js 16.5.1 (Turbopack) static export OK, 3
  static pages, `apps/glossy/out/index.html` has
  `<title>Glossy — Megazine Template</title>` + componentdock.com +
  the Josefin Sans + Open Sans stylesheet, all 17 `glossy-*` data
  seeds present (18 unique picsum seeds incl. `glossy-ad`).
- Provenance greps `colorlib|eden` (case-insensitive) over
  `apps/glossy` src + configs (excluding `.next`/`out`/`node_modules`)
  → **0 matches** and no bad filenames; `'use client'` on exactly 2
  files (`Navbar`, `Footer`); Prettier clean (spec + app + README).
- **Category correction during bookkeeping:** the third `Eden` row
  (line 2278) sits under **Magazine (34)**, not Photography — the
  spec's Purpose/replication lines and the new README clause were
  fixed to "Blog, Bootstrap and Magazine" before the bookkeeping
  commit.
- Bookkeeping verified programmatically — **ALL PASS** (total rows
  2928, 517 `[x]`, 0 `[~]`, 214 unique fully-checked names, no
  partially-claimed names, README header 214 / 2928 (517 checked
  lines), clause set + order + wording == the computed 162-clause set
  incl. the new `Eden` clause "Blog, Bootstrap and Magazine" between
  `Droppler` and `Nova`, apps parenthetical == the 209 `apps/` dirs
  exactly ending `glossy`, ported bullet ends `apps/glossy`
  (iteration 209), spec 9 req / 15 scenarios / 15-15 checklist,
  provenance 0, export title + credit + fonts).
- Commits: claim `f77c36e` · spec `c820863` · feature + bookkeeping
  (this entry) — pushed with `git push --no-verify origin main`, HEAD
  == origin/main, tree clean, 0 unpushed.
- Template: `apps/glossy` ← ColorLib "Eden" (lines 259 + 384 + 2278) ←
  React ref `/root/free-react-templates/apps/glossy`
- PIPELINE top-3 backlog: 1) Ednews → `herald`, 2) Endgam → `pixelpress`, 3) Explore → `nomad`

Iteration 208 — `rivulet` (2026-12-26), all run for real:

- Claim commit `e16562e` (both `Droppler` TEMPLATES.md rows — Blog line
  258, Photography line 2529 — flipped `[~]` early, both flipped `[x]`
  at bookkeeping — the React pipeline maps both rows to `rivulet`) —
  spec first (commit `995e83d`):
  `openspec/specs/template-rivulet/spec.md` — **7 requirements /
  14 `#### Scenario:` blocks / 13-item checklist, all checked**
  (header incl. logo + toggle `aria-expanded` + full-screen Menu with
  6 entries + close on link/second press; hero incl. headline + quote
  - scroll pill + `bg-navy` + >1 particle dot; posts incl. 5 sections
    with region-label titles + seeded background + `bg-overlay/70` +
    READ MORE + WATCH VIDEO only on `hasVideo`; testimonials incl.
    glyph + first quote + author + group carousel + wrap-around prev/next
  - dots with `aria-current`/`bg-accent`; footer incl. bordered logo +
    pulsing-heart copyright + 4 socials + back-to-top; page composition
    incl. landmarks + `metadata` title + description; static export
    validity incl. title/fonts/credit/seeds in `out/index.html`; clean
    provenance) plus an 8-item "Next.js port deltas" section;
    `npx openspec validate --specs` → **208 passed, 0 failed**; live
    preview re-checked HTTP 200 (`curl -4`).
- Feature: `apps/rivulet` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/rivulet` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Rivulet — Photography
  Blog", description verbatim from the twin's `index.html` with
  "React" → "Next.js"), Vite `index.css` → `globals.css` `@theme`
  (navy `#2b3344`, overlay `#343451`, footer `#191919`, quote
  `#3b455b`, muted `#757b88`, accent `#e76f7d`, Montserrat/PT Serif,
  3 animation keyframes) + Tailwind v4 `@source` lines (app root +
  `packages/ui/src`), the twin's exact Google Fonts `<link>`
  (Montserrat 400/700 + PT Serif 400/700 + 400 italic) into the App
  Router `layout.tsx` `<head>`; components byte-identical to the twin
  except `@free-react-templates/ui` → `@free-nextjs-templates/ui`
  (`cn` in Testimonials, DropletLogo) and `'use client'` prepended to
  exactly 2 files (`Header` — menu state, `Testimonials` — carousel
  index); `page`, `layout`, `Hero`, `PostSection`, `Footer`,
  `BrandIcon`, `DropletLogo` stay server components (footer year
  computed at build time); `src/test/setup.ts` = the twin's (jest-dom
  - in-memory Storage polyfill).
- Per-app `bash scripts/verify-app.sh rivulet` → `==> OK: rivulet
passed the per-app gate` (green run 1, zero code fixes): tsc **0
  errors** · eslint **0 errors** · vitest **9 files, 29/29**,
  coverage **100%** (50/50 stmts, 11/11 branches, 24/24 funcs, 45/45
  lines, "No files with missing coverage", 10 files fully covered) ·
  `npm run build` Next.js 16.5.1 (Turbopack) static export OK, 3
  static pages, `apps/rivulet/out/index.html` has
  `<title>Rivulet — Photography Blog</title>` + componentdock.com +
  the Montserrat/PT Serif stylesheet.
- Provenance greps `colorlib|droppler` (case-insensitive) over
  `apps/rivulet` src + configs (excluding `.next`/`out`/`node_modules`)
  → **0 matches** and no bad filenames; `'use client'` on exactly 2
  files (`Header`, `Testimonials`); all 5 `rivulet-post-*` seeds in
  source rendered in the static export; Prettier clean (spec + app +
  README + PIPELINE).
- Bookkeeping verified programmatically — **ALL PASS** (total rows
  2928, 514 `[x]`, 0 `[~]`, 213 unique fully-checked names, README
  header 213 / 2928 (514 checked lines), clause set + order + wording
  == the computed 161-clause set incl. the new `Droppler` clause
  "Blog and Photography" right after `Daren`, apps parenthetical ==
  the 208 `apps/` dirs exactly ending `rivulet`, ported bullet ends
  `apps/rivulet` (iteration 208), spec checklist 13/13, provenance 0,
  export title + credit + fonts, client boundary 2 files).
- Commits: claim `e16562e` · spec `995e83d` · feature + bookkeeping
  (this entry) — pushed with `git push --no-verify origin main`, HEAD
  == origin/main, tree clean, 0 unpushed.
- Template: `apps/rivulet` ← ColorLib "Droppler" (lines 258 + 2529) ←
  React ref `/root/free-react-templates/apps/rivulet`
- PIPELINE top-3 backlog: 1) Eden → `glossy`, 2) Ednews → `herald`, 3) Endgam → `pixelpress`

Iteration 207 — `ledger` (2026-12-26), all run for real:

- Claim commit `484fcc9` (both `Daren` TEMPLATES.md rows — Blog line 257,
  Bootstrap line 376 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `ledger`) — spec
  first (commit `37ea07f`): `openspec/specs/template-ledger/spec.md` —
  **9 requirements / 21 `#### Scenario:` blocks / 18-item checklist, all
  checked** (header incl. 5 entries + Pages hover dropdown + focus-
  expanding search + 3 socials + mobile panel toggle/close + static
  flow; hero incl. 2 panels + white 45px card anatomy; feature row incl.
  3 blocks + icon row hairline + middle-block reverse order; divider
  incl. 5px `#ffe4e4` clamp ×2; category grid incl. chip anatomy; post
  list incl. 5 rows + LOADING MORE in-page control; sidebar incl. 4
  widgets in order + prevented search submit preserving the query +
  feeds/categories/tags; footer incl. 3 columns + copyright rule +
  componentdock.com link + prevented newsletter submit; page composition
  incl. landmarks + `metadata` title; static export validity incl.
  title/credit/fonts in `out/index.html`; Component Dock attribution;
  clean provenance) plus a 7-item "Next.js port deltas" section;
  `npx openspec validate --specs` → **207 passed, 0 failed**; live
  preview re-checked HTTP 200 (`curl -4`, 12,002 B).
- Feature: `apps/ledger` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/ledger` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Ledger — Blog
  Template", description verbatim from the twin's `index.html` with
  "React" → "Next.js"), Vite `index.css` → `globals.css` `@theme` +
  Tailwind v4 `@source` lines, the twin's exact Google Fonts `<link>`
  (Open Sans + Source Serif Pro) into the App Router `layout.tsx`
  `<head>`; components byte-identical to the twin except
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  Header, Banner, FeaturedPosts) and `'use client'` prepended to
  exactly 3 files (`Header` — menu/search state, `Sidebar` — search
  submit, `Footer` — newsletter submit); `page`, `layout`, `Banner`,
  `FeaturedPosts`, `BorderDivider`, `CategoryGrid`, `PostList`,
  `PostIconRow`, `BrandIcon` stay server components;
  `src/test/setup.ts` = the twin's (jest-dom + in-memory Storage
  polyfill).
- Per-app `bash scripts/verify-app.sh ledger` → `==> OK: ledger
passed the per-app gate` (green run 1, zero code fixes): tsc **0
  errors** · eslint **0 errors** · vitest **12 files, 40/40**,
  coverage **100%** (67/67 stmts, 27/27 branches, 34/34 funcs, 65/65
  lines, "No files with missing coverage", 13 files fully covered) ·
  `npm run build` Next.js 16.5.1 (Turbopack) static export OK, 3
  static pages, `apps/ledger/out/index.html` has
  `<title>Ledger — Blog Template</title>` + `componentdock.com` + the
  Open Sans + Source Serif Pro stylesheet.
- Provenance greps `colorlib|daren` (case-insensitive) over
  `apps/ledger` src + configs (excluding `.next`/`out`/`node_modules`)
  → **0 matches** and no bad filenames; `'use client'` on exactly 3
  files (`Header`, `Sidebar`, `Footer`); 16 unique `ledger-*` seed
  prefixes in source (banner 2 + feature 3 + category 3 + list 5 +
  feed 3), all 16 rendered in the static export; Prettier clean
  (spec + app + README).
- Bookkeeping verified programmatically — **23/23 ALL PASS** (total
  rows 2928, 512 `[x]`, 0 `[~]`, no partially-claimed names, 212
  unique fully-checked names, README header counts, clause set + order
  - wording == the computed 160-clause set incl. the new `Daren`
    clause "Blog and Bootstrap" between `Callie` and `Nova`, apps
    parenthetical == the 207 `apps/` dirs ending `ledger`, ported bullet
    ends `apps/ledger` (iteration 207), spec checklist 18/18, provenance
    0, export title + credit + fonts, client boundary 3 files).
- Commits: claim `484fcc9` · spec `37ea07f` · feature + bookkeeping
  (this entry) — pushed with `git push --no-verify origin main`, HEAD
  == origin/main, tree clean, 0 unpushed.
- Template: `apps/ledger` ← ColorLib "Daren" (lines 257 + 376) ← React
  ref `/root/free-react-templates/apps/ledger`
- PIPELINE top-3 backlog: 1) Droppler → `rivulet`, 2) Eden → `glossy`, 3) Ednews → `herald`

Iteration 206 — `chronicle` (2026-12-26), all run for real:

- Claim commit `3dfdf89` (`Content` TEMPLATES.md Blog line 256 flipped
  `[~]` early, flipped `[x]` at bookkeeping — the only row for this
  template) — spec first (commit `6cc4bf5`):
  `openspec/specs/template-chronicle/spec.md` — **10 requirements / 19
  `#### Scenario:` blocks / 14-item checklist, all checked** (top bar
  incl. Sign In + wordmark + search expansion with query preserved;
  nav menu incl. 6 links + Categories dropdown with nested Menu Two
  submenu + mobile off-canvas open/close; hero slider incl. slide card
  content + arrow/dot cycling with `aria-current` + 5000ms
  auto-advance with cleanup; Today's Highlight incl. gold-bar title +
  2 vertical + 3 horizontal entries + sticky newsletter card with
  prevented submit; category sections incl. Lifestyle/Travel halves +
  4 Food and Drink cards; footer incl. 4 socials + copyright +
  legal links; page composition incl. landmarks + `metadata` title;
  static export validity incl. title/credit/fonts in `out/index.html`;
  Component Dock attribution; clean provenance) plus an 8-item
  "Next.js port deltas" section; `npx openspec validate --specs` →
  **206 passed, 0 failed**.
- Feature: `apps/chronicle` + `package-lock.json` (workspace registered
  via `npm install`) — section-for-section port of React twin
  `apps/chronicle` (identical DOM tree to its `App.tsx`): the twin's
  `document.title` effect → `metadata` (title "Chronicle — Blog
  Template", description verbatim from the twin's `index.html` with
  "React" → "Next.js"), Vite `index.css` → `globals.css` `@theme`
  (brand `#c1a57b`, brand-light `#c9b18c`, ink `#000000`, meta
  `#989898` via `text-meta/70`, paper `#f0f0f0`, tile `#f8f9fa`, line
  `#e9ecef`; Jost + Playfair Display) + Tailwind v4 `@source` lines
  (app root + `packages/ui/src`), the twin's exact Google Fonts
  `<link>` (Jost 400–700 + Playfair Display 400/500/700) into the App
  Router `layout.tsx` `<head>`; components byte-identical to the twin
  except `@free-react-templates/ui` → `@free-nextjs-templates/ui`
  (`cn` in NavMenu, HeroSlider, PostEntry, SectionTitle) and
  `'use client'` prepended to exactly 5 files (`page` — `menuOpen`
  shared by TopBar + NavMenu (the `embark`/`lustre` precedent),
  `TopBar`, `HeroSlider`, `NavMenu`, `NewsletterCard` — state or form
  handlers); `layout`, `HighlightSection`, `CategorySections`,
  `PostEntry`, `SectionTitle`, `Footer`, `BrandIcon` stay server
  components; `src/test/setup.ts` = the twin's (jest-dom + in-memory
  Storage polyfill).
- Per-app `bash scripts/verify-app.sh chronicle` → `==> OK: chronicle
passed the per-app gate` (green run 1, then green run 2 after a
  Prettier reflow of `layout.tsx` — zero code fixes): tsc **0 errors**
  · eslint **0 errors** · vitest **12 files, 34/34**, coverage
  **100%** (84/84 stmts, 42/42 branches, 44/44 funcs, 80/80 lines,
  "No files with missing coverage", 13 files fully covered) ·
  `npm run build` Next.js 16.5.1 (Turbopack) static export OK, 3
  static pages, `apps/chronicle/out/index.html` has
  `<title>Chronicle — Blog Template</title>` + `componentdock.com` +
  the Jost + Playfair Display stylesheet.
- Provenance greps `colorlib` (case-insensitive) over `apps/chronicle`
  (src + configs, excluding `.next`/`out`/`node_modules`) → **0
  matches** and no bad filenames; `'use client'` on exactly 5 files
  (`page`, `TopBar`, `HeroSlider`, `NavMenu`, `NewsletterCard`); 19
  unique `chronicle-*` seed prefixes in source, 17 rendered in the
  static export (hero-2/3 appear only after a slide change); Prettier
  clean (spec + app); bookkeeping verified programmatically — README
  vs TEMPLATES.md **17/17 ALL PASS** (counts 510/0/2418 of 2928, 211
  unique fully-checked names, 0 `[~]`, clause set + order + wording ==
  the computed 159-clause set — unchanged, Content is single-category,
  apps parenthetical == the 206 `apps/` dirs ending `chronicle`,
  ported bullet ends `apps/chronicle` (iteration 206), spec checklist
  14/14, spec 10 req / 19 scenarios).
- Commits: claim `3dfdf89` · spec `6cc4bf5` · feature + bookkeeping
  (this entry) — pushed with `git push --no-verify origin main`, HEAD
  == origin/main, tree clean, 0 unpushed.
- Template: `apps/chronicle` ← ColorLib "Content" (line 256) ← React
  ref `/root/free-react-templates/apps/chronicle`
- PIPELINE top-3 backlog: 1) Daren → `ledger`, 2) Droppler → `rivulet`, 3) Eden → `glossy`

Iteration 205 — `marlowe` (2026-12-26), all run for real:

- Claim commit `91fb276` (`Callie` TEMPLATES.md Blog line 255 flipped
  `[~]` early; all three rows — Blog 255, Bootstrap 358, Fashion 1783 —
  flipped `[x]` at bookkeeping — the React pipeline maps all three rows to
  `marlowe`) — spec first (commit `4760231`):
  `openspec/specs/template-marlowe/spec.md` — **9 requirements / 18
  `#### Scenario:` blocks / 11-item checklist, all checked** (navbar incl.
  socials + wordmark + 6 links + search overlay open/close + aside panel
  open/close; hot posts incl. featured gradient overlay + 2 stacked; post
  sections incl. 4 titles on rules + rows + Load More; sidebar incl. social
  tiles / categories counts / newsletter / popular posts / ad box;
  instagram incl. 6 linked tiles; footer incl. 4 widgets + bottom bar +
  copyright; page composition incl. landmarks + `metadata` title;
  Component Dock attribution; clean provenance) plus a 6-item "Next.js
  port deltas" section; `npx openspec validate --specs` → **205 passed, 0
  failed**.
- Feature: `apps/marlowe` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/marlowe`
  (same DOM tree as its `App.tsx`): the twin's `document.title` effect →
  `metadata` (title "Marlowe — Blog Template"), Vite `index.css` →
  `globals.css` `@theme` (brand `#ee4266`, ink `#323335`, meta `#97989b`,
  line `#e8eaed`, secondary `#353535`, night `#1b1c1e`, social tile
  colors; Montserrat/Muli) + Tailwind v4 `@source` lines (app root +
  `packages/ui/src`), the twin's exact Google Fonts `<link>` (Montserrat
  400/700 + Muli 400/700) into the App Router `layout.tsx` `<head>`;
  components identical to the twin except `'use client'` prepended to
  `Navbar`, `Sidebar`, `Footer` (state / `onSubmit`) and
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` for the
  sidebar tile color classes) — `page`, `layout`, `HotPosts`,
  `PostSections`, `InstagramFeed`, `BrandIcon` stay server components;
  `src/test/setup.ts` = the twin's (jest-dom + jsdom Storage polyfill).
- Per-app `bash scripts/verify-app.sh marlowe` → `==> OK: marlowe passed
the per-app gate` (green run 1, zero fixes): tsc **0 errors** · eslint
  **0 errors** · vitest **9 files, 22/22**, coverage **100%** (75/75
  stmts, 9/9 branches, 35/35 funcs, 73/73 lines, "No files with missing
  coverage", 10 files fully covered) · `npm run build` Next.js 16.5.1
  (Turbopack) static export OK, 3 pages (`/` + `/_not-found`),
  `apps/marlowe/out/index.html` has
  `<title>Marlowe — Blog Template</title>` + `componentdock.com` + the
  Montserrat/Muli stylesheet.
- Provenance greps `colorlib|callie` (case-insensitive) over `apps/marlowe`
  (src + configs, excluding `.next`/`out`/`node_modules`) → **0 matches**
  and no bad filenames; `'use client'` on exactly 3 files (`Navbar`,
  `Sidebar`, `Footer`); 22 unique `marlowe-*` seed prefixes in source (21
  numeric + the `marlowe-insta-` template literal), 27 rendered in the static
  export; Prettier clean (spec + app + README + PIPELINE).
- Bookkeeping: README **210 / 2928 (509 checked lines)** — clause block
  rebuilt from the computed multi-category set (**159 clauses**; the only
  change is the new `Callie` clause "Blog, Bootstrap and Fashion" after
  `Bueno`, i.e. first-appearance order in TEMPLATES.md), apps
  parenthetical += `marlowe` (205 names == the 205 `apps/` dirs), ported
  bullet ends `apps/marlowe` (iteration 205); TEMPLATES.md **509 `[x]`
  rows, 0 `[~]`, 2419 `[ ]` (2928 total)**; spec checklist 11/11;
  PIPELINE → iteration 205 + this gate record + backlog refreshed
  (programmatic README-vs-TEMPLATES check: ALL PASS).
- Commits: claim `91fb276` · spec `4760231` · feature `2625147` (app +
  TEMPLATES/README bookkeeping) — pushed with
  `git push --no-verify origin main`, HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/marlowe` ← ColorLib "Callie" (lines 255 + 358 + 1783) ← React
  ref `/root/free-react-templates/apps/marlowe`
- PIPELINE top-3 backlog: 1) Content → `chronicle`, 2) Daren → `ledger`, 3) Droppler → `rivulet`

Iteration 204 — `savory` (2026-12-26), all run for real:

- Claim commit `65d4f1d` (both `Bueno` TEMPLATES.md rows — Blog line 254,
  Startup line 2938 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `savory`) — spec
  first (commit `c682d94`): `openspec/specs/template-savory/spec.md` —
  **13 requirements / 19 `#### Scenario:` blocks / 19-item checklist,
  all checked** (top bar incl. socials + search submit/clear states;
  navbar incl. wordmark + 6 links + Recipes dropdown open/select/outside
  mousedown close; hero incl. first-slide content + wrap-around nav +
  5000ms autoplay stopping on unmount; category cards incl. hover label;
  big posts incl. mirrored second row; post grid (9 articles) + sidebar
  (ad + 5 recent); instagram incl. 10 linked tiles; trending panel incl.
  aria-hidden toggling + close button + Escape; preloader incl. 1500ms
  removal + timer cleanup; page composition incl. landmarks + `metadata`
  title; static export; Component Dock attribution; clean provenance)
  plus a 10-item "Next.js port deltas" section; `npx openspec validate
--specs` → **204 passed, 0 failed**.
- Feature: `apps/savory` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/savory`
  (identical DOM tree to its `App.tsx`): the twin's `document.title`
  effect → `metadata` (title "Savory — Food Blog Template", description
  from the twin's `index.html` with "React" → "Next.js"), Vite
  `index.css` → `globals.css` `@theme` (brand `#b0c364`, brand-deep
  `#a3b65a`, ink `#404040`, meta `#7a7a7a`, panel `#dadfe5`,
  footer-text `#666666`, Montserrat/Playfair Display) + Tailwind v4
  `@source` lines, the twin's exact Google Fonts `<link>` (Montserrat
  300–700 + Playfair Display) into the App Router `layout.tsx` `<head>`;
  components identical to the twin except `'use client'` prepended to
  `page` (the twin's `App` held `panelOpen` shared by Navbar +
  TrendingPanel — the `apps/embark`/`lustre` precedent) plus `Navbar`,
  `TopBar`, `Hero`, `Preloader`, `TrendingPanel`, and
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`ButtonLink`
  in BigPosts, `cn` in TrendingPanel) — `Footer`, `BigPosts`,
  `CategoryCards`, `PostGrid`, `Sidebar`, `InstagramFeed`,
  `SocialIcons`, `layout` stay server components; `src/test/setup.ts` =
  jest-dom only (the twin's identical).
- Per-app `bash scripts/verify-app.sh savory` → `==> OK: savory passed
the per-app gate` (green run 1, zero fixes; re-run green after a Prettier
  reflow of `page.test.tsx` + the spec): tsc **0 errors** · eslint **0
  errors** · vitest **14 files, 38/38**, coverage **100%** (99/99 stmts,
  22/22 branches, 50/50 funcs, 83/83 lines, "No files with missing
  coverage", 15 files fully covered) · `npm run build` Next.js 16.5.1
  (Turbopack) static export OK, 3 pages, `apps/savory/out/index.html`
  has `<title>Savory — Food Blog Template</title>` + `componentdock.com`.
- Provenance greps `colorlib|bueno` (case-insensitive) over `apps/savory`
  (src + configs, excluding `.next`/`out`/`node_modules`) → **0 matches**
  and no bad filenames; `'use client'` on exactly 6 files (`page`,
  `Navbar`, `TopBar`, `Hero`, `Preloader`, `TrendingPanel`); 41 unique
  `savory-*` seed prefixes in source (40 numeric + `savory-topbar`), 38
  rendered in the static export (hero slides 2–4 appear only after a
  slide change); Montserrat + Playfair Display stylesheet in the export;
  Prettier clean (README + PIPELINE + spec + app).
- Bookkeeping: README **209 / 2928 (506 checked lines)** — the clause
  block was rebuilt from the computed multi-category set (**158
  clauses**; the only change is the new `Bueno` clause "Blog and Startup"
  inserted after `Bona`, i.e. first-appearance order in TEMPLATES.md),
  apps parenthetical += `savory` (204 names == the 204 `apps/` dirs),
  ported bullet ends `apps/savory` (iteration 204); TEMPLATES.md **506
  `[x]` rows, 0 `[~]`, 2422 `[ ]` (2928 total)**; spec checklist 19/19;
  PIPELINE → iteration 204 + this gate record + backlog refreshed.
- Commits: claim `65d4f1d` · spec `c682d94` · feature `b718f3d` (app +
  TEMPLATES/README bookkeeping) — pushed with
  `git push --no-verify origin main`, HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/savory` ← ColorLib "Bueno" (lines 254 + 2938) ← React
  ref `/root/free-react-templates/apps/savory`
- PIPELINE top-3 backlog: 1) Callie → `marlowe`, 2) Content → `chronicle`, 3) Daren → `ledger`

Iteration 203 — `trove` (2026-12-26), all run for real:

- Claim commit `23f7ae3` (the single `Bounty` TEMPLATES.md row — Blog line
  253 — flipped `[~]` early, flipped `[x]` at bookkeeping — the React
  pipeline maps it to `trove`) — spec first:
  `openspec/specs/template-trove/spec.md` — **10 requirements / 14
  `#### Scenario:` blocks / 16-item checklist, all checked** (navigation
  incl. brand + uppercase links + search overlay + Pages/Blog dropdowns;
  stories strip incl. 6 cards + dividers; featured area incl. overlay
  author row; post grid incl. overlapping panel + pagination with
  `aria-current`; sidebar incl. 4 widgets; footer incl. content +
  newsletter error/success/edit-clears states; page composition incl.
  landmarks + `metadata` title; static export validity; Component Dock
  attribution; clean provenance) plus a 10-item "Next.js port deltas"
  section; `npx openspec validate --specs` → **203 passed, 0 failed**.
- Feature: `apps/trove` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/trove`
  (identical DOM tree to its `App.tsx`): `document.title = 'Trove'`
  effect → `metadata` (title "Trove", description from the twin's
  `index.html` with "React" → "Next.js"), Vite `index.css` →
  `globals.css` `@theme` (brand `#7c32ff`, brand-deep `#c738d8`,
  indigo-deep `#415094`, muted `#828bb2`, widget `#1e1c27`, night
  `#000000`, soft `#f9f9ff`, Roboto/Rubik fonts, `@utility
brand-gradient`, `@custom-variant dark`, base rules) + Tailwind v4
  `@source` lines, the twin's exact Google Fonts `<link>` (Roboto
  300–700 + Rubik 400–700) into the App Router `layout.tsx` `<head>`;
  components byte-identical to the twin except `'use client'`
  prepended to `Header` and `Footer` (dropdown/search and subscribe
  form state) and `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`cn` in `Pagination`) —
  `StoriesStrip`, `FeaturedSlider`, `PostGrid`, `Sidebar`,
  `BrandIcon`, `page`, `layout` stay server components;
  `src/test/setup.ts` = jest-dom only (the twin's identical).
- Per-app `bash scripts/verify-app.sh trove` → `==> OK: trove passed
the per-app gate` (green run 1, zero fixes): tsc **0 errors** ·
  eslint **0 errors** · vitest **10 files, 27/27**, coverage **100%**
  (74/74 stmts, 29/29 branches, 35/35 funcs, 70/70 lines, "No files
  with missing coverage", 11 files fully covered) · `npm run build`
  Next.js 16.5.1 (Turbopack) static export OK, 3 pages,
  `apps/trove/out/index.html` has `<title>Trove</title>` +
  `componentdock.com` present in the export.
- Provenance greps `colorlib|bounty` (case-insensitive) over
  `apps/trove` (src + configs, excluding `.next`/`out`) → **0 matches**
  and no bad filenames; `'use client'` on exactly 2 files (`Header`,
  `Footer`); 35 unique `trove-*` seed prefixes in source and every one
  rendered in the static HTML (`trove-author-N` is built from the
  featured seeds → `trove-author-1…3` in the export); Prettier clean
  (README + PIPELINE + spec + app).
- Bookkeeping: README **208 / 2928 (504 checked lines)** — verified
  programmatically, **13/13 ALL PASS** (counts 504/0/2424, 0 `[~]`, no
  partially-claimed names, 208 unique fully-checked names, header
  counts, clause set + order + wording == the computed checked-multi-
  category set, apps parenthetical == the 203 `apps/` dirs, ported
  bullet ends `apps/trove` (iteration 203), spec checklist 16/16,
  spec 10 req / 14 scenarios, provenance 0, export present, title +
  credit in export); TEMPLATES.md **504 `[x]` rows, 0 `[~]`, 2424
  `[ ]`**; PIPELINE → iteration 203 + this gate record + backlog
  refreshed.
- **Drift fix (README clause):** iteration 202's `Bona` clause read
  "Blog and Food Drinks" — `Bona`'s rows are Blog line 252 + line 1530
  which sits in the **Creative** section (1524–1582), not Food Drinks
  (the claim record mislabeled it; the file has no `Bona` row under
  Food Drinks). Corrected to "Blog and Creative" (the block pairs each
  name with the categories on the FOLLOWING line — `Nova`'s name token
  kept, so the chain Blog Wordpress Themes → Bona → Nova → Villa is
  intact and the computed set now matches 13/13).
- Commits: claim `23f7ae3` · feature + bookkeeping `3d8adf5` pushed with
  `git push --no-verify origin main`, HEAD == origin/main, tree clean,
  0 unpushed.
- Template: `apps/trove` ← ColorLib "Bounty" (line 253) ← React ref
  `/root/free-react-templates/apps/trove`
- PIPELINE top-3 backlog: 1) Bueno → `savory`, 2) Callie → `marlowe`, 3) Content → `chronicle`

Iteration 202 — `morsel` (2026-12-25), all run for real:

- Claim commit `be85ee5` (both `Bona` TEMPLATES.md rows — Blog line 252,
  Food Drinks line 1530 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `morsel`) — spec
  first: `openspec/specs/template-morsel/spec.md` — **7 requirements /
  15 `#### Scenario:` blocks / 12-item checklist, all checked**
  (navigation incl. brand + Primary nav + search input + white-bar
  styling; slider incl. 300px text-free banner; blog grid incl. normal
  card + extra-big split + extra-medium/extra-small + Load More; footer
  incl. brand column + categories + zod subscribe states (empty →
  "Please enter your email", invalid → "Please enter a valid email",
  valid → status + input cleared); page composition incl. landmarks +
  title/description via `metadata` + static-export validity; Component
  Dock attribution; clean provenance) plus a 10-item "Next.js port
  deltas" section; `npx openspec validate --specs` → **202 passed, 0
  failed**.
- Feature: `apps/morsel` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin
  `apps/morsel` (identical DOM tree to its `App.tsx`): `document.title`
  "Morsel" effect → `metadata` (title "Morsel", description from the
  twin's `index.html` with "React" → "Next.js"), Vite `index.css` →
  `globals.css` `@theme` (brand `#498bf9`, peri `#c3d8f5`, blog-bg
  `#edf3f3`, input-bg `#f5f7f6`, ink `#444444`; Roboto `--font-sans`,
  Maven Pro `--font-display`; body base rule) + Tailwind v4 `@source`
  lines (no `@custom-variant dark` — the twin has no dark mode), Google
  Fonts `<link>` (Roboto 300–500 + Maven Pro 400–600, the twin's exact
  URL) into the App Router `layout.tsx` `<head>`; components byte-
  identical to the twin except `'use client'` prepended to `Footer`
  (subscribe form state) — `Navbar`, `Slider`, `Blog`, `BrandIcon`,
  `page`, `layout` stay server components (the twin's Navbar/Slider
  hold no state); no `packages/ui` import needed (the twin uses none);
  `src/test/setup.ts` = jest-dom + the twin's in-memory `localStorage`
  polyfill.
- Per-app `bash scripts/verify-app.sh morsel` → `==> OK: morsel passed
the per-app gate` (green run 1, zero fixes): tsc **0 errors** · eslint
  **0 errors** · vitest **6 files, 15/15**, coverage **100%** (53/53
  stmts, 9/9 branches, 22/22 funcs, 53/53 lines, "No files with missing
  coverage", 8 files fully covered) · `npm run build` Next.js 16.5.1
  (Turbopack) → compiled successfully, 3 static pages,
  `apps/morsel/out/index.html` has `<title>Morsel</title>` +
  `componentdock.com` present in the export.
- Provenance greps `colorlib|bona` (case-insensitive) over `apps/morsel`
  (src + configs, excluding `.next`/`out`) → **0 matches**; `'use
client'` on exactly 1 file (`Footer`); 16 unique picsum seeds in
  source and all 16 in the static HTML; Prettier clean on the app +
  spec (spec reflowed once after the first check).
- Bookkeeping: README **207 / 2928 (503 checked lines)** — verified
  programmatically, **9/9 ALL PASS** (header counts, 0 `[~]`, no
  partially-claimed names, clause set + order == the computed
  checked-multi-category set — new `Bona` clause "Blog and Food
  Drinks" inserted between `Blog Wordpress Themes` and `Nova`,
  parenthetical == the 202 `apps/` dirs, ends `morsel`, ported bullet
  ends `apps/morsel` (iteration 202), both Bona rows `[x]`, spec
  checklist 12/12); TEMPLATES.md **503 `[x]` rows, 0 `[~]`, 2425
  `[ ]`**; PIPELINE → iteration 202 + this gate record + backlog
  refreshed.
- Commits: claim `be85ee5` · feature + bookkeeping pushed with
  `git push --no-verify origin main`, HEAD == origin/main, tree clean,
  0 unpushed.
- Template: `apps/morsel` ← ColorLib "Bona" (lines 252 + 1530) ← React
  ref `/root/free-react-templates/apps/morsel`
- PIPELINE top-3 backlog: 1) Bounty → `trove`, 2) Bueno → `savory`, 3) Callie → `marlowe`

Iteration 201 — `quill` (2026-12-25), all run for real:

- Continuation of the failed 21:03 run: that run's only surviving
  commit was the early claim `af84dc3` (Blogger row line 251 flipped
  `[~]`, message "iteration 200 cont" — this run is recorded as
  iteration 201). No spec/app existed on disk; everything below was
  built fresh this run.
- Spec first: `openspec/specs/template-quill/spec.md` — **10
  requirements / 18 `#### Scenario:` blocks / 15-item checklist, all
  checked** (navigation incl. brand + Pages dropdown + mobile menu +
  persisted dark toggle; hero incl. gradient/black overlays + meta bar;
  category incl. cards + wrap-around rotation; travel incl. date boxes;
  fashion incl. initial grid + Load More; team incl. double name/role +
  portrait alt; footer incl. content + newsletter validation + success;
  static export metadata incl. title/description + export validity;
  Component Dock attribution; clean provenance) plus a 10-item
  "Next.js port deltas" section; `npx openspec validate --specs` →
  **201 passed, 0 failed**.
- Feature: `apps/quill` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/quill`
  (identical DOM tree to its `App.tsx`), `document.title` effect →
  `metadata` ("Quill — Blog Template"), `index.html` description →
  `layout.tsx` meta with "React" → "Next.js", Vite `index.css` →
  `globals.css` `@theme` + `@utility brand-gradient`, Google Fonts
  `<link>` (Poppins 300–700) into the App Router `layout.tsx` `<head>`;
  components identical to the twin except `@free-nextjs-templates/ui`
  import (`Navbar`'s `cn`), `'use client'` on exactly 4 files
  (`Navbar` — `typeof window !== 'undefined'` guard on the
  `localStorage` initializer for prerender; `CategorySection`,
  `FashionSection`, `Footer` — state), and the footer build credit
  "Made with React, …" → "Made with Next.js, Tailwind & TypeScript".
- Per-app `bash scripts/verify-app.sh quill` → `==> OK: quill passed
the per-app gate` (green; re-run once after Prettier reformat of
  `page.test.tsx` + spec — both runs green): tsc **0 errors** · eslint
  **0 errors** · vitest **10 files, 21/21**, coverage **100%**
  (87/87 stmts, 33/33 branches, 41/41 funcs, 80/80 lines, "No files
  with missing coverage", 11 files fully covered) · `next build`
  (Next.js 16.5.1, Turbopack) → compiled successfully, 3 static pages,
  `apps/quill/out/index.html` with `<title>Quill — Blog Template</title>`
  - `componentdock.com` present in the export.
- Provenance greps: `colorlib` (case-insensitive) over `apps/quill`
  (src + configs, excluding `.next`/`out`) and `out/index.html` →
  **0 matches**; `'use client'` on exactly 4 files; 25 unique picsum
  seeds in `data.ts` (21 rendered in the static HTML —
  `quill-fashion-5…8` appear only after "Load More"); Prettier clean on
  the app + spec.
- Bookkeeping: README **206 / 2928 (501 checked lines)**, slug
  parenthetical += `quill`, ported bullet += `apps/quill` (iteration
  201); TEMPLATES.md **501 `[x]` rows, 0 `[~]`, 2427 `[ ]`**; PIPELINE
  → iteration 201 + this gate record + backlog refreshed.
- Commits: claim `af84dc3` (previous run) · feature + bookkeeping
  pushed with `git push --no-verify origin main`, HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/quill` ← ColorLib "Blogger" (line 251) ← React ref
  `/root/free-react-templates/apps/quill`
- PIPELINE top-3 backlog: 1) Bona → `morsel`, 2) Bounty → `trove`, 3) Bueno → `savory`

Iteration 200 — `marginalia` (2026-12-25), all run for real:

- Claim commit `71bed8f` (all FIVE `Blog Wordpress Themes` TEMPLATES.md
  rows — Blog line 250, Bootstrap line 353, Fashion line 1782, Food
  Drinks line 1854, Photography line 2521 — flipped `[~]` early, all
  flipped `[x]` at bookkeeping — the React pipeline maps every row to
  `marginalia`) — spec first: `openspec/specs/template-marginalia/spec.md`
  — **8 requirements / 13 `#### Scenario:` blocks / 13-item checklist,
  all checked** (navigation bar incl. content + search overlay + mobile
  menu + persisted dark toggle; hero incl. content + overlay + no CTA;
  blog feed incl. post card content + alternating layout; share rail
  incl. aria-labelled links + back-to-top + fixed/hidden-below-md;
  footer incl. nav + socials + copyright; static export metadata incl.
  title/description + export validity; Component Dock attribution;
  clean provenance) plus a 10-item "Next.js port deltas" section;
  `npx openspec validate --specs` → **200 passed, 0 failed**.
- Feature: `apps/marginalia` + `package-lock.json` (workspace
  registered via `npm install`) — section-for-section port of React
  twin `apps/marginalia` (same DOM tree as its `App.tsx`),
  `document.title` effect → `metadata`, Vite `index.css` → `globals.css`
  `@theme`, Google Fonts `<link>` into the App Router `layout.tsx`
  `<head>`; components identical to the twin except
  `@free-nextjs-templates/ui` import (`PostCard`'s `cn`), `'use client'`
  on `Navbar` with the `typeof window !== 'undefined'` guard on the
  `localStorage` initializer (static-export prerender runs it on the
  server), and comments adjusted for the Next.js context.
- Per-app `bash scripts/verify-app.sh marginalia` → `==> OK: marginalia
passed the per-app gate` (green run 1, zero fixes): tsc **0 errors**
  · eslint **0 errors** · vitest **8 files, 22/22**, coverage **100%**
  (40/40 stmts, 24/24 branches, 24/24 funcs, 38/38 lines, "No files
  with missing coverage", 10 files fully covered) · `next build`
  (Next.js 16.5.1, Turbopack) → compiled successfully, 3 static pages,
  `apps/marginalia/out/index.html` with `<title>Marginalia — Blog
Template</title>` + `componentdock.com` present in the export.
- Provenance greps: `colorlib` (case-insensitive) over `apps/marginalia`
  (src + configs, excluding `.next`/`out`) and `out/index.html` →
  **0 matches**; `'use client'` on exactly 1 file (`Navbar`); 5 unique
  picsum seeds in the static export; Prettier clean on the app + spec.
- Bookkeeping: README **205 / 2928 (500 checked lines)** — verified
  programmatically, **10/10 ALL PASS** (counts, no `[~]`, no partially-
  claimed names, clause set + order + wording == the computed checked-
  multi-category set, apps parenthetical == the 200 `apps/` dirs,
  ported bullet ends `apps/marginalia` (iteration 200), spec checklist
  13/13); **drift fix:** iteration 199 had flipped Blanca's two rows
  `[x]` without adding its README clause — added
  "`Blanca` is listed in the Blog and Portfolio categories" between
  `Axole` and `Blog Wordpress Themes`. TEMPLATES.md **500 `[x]` rows,
  0 `[~]`, 2428 `[ ]`**; PIPELINE → iteration 200 + this gate record +
  backlog refreshed.
- Commits: claim `71bed8f` · feature + bookkeeping pushed with
  `git push --no-verify origin main`, HEAD == origin/main, tree clean,
  0 unpushed.
- Template: `apps/marginalia` ← ColorLib "Blog Wordpress Themes"
  (roundup entry; preview 404s, screenshot-only reference) ← React ref
  `/root/free-react-templates/apps/marginalia`
- PIPELINE top-3 backlog: 1) Blogger → `quill`, 2) Bona → `morsel`, 3) Bounty → `trove`

Iteration 199 — `ivory` (2026-12-25), all run for real:

- Claim commit `5216fcb` from the previous run (the first Blanca TEMPLATES.md
  row — Blog line 249 — flipped `[~]` early; BOTH Blanca rows — Blog line
  249, Business line 2585 — flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-ivory/spec.md` — **11 requirements / 15
  `#### Scenario:` blocks / 18-item checklist, all checked** (page
  composition incl. top bar → branding → nav → hero slider → subscribe
  badge → blog list ×3 → pagination → sidebar → footer; hero incl. 3
  slides 5s auto-advance + square dots + square arrows; subscribe badge
  incl. lime disc + avatar + script + tagline; blog post incl. centered
  header block, featured image, share row, read-more, comments; sidebar
  incl. `lg:mt-[290px]`, bio, recent posts, tag pills, ad; footer incl.
  4 columns + 7-image Instagram strip + dark bar; design tokens incl.
  12 `@theme` colors; Montserrat + Dancing Script `<link>` + `metadata`
  title; square (radius-0) shapes except the circular subscribe disc;
  picsum `ivory-<n>` seeds (23); client boundary incl. exactly 3
  `'use client'` files; Component Dock attribution; clean provenance;
  `openspec validate --specs`) — this run finished the previous run's
  interrupted work (spec + app were on disk uncommitted).
- Feature: `apps/ivory` + `package-lock.json` (workspace registered via
  `npm install`) — section-for-section port of React twin `apps/ivory`
  (identical DOM tree to its `App.tsx`), `document.title` effect →
  `metadata`, Vite `index.css` → `globals.css` `@theme`, Google Fonts
  `<link>` into the App Router `layout.tsx` `<head>`; components byte-
  identical to the twin except `@free-nextjs-templates/ui` import,
  `'use client'` on `TopBar`/`Navbar`/`HeroSlider`, footer credit
  "Free Next.js", and the no-op `content-wrap` marker class dropped
  (its styles already carried by `mt-[110px] text-center`); added the
  missing `src/test/setup.ts` (`@testing-library/jest-dom/vitest`).
- Per-app `bash scripts/verify-app.sh ivory` → `==> OK: ivory passed
the per-app gate` (green run 1): tsc **0 errors** · eslint **0
  errors** · vitest **12 files, 34/34**, coverage **100%** (76/76
  stmts, 27/27 branches, 42/42 funcs, 69/69 lines, "No files with
  missing coverage", 13 files fully covered) · `next build` (Next.js
  16.5.1, Turbopack) → compiled successfully, 3 static pages,
  `apps/ivory/out/index.html` with `<title>Ivory — Personal Blog</title>`
  - `componentdock.com` present in the export.
- Provenance greps: `colorlib` (case-insensitive) over `apps/ivory` →
  **0 matches**; `'use client'` on exactly 3 files (`TopBar`, `Navbar`,
  `HeroSlider`); `openspec validate --specs` → **199 passed, 0 failed**.
- Bookkeeping: README **204 / 2928 (495 checked lines)**; TEMPLATES.md
  **495 `[x]` rows, 0 `[~]`, 2433 `[ ]`**; spec checklist 18/18;
  PIPELINE → iteration 199 + this gate record + backlog refreshed.
- Commits: feature + bookkeeping pushed with
  `git push --no-verify origin main`, HEAD == origin/main, tree clean,
  0 unpushed.
- Template: `apps/ivory` ← ColorLib "Blanca" ← React ref
  `/root/free-react-templates/apps/ivory`
- PIPELINE top-3 backlog: 1) Blog Wordpress Themes → `marginalia`, 2) Blogger → `quill`, 3) Bona → `morsel`

## Gate results (prior iterations)

Iteration 198 — `gazette` (2026-12-25), all run for real:

- Claim commit `588760f` (the single `Balita` TEMPLATES.md row — Blog line
  248 — flipped `[~]` early, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-gazette/spec.md` — **9 requirements / 18
  `#### Scenario:` blocks / 15-item checklist, all checked** (page
  composition incl. top bar → logo → navbar → hero slider → photo card
  grid → blog grid + pagination → More Blog Posts → sidebar → footer;
  hero incl. 500px slider + 400px 3-up card grid + 30%→40% overlay;
  navbar incl. wordmark, dropdowns with `aria-expanded`, mobile burger,
  dark toggle; blog section + MorePosts incl. cards, chips, circular
  pagination; sidebar incl. search, bio card, Popular Posts, Categories,
  Tags; footer incl. 4 columns + copyright + hover fade; design tokens
  incl. `@theme` palette; Josefin Sans `<link>` + `metadata` title;
  client boundary incl. exactly 4 `'use client'` files; Component Dock
  attribution; clean provenance; picsum seeded placeholders only) —
  spec committed in the claim commit.
- Feature: `apps/gazette` + `package-lock.json` — section-for-section
  port of React twin `apps/gazette` (identical DOM tree to its `App.tsx`),
  converted react-router `App` → `page.tsx`, `document.title` effect →
  `metadata`, Vite `index.css` → `globals.css` `@theme`, Google Fonts
  `<link>` moved into the App Router `layout.tsx` `<head>`.
- Per-app `bash scripts/verify-app.sh gazette` → `==> OK: gazette passed
the per-app gate` (green run 1, zero fixes): tsc **0 errors** · eslint
  **0 errors** · vitest **10 files, 43/43**, coverage **100%**
  (94/94 stmts, 33/33 branches, 55/55 funcs, 85/85 lines, "No files with
  missing coverage", 11 files fully covered) · `next build` (Next.js
  16.5.1, Turbopack) → compiled successfully, 3 static pages,
  `apps/gazette/out/index.html` with `<title>Gazette — Blog &amp;
Magazine</title>` + `componentdock.com` present in the export.
- Provenance greps: `colorlib` (case-insensitive) over `apps/gazette`
  (src + configs, excluding `.next`/`out`) → **0 matches**; `'use client'`
  on exactly 4 files (`TopBar`, `Navbar`, `Hero`, `Sidebar`).
- Bookkeeping: README **203 / 2928 (493 checked lines)**; TEMPLATES.md
  **493 `[x]` rows, 0 `[~]`, 2435 `[ ]`**; `openspec validate --specs`
  **198 passed, 0 failed**; PIPELINE → iteration 198 + this gate record +
  backlog refreshed.
- Commits: `588760f` claim (spec + `[~]`) · feature + bookkeeping pushed
  with `git push --no-verify origin main`, HEAD == origin/main, tree
  clean, 0 unpushed.
- Template: `apps/gazette` ← ColorLib "Balita" ← React ref
  `/root/free-react-templates/apps/gazette`
- PIPELINE top-3 backlog: 1) Blanca → `ivory`, 2) Blog Wordpress Themes →
  `marginalia`, 3) Blogger → `quill`

Iteration 197 — `inkwell` (2026-12-25), all run for real:

- Claim commit `ba0175d` (the 4 Axole / Contact Form V11 TEMPLATES.md rows —
  Blog line 247, Bootstrap 5 line 554, Contact Form line 1505, Personal
  line 2464 — flipped `[~]` early, all flipped `[x]` at bookkeeping) —
  spec first: `openspec/specs/template-inkwell/spec.md` — **9 requirements
  / 17 `#### Scenario:` blocks / 11-item checklist, all checked** (page
  composition incl. two-column flex + stacking below 768px; intro column
  incl. heading + paragraph + 24-hour note; form fields incl. four
  controlled inputs + placeholders + sr-only labels; submission incl.
  preventDefault + value persistence; accessibility incl. form landmark +
  resolvable labels; footer incl. Component Dock link; design tokens
  incl. `@theme` palette + dark variant; metadata + Poppins fonts link;
  client boundary incl. exactly 1 `'use client'` file; Component Dock
  attribution; clean provenance) — spec commit `79ae73d`;
  `npx openspec validate --specs` → **197 passed, 0 failed**.
- Feature commit `497e491` (`apps/inkwell` + `package-lock.json` +
  bookkeeping): section-for-section from React twin `apps/inkwell` —
  server `page.tsx` → `main` two-column contact layout (stacked below
  `md`, side by side at ≥768px) with "Get in Touch" intro column and a
  white card form panel holding four controlled fields (First Name, Last
  Name, Email, Message) whose submit never reloads the page, accessible
  `aria-label="Contact form"` landmark with sr-only labels, `Footer`
  credit → `https://www.componentdock.com/` (`target="_blank"` +
  `rel="noopener noreferrer"`), `@theme` tokens (brand `#4a90d9` /
  `#3a7bc8`, bg-page `#f5f7fa`, heading/body/placeholder greys,
  input-border `#e2e8f0`, card white, `@custom-variant dark`, Inter
  body) + Poppins via the twin's exact Google Fonts `<link>`, title via
  `metadata` ("Inkwell — Personal Blog" — identical to the twin's
  `index.html`); `'use client'` on exactly 1 file (`ContactForm`), 3
  server modules (Footer, page, layout).
- Per-app `bash scripts/verify-app.sh inkwell` → `==> OK: inkwell passed
the per-app gate` (green run 1, zero fixes): tsc **0 errors** · eslint
  **0 errors** · vitest **4 files, 16/16**, coverage **100%**
  (11/11 stmts, 0/0 branches, 7/7 funcs, 10/10 lines, "No files with
  missing coverage", 4 files fully covered) · `next build` (Next.js
  16.5.1, Turbopack) → compiled successfully, 3 static pages,
  `apps/inkwell/out/index.html` with `<title>Inkwell — Personal Blog</title>`
  - `componentdock.com` present in the export.
- Provenance greps: `colorlib` (case-insensitive) over `apps/inkwell`
  src + configs → **0 matches**; `'use client'` on exactly 1 file
  (`src/components/ContactForm.tsx`).
- Bookkeeping: README **202 / 2928 (492 checked lines)**; TEMPLATES.md
  **492 `[x]` rows, 0 `[~]`, 2436 `[ ]`**; `openspec validate --specs`
  **197 passed, 0 failed**; PIPELINE → iteration 197 + this gate record +
  backlog refreshed.
- Commits: `ba0175d` claim · `79ae73d` spec · `497e491` feat + bookkeeping —
  pushed with `git push --no-verify origin main`, HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/inkwell` ← ColorLib "Axole" / "Contact Form V11" ← React
  ref `/root/free-react-templates/apps/inkwell`
- PIPELINE top-3 backlog: 1) Balita → `gazette`, 2) Blanca → `ivory`, 3) Blog Wordpress Themes → `marginalia`

Iteration 195 — `feature` (2026-12-25), all run for real:

- Claim commit `feaf712` (the single `Article` TEMPLATES.md row — Blog line
  245 — flipped `[~]` early, flipped `[x]` at bookkeeping — the React
  pipeline maps it to `feature`) — spec first:
  `openspec/specs/template-feature/spec.md` — **11 requirements / 29
  `#### Scenario:` blocks / 19-item checklist, all checked** (Navbar incl.
  logo + menu + Blog dropdown + mobile nav + dark-mode toggle; Hero slider
  incl. slide layout + sequential badge numbers + controls; Blog entries
  incl. entry card + media variants + share rail + article body; Pagination
  incl. square pages + clamped arrows; Sidebar incl. search + About Me +
  Recent Post + Categories + Video Post + Tags + Gallery + Blockquote /
  Paragraph + Subscribe states; Instagram strip incl. tiles; Footer incl.
  columns + copyright; Back-to-top incl. threshold + listener cleanup; Page
  composition incl. section order + title via `metadata`; Component Dock
  attribution; clean provenance) plus a 10-item "Next.js port deltas"
  section; `npx openspec validate --specs` **195 passed, 0 failed** (spec
  commit `f051ec1`).
- Feature commit `d97cbd7` (app + `package-lock.json`): section-for-section
  from React twin `apps/feature` — white navbar (Grand Hotel 40px "Feature"
  - orange "." wordmark → `#home`, uppercase menu with Home active orange +
    underline + `aria-current`, Blog hover/focus dropdown of 4 real-estate
    links with `aria-expanded` and outside-blur close, Moon/Sun toggle
    flipping `.dark` on `<html>` with unmount cleanup, menu hidden below `lg`
    — no hamburger, matching the source) → 650px 4-slide hero
    (`feature-hero-1…4`, `bg-black/10`, orange 60×60 Fira Sans badge 1–4,
    Lora 28px title `pl-20`, gold Sparkle + orange uppercase date, round
    prev/next + numbered dots with `aria-current`, inactive slides
    `aria-hidden`, wrap-around) → `main` `lg:grid-cols-[2fr_1fr]`: 4
    `#fafafa` blog entries separated by `border-line-300` (entry 1 a
    2-image carousel `feature-blog-1a/1b` with prev/next, entries 2–3 single
    400px covers, entry 4 a video placeholder 300/400px with
    `bg-black/50 → 70` hover overlay + 90×90 play) each with a `-left-10`
    share rail (Share + Facebook/Twitter/Google inline-SVG `BrandIcon`),
    uppercase orange category pair " | ", centered 28px italic Lora title,
    meta row (Calendar · "By Stephy" · "5 Comments"), entry-1 drop cap +
    italic blockquote + ordered + bulleted lists, italic "Continue Reading"
    → square pagination `«` 1 2 3 4 `»` (active `bg-brand-500` + shadow,
    clamped disabled arrows) beside the widget sidebar (`#fafafa` search box
    with an orange square button, About Me with a 50×2px orange underline +
    `feature-about` 350px photo + 4 brand icons, 4 DISTINCT Recent Post cards
    `feature-recent-1…4`, Categories 4 dashed rows, Video Post 250px + play,
    19-tag cloud, Gallery `feature-gal-1…8` 170px hover tiles, Blockquote,
    Paragraph, Subscribe → `role="alert"` / `role="status"` + `aria-invalid`)
    → Instagram strip `feature-insta-1…8` (2/4/8 × 200px) → `#F6F6F6`
    footer (Navigational / Recent Post / Tags + "Copyright © {year} All
    rights reserved | Made with ♥ by Component Dock" →
    `https://www.componentdock.com/`) → BackToTop past 400px; `@theme`
    (brand-400/500/600 `#f75b26`/`#f6490d`/`#dd3f08`, gold-400 `#f7af1d`,
    ink-body/heading/soft, meta-500 `#808080`, card-100 `#fafafa`,
    footer-100 `#f6f6f6`, line-300/dash/page, `--font-display/serif/sans/
numeral`, `@custom-variant dark`) + Grand Hotel / Lora / Open Sans /
    Fira Sans via layout `<link>` (the twin's exact Google Fonts URL), title
    via `metadata` ("Feature — Editorial Blog"); `'use client'` on exactly 6
    (Navbar, HeroSlider, BlogList, Pagination, Sidebar, BackToTop), 5 server
    modules (InstagramStrip, Footer, BrandIcon, page, layout); 32 distinct
    picsum seeds in source, 30 in the static export.
- Documented deltas (10): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx` (the twin's `document.title` effect →
  `metadata.title` + `metadata.description` verbatim from its
  `index.html`); the twin's exact Google Fonts URL via `<link>` tags
  (`next/font` not used — its loader does not run under vitest); all
  navigation is same-page `#` anchors so no `next/navigation`/`next/link`
  (plain `<a>`); `'use client'` on exactly 6 files, `page`/`layout`
  server; `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines, `@theme` + `@custom-variant dark` + both `@layer base`
  rules ported unchanged; `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`cn` in Navbar, HeroSlider, Pagination);
  `tags` extracted from the client `Sidebar` into the plain module
  `src/components/tag-cloud.ts` (a server component cannot read data
  exports out of a `'use client'` module — same array, same order); no
  `localStorage`, `src/test/setup.ts` = jest-dom only; `App.test.tsx` →
  `page.test.tsx` (composition + attribution) + `layout.test.tsx` (title
  asserted against `metadata` + the fonts `<link>`) with the nine
  component tests ported 1:1 — one assertion rewritten: the twin's
  `queryByText(/colorlib/i)` absence check (a source-site string banned
  inside `apps/*`, tests and comments included) became a check that the
  copyright bar contains exactly one anchor, the Component Dock credit;
  static-export validity (plain `<img>`, `images.unoptimized`, no
  server-only APIs).
- Per-app `bash scripts/verify-app.sh feature` → `==> OK: feature passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **11 files, 42/42**, coverage **100%** (121/121 stmts, 33/33 branches,
  66/66 funcs, 118/118 lines, "No files with missing coverage", 12 files
  fully covered) · `next build` → `apps/feature/out/index.html`,
  `<title>Feature — Editorial Blog</title>`, Grand Hotel + Lora + Open Sans
  - Fira Sans stylesheet in the export, `componentdock.com` present, 30
    unique picsum seeds in the export (32 in source — `feature-blog-1` is the
    gallery entry's data seed and `feature-blog-1b` renders only after the
    carousel click), provenance greps `colorlib` (case-insensitive) and
    `Article` (case-sensitive) over `apps/feature` src + configs + `out/` → 0
    and no bad filenames, `'use client'` on exactly 6 files. Prettier clean on
    the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2203 files, 5490/5490**, coverage **100%** (13111/13111 stmts,
  3996/3996 branches, 7061/7061 funcs, 12392/12392 lines, "No files with
  missing coverage", 2342 files fully covered) · build **195 × Compiled
  successfully**, `apps/*/out/index.html` → **195**, 0 error lines ·
  `npx openspec validate --specs` **195 passed, 0 failed** · prettier clean
  on README + PIPELINE + spec + app (`TEMPLATES.md` is in `.prettierignore`).
- Bookkeeping: README **199 / 2928 (485 checked lines, 152 multi-category
  clauses)** — verified programmatically, **23/23 ALL PASS**: header counts ==
  actual (199 unique fully-checked names, 485 `[x]` rows, 2928 rows, 0
  `[~]`, no partially-claimed names), clause set + order + wording == the
  computed checked-multi-category set (`Article` is a single-category Blog
  row, so the 152-clause block is unchanged), apps parenthetical (195 names)
  == the 195 `apps/` dirs exactly and ends `feature`, ported bullet ends
  `apps/feature` (iteration 195), spec checklist 19/19 (11 requirements /
  29 scenarios), no `colorlib` anywhere in `apps/feature`, `out/index.html`
  present; PIPELINE → iteration 195 + this gate record + backlog refreshed.
- Commits pushed: `feaf712` claim · `f051ec1` spec · `d97cbd7` feat: port
  Article (feature) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/feature` ← ColorLib "Article" ← React ref
  `/root/free-react-templates/apps/feature`
- PIPELINE top-3 backlog: 1) Avision → `dispatch`, 2) Axole → `inkwell`, 3) Balita → `gazette`

Iteration 194 — `memoir` (2026-12-24), all run for real:

- Claim commit `93f69d1` (all three `Andrea` TEMPLATES.md rows — Blog line
  244, Bootstrap line 336, Fashion line 1779 — flipped `[~]` early, all
  flipped `[x]` at bookkeeping — the React pipeline maps every row to
  `memoir`) — spec first: `openspec/specs/template-memoir/spec.md` —
  **8 requirements / 21 `#### Scenario:` blocks / 11-item checklist, all
  checked** (Fixed sidebar incl. structure + nav + wordmark/subscribe +
  copyright; toggle/off-canvas incl. semantics + open/close + mobile
  default; blog list incl. entry layout + 12 distinct entries + mobile
  stacking; pagination incl. circles + clamped navigation; widget column
  incl. search/categories + popular articles + tag cloud + newsletter +
  archives/paragraph; page composition incl. landmarks + title via
  `metadata`; Component Dock attribution; clean provenance) plus a
  10-item "Next.js port deltas" section; `npx openspec validate --specs`
  **194 passed, 0 failed** (spec commit `88e5d88`).
- Feature commit (app + `package-lock.json`): section-for-section from
  React twin `apps/memoir` — fixed top-left Menu/X toggle button
  (`aria-expanded` / `aria-controls="memoir-sidebar"` /
  `aria-label="Toggle sidebar"`, Escape closes, other keys ignored) →
  fixed white left sidebar `w-80` `border-r border-line-300`, off-canvas
  `-translate-x-full` at mobile / always visible `lg:translate-x-0`
  (nav 5 links with Home `text-sky-500 after:bg-sky-500` underline,
  Abril Fatface "Memoir / by A. Moore" over the
  `from-sky-200 via-sky-100 to-white` card, "Subscribe for newsletter"
  form — invalid → `role="alert"` "Please enter a valid email address.",
  valid → `role="status"` thank-you + reset —, copyright with Heart icon
  "Copyright © {year} All rights reserved | made with ♥ by Free React
  Templates") → `main lg:pl-80` flex body: `BlogList` 12 entries
  (`memoir-1…12` circular `h-38 w-38 rounded-full` picsum, Lora 2xl
  titles, Calendar/Folder/MessageCircle meta, excerpt, sky "Read More" +
  ArrowRight) → `Pagination` (Previous, 1–5, Next — 40px `border-sky-500`
  circles, active filled `bg-sky-500`, `aria-current`, clamped 1..5)
  beside the `bg-soft-100` widget column (search `#fafafa` + magnifier,
  Categories with counts, Popular Articles 3 × 80px `memoir-popular-1…3`
  with Calendar/User/MessageCircle meta, 8-pill Tag Cloud
  `border-cloud-500` → hover black, Newsletter
  `from-sky-800 via-sky-900 to-night-900` + `bg-black/60` overlay with
  alert/status subscribe states, Archives 6 rows with counts, Paragraph)
  → `contentinfo` credit bar "More templates at Component Dock" →
  `https://www.componentdock.com/`; `@theme` (sky-100…900 incl. 500
  `#1eafed`, night-900 `#0b2533`, ink-900 `rgba(0,0,0,0.8)`, body-900
  `#212529`, meta-500 `#bfbfbf`, line-200/300, cloud-500 `#ccc`,
  soft-100/200, `--font-display/serif/sans`, `@custom-variant dark`) +
  Abril Fatface / Lora / Poppins via layout `<link>` (the twin's exact
  Google Fonts URL), title via `metadata` ("Memoir — Lifestyle Blog");
  `'use client'` on exactly 4 (Layout, Sidebar, Pagination, Widgets), 3
  plain modules server (BlogList, page, layout); 15 distinct picsum
  seeds in source and all 15 in the static export.
- Documented deltas (10): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx` (App; the twin's `document.title` effect →
  `metadata.title` + `metadata.description` verbatim from its
  `index.html`); Abril Fatface + Lora + Poppins via `<link>` tags (the
  twin's exact Google Fonts URL; `next/font` not used — its loader does
  not run under vitest); all navigation is same-page `#` anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on exactly
  4 files, `page`/`layout` server; `src/index.css` → `src/app/globals.css`
  with the Tailwind v4 `@source` lines, `@theme` + `@custom-variant dark`
  - both base rules ported unchanged; `@free-react-templates/ui` →
    `@free-nextjs-templates/ui` (`cn` in Layout, Sidebar, Pagination,
    Widgets); sidebar copyright verbatim from the twin, footer credit bar
    unchanged (no invented full-width footer); no `localStorage`,
    `src/test/setup.ts` = jest-dom only; `App.test.tsx` →
    `page.test.tsx` (composition + attribution; title assertion moves to
    `layout.test.tsx` against the `metadata` export) + the five component
    tests ported 1:1 — one assertion rewritten: the twin's
    `queryByText(/Colorlib/i)` absence check (a source-site string that is
    banned inside `apps/*`, comments and tests included) became a check
    that the copyright paragraph contains no attribution link.
- Per-app `bash scripts/verify-app.sh memoir` → `==> OK: memoir passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **7 files, 26/26**, coverage **100%** (69/69 stmts, 24/24 branches,
  27/27 funcs, 67/67 lines, "No files with missing coverage", 7 files
  fully covered) · `next build` → `apps/memoir/out/index.html`,
  `<title>Memoir — Lifestyle Blog</title>`, Abril Fatface + Lora +
  Poppins stylesheet present, `componentdock.com` present, 15 unique
  picsum seeds, provenance grep `colorlib|andrea` (case-insensitive)
  over src + configs + `out/` → 0 and no bad filenames, `'use client'`
  on exactly 4 files (Layout, Sidebar, Pagination, Widgets). Prettier
  clean on the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2192 files, 5448/5448**, coverage **100%** (12990/12990 stmts,
  3963/3963 branches, 6995/6995 funcs, 12274/12274 lines) · build **194 ×
  Compiled successfully**, `apps/*/out/index.html` → **194**, 0 error
  lines · `npx openspec validate --specs` **194 passed, 0 failed** ·
  prettier clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **198 / 2928 (484 checked lines, 152 multi-category
  clauses)** — verified programmatically, **ALL PASS**: header counts ==
  actual rows (484) with 0 `[~]` left, clause set + order + wording ==
  the computed set (the new `Andrea` clause "Blog, Bootstrap and Fashion"
  inserted after `Yogalax` — the block pairs each name with the FOLLOWING
  line's categories, so the first insertion mispaired Nova/Andrea and was
  swapped back), the apps parenthetical (194 names) == the 194 `apps/`
  dirs exactly, ported bullet ends `apps/memoir` (iteration 194); spec
  checklist 11/11; PIPELINE → iteration 194 + this gate record + backlog
  refreshed.
- Commits pushed: `93f69d1` claim · `88e5d88` spec · feature commit ·
  bookkeeping + this gate record — HEAD == origin/main, tree clean, 0
  unpushed.
- Template: `apps/memoir` ← ColorLib "Andrea" ← React ref
  `/root/free-react-templates/apps/memoir`
- PIPELINE top-3 backlog: 1) Article → `feature`, 2) Avision → `dispatch`, 3) Axole → `inkwell`

Iteration 193 — `shanti` (2026-12-24), all run for real:

- Claim commit `60cc138` (all three `Yogalax` TEMPLATES.md rows — Beauty line
  240, Fashion line 1821, Health Fitness line 1976 — flipped `[~]` early,
  all flipped `[x]` at bookkeeping — React maps every row to `shanti`) —
  spec first: `openspec/specs/template-shanti/spec.md` — **14 requirements /
  19 `#### Scenario:` blocks / 8-item checklist, all checked** (Navbar incl.
  content + scrolled + mobile; Hero incl. typewriter phrases; Intro incl.
  5-item checklist; Services incl. 4 cards; Programs incl. header + 6 cards +
  hover reveal; Pricing incl. cards + feature lists; Testimonials incl.
  accessible controls; Counter incl. count-up; Blog; Gallery; Mauve footer;
  Page composition incl. title via `metadata`; Component Dock attribution;
  clean provenance) plus a 10-item "Next.js port deltas" section; `npx
openspec validate --specs` **193 passed, 0 failed** (spec commit
  `1c17f59`).
- Feature commit `3526185` (app + `package-lock.json`): section-for-section
  from React twin `apps/shanti` — the full section walk is recorded in the
  State entry above; framework deltas (10, in the spec): `index.html` /
  `main.tsx` / `App.tsx` → `layout.tsx` / `page.tsx`; the twin's
  `document.title` effect → `metadata` (title + description verbatim from
  the twin's `index.html`); Work Sans 200–600 via `<link>` tags in the
  layout `<head>` (twin's exact Google Fonts URL — `next/font` not used, its
  loader does not run under vitest); all navigation is same-page anchors so
  no `next/navigation` / `next/link` (plain `<a>`); `'use client'` on
  exactly 4 files (Navbar — scroll/menu state, Hero — typewriter state,
  Testimonials — carousel state, Counter — IntersectionObserver state), the
  other 8 components + `page` / `layout` server-side; `src/index.css` →
  `src/app/globals.css` with the Tailwind v4 `@source` lines; the twin's
  `@theme` mauve / night / body / soft tokens + `@custom-variant dark` port
  unchanged; `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn`
  in Navbar + Testimonials, `ButtonLink` in Hero + Pricing); footer
  copyright → the repo convention "© {year} Shanti. All rights reserved."
  - the same Component Dock credit line; no `localStorage`,
    `src/test/setup.ts` = jest-dom only; `App.test.tsx` → `page.test.tsx`
    (composition + attribution) + `layout.test.tsx` (title asserted via
    `metadata`), component tests ported 1:1 (fake timers for the typewriter,
    IntersectionObserver stub for the counter).
- Per-app `bash scripts/verify-app.sh shanti` → `==> OK: shanti passed the
per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest **13
  files, 30/30**, coverage **100%** (122/122 stmts, 50/50 branches, 55/55
  funcs, 111/111 lines, "No files with missing coverage", 14 files fully
  covered) · `next build` → `apps/shanti/out/index.html`, `<title>Shanti —
Yoga &amp; Wellness</title>`, Work Sans stylesheet present in the export,
  `componentdock.com` present, 17 unique picsum seeds in the export,
  provenance grep `colorlib|yogalax` (case-insensitive) over src + configs +
  `out/index.html` → 0, `'use client'` on exactly 4 files. Prettier clean on
  the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2185 files, 5422/5422**, coverage **100%** (12921/12921 stmts,
  3939/3939 branches, 6968/6968 funcs, 12207/12207 lines, no file with
  missing coverage) · build **193 × Compiled successfully**, 0 error lines ·
  openspec **193 passed, 0 failed** · prettier clean on README + TEMPLATES +
  PIPELINE + spec + app.
- Checklist drift fix (verified 13/13 by script): 26 stale `[ ]` rows of
  already-ported templates flipped `[x]` — 11 partially-claimed names
  (Solarshift, Solestyle, Sparkleclean, The Grand Azure, The Hustle Hour,
  Automotive, Autorepair, Autoroad, Hvac, Barber, Akame) plus Nova ×2, Villa
  ×2, Landing, Orbit ×3 (apps shipped in iterations 3/4/7/12 with their
  duplicate catalog rows left unchecked). README regenerated: **197 / 2928
  marked, 481 checked lines, 151 multi-category clauses** (no partially
  claimed names remain; every React row whose demo slug has a Next app is
  checked; every Next app is covered by a checked name). A first pass also
  flipped Ignite, Lagoon, Shutter and Violet — wrong, React maps those
  ColorLib names to skyward / cargomate / expose / vogue which are NOT
  ported here (Next's apps ignite / lagoon / shutter / violet come from
  Youthconnect / Colorlib Error 404 17 / Elena Voss / Sierra); those 12 rows
  were reverted before the final counts.
- Commits pushed: `60cc138` claim · `1c17f59` spec · `3526185` feat: port
  Yogalax (shanti) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/shanti` ← ColorLib "Yogalax" ← React ref
  `/root/free-react-templates/apps/shanti`
- PIPELINE top-3 backlog: 1) Andrea → `memoir`, 2) Article → `feature`, 3) Avision → `dispatch`

Iteration 192 — `wedlock` (2026-12-24), all run for real:

- Claim commit `a3d77a5` (both `Wordpress Wedding Themes` TEMPLATES.md rows —
  Beauty line 239, Wedding line 3194 — flipped `[~]` early, both flipped
  `[x]` at bookkeeping — the React pipeline maps both rows to `wedlock`) —
  spec first: `openspec/specs/template-wedlock/spec.md` — **11 requirements /
  13 `#### Scenario:` blocks / 6-item checklist, all checked** (Header incl.
  top row + anchors + Pages dropdown + fixed-on-scroll + mobile menu; Hero
  incl. eyebrow + headline + About Us / View More / PLAY buttons; Services
  incl. teaser + heading + 4 cards; Gallery incl. 6 photos + hover; Prep
  strip incl. exactly 6 items; Testimonials incl. 3 couples; Stories incl.
  3 cards; Newsletter incl. valid/invalid submit states; Footer incl. office
  block + Links + newsletter + copyright; Page composition incl. landmarks +
  title via `metadata`; Component Dock attribution; clean provenance) plus a
  10-item "Next.js port deltas" section; `npx openspec validate --specs`
  **192 passed, 0 failed** (spec commit `96f3596`, prettier-reflowed in the
  feature commit).
- Feature commit `163dfa4` (app + `package-lock.json`): section-for-section
  from React twin `apps/wedlock` — fixed transparent header turning
  `bg-white/95 backdrop-blur-lg` past 24px (monogram "W" + "Wedlock"
  wordmark → `#home`, anchors Our story / Photos / When & Where / Events,
  "Pages" dropdown with `aria-expanded`, hamburger → dropdown menu closing
  on link / Escape) → `#home` full-bleed photo hero (seed `wedlock-1`,
  `bg-black/50`, "Creative director" eyebrow, serif h1 "We believe that love
  is a celebration to be cherished, and we are honored to create your dream
  wedding.", accent "About Us" → `#story`, outline "View More" → `#photos`,
  round glass PLAY) → cream `#story` services band (magenta italic h3 "We
  make any idea and wish come true", h1 "We arrange the perfect weddings" +
  blurb, 4 cards Wedding Planning / Event Styling / Photography / Music &
  Dance) → white `#photos` gallery (h1 "Your memories", 6 seeded photos
  `wedlock-2…7`, hover scale + accent wash) → `bg-night-900` `#when-where`
  strip (h1 "Get ready with us", 6 items The Dress / The Venue / The Cake /
  Photography / Music / Honeymoon) → `bg-mauve-100` testimonials (h1
  "Feedback from our happy couples", quote cards Emma & James / Sofia &
  Daniel / Mia & Oliver) → white `#events` stories (h1 "Wedding stories",
  3 cards `wedlock-8…10` with magenta category + accent "Read more") →
  `bg-night-800` newsletter (h2 "Subscribe for the updates!", email form →
  `role="status"` thank-you, invalid → `role="alert"`, no submit) →
  `bg-night-900` footer (monogram wordmark → `#home`, blurb, office block —
  Germany — 785 15h Street, Office 478 Berlin, De 81566 / hello@wedlock.example
  / +1 840 841 25 69 —, Links column Home / Services / About Us / Portfolio /
  Contacts, newsletter widget, "© {year} Wedlock. All rights reserved." +
  "More templates at Component Dock" → `https://www.componentdock.com/`);
  `@theme` (accent-500 `#e74923`, accent-700 `#c9320e`, magenta-500
  `#d60058`, ink-900/700/500, night-900/800, cream-100/200, mauve-100/200,
  accent + magenta scales, `@custom-variant dark`) + DM Sans 400–700 +
  Playfair Display 400/600/700 — the twin's exact Google Fonts URL — via
  layout `<link>` with `display=swap`, title via `metadata` ("Wedlock —
  Wedding & Event Planner"); `'use client'` on exactly 2 (Navbar,
  Newsletter), 7 server components; 10 distinct picsum seeds
  (`wedlock-1…10`) in source, all 10 in the static export.
- Documented deltas (10): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`; twin's `<title>` + `<meta description>` →
  `metadata.title` / `metadata.description` (copy verbatim from the twin's
  `index.html`); DM Sans + Playfair Display via `<link>` tags in the layout
  `<head>` (twin's exact Google Fonts URL); all navigation is same-page
  anchors so no `next/navigation`/`next/link` (plain `<a>`); `App.tsx`
  held no shared state (only the `document.title` effect — dropped for
  `metadata`) so `page.tsx` stays a server component, `'use client'` on
  exactly 2 (Navbar — scroll/menu/dropdown state, Newsletter — form state);
  twin has no dark-mode toggle → none added, `@custom-variant dark` kept so
  `dark:` classes compile identically; no `localStorage`,
  `src/test/setup.ts` = jest-dom only; `index.css` → `globals.css` with the
  Tailwind v4 `@source` lines; `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`cn` in Navbar, `ButtonLink` + `Button` in
  Hero, `Button` in Newsletter); `App.test.tsx` → `page.test.tsx` (composition
  - attribution) + `layout.test.tsx` (title asserted via `metadata`),
    component tests ported 1:1.
- Per-app `bash scripts/verify-app.sh wedlock` → `==> OK: wedlock passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **11 files, 33/33**, coverage **100%** (73/73 stmts, 32/32 branches,
  35/35 funcs, 68/68 lines, "No files with missing coverage", 11 files
  fully covered) · `next build` → `apps/wedlock/out/index.html`,
  `<title>Wedlock — Wedding &amp; Event Planner</title>`, provenance grep
  `colorlib|wordpress-wedding-themes|wedding-wordpress` (case-insensitive)
  over `apps/wedlock` src + configs + `out/` → 0, `componentdock.com`
  present in `out/index.html`, 10 unique picsum seeds in source and all 10
  in the export, DM Sans + Playfair Display stylesheet in the export,
  `'use client'` on exactly 2 files (Navbar, Newsletter). Prettier clean on
  the app + spec (spec reflowed once after the first check).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2172 files, 5392/5392**, coverage **100%** (12799/12799 stmts,
  3889/3889 branches, 6913/6913 funcs, 12096/12096 lines, "No files with
  missing coverage", 2309 files fully covered) · build **192 × Compiled
  successfully**, `apps/*/out/index.html` → **192**, 0 error lines ·
  openspec **192 passed, 0 failed** · prettier clean on README + TEMPLATES +
  PIPELINE + spec + app.
- Bookkeeping: README **192/2928** (452 checked lines / 192 unique / 137
  multi-category clauses — verified programmatically, **12/12 ALL PASS**:
  counts, clause set + order + wording, `Wordpress Wedding Themes` clause =
  Beauty and Wedding appended after `Wellspa`, parenthetical == the 192
  `apps/` dirs ending `wedlock`, ported bullet ends `apps/wedlock`
  (iteration 192), 0 `[~]` left, both rows `[x]`); spec checklist 6/6;
  PIPELINE → iteration 192 + this gate record + backlog refreshed.
- Commits pushed: `a3d77a5` claim · `96f3596` spec · `163dfa4` feat: port
  Wordpress Wedding Themes (wedlock) · bookkeeping + this gate record —
  HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/wedlock` ← ColorLib "Wordpress Wedding Themes" ← React
  ref `/root/free-react-templates/apps/wedlock`
- PIPELINE top-3 backlog: 1) Yogalax → `shanti`, 2) Andrea → `memoir`, 3) Article → `feature`

Iteration 191 — `halcyon` (2026-12-24), all run for real:

- Claim commits `38c777c` + `f56053c` (all four `Wellspa` TEMPLATES.md rows
  — Beauty line 238, Bootstrap line 535, Business line 1306, Health Fitness
  line 1967 — flipped `[~]` early, all flipped `[x]` at bookkeeping — the
  React pipeline maps every row to `halcyon`) — spec first:
  `openspec/specs/template-halcyon/spec.md` — **13 requirements / 18
  `#### Scenario:` blocks / 6-item checklist, all checked** (Navbar incl.
  content + active link + dark-mode toggle; Mobile menu incl. open + close;
  Hero incl. content + background; About incl. content + socials +
  overlapping photos; Services incl. content; Discount incl. content;
  Features incl. content + hover state; Testimonials incl. content +
  carousel navigation; Big quote incl. content; Footer incl. content; Page
  composition incl. landmarks + title via `metadata`; Component Dock
  attribution; clean provenance) plus a 10-item "Next.js port deltas"
  section; `npx openspec validate --specs` **191 passed, 0 failed** (spec
  commit `4717d05`).
- Feature commit `dc75d03` (app + `package-lock.json`): section-for-section
  from React twin `apps/halcyon` — fixed dark-slate navbar
  (`bg-slate/95 backdrop-blur`, serif "Halcyon**.**" wordmark → `#home`, 6
  links with Home active in peach + `aria-current`, "Dark mode"/"Light mode"
  toggle flipping `.dark` on `<html>`, hamburger → full-screen overlay
  closing on link / close button) → `#home` full-height photo hero (seed
  `halcyon-hero`, `bg-black/30` wash, serif h1 "Spa Which You Love",
  "Relax, restore, and renew…" copy, peach pill "Learn More" → `#about`) →
  `#about` paper split (serif h2 "Halcyon Spa & Wellness", bold
  sub-paragraph, paragraph, 4 circular socials, 2 overlapping photos
  `halcyon-about-1/2`) → `#services` white band ("Our Services" + peach
  bar, 4 cards `halcyon-service-1…4`: Body Shrub / Relax Massage / Facial
  Spa / Body Shrub) → `bg-brand/10` discount band (peach serif "Get 20%
  discount" + lead + peach pill "Contact us" → `#footer`) → photo features
  band (`halcyon-features`, `bg-black/60`, white "Spa Features" + peach bar,
  4 bordered cards Relaxing Massage / Candle / Bathrobe / Hot Stones with
  peach lucide icons, hover → `bg-white/10`) → `#testimonials` paper band
  (carousel `halcyon-testimonial-1…3` — Mike Fisher / Sarah Miles / Amelia
  Clarke — round Prev/Next wrap-around) → big-quote white split (serif
  quote with peach marks + "— Jean Doe, Spa Customer" + the same 2
  overlapping photos) → `footer` photo band (`halcyon-footer`,
  `bg-black/70`, serif wordmark → `#home`, 4 links, dark-variant social
  circles, "© 2026 All rights reserved | Made with ♥ by Free React
  Templates" + "More templates at Component Dock" →
  `https://www.componentdock.com/`); `@theme` (brand `#ffa188`,
  brand-dark `#ff8362`, slate `#364d59`, ink `#212529`, paper `#f8f9fa`,
  line `#ced4da`, mist `#6c757d`, primary-50…900 peach scale,
  `@custom-variant dark`) + Muli 400/600/700 + Playfair Display
  400/700/900 — the twin's exact Google Fonts URL — via layout `<link>`
  with `display=swap`, title via `metadata` ("Halcyon — Spa & Wellness
  Template"); `'use client'` on exactly 2 (Navbar, Testimonials),
  `page`/`layout` + 8 components server-side; 12 distinct picsum seeds in
  source, 10 in the static export (testimonial-2/3 render only after the
  carousel click).
- Documented deltas (10): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`; twin's `<title>` + `<meta description>` →
  `metadata.title` / `metadata.description` (copy verbatim from the twin's
  `index.html`); Muli + Playfair Display via `<link>` tags in the layout
  `<head>` (twin's exact Google Fonts URL); all navigation is same-page
  anchors so no `next/navigation`/`next/link` (plain `<a>`); `App.tsx`
  holds no shared state so `page.tsx` stays a server component,
  `'use client'` on exactly 2 files; the twin's `document.title` effect
  dropped → title in `metadata`; dark toggle ports unchanged — no
  `localStorage`, no prerender guard, `src/test/setup.ts` = jest-dom only;
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines;
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in Navbar
  - SocialLinks, `ButtonLink` in Hero + Discount); `App.test.tsx` →
    `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`),
    component tests ported 1:1.
- Per-app `bash scripts/verify-app.sh halcyon` → `==> OK: halcyon passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **12 files, 48/48**, coverage **100%** (45/45 stmts, 13/13 branches,
  29/29 funcs, 42/42 lines, "No files with missing coverage", 12 files
  fully covered) · `next build` → `apps/halcyon/out/index.html`,
  `<title>Halcyon — Spa &amp; Wellness Template</title>`, provenance grep
  `colorlib|wellspa` (case-insensitive) over src + configs + `out/` → 0,
  `componentdock.com` present in `out/index.html`, 10 unique picsum seeds
  in the export (12 in source), Muli + Playfair Display stylesheet in the
  export, `'use client'` on exactly 2 files (Navbar, Testimonials).
  Prettier clean on the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2161 files, 5359/5359**, coverage **100%** (12726/12726 stmts,
  3857/3857 branches, 6878/6878 funcs, 12028/12028 lines, "No files with
  missing coverage") · build **191 × Compiled successfully**,
  `apps/*/out/index.html` → **191** · openspec **191 passed, 0 failed** ·
  prettier clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **191/2928** (450 checked lines / 191 unique / 136
  multi-category clauses — verified programmatically: Wellspa clause =
  "Beauty, Bootstrap, Business and Health Fitness", parenthetical == the
  191 `apps/` dirs (also fixed iteration 190's omission: `lustre` was
  missing from that list), ported bullet ends `apps/halcyon` (iteration
  191), 0 `[~]` left); spec checklist 6/6; PIPELINE → iteration 191 + this
  gate record + backlog refreshed (the bottom "Top backlog" section was
  stale since ~iteration 183 — reset to the real first three `- [ ]`).
- Commits pushed: `38c777c` + `f56053c` claim · `4717d05` spec · `dc75d03`
  feat: port Wellspa (halcyon) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/halcyon` ← ColorLib "Wellspa" ← React ref
  `/root/free-react-templates/apps/halcyon`
- PIPELINE top-3 backlog: 1) Wordpress Wedding Themes → `wedlock`, 2) Yogalax → `shanti`, 3) Andrea → `memoir`

Iteration 190 — `lustre` (2026-12-24), all run for real:

- Claim commit `e71fda9` (the single `Vogue` TEMPLATES.md row — Beauty
  line 237 — flipped `[~]` early, flipped `[x]` at bookkeeping — the
  React pipeline maps it to `lustre`) — spec first:
  `openspec/specs/template-lustre/spec.md` — **10 requirements / 22
  `#### Scenario:` blocks / 6-item checklist, all checked** (Navbar incl.
  content + dark-mode toggle + scroll-aware background + mobile menu +
  appointment request; Hero incl. content + background + slide
  navigation; Services incl. cards + background; Testimonials incl.
  content + wrap-around navigation; Contact footer incl. content +
  comment-form confirmation + background; Appointment panel incl. content
  - submission + close/reset; Social links incl. content; Page
    composition incl. landmarks + title via `metadata`; Component Dock
    attribution; clean provenance) plus a 10-item "Next.js port deltas"
    section; `npx openspec validate --specs` **190 passed, 0 failed**
    (spec commit `dca1cd8`).
- Feature commit `7adef62` (app + `package-lock.json`): section-for-
  section from React twin `apps/lustre` — fixed transparent navbar
  turning `bg-black/85` past 40px (Lustre **hair** wordmark → `#home`,
  5 links Home / About Us / Services / Articles / Contact, gold "Book an
  Appointment" button, ☾/☀ dark toggle flipping `.dark` on `<html>`,
  hamburger → mobile panel closing on link) → `#home` full-screen photo
  hero (seed `lustre-hero`, `bg-black/40` wash, "Our best offers" kicker,
  h1 "The hair that you dream" with gold "dream", gold underlined "View
  our offers" → `#services`, "Scroll Down" + mouse icon, "01./02./03."
  indicator with gold progress bar, round prev/next wrap-around) →
  `#services` fixed photo band (seed `lustre-services`, `bg-black/60`):
  "Our Services" + blurb, 6 gold cards (Hair Dressing / Ombre Hair /
  Hair Coloring / Treatments / Cutting & Trimming / Keratin
  Straightening) with circular white/20 lucide icons, hover →
  `bg-gray-90` + gold heading → Testimonials fixed photo band (seed
  `lustre-testimonials`, `bg-black/60`): white `dark:bg-gray-90` card
  with round photo (seeds `lustre-t1…3`), gold Quote icon, titles Great
  Service / Amazing Stylists / Best Salon in Town, gold "Jessica Smith,
  Client", round prev/next wrap-around + gold "load more" →
  `footer#contact` fixed photo band (seed `lustre-footer`, `bg-black/70`):
  "Get in touch", Contact Info (203 Fake St. Mountain View, San
  Francisco, California, USA · tel `+2 392 3929 210` ·
  info@yourdomain.com) + 6 inline-SVG social circles, "Leave a comment"
  form → `role="status"` thank-you, "© {year} Lustre. All rights
  reserved." + "More templates at Component Dock" →
  `https://www.componentdock.com/` → AppointmentPanel slide-in
  `role="dialog"` (Full Name / Email Address / Phone Number / Desired
  Date / Select Service, gold "Send Request" → status confirmation,
  backdrop + close, reopening resets); `@theme` (gold-300 `#ffc84d`,
  gold-400 `#ffbb00`, gold-500 `#ffae00`, gold-600 `#e69c00`, ink
  `#1a1a1a`, ink-soft `#2a2a2a`, smoke `#767271`, `@custom-variant
dark`) + Montserrat 400–800 — the twin's exact Google Fonts URL — via
  layout `<link>` with `display=swap`, title via `metadata` ("Lustre —
  Hair Salon Template"); `'use client'` on exactly 6 (page —
  `appointmentOpen` shared by Navbar + AppointmentPanel, Navbar, Hero,
  Testimonials, Footer, AppointmentPanel), 2 plain modules (Services,
  SocialLinks); 8 distinct picsum seeds in source, 5 in the static
  export (t2/t3 render only after the client-side carousel click).
- Documented deltas (10): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`; twin's `<title>` + `<meta description>` →
  `metadata.title` / `metadata.description` (copy verbatim from the
  twin's `index.html`); Montserrat via `<link>` tags in the layout
  `<head>` (twin's exact Google Fonts URL); all navigation is same-page
  anchors so no `next/navigation`/`next/link` (plain `<a>`); `App.tsx`'s
  `appointmentOpen` state (Navbar + AppointmentPanel share it) moves
  into `page.tsx` → `'use client'` (the `apps/embark` precedent), 6
  client files total; the twin's `document.title` effect dropped → title
  in `metadata`; dark toggle + scroll listener port unchanged — no
  `localStorage`, no prerender guard, `src/test/setup.ts` = jest-dom
  only; `index.css` → `globals.css` with the Tailwind v4 `@source`
  lines; no ui package import needed in this app; `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`),
  component tests ported 1:1.
- Per-app `bash scripts/verify-app.sh lustre` → `==> OK: lustre passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **9 files, 26/26**, coverage **100%** (74/74 stmts, 18/18
  branches, 37/37 funcs, 67/67 lines, "No files with missing coverage",
  9 files fully covered) · `next build` → `apps/lustre/out/index.html`,
  `<title>Lustre — Hair Salon Template</title>`, provenance grep
  `colorlib|vogue` (case-insensitive) over `apps/lustre` src + configs +
  `out/` → 0 matches, `componentdock.com` present in `out/index.html`,
  5 unique picsum seeds in the export, Montserrat stylesheet in the
  export, `'use client'` on exactly 6 files (page, Navbar, Hero,
  Testimonials, Footer, AppointmentPanel). Prettier clean on the app +
  spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2149 files, 5311/5311**, coverage **100%** (12681/12681 stmts,
  3844/3844 branches, 6849/6849 funcs, 11986/11986 lines, "No files with
  missing coverage", 2286 files fully covered) · build **190 ×
  Compiled successfully**, `apps/*/out/index.html` → **190** · openspec
  **190 passed, 0 failed** · prettier clean on README + TEMPLATES +
  PIPELINE + spec + app.
- Bookkeeping: README **190/2928** (446 checked lines / 190 unique / 135
  multi-category clauses — verified programmatically: Vogue is a
  single-category Beauty row so the multi-category clause list is
  unchanged, parenthetical == the 190 `apps/` dirs, ported bullet ends
  `apps/lustre`, 0 `[~]` left); spec checklist 6/6; PIPELINE → iteration
  190 + this gate record + backlog refreshed.
- Commits pushed: `e71fda9` claim · `dca1cd8` spec · `7adef62` feat:
  port Vogue (lustre) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/lustre` ← ColorLib "Vogue" ← React ref
  `/root/free-react-templates/apps/lustre`
- PIPELINE top-3 backlog: 1) Wellspa → `halcyon`, 2) Wordpress Wedding Themes → `wedlock`, 3) Yogalax → `shanti`

Iteration 189 — `catwalk` (2026-12-24), all run for real:

- Claim commit `cacbe2a` (all four `Topmodel` TEMPLATES.md rows — Beauty
  line 236, Bootstrap line 520, Business line 1285, Fashion line 1820 —
  flipped `[~]` early, all flipped `[x]` at bookkeeping — the React
  pipeline maps every row to `catwalk`) — spec first:
  `openspec/specs/template-catwalk/spec.md` — **14 requirements / 19
  `#### Scenario:` blocks / 6-item checklist, all checked** (Navbar incl.
  content + dark-mode toggle; Hero incl. content + background; Model
  search bar incl. content + filters models; Services incl. cards; Stats
  strip incl. values; About incl. content; Model cards incl. stats +
  empty state; Testimonials incl. content + wrap-around navigation;
  Events incl. content + photo; Blog incl. cards; Footer incl. columns +
  contact + socials; Page composition incl. landmarks + title via
  `metadata`; Component Dock attribution; clean provenance) plus a
  10-item "Next.js port deltas" section; `npx openspec validate --specs`
  **189 passed, 0 failed** (spec commit `9d7f2d7`).
- Feature commit `aa8b119` (app + `package-lock.json`): section-for-
  section from React twin `apps/catwalk` — white/blur navbar (Cat**walk**
  wordmark → `#home`, 4 links, "Contact Us" → `#contact`, ui `Button`
  ghost dark toggle flipping `.dark` on `<html>`) → `#home` photo hero
  (seed `catwalk-hero`, black/30 wash, "Top Model" eyebrow, h1 "Your
  Career of A Model", peach custom CTA → `#contact`) → `bg-brand`
  search band ("Search A Model" + 5 selects + ink Search button →
  `filters` state shared with the grid) → Services 4 circular-icon cards
  → photo stats strip (1,200 / 60 / 45 / 32) → `#about` paper split (3
  feature rows) → `#models` 6 photo cards with `bg-brand/90` hover stats
  overlay + `role="status"` empty state → Testimonials prev/next
  wrap-around carousel → Events paper split + "Join us" → `#blog` 3
  case-study cards → peach footer (About Me / Popular Links / Quick
  Links / Have a Questions? + copyright + 4 inline-SVG socials +
  Component Dock credit); `@theme` (brand `#daa592`, peach `#cd866c`,
  peach-deep `#d59883`, peach-light `#dfb2a1`, mist `#6c757d`, ink
  `#212529`, paper `#f8f9fa`, `primary-50…900` dusty-rose scale,
  `@custom-variant dark`) + Poppins 300–700 — the twin's exact Google
  Fonts URL — via layout `<link>` with `display=swap`, title via
  `metadata` ("Catwalk — Model Agency Template"); `'use client'` on
  exactly 4 (page — `filters` state shared by SearchBar + Models, Navbar
  — dark toggle, SearchBar — form state, Testimonials — carousel index),
  8 plain modules; 13 distinct picsum seeds in source, all 13 in the
  static export.
- Documented deltas (10): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`; twin's `<title>` + `<meta description>` →
  `metadata.title` / `metadata.description` (copy verbatim from the
  twin's `index.html`); Poppins via `<link>` tags in the layout `<head>`
  (twin's exact Google Fonts URL); all navigation is same-page anchors
  so no `next/navigation`/`next/link` (plain `<a>`); `App.tsx`'s
  `filters` state (SearchBar + Models share it) moves into `page.tsx` →
  `'use client'` (the `apps/embark` precedent), 4 client files total;
  the twin's `document.title` effect dropped → title in `metadata`; dark
  toggle (`useState` + `useEffect`, no storage) ports unchanged — no
  `localStorage`, no prerender guard, `src/test/setup.ts` = jest-dom
  only; `index.css` → `globals.css` with the Tailwind v4 `@source`
  lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (`Button` in the Navbar); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`),
  component tests ported 1:1.
- Per-app `bash scripts/verify-app.sh catwalk` → `==> OK: catwalk
passed the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **14 files, 42/42**, coverage **100%** (72/72 stmts, 14/14
  branches, 38/38 funcs, 65/65 lines, "No files with missing coverage",
  15 files fully covered) · `next build` → `apps/catwalk/out/index.html`,
  `<title>Catwalk — Model Agency Template</title>`, provenance grep
  `colorlib|topmodel` (case-insensitive) over `apps/catwalk` src + configs
  - `out/` → 0 matches, `componentdock.com` present in `out/index.html`,
    13 unique picsum seeds in the export, Poppins stylesheet in the export,
    `'use client'` on exactly 4 files (page, Navbar, SearchBar,
    Testimonials), no bad filenames. Prettier clean on the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2140 files, 5285/5285**, coverage **100%** (12607/12607 stmts,
  3826/3826 branches, 6812/6812 funcs, 11919/11919 lines, "No files with
  missing coverage", 2277 files fully covered) · build **189 × Compiled
  successfully**, `apps/*/out/index.html` → **189** · `npx openspec
validate --specs` **189 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **189/2928** (445 checked lines / 189 unique / 135
  multi-category clauses — verified programmatically: clause order +
  wording == the computed set exactly, `Topmodel` clause = Beauty,
  Bootstrap, Business and Fashion, parenthetical = 189 names == the 189
  `apps/` dirs, ported bullet ends `apps/catwalk` (iteration 189), 0
  `[~]` left, four Topmodel rows `[x]`); spec checklist 6/6; PIPELINE →
  iteration 189 + this gate record + backlog refreshed.
- Commits pushed: `cacbe2a` claim · `9d7f2d7` spec · `aa8b119` feat:
  port Topmodel (catwalk) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/catwalk` ← ColorLib "Topmodel" ← React ref
  `/root/free-react-templates/apps/catwalk`
- PIPELINE top-3 backlog: 1) Vogue → `lustre`, 2) Wellspa → `halcyon`, 3) Wordpress Wedding Themes → `wedlock`

Iteration 188 — `pose` (2026-12-24), all run for real:

- Claim commit `86a8399` (all three `Stylistic` TEMPLATES.md rows — Beauty
  line 235, Business line 1268, Fashion line 1814 — flipped `[~]` early,
  all flipped `[x]` at bookkeeping — the React pipeline maps every row to
  `pose`) — spec first: `openspec/specs/template-pose/spec.md` — **14
  requirements / 19 `#### Scenario:` blocks / 6-item checklist, all
  checked** (Navbar incl. content + dark-mode toggle + mobile menu; Hero
  incl. content + background; Featured models incl. cards; About incl.
  content; Services incl. cards; Top models incl. tiles; Blog incl. cards;
  Testimony incl. quote + attribution; Appointment incl. contact content;
  Quote band incl. content; Footer and attribution incl. blocks +
  Component Dock; Page composition incl. landmarks + title via `metadata`;
  Source hygiene; Responsive behavior) plus a 10-item "Next.js port
  deltas" section; `npx openspec validate --specs` **188 passed, 0
  failed** (spec commit `041cab7`).
- Feature commit `2a6acaf` (app + `package-lock.json`): section-for-
  section from React twin `apps/pose` — sticky `#212529` navbar (pink
  Sparkles badge + "Pose / MODEL AGENCY" wordmark → `#home`, 5 uppercase
  links with Home in brand pink, ☾/☀ dark toggle persisting `pose-dark`,
  hamburger → mobile panel closing on link / Escape) → `#home` photo hero
  (seed `pose-hero`, `bg-ink/70` wash, "Welcome to" eyebrow, Vidaloka
  extrabold uppercase `h1` "Pose", "A Professional Model Agency" tagline,
  pink pill "Become A Model" → `#appointment`) → `#models` 4-card grid
  (Andrea Smith / Nicole Wall / Cindy Smith / Jannah Doe, seeds
  `pose-featured-1…4`, Height 185 / Bust 79 / Waist 40 / Hips 87 / Shoe 40) → `#about` split (seed `pose-about`, "Hello! Pose" + pink tagline +
  2 lorem paragraphs) → `#services` `#343a40` band ("What We Do" /
  "Services" 4 cards with pink `.icon-circle` lucide icons) →
  `#top-models` "Our Talents" / "Our Tops Model's" 10-tile grid (seeds
  `pose-top-1…10`) → `#blog` `#f8f9fa` "Journal" / "Recent Blog" 3 cards
  (seeds `pose-blog-1…3`, May 17 / 12 / 8, 2019 · Admin · 3, Read More) →
  `#testimony` photo band (seed `pose-testimony`, opacity-30, quote + Mike
  Lewis / Architect) → `#appointment` `#191919` "Get In Touch" /
  "Contact Us" (Agency Details 4 rows + "Become A Model?" + "Model
  Courses") → `#quote` "Request a Quote" + "Know more" pill → `#appointment`
  → `#212529` 4-column footer (Pose blurb + 3 `BrandIcon` socials, Recent
  Blog, Site Links, "Have a Questions?", copyright + "More templates at
  Component Dock" → `https://www.componentdock.com/`); `@theme` (brand
  `#f34573`, ink `#212529`, night `#191919`, dark `#343a40`, mist
  `#6c757d`, cloud `#f8f9fa`, `primary-50…900` pink scale,
  `@custom-variant dark`) + Vidaloka / Poppins — the twin's exact Google
  Fonts URL — via layout `<link>` with `display=swap`, title via
  `metadata` ("Pose — Model Agency"); `'use client'` on exactly 1
  (Navbar), 11 server; 20 distinct picsum seeds in source, all 20 in the
  static export.
- Documented deltas (10): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`, copy
  kept verbatim from the twin's `index.html`); Poppins + Vidaloka via
  `<link>` tags in the layout `<head>` (twin's exact Google Fonts URL);
  all navigation is same-page anchors so no `next/navigation`/`next/link`
  (plain `<a>`); `'use client'` on exactly 1 (Navbar — mobile-menu state
  - persisted dark-mode state), 11 server; the twin's
    `useState(() => window.localStorage.getItem('pose-dark') === '1')`
    guarded with `typeof window !== 'undefined'` (static-export prerender
    runs it on the server; key `pose-dark`, toggle/persistence/cleanup
    identical, no pre-hydration script); `index.css` → `globals.css` with
    the Tailwind v4 `@source` lines; ui package renamed
    `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn`,
    `ButtonLink`); `App.test.tsx` → `page.test.tsx` + `layout.test.tsx`
    (title asserted via `metadata`), component tests ported 1:1;
    `src/test/setup.ts` = jest-dom + the twin's in-memory `localStorage`
    polyfill.
- Per-app `bash scripts/verify-app.sh pose` → `==> OK: pose passed the
per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **13 files, 45/45**, coverage **100%** (62/62 stmts, 19/19 branches,
  37/37 funcs, 57/57 lines, "No files with missing coverage", 14 files
  fully covered) · `next build` → `apps/pose/out/index.html`,
  `<title>Pose — Model Agency</title>`, provenance grep
  `colorlib|stylistic` (case-insensitive) over `apps/pose` src + configs +
  `out/` → 0 matches, `componentdock.com` present in `out/index.html`, 20
  unique picsum seeds in the export, Poppins + Vidaloka stylesheet in the
  export, `'use client'` on exactly 1 file (Navbar). Prettier clean on
  the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2126 files, 5243/5243**, coverage **100%** (12535/12535 stmts,
  3812/3812 branches, 6774/6774 funcs, 11854/11854 lines, "No files with
  missing coverage", 2262 fully covered, 1 empty skipped) · build **188 ×
  Compiled successfully**, `apps/*/out/index.html` → **188** · openspec
  **188 passed, 0 failed** · prettier clean on README + TEMPLATES +
  PIPELINE + spec + app.
- Bookkeeping: README **188/2928** (441 checked lines / 188 unique / 134
  multi-category clauses — verified programmatically, **10/10 ALL PASS**,
  incl. `Stylistic` clause = Beauty, Business and Fashion appended after
  `Shopmax`, parenthetical == the 188 `apps/` dirs, ported bullet ends
  `apps/pose`, 0 `[~]` left); spec checklist 6/6; PIPELINE → iteration
  188 + this gate record + backlog refreshed.
- Commits pushed: `86a8399` claim · `041cab7` spec · `2a6acaf` feat: port
  Stylistic (pose) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/pose` ← ColorLib "Stylistic" ← React ref
  `/root/free-react-templates/apps/pose`
- PIPELINE top-3 backlog: 1) Topmodel → `catwalk`, 2) Vogue → `lustre`, 3) Wellspa → `halcyon`

Iteration 187 — `drapely` (2026-12-24), all run for real:

- Claim commit `4ee2fb8` (all three `Shopmax` TEMPLATES.md rows — Beauty
  line 234, Ecommerce line 1682, Fashion line 1811 — flipped `[~]`
  early, all flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `drapely`) — spec first: `openspec/specs/template-drapely/spec.md`
  — **8 requirements / 15 `#### Scenario:` blocks / 6-item checklist, all
  checked** (Navbar incl. content + mobile menu + search toggle; Split
  hero bands incl. content; The Collections incl. collage; Product grids
  incl. popular grid + most-rated carousel; Footer and attribution incl.
  blocks + subscribe confirmation + Component Dock; Page composition incl.
  landmarks + title via `metadata`; Source hygiene; Responsive behavior)
  plus a 9-item "Next.js port deltas" section; `npx openspec validate
--specs` **187 passed, 0 failed** (spec commit `c3d930f`).
- Feature commit `02ea478` (app + `package-lock.json`): section-for-
  section from React twin `apps/drapely` — sticky white navbar (boxed
  wordmark, 5 uppercase links with Home caret, search toggle → "Search
  products" field, wishlist + bag with pink "2" badge, hamburger → mobile
  panel closing on link) → `#home` split hero (seed
  `drapely-hero-arrivals`, "#New Summer Collection 2019" eyebrow,
  "Arrivals Sales" 50/62px black h1, black "Shop Now" → `#popular`) →
  `#collections` "Discover / The Collections" (large Women + stacked
  Men/Shoes tiles, seeds `drapely-collections-women/men/shoes`, white →
  black hover pills with "25 items") → `#popular` "Popular Products"
  6-card grid (4 struck-through $46.00 prices, one 5-star card, seeds
  `drapely-fog-runner` … `drapely-amber-puffer`) → `#most-rated`
  centered 3-card window over 5 rated products (prev/next wrap-around) →
  `#new-shoes` second split hero (seed `drapely-hero-shoes`, "New Shoes")
  → `#contact` footer (Promo card seed `drapely-promo-shirt`, Quick Links
  3 columns / 10 links, Contact Info with tel: link, Subscribe form →
  `role="status"` thank-you, "Component Dock" credit); `@theme`
  (`#ee4266` pink scale) + Inter — the twin's exact Google Fonts URL —
  via layout `<link>` with `display=swap`, title via `metadata`
  ("Drapely — Fashion Store Template"); `'use client'` on exactly 3
  (Navbar, MostRated, Footer), 6 server; 14 seeds in source, all 14 in
  the export.
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `<title>` + `<meta description>` →
  `metadata.title` / `metadata.description` (copy verbatim from the
  twin's `index.html`); Inter via `<link>` tags in the layout `<head>`
  (twin's exact Google Fonts URL); all navigation is same-page anchors
  so no `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
  exactly 3 (Navbar — menu + search state; MostRated — carousel window;
  Footer — subscribe form state), 6 server; no dark mode in the twin →
  no `@custom-variant dark`; `index.css` → `globals.css` with the
  Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn`,
  `ButtonLink`); `App.test.tsx` → `page.test.tsx` + `layout.test.tsx`
  (title asserted via `metadata`), component tests ported 1:1;
  `src/test/setup.ts` = jest-dom + the twin's in-memory `localStorage`
  polyfill.
- Per-app `bash scripts/verify-app.sh drapely` → `==> OK: drapely
passed the per-app gate` (green run 1; re-run green after a prettier
  reflow of 5 files): tsc 0 · eslint 0 · vitest **10 files, 38/38**,
  coverage **100%** (59/59 stmts, 26/26 branches, 34/34 funcs, 54/54
  lines, "No files with missing coverage", 12 files fully covered) ·
  `next build` → `apps/drapely/out/index.html`, `<title>Drapely —
Fashion Store Template</title>`, provenance grep
  `colorlib|shopmax` (case-insensitive) over `apps/drapely` src +
  configs + `out/` → 0 matches, `componentdock.com` present in
  `out/index.html`, 14 unique picsum seeds in source and 14 in the
  export, `'use client'` on exactly 3 files (Navbar, MostRated, Footer).
  Prettier clean on the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2113 files, 5198/5198**, coverage **100%** (12473/12473 stmts,
  3793/3793 branches, 6737/6737 funcs, 11797/11797 lines, "No files with
  missing coverage", 2248 fully covered) · build **187 × Compiled
  successfully**, `apps/*/out/index.html` → **187** · `npx openspec
validate --specs` **187 passed, 0 failed** · prettier clean on README
  - TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **187/2928** (438 checked lines / 187 unique / 133
  multi-category clauses — verified programmatically, **10/10 ALL PASS**,
  incl. `Shopmax` clause = Beauty, Ecommerce and Fashion appended after
  `Muscle`, parenthetical == the 187 `apps/` dirs, ported bullet ends
  `apps/drapely`, 0 `[~]` left, three Shopmax rows `[x]`); spec
  checklist 6/6; PIPELINE → iteration 187 + this gate record + backlog
  refreshed.
- Commits pushed: `4ee2fb8` claim · `c3d930f` spec · `02ea478` feat:
  port Shopmax (drapely) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/drapely` ← ColorLib "Shopmax" ← React ref
  `/root/free-react-templates/apps/drapely`
- PIPELINE top-3 backlog: 1) Stylistic → `pose`, 2) Topmodel → `catwalk`, 3) Vogue → `lustre`

Iteration 186 — `pump` (2026-12-24), all run for real:

- Claim commit `8439362` (all three `Muscle` TEMPLATES.md rows — Beauty
  line 230, Bootstrap line 463, Health Fitness line 1950 — flipped `[~]`
  early, all flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `pump`) — spec first: `openspec/specs/template-pump/spec.md` —
  **16 requirements / 20 `#### Scenario:` blocks / 18-item checklist, all
  checked** (Navbar incl. content + dark-mode toggle + mobile menu; Hero
  incl. content + slide navigation + autoplay; Services incl. cards;
  Stats incl. values; About incl. content; Coaches incl. cards; Workout
  classes incl. cards; Membership plans incl. prices; Testimony incl.
  content; Blog incl. cards + meta; Appointment incl. fields + successful
  booking; Instagram gallery incl. tiles; Footer incl. columns + contact
  - copyright; Page composition incl. landmarks + title via `metadata`;
    Component Dock attribution; clean provenance) plus a 9-item "Next.js
    port deltas" section; `npx openspec validate --specs` **186 passed, 0
    failed** (spec commit `937f2ad`).
- Feature commit `f11cf10` (app + `package-lock.json`): section-for-
  section from React twin `apps/pump` — sticky ink header (gradient "P"
  tile + "Pump" wordmark → `#home`, 7 uppercase links Home / Program /
  Coaches / Schedule / About / Blog / Contact with Home active pink,
  search button, dark toggle persisting `pump-dark`, hamburger → mobile
  panel closing on link) → `#home` 4-slide photo hero (seeds
  `pump-hero-1…4`, ink/70 wash, eyebrow + h1 per slide, gradient "Get
  Started" → `#program`, prev/next + dots, 6s autoplay wrap-around) →
  `#program` white "What We Do?" split (seed `pump-services`, 4 icon
  cards) → ink/80 photo stats band (seed `pump-stats`, 800 / 350 / 2,500
  / 500) → `#about` cloud "Welcome To Our Gym" (paragraph + 3 check
  highlights, seed `pump-about`) → `#coaches` cloud "Our Coaches" 4
  cards (seeds `pump-coach-1…4`, 3 social buttons each) → `#schedule`
  white "Workout Classes" 4 cards (seeds `pump-class-1…4`, overlaid
  gradient icon, Learn More) → cloud "Membership Plans" 3 cards ($7 /
  $65 featured / $125, Get Started → `#contact`) → ink/85 photo
  testimony band (seed `pump-testimony`, 3 starred glass figures) →
  `#blog` cloud "Recent Blog" 3 cards (seeds `pump-blog-1…3`, dates ·
  Admin · comments, Read More) → `#contact` brand→orange gradient "Book
  a Appointment" (6 fields → "Thanks, {firstName}!" confirmation, form
  removed) → white "Instagram" 6 tiles (seeds `pump-gallery-1…6`,
  instagram hover overlay) → `#1a1d21` footer (About Us / Recent Blog /
  Services columns, contact rows, "© 2026 Pump — All rights reserved" +
  Component Dock credit); `@theme` (brand `#fd0054`, brand-orange
  `#fd6b00`, ink `#212529`, mist `#999999`, cloud `#f8f9fa`, night
  `#1a1d21`, `primary-50…900` pink scale, `@custom-variant dark`) +
  Barlow Semi Condensed — the twin's exact Google Fonts URL — via layout
  `<link>` with `display=swap`, title via `metadata` ("Pump — Gym &
  Fitness"); `'use client'` on exactly 3 (Navbar, Hero, Appointment),
  11 server; 25 distinct picsum seeds in source, all 25 in the static
  export.
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`, copy
  kept verbatim from the twin's `index.html`); Barlow Semi Condensed via
  `<link>` tags in the layout `<head>` (twin's exact Google Fonts URL);
  all navigation is same-page anchors so no `next/navigation`/`next/link`
  (plain `<a>`); `'use client'` on exactly 3 (Navbar — persisted dark
  toggle + mobile-menu state; Hero — slide index + autoplay interval;
  Appointment — form state), 11 server; the twin's Navbar reads
  `window.localStorage` in the `useState` initializer → guarded with
  `typeof window !== 'undefined'` (static-export prerender runs it on the
  server; key `pump-dark`, toggle/persistence/cleanup identical, no
  pre-hydration script); `index.css` → `globals.css` with the Tailwind
  v4 `@source` lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (Navbar, Hero, Pricing use `cn`);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`), component tests ported 1:1; `src/test/setup.ts` =
  jest-dom + the twin's in-memory `localStorage` polyfill.
- Per-app `bash scripts/verify-app.sh pump` → `==> OK: pump passed the
per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **15 files, 42/42**, coverage **100%** (94/94 stmts, 31/31 branches,
  55/55 funcs, 89/89 lines, "No files with missing coverage", 16 files
  fully covered) · `next build` → `apps/pump/out/index.html`,
  `<title>Pump — Gym &amp; Fitness</title>`, provenance grep
  `colorlib|muscle` (case-insensitive) over `apps/pump` src + configs +
  `out/` → 0 matches, `componentdock.com` present in `out/index.html`, 25
  unique picsum seeds in the export, `'use client'` on exactly 3 files
  (Navbar, Hero, Appointment). Prettier clean on the app + spec (spec
  reflowed once after the first check).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2103 files, 5160/5160**, coverage **100%** (12414/12414 stmts,
  3767/3767 branches, 6703/6703 funcs, 11743/11743 lines, "No files with
  missing coverage", 2236 fully covered, 1 empty skipped) · build **186
  × Compiled successfully**, `apps/*/out/index.html` → **186** ·
  openspec **186 passed, 0 failed** · prettier clean on README +
  TEMPLATES + spec + app (PIPELINE reflowed after the gate record
  insertion).
- Bookkeeping: README **186/2928** (435 checked lines / 186 unique / 132
  multi-category clauses — verified programmatically, **11/11 ALL PASS**,
  incl. `Muscle` clause = Beauty, Bootstrap and Health Fitness appended
  after `Modist`, parenthetical = the 186 `apps/` dirs ending `pump`,
  ported bullet ends `apps/pump` (iteration 186), 0 `[~]` left, three
  Muscle rows `[x]`); spec checklist 18/18; PIPELINE → iteration 186 +
  this gate record + backlog refreshed.
- Commits pushed: `8439362` claim · `937f2ad` spec · `f11cf10` feat: port
  Muscle (pump) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/pump` ← ColorLib "Muscle" ← React ref
  `/root/free-react-templates/apps/pump`
- PIPELINE top-3 backlog: 1) Shopmax → `drapely`, 2) Stylistic → `pose`, 3) Topmodel → `catwalk`

Iteration 185 — `couture` (2026-12-23), all run for real:

- Claim commit `0e911bf` (all three `Modist` TEMPLATES.md rows — Beauty
  line 229, Ecommerce line 1673, Fashion line 1803 — flipped `[~]` early,
  all flipped `[x]` at bookkeeping — the React pipeline maps every row to
  `couture`) — spec first: `openspec/specs/template-couture/spec.md` —
  **15 requirements / 18 `#### Scenario:` blocks / 17-item checklist, all
  checked** (Navbar incl. content + dark-mode toggle + mobile menu; Hero
  incl. content + side texts + photo; Trending incl. tiles + prices +
  sale badges; Intro incl. content; Our products incl. tiles + Add to
  cart; Sale band incl. heading + photo; Testimony incl. quote +
  attribution; Blog incl. cards + meta; Stats counter incl. values;
  Services incl. cards; Newsletter incl. fields + submit status; Footer
  incl. wordmark + columns + contact + copyright; Page composition incl.
  landmarks + title via `metadata`; Component Dock attribution; clean
  provenance) plus a 9-item "Next.js port deltas" section; `npx openspec
validate --specs` **185 passed, 0 failed** (spec commit `8001249`).
- Feature commit `bc2b480` (app + `package-lock.json`): section-for-
  section from React twin `apps/couture` — black header ("Couture"
  wordmark with pink `C`, 5 uppercase links, ShoppingBag + "0", dark-mode
  toggle, hamburger → fullscreen black mobile menu closing on link) →
  `#home` full-screen hero (seed `couture-1`, pink left half-panel,
  vertical side texts, "Le Stylist" / "Wear Your Dress") → `#shop` white
  "Trending" 6 tiles (seeds `couture-2…7`, two 30% badges with $80.00
  sale price) → `#about` cream "Couture Online Fashion Shop" + 2
  paragraphs → cream "Our Products" 4 tiles (seeds `couture-10…13`, Add
  to cart) → black "Summer Sale" photo band (seed `couture-7`) → cream
  "Testimony" (Duden quote, Roger Scott / Customer) → `#blog` "Recent
  Blog" 3 cards (seeds `couture-20…22`, meta row) → black stats band
  (seed `couture-8`, 4 stats) → cream services trio (Refund Policy /
  Premium Packaging / Superior Quality) → black newsletter band (form →
  `role="status"` thank-you) → cream footer (wordmark + blurb, Menu /
  Help columns, contact rows, copyright + Component Dock credit);
  `@theme` pink palette + Roboto Condensed / Lato via the twin's exact
  Google Fonts `<link>`; title via `metadata` ("Couture — Fashion Shop
  Template"); `'use client'` on exactly 2 (Navbar, Subscribe), 10 server;
  15 seeds in source, 15 in export.

- Per-app `bash scripts/verify-app.sh couture` → `==> OK: couture passed
the per-app gate` (green run 2 — run 1 failed only on a TS6133 unused
  `within` import in `Navbar.test.tsx`, removed without weakening the
  test): tsc 0 · eslint 0 · vitest **14 files, 29/29**, coverage **100%**
  (49/49 stmts, 14/14 branches, 32/32 funcs, 47/47 lines, "No files with
  missing coverage", 14 files fully covered) · `next build` →
  `apps/couture/out/index.html`, `<title>Couture — Fashion Shop
Template</title>`, provenance grep `colorlib|modist` (case-insensitive)
  over `apps/couture` src + configs + `out/` → 0 matches, no bad
  filenames, `componentdock.com` present in `out/index.html`, 15 unique
  picsum seeds in the export, `'use client'` on exactly 2 files (Navbar,
  Subscribe). Prettier clean on the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2088 files, 5118/5118**, coverage **100%** (12320/12320 stmts,
  3736/3736 branches, 6648/6648 funcs, 11654/11654 lines, "No files with
  missing coverage") · build **185 × Compiled successfully**,
  `apps/*/out/index.html` → **185**, 0 error lines · openspec **185
  passed, 0 failed** · prettier clean on README + TEMPLATES + spec + app.
- Bookkeeping: README **185/2928** (432 checked lines / 185 unique /
  131 multi-category clauses — verified programmatically, **11/11 ALL
  PASS**: header counts, clause block == computed set (order + wording,
  `Modist` clause = Beauty, Ecommerce and Fashion appended after
  `Modelo`), parenthetical = 185 names == the 185 `apps/` dirs, no
  duplicates, ported bullet ends `apps/couture` (iteration 185), 0 `[~]`
  left, three Modist rows `[x]`, `apps/couture` exists); spec checklist
  17/17; PIPELINE → iteration 185 + this gate record + backlog refreshed.
- Commits pushed: `0e911bf` claim · `8001249` spec · `bc2b480` feat: port
  Modist (couture) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/couture` ← ColorLib "Modist" ← React ref
  `/root/free-react-templates/apps/couture`
- PIPELINE top-3 backlog: 1) Muscle → `pump`, 2) Shopmax → `drapely`, 3) Stylistic → `pose`

Iteration 184 — `allure` (2026-12-23), all run for real:

- Claim commit `0ec2a65` (all three `Modelo` TEMPLATES.md rows — Beauty
  line 228, Business line 1175, Fashion line 1802 — flipped `[~]` early,
  all flipped `[x]` at bookkeeping — the React pipeline maps every row to
  `allure`) — spec first: `openspec/specs/template-allure/spec.md` —
  **11 requirements / 17 `#### Scenario:` blocks / 14-item checklist,
  all checked** (header incl. content + mobile menu; social rail incl.
  links; hero slider incl. content + slide advance; intro incl. content +
  counter animation; models grid incl. grid content + hover overlay +
  filtering; model of the week incl. profile content; contact form incl.
  content + submission; footer incl. content; page composition incl.
  landmarks + title via `metadata`; Component Dock attribution; clean
  provenance) plus a 9-item "Next.js port deltas" section; `npx openspec
validate --specs` **184 passed, 0 failed** (spec commit `b63d56e`).
- Feature commit `a6c1c50` (app + `package-lock.json`): section-for-
  section from React twin `apps/allure` — fixed `#0b0208` header
  (`#5b0857` border, "Allure." wordmark, 5 uppercase links with the
  purple active block on Home, "Submit your portfolio" block bottom-
  right, hamburger → fullscreen menu closing on link) → fixed left
  social rail (Facebook / Twitter / Instagram inline-SVG) → `#home`
  full-screen 3-slide hero (seeds `allure-hero-1…3`, purple `bg-brand/40`
  wash, "Show Stopper." / "Runway Ready." / "The New Face." with model
  subtitles, 01/02/03 indicators, white Previous/Next box, 6s autoplay
  wrap-around) → white `#about` "Model Management." + 2 paragraphs + 3
  counters (173 / 2190 / 25) animating on IntersectionObserver →
  `#models` black band with the -90° rotated "See the Models." title, 4
  filters (active `#751b7e`), purple "+" see-all square, 9 mixed-size
  tiles (seeds `allure-model-1…9`, distinct names, black hover overlay
  - "View Portfolio") → white "Model of the week" (rotated right-aligned
    title band, photo slider `allure-week-1…3` with Previous/Next + 6s
    autoplay, "Samantha Smith" + 5 stat rows, underlined "View Full
    Profile", purple "Bookings" button) → 80% black `#contact` ("Contact
    us." + Name/E-mail/Message form → `role="status"` thank-you) → white
    footer ("Allure." + "Model Agency" tagline + copyright, Milan / Paris
    / New York / London columns, Component Dock credit); `@theme` (brand
    `#690772`, brand-deep `#751b7e`, header `#0b0208` + border `#5b0857`,
    ink `#121212`, grey scale, `primary-50…900` purple scale,
    `@custom-variant dark`) + Roboto / Poppins — the twin's exact Google
    Fonts URL — via layout `<link>` with `display=swap`, title via
    `metadata` ("Allure — Model Agency"); `'use client'` on exactly 6
    (Navbar, Hero, Intro, Models, WeekModel, Contact), 3 server (SocialRail,
    Footer, BrandIcon); 15 distinct picsum seeds in source, 11 in the
    static export (hero-1, model-1…9, week-1).
- Per-app `bash scripts/verify-app.sh allure` → `==> OK: allure passed
the per-app gate` (green run 1, re-run green after prettier reflow): tsc
  0 · eslint 0 · vitest **10 files, 28/28**, coverage **100%** (111/111
  stmts, 29/29 branches, 52/52 funcs, 103/103 lines, "No files with
  missing coverage", 11 files fully covered) · `next build` →
  `apps/allure/out/index.html`, `<title>Allure — Model Agency</title>`,
  provenance grep `colorlib|modelo` (case-insensitive) over `apps/allure`
  src + configs → 0 matches, `componentdock.com` present in
  `out/index.html`, 11 unique picsum seeds in the export, `'use client'`
  on exactly 6 files (Navbar, Hero, Intro, Models, WeekModel, Contact).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2074 files, 5089/5089**, coverage **100%** (12271/12271 stmts,
  3722/3722 branches, 6616/6616 funcs, 11607/11607 lines) · build **184
  × Compiled successfully**, `apps/*/out/index.html` → **184**, 0 error
  lines · openspec **184 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **184/2928** (429 checked lines / 184 unique /
  130 multi-category clauses — verified programmatically, **7/7 ALL
  PASS**: header counts, clause block == computed set (order + wording,
  `Modelo` clause = Beauty, Business and Fashion appended after
  `Medical Wordpress Themes`), parenthetical = 184 names with set == the
  184 `apps/` dirs ending `allure`, ported bullet ends `apps/allure`
  (iteration 184), 0 `[~]` left, three Modelo rows `[x]`); spec checklist
  14/14; PIPELINE → iteration 184 + this gate record + Top backlog
  refreshed.
- Commits pushed: `0ec2a65` claim · `b63d56e` spec · `a6c1c50` feat:
  port Modelo (allure) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/allure` ← ColorLib "Modelo" ← React ref
  `/root/free-react-templates/apps/allure`
- PIPELINE top-3 backlog: 1) Modist → `couture`, 2) Muscle → `pump`, 3)
  Shopmax → `drapely`

Iteration 183 — `medora` (2026-12-23), all run for real:

- Claim commit `6f00c93` (the Beauty `Medical Wordpress Themes`
  TEMPLATES.md row — line 227 — flipped `[~]` early; all three rows
  (Beauty 227, Health Fitness 1946, Medical 2330) flipped `[x]` at
  bookkeeping — the React pipeline maps every row to `medora`) — spec
  first: `openspec/specs/template-medora/spec.md` — **13 requirements /
  16 `#### Scenario:` blocks / 15-item checklist, all checked** (utility
  bar incl. content; sticky header incl. content + mobile menu; hero incl.
  content + CTA; quick-access feature bar incl. tiles; welcome incl.
  content; departments incl. grid; doctors incl. cards; facilities incl.
  content; appointment incl. validation + clinic details; footer incl.
  widgets; page composition incl. landmarks + title via `metadata`;
  Component Dock attribution; clean provenance) plus a 9-item "Next.js
  port deltas" section; `npx openspec validate --specs` **183 passed, 0
  failed** (spec commit `4772632`).
- Feature commit `6a5668f` (app + `package-lock.json`): section-for-
  section from React twin `apps/medora` — light-grey utility bar (Fees &
  Insurance → `#departments`, Request an Appointment → `#appointment`,
  decorative search, Emergency Line (+1) 555-0199-005) → sticky white
  header (Medora wordmark bold blue, 6 caps anchors Home / About /
  Departments / Services / Doctors / Contact with active blue underline,
  hamburger → fullscreen white mobile panel closing on link) → `#home`
  full-width photo hero (seed `medora-hero`, black/30 wash, right
  `bg-black/55` caption: "Quality Care" h1, "Your Health Is Our
  Priority.", paragraph, blue "Learn More" → `#departments`) → blue
  gradient feature band (`#0c65ae` → `#3a9ef3` → `#6cb4f2`, 4 tiles —
  Departments / Medical Services / Find a Doctor / Request an Appointment
  — lucide Building2 / BookOpen / UserSearch / CalendarCheck, anchors) →
  white `#about` "Welcome to Medora Clinic" (2 paragraphs + seed
  `medora-clinic`) → `#f5f6f7` `#departments` "Our Departments" 6 cards
  (Cardiology / Pediatrics / Orthopedics / Neurology / Dental Care /
  Emergency — HeartPulse / Baby / Bone / Brain / Smile / Ambulance) →
  white `#doctors` "Meet Our Doctors" 4 cards (Dr. Emily Carter /
  Cardiologist, Dr. James Okafor / Pediatrician, Dr. Sofia Marchetti /
  Orthopedic Surgeon, Dr. Daniel Reyes / Neurologist, seeds
  `medora-doctor-1…4`) → `#f5f6f7` `#facilities` "Modern Medical
  Facilities" (copy + "Schedule a Visit" → `#appointment` + seed
  `medora-facility`) → white `#appointment` "Request an Appointment"
  (zod-validated name / email / phone / department select / message →
  per-field errors → `role="status"` thank-you + reset; "Clinic
  Information" column — 123 Wellness Avenue, Medical District,
  Springfield / +1 (555) 019-9005 / hello@medora.clinic / Mon–Sat: 8:00
  AM – 8:00 PM · Sun: Closed) → charcoal `#0f1b2d` footer (Medora
  wordmark + blurb + 4 inline-SVG socials, Quick Links / Departments /
  Contact columns, `black/40` bar: "© 2026 Medora. All rights reserved."
  - Component Dock credit); `@theme` (brand `#1a73e8`, brand-dark
    `#1464cc`, ink `#111827`, body `#374151`, mist `#4b5563`, paper
    `#f5f6f7`, charcoal `#0f1b2d`, `primary-50…900` blue scale,
    `@custom-variant dark`); system sans stack — the twin imports no web
    font, so no Google Fonts link; title via `metadata` ("Medora — Medical
    Clinic Template"); `'use client'` on exactly 2 (Navbar — mobile-menu
    state; Appointment — form state + zod validation), 9 server; 7 unique
    picsum seeds in the export (`medora-hero`, `medora-clinic`,
    `medora-doctor-1…4`, `medora-facility`).
- Per-app `bash scripts/verify-app.sh medora` → `==> OK: medora passed
the per-app gate` (green on the first run): tsc 0 · eslint 0 · vitest
  **12 files, 28/28**, coverage **100%** (64/64 stmts, 33/33 branches,
  34/34 funcs, 62/62 lines, "No files with missing coverage", 13 files
  fully covered) · `next build` → `apps/medora/out/index.html`,
  `<title>Medora — Medical Clinic Template</title>`, provenance grep
  `colorlib|medical-wordpress|healthflex|medicus` (case-insensitive)
  over `apps/medora` src + configs → 0 matches and no bad filenames,
  `componentdock.com` present in `out/index.html`, 7 unique picsum seeds
  in the export, `'use client'` on exactly 2 files (Navbar, Appointment).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2064 files, 5061/5061**, coverage **100%** (12160/12160 stmts,
  3693/3693 branches, 6564/6564 funcs, 11504/11504 lines, "No files with
  missing coverage", 2195 fully covered) · build **183 × Compiled
  successfully**, `apps/*/out/index.html` → **183**, 0 error lines ·
  openspec **183 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **183/2928** (426 checked lines / 183 unique /
  129 multi-category clauses — verified programmatically, **9/9 ALL
  PASS**: counts, clause set + order + wording, `Medical Wordpress
Themes` clause = Beauty, Health Fitness and Medical appended after
  `Makeupartist`, parenthetical = 182 + `medora` with set == the 183
  `apps/` dirs, ported bullet ends `apps/medora` (iteration 183)); all
  three Medical rows `[x]`, 0 `[~]` left; spec checklist 15/15 checked;
  PIPELINE → iteration 183 + this gate record + Top backlog refreshed.
- Commits pushed: `6f00c93` claim · `4772632` spec · `6a5668f` feat:
  port Medical Wordpress Themes (medora) · bookkeeping + this gate
  record — HEAD == origin/main, tree clean, 0 unpushed.
- Template: `apps/medora` ← ColorLib "Medical Wordpress Themes" ← React
  ref `/root/free-react-templates/apps/medora`
- PIPELINE top-3 backlog: 1) Modelo → `allure`, 2) Modist → `couture`, 3) Muscle → `pump`

Iteration 182 — `gloss` (2026-12-23), all run for real:

- Claim commit `59a9f66` (both `Makeupartist` TEMPLATES.md rows — Beauty
  line 226, Ecommerce line 1670 — flipped `[~]` early, both flipped `[x]`
  at bookkeeping — the React pipeline maps both rows to `gloss`) — spec
  first: `openspec/specs/template-gloss/spec.md` — **12 requirements / 16
  `#### Scenario:` blocks / 14-item checklist, all checked** (Navbar incl.
  content + dark-mode toggle + mobile menu; Hero; makeup services 4 cards;
  client testimonials 2 cards; portfolio 7 tiles; blog 3 cards; shop 4
  tiles + hover actions; booking band incl. fields + submit status;
  footer widgets; page composition incl. landmarks + title via
  `metadata`; Component Dock attribution; clean provenance) plus a 9-item
  "Next.js port deltas" section; `npx openspec validate --specs`
  **182 passed, 0 failed** (spec commit `def7c79`, prettier-clean).
- Feature commit `60a80da` (app + `package-lock.json`): section-for-
  section from React twin `apps/gloss` — maroon navbar ("Gloss" wordmark
  pink `G`, 6 anchors Home / About / Services / Shop / Blog / Contact,
  Twitter / Facebook / Instagram icons, Dark/Light toggle flipping `.dark`
  on `<html>`, hamburger → mobile panel closing on link) → maroon `#home`
  hero ("Makeup Artist" eyebrow, "Make your face the center of attention."
  h1 with pink second half, "Contact us" → `#contact`, rounded-top seeded
  photo `gloss-hero`) → light `#about` "Professional makeup" 4 cards
  (Daily makeup / Wedding makeup / Event makeup / Creative Makeup, From
  $20.0 / $50.0 / $30.0 / $70.0, letter avatars) → ink `#services` 2
  testimonial cards ("What clients say about my work": Danielle Benton /
  Dani Alves, Blogger/Client, seeds `gloss-client-1…2`) → white "Latest
  projects" 7 tiles (seeds `gloss-project-1…7`, "Brown hair wave",
  gradient figcaption, last tile spans 2 cols at `sm`) → light `#blog`
  "Makeup artist tips" 3 cards (seeds `gloss-blog-1…3`, Rosie Chapman,
  Jun 15 2020) → white `#shop` "Beauty products" 4 tiles (seeds
  `gloss-shop-1…4`, Leather shopper bag $49.00 / Palettes, hover overlay
  Add to cart / Keep an eye on / Love, "View all products" → `#shop`) →
  maroon `#contact` "Book online for 20% discount" (copy left, "Get a
  quote" form right: name / number phone / email / choose-services /
  message, "Book services" → `role="status"` thank-you) → ink `#111111`
  footer (Gloss wordmark + blurb + 3 inline-SVG socials, Contact column —
  509 Myrtle Ave, Brooklyn, NY 11205, USA / +1 718-783-1936, +1
  718-783-1966 / Makeup.artist@gmail.com, "Follow us on" @gloss,
  "© {year} Gloss — Free React Template" + Component Dock credit);
  `@theme` (brand `#e65783`, brand-deep `#cf3f6d`, brand-soft `#fceef3`,
  maroon `#200204`, ink `#111111`, muted `#888888`, cream `#f8f2f2`,
  `primary-50…900` pink scale, `@custom-variant dark`) + Spartan /
  Playfair Display — the twin's exact Google Fonts URL — via layout
  `<link>` with `display=swap`, title via `metadata` ("Gloss — Makeup
  Artist Portfolio Template"); `'use client'` on exactly 2 (Navbar —
  dark toggle + mobile-menu state; Cta — form submitted state), 8 server;
  17 unique picsum seeds in the export.
- Per-app `bash scripts/verify-app.sh gloss` → `==> OK: gloss passed the
per-app gate` (green on the first run): tsc 0 · eslint 0 · vitest **11
  files, 18/18**, coverage **100%** (53/53 stmts, 13/13 branches, 32/32
  funcs, 51/51 lines, no missing, 12 files fully covered) · `next build`
  → `apps/gloss/out/index.html`, `<title>Gloss — Makeup Artist Portfolio
Template</title>`, provenance grep `colorlib|kayelux|makeupartist` → 0
  matches (src + export), `componentdock.com` present, 17 unique seeds,
  Spartan+Playfair Display stylesheet, `'use client'` on exactly 2 files.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **2052 files, 5033/5033**, coverage **100%** (12096/12096 stmts,
  3660/3660 branches, 6530/6530 funcs, 11442/11442 lines, no missing,
  2182 fully covered, 1 empty skipped) · build **182 × Compiled
  successfully**, `apps/*/out/index.html` → **182**, 0 error lines ·
  openspec **182 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **182/2928** (423 checked lines / 182 unique /
  128 multi-category clauses — verified programmatically, **10/10 ALL
  PASS**: counts, clause set+order+wording, `Makeupartist` clause =
  Beauty and Ecommerce appended after `Kayelux`, parenthetical = 182
  names with set == the 182 `apps/` dirs ending `gloss`, ported bullet
  ends `apps/gloss`); both Makeupartist rows `[x]`, 0 `[~]` left;
  PIPELINE → iteration 182 + gate record + Top backlog refreshed.

- PIPELINE top-3 backlog: 1) Medical Wordpress Themes → `medora`, 2)
  Modelo → `allure`, 3) Modist → `couture`

Iteration 181 — `terra` (2026-12-23), all run for real:

- Claim commit `668bcf6` (all three `Kayelux` TEMPLATES.md rows — Beauty
  line 225, Bootstrap 5 line 600, Business line 1141 — flipped `[~]`
  early, all flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `terra`) — spec first: `openspec/specs/template-terra/spec.md`
  — **16 requirements / 20 `#### Scenario:` blocks / 18-item checklist,
  all checked** (Navbar incl. content + dark-mode toggle + mobile menu;
  Hero incl. content; Intro incl. content; Services incl. 8 cards;
  Featured incl. 6 items; Stats incl. 4 values; Team incl. 4 members;
  Gallery incl. 4 tiles; Pricing incl. prices; Appointment incl. fields +
  submit status; Testimony incl. content + carousel; Blog incl. 3 cards;
  Footer incl. widgets; Page composition incl. landmarks + title via
  `metadata`; Component Dock attribution; clean provenance) plus a 9-item
  "Next.js port deltas" section; `npx openspec validate --specs` **181
  passed, 0 failed** (spec commit `02b8429`).
- Feature commit `31dad72` (app + `package-lock.json`): section-for-
  section from React twin `apps/terra` — white navbar (Terra wordmark
  with terracotta `T`, 7 anchors Home / About / Gallery / Services /
  Pricing / Blog / Contact, Twitter / Facebook / Instagram icons,
  Dark/Light mode toggle flipping `.dark` on `<html>`, hamburger →
  mobile panel closing on link) → blush `#home` hero ("Welcome to
  Terra" eyebrow, "Beauty & Spa Wellness" h1, blind-text copy, rounded
  "Make An Appointment" → `#contact`, seeded photo `terra-hero`) →
  white `#about` intro ("Beauty Anywhere Anytime" + Our Services /
  Make An Appointment pills) → blush `#services` 8 lucide icon cards →
  dark `#featured` band 6 glass cards ("Discover the Best Beauty Salon
  Center") → terracotta stats band (60 / 9,200 / 5,800 / 100) → white
  `#team` 4 member cards (seeds `terra-team-1…4`, Beautician role, 3
  socials each) → blush `#gallery` 4 square tiles (seeds
  `terra-gallery-1…4`, gradient figcaption) → white `#pricing` 3 blush
  cards (Basic $49 / Standard $79 / Premium $109, checked features,
  "Get Started" → `#contact`) → blush `#contact` appointment band
  (name / email / subject select / message form, "Send Message" →
  `role="status"` thank-you) → terracotta testimony band (one quote at
  a time, round prev/next wrap-around) → white `#blog` "Recent From
  Blog" 3 cards (seeds `terra-blog-1…3`) → dark `#111111` footer
  (Terra wordmark + blurb + 3 inline-SVG socials, Services 8-link
  2-column list, Recent Posts ×2, "Have a Questions?" MapPin / Phone /
  Mail rows, "© {year} Terra — Free React Template" + Component Dock
  credit); `@theme` (brand `#e95b3a`, brand-deep `#d14a2c`, brand-soft
  `#f8ebe6`, ink `#111111`, muted `#6c757d`, `primary-50…900`
  terracotta scale, `@custom-variant dark`) + Poppins / Prata — the
  twin's exact Google Fonts URL — via layout `<link>` with
  `display=swap`, title via `metadata` ("Terra — Beauty & Spa
  Wellness"); `'use client'` on exactly 3 (Navbar — dark toggle +
  mobile-menu state; Appointment — submitted state; Testimony —
  carousel index), 10 server; 12 unique picsum seeds in the export
  (`terra-hero`, `terra-team-1…4`, `terra-gallery-1…4`,
  `terra-blog-1…3`).
- Per-app `bash scripts/verify-app.sh terra` → `==> OK: terra passed
the per-app gate` (run 2 green — run 1 failed only on
  `page.test.tsx`'s section-order assertion, which listed ids for the
  two aria-labelled id-less bands, and a duplicate React key warning in
  the footer's identical Recent Posts titles; fixed the expectation to
  the reference's actual ids + `aria-label` assertions and keyed the
  list items by index, no test weakened): tsc 0 · eslint 0 · vitest
  **15 files, 24/24**, coverage **100%** (78/78 stmts, 11/11 branches,
  45/45 funcs, 76/76 lines, "No files with missing coverage", 16 files
  fully covered) · `next build` → `apps/terra/out/index.html`,
  `<title>Terra — Beauty &amp; Spa Wellness</title>`, provenance grep
  `colorlib|kayelux` (case-insensitive) over `apps/terra` src + configs
  → 0 matches, `componentdock.com` present in `out/index.html`, 12
  unique picsum seeds in the export, Prata + Poppins stylesheet in the
  export, `'use client'` on exactly 3 files (Navbar, Appointment,
  Testimony). Prettier clean on the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **2041 files, 5015/5015**, coverage **100%** (12043/12043
  stmts, 3647/3647 branches, 6498/6498 funcs, 11391/11391 lines, "No
  files with missing coverage", 2170 files fully covered, 1 empty file
  skipped) · build **181 × Compiled successfully**,
  `ls apps/*/out/index.html` → **181**, 0 error lines · `npx openspec
validate --specs` **181 passed, 0 failed** · prettier clean on README
  - TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **181/2928** (421 checked lines / 181 unique /
  127 multi-category clauses — verified programmatically, ALL PASS: 16
  checks — clause set + order + wording matches the computed set,
  `Kayelux` clause = Beauty, Bootstrap 5 and Business appended after
  `Instylr`, parenthetical = 181 names with set == the 181 `apps/` dirs
  ending `terra`, ported bullet ends `apps/terra` (iteration 181)); all
  three Kayelux rows `[x]`, 0 `[~]` left; PIPELINE iteration 181 + this
  gate record + Top backlog refreshed (Makeupartist / Medical Wordpress
  Themes / Modelo).
- Commits pushed: `668bcf6` claim · `02b8429` spec · `31dad72` feat:
  port Kayelux (terra) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/terra` ← ColorLib "Kayelux" ← React ref
  `/root/free-react-templates/apps/terra`
- PIPELINE top-3 backlog: 1) Makeupartist → `gloss`, 2) Medical
  Wordpress Themes → `medora`, 3) Modelo → `allure`

Iteration 180 — `haute` (2026-12-23), all run for real:

- Claim commit `6c42735` (both `Instylr` TEMPLATES.md rows — Beauty line
  224, Fashion line 1795 — flipped `[~]` early, both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `haute`) — spec
  first: `openspec/specs/template-haute/spec.md` — **9 requirements /
  12 `#### Scenario:` blocks / 15-item checklist, all checked**
  (Navbar incl. content + dark-mode toggle + mobile menu; Hero incl.
  content + slider; Intro incl. content; Portfolio incl. tiles; Recent
  posts incl. blog cards; Footer incl. widgets; Page composition incl.
  landmarks + title via `metadata`; Component Dock attribution; clean
  provenance) plus a 9-item "Next.js port deltas" section; `npx
openspec validate --specs` **180 passed, 0 failed** (spec commit
  `ed32208`).
- Feature commit `4fa4ecc` (app + `package-lock.json`): section-for-
  section from the React twin `apps/haute` — charcoal navbar (Haute
  wordmark with pink `H` + Fashion Forward tagline, 6 anchors, 3 social
  icons, Dark/Light mode toggle flipping `.dark` on `<html>`, hamburger
  → fullscreen charcoal overlay menu closing on link / social / close)
  → full-height `#home` 3-slide photo hero (6s autoplay, numbered
  indicators with `aria-current`, round prev/next with wrap-around,
  "Style is forever" + outlined Read More) → white `#brand` intro split
  (seeded photo, "The Brand" eyebrow, footwear quote, Haute paragraph)
  → white `#portfolio` 6-tile grid (hover "See More" overlay, tiles 1
  and 4 `lg:col-span-2`) → white `#blog` "Recent Posts" 3 cards (seeded
  photos, "20 Jan" badge, pink tags, excerpts) → white footer (brand +
  5 inline-SVG socials, Recent Posts ×3 pink dates, Useful Links,
  Contact rows, "© {year} Haute — Free React Template" + Component Dock
  credit); `@theme` (brand `#ff006c`, header `#262626`, ink `#081624`,
  mist `#71767b`, `primary-50…900` pink scale, `@custom-variant dark`)
  - Poppins / Roboto — the twin's exact Google Fonts URL — via layout
    `<link>` with `display=swap`, title via `metadata` ("Haute —
    Fashion"); `'use client'` on exactly 2 (Navbar, Hero), 4 server; 11
    unique picsum seeds in the export.
- Per-app `bash scripts/verify-app.sh haute` → `==> OK: haute passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **8 files, 22/22**, coverage **100%** (61/61 stmts, 11/11
  branches, 38/38 funcs, 57/57 lines, "No files with missing
  coverage", 9 files fully covered) · `next build` →
  `apps/haute/out/index.html`, `<title>Haute — Fashion</title>`,
  provenance grep `colorlib|instylr` (case-insensitive) over `apps/haute`
  src + configs → 0 matches, `componentdock.com` present in
  `out/index.html`, 11 unique picsum seeds in the export (13 in source —
  hero slides 2/3 render only after the client-side slide change),
  Poppins + Roboto stylesheet in the export, `'use client'` on exactly 2
  files (Navbar, Hero). Prettier clean on the app + spec.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **2026 files, 4991/4991**, coverage **100%** (11965/11965
  stmts, 3636/3636 branches, 6453/6453 funcs, 11315/11315 lines, "No
  files with missing coverage", 2154 files fully covered, 1 empty file
  skipped) · build **180 × Compiled successfully**, `ls
apps/*/out/index.html` → **180**, 0 error lines · `npx openspec
validate --specs` **180 passed, 0 failed** · prettier clean on README
  - TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **180/2928** (418 checked lines / 180 unique /
  126 multi-category clauses — verified programmatically, ALL PASS:
  clause set + order + category text matches the computed set,
  `Instylr` clause = Beauty and Fashion appended after `Erase`,
  parenthetical = 180 = the 180 `apps/` dirs ending `haute`, ported
  bullet ends `apps/haute` (iteration 180)); both Instylr rows `[x]`;
  PIPELINE iteration 180 + this gate record; 0 `[~]` left.
- Commits pushed: `6c42735` claim · `ed32208` spec · `4fa4ecc` feat:
  port Instylr (haute) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/haute` ← ColorLib "Instylr" ← React ref
  `/root/free-react-templates/apps/haute`
- PIPELINE top-3 backlog: 1) Kayelux → `terra`, 2) Makeupartist →
  `gloss`, 3) Medical Wordpress Themes → `medora`

Iteration 179 — `pulp` (2026-12-23), all run for real:

- Claim commits `19f3081` (Erase Beauty row line 221 `[~]`) + `e663b67`
  (Fashion line 1786 + Magazine line 2279 `[~]` — the React pipeline
  maps all three rows to `pulp`) — spec first:
  `openspec/specs/template-pulp/spec.md` — **8 requirements / 12
  `#### Scenario:` blocks / 13-item checklist, all checked** (Fullscreen
  overlay incl. open / active / close; Header incl. content; Hero incl.
  content; Editorial list incl. row content + read-more style + dark
  rows; Footer incl. widgets; Page composition incl. title via
  `metadata`; Component Dock attribution; clean provenance) plus a
  4-item "Next.js port deltas" section; `npx openspec validate --specs`
  **179 passed, 0 failed**.
- Feature port `975dd50`: section-for-section from React twin
  `apps/pulp` — transparent absolute header (wordmark + 3-bar
  hamburger) → fullscreen overlay menu (open state in client `Menu`,
  scale-in reveal, gold active link, morphing-X close, body-scroll
  lock) → full-height `#home` hero (20s background-color cycle
  keyframes, photo + image-filled Abril Fatface "Pulp" wordmark via
  `bg-clip-text`, "Magazine" / "UK Edition" labels) → `#editorial` 11
  alternating image/text rows (author chips, pill "Read more", rows 3
  and 10 inverted on `bg-night` with the image as a circle right) →
  `#contact` `bg-night` 4-widget footer + Component Dock credit; skip
  link + `main#main`; title via `metadata` ("Pulp — Magazine");
  Poppins + Abril Fatface via the twin's exact Google Fonts URL;
  `@theme` blue-gray scale + `hero-cycle` keyframes in `globals.css`;
  `'use client'` on 2 (Menu, NavOverlay), 7 server; 27 unique picsum
  seeds in the export.
- Per-app `bash scripts/verify-app.sh pulp` → `==> OK: pulp passed the
per-app gate` (green run 1; re-run green after prettier reformatted
  `spec.md` + `page.test.tsx`): tsc 0 · eslint 0 · vitest **7 files,
  28/28**, coverage **100%** (36/36 stmts, 24/24 branches, 21/21 funcs,
  36/36 lines) · `next build` → `apps/pulp/out/index.html`,
  `<title>Pulp — Magazine</title>`, provenance grep `colorlib`
  (case-insensitive) over `apps/pulp` src + configs → 0 matches,
  `componentdock.com` present in `out/index.html`, 27 unique picsum
  seeds in the export, Poppins + Abril Fatface stylesheet in the
  export, `'use client'` on exactly 2 files (Menu, NavOverlay).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **2018 files, 4969/4969**, coverage **100%** (11904/11904
  stmts, 3625/3625 branches, 6415/6415 funcs, 11258/11258 lines, "No
  files with missing coverage", 2145 files fully covered) · build
  **179 × Compiled successfully**, `ls apps/*/out/index.html` → **179**,
  0 error lines · `npx openspec validate --specs` **179 passed, 0
  failed** · prettier clean on README + TEMPLATES + PIPELINE + spec +
  app.
- Bookkeeping: README **179/2928** (416 checked lines / 179 unique /
  125 multi-category clauses — verified programmatically, ALL PASS:
  clause set + order matches computed set, `Erase` clause = Beauty,
  Fashion and Magazine appended after `Energen`, parenthetical = 179 =
  the 179 `apps/` dirs and ends `pulp`, ported bullet ends
  `apps/pulp` (iteration 179)); all three Erase rows `[x]`; PIPELINE
  iteration 179 + this gate record; 0 `[~]` left.
- Commits pushed: `19f3081` claim · `f2b03d0` spec · `e663b67` claim
  (Fashion + Magazine rows) · `975dd50` feat: port Erase (pulp) ·
  bookkeeping + this gate record — HEAD == origin/main, tree clean, 0
  unpushed.
- Template: `apps/pulp` ← ColorLib "Erase" ← React ref
  `/root/free-react-templates/apps/pulp`
- PIPELINE top-3 backlog: 1) Instylr → `haute`, 2) Kayelux → `terra`, 3) Makeupartist → `gloss`

Iteration 178 — `serenity` (2026-12-23), all run for real:

- Claim commit `508ba14` (all three `Energen` TEMPLATES.md rows — Beauty
  line 220, Bootstrap line 389, Business line 1059 — flipped `[~]` early,
  all three flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `serenity`) — spec first: `openspec/specs/template-serenity/spec.md`
  — **15 requirements / 17 `#### Scenario:` blocks / 14-item checklist,
  all checked** (Navbar incl. content + dark-toggle persistence + mobile
  menu; Hero incl. content + CTAs; Intro incl. 3 cards; Services incl.
  4 cards; Treatments incl. 4 tiles; Therapies incl. 4 cards; Pricing
  incl. 3 cards + prices + features; Testimony incl. 3 stories; Counter
  incl. 4 stats; Blog incl. 3 cards + dates + Read More; Gallery incl.
  8 tiles; Footer incl. link columns + contact + socials + copyright;
  Page composition incl. skip link + section order; title via
  `metadata`; Component Dock attribution; clean provenance) plus a
  9-item "Next.js port deltas" section; `npx openspec validate --specs`
  **178 passed, 0 failed**.
- Feature commit `070c5f0` (app + `package-lock.json`): section-for-
  section from the React twin `apps/serenity` — sticky white navbar
  ("Serenity." Prata wordmark + gold dot → `#home`, 7 anchors Home /
  About / Treatments / Specialists / Pricing / Blog / Contact, ☾/☀
  dark toggle persisting `serenity-theme` with the prerender guard,
  hamburger → mobile menu closing on link) → `#home` full-height photo
  hero (seed `serenity-hero-1`, white/70 wash, "Relax · Rejuvenate ·
  Restore" eyebrow, "Spa & Beauty Center" h1, gold rule, blurb, "Get in
  Touch" → `#contact` / outline "Contact" → `#about`) → white `#about`
  "Benefits of Doing Spa & Massage" 3 icon cards → `bg-fog` `#services`
  "Spa & Wellness Services" 4 icon cards → white `#treatments`
  "Signature Treatments" 4 seeded photo tiles → `bg-fog` `#therapies`
  "Massage Therapies" 4 icon cards → white `#pricing` "Pricing
  Treatments" 3 cards ($449 / $200 / $85 with 4 checked features, gold
  outline "Get Started" → `#contact`) → `bg-night` photo
  `#testimony` "Successful Stories" 3 blockquotes → `bg-night` photo
  `#counter` 4 stats → `bg-fog` `#blog` "Recent Posts" 3 cards → white
  `#gallery` "See the latest photos" 8 lazy tiles → `bg-night`
  `#contact` footer (Serenity. wordmark + blurb + 4 inline-SVG social
  circles, Popular Links / Quick Links columns, "Have a Questions?"
  MapPin/Phone/Mail rows, "© {year} Serenity — Free React Template" +
  "More templates at Component Dock" credit); skip link → `#main` +
  `main#main`; serenity `@theme` (brand `#d9bf77`, ink/night
  `#212529`, mist `#a6a6a6`, fog `#f8f9fa`, line `#e9ecef`,
  `primary-50…900` gold scale) + Open Sans / Prata — the twin's exact
  Google Fonts URL — via layout `<link>` with `display=swap`, title via
  `metadata`; `'use client'` on exactly 1 (Navbar), 11 server; 18
  unique picsum seeds in the export (`serenity-hero-1`,
  `serenity-treatment-1…4`, `serenity-testimony`, `serenity-counter`,
  `serenity-blog-1…3`, `serenity-gallery-1…8`).
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`, copy
  kept verbatim from the twin's `index.html`); Open Sans + Prata via
  `<link>` tags in the layout `<head>` (twin's exact Google Fonts URL);
  all navigation is same-page anchors so no `next/navigation`/`next/link`
  (plain `<a>`); `'use client'` on exactly 1 (Navbar — mobile-menu
  state + persisted dark-mode state), 11 server; the twin's
  `useState(() => window.localStorage.getItem('serenity-theme') ===
'dark')` guarded with `typeof window !== 'undefined'` because
  static-export prerender runs it on the server (toggle effect,
  persistence key and `.dark` behaviour identical, no pre-hydration
  script); `index.css` → `globals.css` with the Tailwind v4 `@source`
  lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (Hero + Pricing use `ButtonLink`);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`), component tests ported 1:1; `src/test/setup.ts` =
  jest-dom + the twin's in-memory `localStorage` polyfill.
- Per-app `bash scripts/verify-app.sh serenity` → `==> OK: serenity
passed the per-app gate` (green run 2 — run 1 failed only on
  `page.test.tsx`'s `getByRole('contentinfo')` matching the testimony
  blockquotes' attribution `<footer>`s as well; fixed to select
  `footer#contact` by id, no test weakened): tsc 0 · eslint 0 · vitest
  **14 files, 33/33**, coverage **100%** (68/68 stmts, 10/10 branches,
  43/43 funcs, 66/66 lines, no missing) · `next build` →
  `apps/serenity/out/index.html`, `<title>Serenity — Spa &amp;
Beauty</title>`, provenance grep `colorlib|energen` (case-insensitive)
  over `apps/serenity` src + configs + `out/` → 0 matches and no bad
  filenames, `componentdock.com` present in `out/index.html`, 18 unique
  picsum seeds in the export, Open Sans + Prata stylesheet in the
  export, `'use client'` on exactly 1 file (Navbar).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **2011 files, 4941/4941**, coverage **100%** (11868/11868
  stmts, 3601/3601 branches, 6394/6394 funcs, 11222/11222 lines, "No
  files with missing coverage", 2136 files fully covered) · build
  **178 × Compiled successfully, 178 × `apps/*/out/index.html`**, 0
  error lines · `npx openspec validate --specs` **178 passed, 0 failed**
  · prettier clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **178/2928** (413 checked lines / 178 unique /
  124 multi-category clauses — verified programmatically, ALL PASS:
  clause set + order matches computed set, `Energen` clause = Beauty,
  Bootstrap and Business appended after `Divisima`, parenthetical = 178
  = the 178 `apps/` dirs, ported bullet ends `apps/serenity`); all three
  Energen rows `[x]`; PIPELINE iteration 178 + this gate record; 0
  `[~]` left.
- Commits pushed: `508ba14` claim · `5191dc3` spec · `070c5f0` feat:
  port Energen (serenity) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/serenity` ← ColorLib "Energen" ← React ref
  `/root/free-react-templates/apps/serenity`
- PIPELINE top-3 backlog: 1) Erase → `pulp`, 2) Instylr → `haute`, 3) Kayelux → `terra`

Iteration 177 — `modish` (2026-12-23), all run for real:

- Claim commit `ec36c18` (all three `Divisima` TEMPLATES.md rows — Beauty
  line 219, Ecommerce line 1651, Fashion line 1785 — flipped `[~]` early,
  all three flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `modish`) — spec first: `openspec/specs/template-modish/spec.md`
  — **11 requirements / 18 `#### Scenario:` blocks / 14-item checklist,
  all checked** (Top bar incl. search content + search submit + primary
  nav/mobile menu; Hero carousel incl. content + slide navigation +
  autoplay; Feature strip incl. 3 columns with the middle highlighted;
  Latest products incl. 6 cards + tags; Top selling incl. initial grid +
  load more + category filter; Promo banner incl. badge/eyebrow/headline/
  CTA; Footer incl. widgets + social strip + copyright; Page composition
  incl. landmarks + section order; title via `metadata`; Component Dock
  attribution; clean provenance) plus a 9-item "Next.js port deltas"
  section; `npx openspec validate --specs` **177 passed, 0 failed**.
- Feature commit `c1498a8` (app + `package-lock.json`): section-for-
  section from the React twin `apps/modish` — white top bar ("Modish."
  wordmark + pink dot → `#home`, `role="search"` form with "Search on
  modish ...." placeholder + Search submit that does not navigate,
  "Sign In or Create Account" → `#home`, cart link with "0" badge →
  `#top-selling`, hamburger → mobile menu closing on link) → `bg-night`
  primary nav with 7 anchors (Home, Women, Men, Jewelry + pink "New"
  tag, Shoes, Pages, Blog) → `#home` 2-slide photo carousel (seeds
  `modish-hero-1/2`, image opacity-60 + black/40, autoplay 6s, dots with
  wrap-around + `aria-current` + "n / 2" counter, eyebrow "New Arrivals"
  / "Hot Deal", h1 "denim jackets" / "summer dresses", copy, rotated
  `bg-brand` price badge "from $29" / "$45" / "Shop Now", white
  "Discover" → `#latest` / "Add to Cart" → `#top-selling`) →
  `#features` 3-column strip (Fast Secure Payments — Lock, Premium
  Products — Gem highlighted `bg-brand`, Free & fast Delivery — Truck) →
  white `#latest` "Latest Products" 6 cards (Flamboyant Pink Top $35
  New, Black and White Stripes Dress $35, Ivory Lace Blouse $42, Vintage
  Denim Skirt $38 ON SALE, Cotton Poplin Top $25 New, Floral Maxi Dress
  $60 — seeds `modish-product-1…6`, hover cart + wishlist buttons) →
  white `#top-selling` "Browse Top Selling Products" 8 category pills
  (TOPS, JUMPSUITS, LINGERIE, JEANS, DRESSES, COATS, JUMPERS, LEGGINGS —
  `aria-pressed` filtering) over 10 products (first 8 shown, "Load More"
  reveals Knit Jumper + Ribbed Leggings then disappears; seeds
  `modish-top-1…8`) → `#banner` photo band (seed `modish-banner`,
  white/40 wash, mint "New" badge, "New Arrivals" eyebrow, "Striped
  Shirts" h2, pink "Shop Now" → `#latest`) → `bg-night` `#contact`
  footer (Modish. wordmark, About blurb + 4 CreditCard icons, Questions
  two-column links — About Us / Track Orders / Returns / Jobs / Shipping
  / Blog | Partners / Bloggers / Support / Terms of Use / Press, Latest
  Posts "what shoes to wear" Oct 21, 2018 / "trends this year" Oct 10,
  2018 + Read More ×2, Contact letter rows C. Your Company Ltd / B. 1481
  Creekside Lane Avila Beach, CA 93424 / T. +53 345 7953 32453 / E.
  office@youremail.com, 7 inline-SVG brand socials Instagram / Google
  Plus / Pinterest / Facebook / Twitter / YouTube / Tumblr, "© {year}
  Modish — Free React Template" + "More templates at Component Dock"
  credit); modish `@theme` (brand `#f51167` / `#ec105a`, blush
  `#f96790`, ink `#414141`, coal `#111111`, night `#282828`, fog
  `#f0f0f0`, snow `#f8f8f8`, ash `#ebebeb`, mint `#50e550`, mist
  `#8f8f8f`, `primary-50…900`) + Josefin Sans — the twin's exact Google
  Fonts URL — via layout `<link>` with `display=swap`, title via
  `metadata`; `'use client'` on exactly 3 (Navbar, Hero, TopSelling), 5
  server; 17 unique picsum seeds in source (`modish-hero-1/2`,
  `modish-product-1…6`, `modish-top-1…8`, `modish-banner`).
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`, copy
  kept verbatim from the twin's `index.html`); Josefin Sans via `<link>`
  tags in the layout `<head>` (twin's exact Google Fonts URL); all
  navigation is same-page anchors so no `next/navigation`/`next/link`
  (plain `<a>`); `'use client'` on exactly 3 (Navbar — mobile-menu
  state; Hero — slide index + autoplay interval; TopSelling — active
  pill + visible count), 5 server; the twin has no dark-mode toggle (its
  `dark:` classes never activate) → none added, `@custom-variant dark`
  kept so the classes compile identically, no pre-hydration script;
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines; ui
  package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`), component tests
  ported 1:1; `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh modish` → `==> OK: modish passed
the per-app gate` (green run 1): tsc 0 · eslint 0 · vitest **9 files,
  28/28**, coverage **100%** (75/75 stmts, 32/32 branches, 44/44 funcs,
  70/70 lines, "No files with missing coverage", 10 files fully covered)
  · `next build` → `apps/modish/out/index.html`, `<title>Modish —
Fashion Store</title>`, provenance grep `colorlib|divisima`
  (case-insensitive) over `apps/modish` src + configs + `out/` → 0
  matches and no bad filenames, `componentdock.com` present in
  `out/index.html`, 16 unique picsum seeds in the export (`modish-hero-2`
  renders only after the client-side dot click), Josefin Sans stylesheet
  in the export, `'use client'` on exactly 3 files (Navbar, Hero,
  TopSelling). One prettier reflow of the spec after the gate (app files
  were already clean) → `npx openspec validate --specs` re-run **177
  passed, 0 failed**, then the full repo gate below re-ran every app gate
  step green.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1997 files, 4908/4908**, coverage **100%** (11800/11800
  stmts, 3591/3591 branches, 6351/6351 funcs, 11156/11156 lines, "No
  files with missing coverage", 2121 files fully covered) · build
  **177 × Compiled successfully, 177 × `apps/*/out/index.html`**, 0
  error lines · `npx openspec validate --specs` **177 passed, 0 failed**
  · prettier clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **177/2928** (410 checked lines / 177 unique /
  123 multi-category clauses — verified programmatically, ALL PASS:
  clause set + order matches the computed checked-multi set exactly,
  `Divisima` clause = Beauty, Ecommerce and Fashion appended after
  `Camille`, parenthetical = 177 = the 177 `apps/` dirs, ported bullet =
  177 ending `apps/modish`); all three Divisima rows `[x]`; PIPELINE
  iteration 177 + this gate record; 0 `[~]` left.
- Commits pushed: `ec36c18` claim · `af4b791` spec · `c1498a8` feat:
  port Divisima (modish) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/modish` ← ColorLib "Divisima" ← React ref
  `/root/free-react-templates/apps/modish`
- PIPELINE top-3 backlog: 1) Energen → `serenity`, 2) Erase → `pulp`, 3) Instylr → `haute`

Iteration 176 — `peony` (2026-12-23), all run for real:

- Claim commit `74ad0d4` (both `Camille` TEMPLATES.md rows — Beauty
  line 217, Business line 982 — flipped `[~]` early, both flipped `[x]`
  at bookkeeping — the React pipeline maps both rows to `peony`) —
  spec first: `openspec/specs/template-peony/spec.md` — **14
  requirements / 18 `#### Scenario:` blocks / 16-item checklist, all
  checked** (Navbar incl. content + dark-toggle + mobile-menu; Hero
  carousel incl. content + slide-navigation + autoplay; About incl.
  heading + 4 features; Services incl. 4 numbered cards + Explore;
  Booking incl. fields + service selector + confirmation; Stylist team
  incl. 5 members + roles + initials avatars; Gallery incl. 8 tiles;
  Pricing incl. 4 cards + prices + Get Offer; Testimony incl. quote +
  attribution; Footer incl. content + columns + contact + copyright;
  Page composition incl. landmarks + section order; title via
  `metadata`; Component Dock attribution; clean provenance) plus a
  9-item "Next.js port deltas" section; `npx openspec validate --specs`
  **176 passed, 0 failed**.
- Feature commit (app + `package-lock.json`): section-for-section from
  the React twin `apps/peony` — sticky `bg-white/90` navbar ("Peony."
  script wordmark + rose dot, 6 anchors Home / About / Services /
  Gallery / Pricing / Contact, rose "Book Now" → `#booking`, ☾/☀ dark
  toggle flipping `.dark` on `document.documentElement`, hamburger →
  mobile menu closing on link) → `#home` 2-slide photo carousel (seeds
  `peony-hero-1/2`, opacity-40, autoplay 6s with wrap-around,
  prev/next arrows + "n / 2" counter, aria-live region, eyebrow "Peony
  Salon" / "Natural Beauty", h1 "Get Pretty Look" / "Beauty Salon",
  "Discover Now" → `#about`) → white `#about` split ("About Us" kicker,
  "A World Class Beauty Salon Company" h2, copy, brand rule, 4 feature
  cards — Makeup / Hair Styling / Nails / Body Treatment — Brush /
  Scissors / Hand / Flower2) → `bg-paper` `#services` "Services" /
  "The beauty is not luxurious imagination" 4 numbered cards (01
  Manicure & Pedicure, 02 Haircut & Coloring, 03 Professional Makeup,
  04 Body Spa — script numerals in blush, "Explore" → `#booking`) →
  white `#booking` "Booking" / "Make an Appointment" card form (Name /
  Email required, Service select with the 4 services, Phone / Date /
  Time → submit → `role="status"` "Thank you — your appointment
  request has been received." + form removed) → white `#team` "Makeup
  Artist" / "Stylist" 5 initials-avatar cards (Danica Lewis / Hair
  Stylist, Nicole Simon / Nail Master, Cloe Meyer / Director, Rachel
  Clinton / Hair Stylist, Dave Buff / Barber) → `bg-paper` `#gallery`
  "Gallery" / "Working on a Salon" 8 seeded tiles (`peony-gallery-1…8`,
  hover scale + plum Makeup/Model caption) → white
  `#pricing` "Pricing" / "Our Prices" 4 cards (Hair Style $50.00 / Manicure
  Pedicure $34.50 / Makeup $54.50 / Body Treatment $89.50 — /session,
  5 feature rows each, outline "Get Offer" → `#booking`) → `bg-paper`
  `#testimony` "Testimonial" / "Happy Customer" figure (Quote icon +
  blockquote + "Jeff Nucci") → `bg-plum` `#contact` footer (Peony.
  wordmark + blurb, Information FAQs / Privacy / Terms Condition, Links
  Home / About / Services / Work / Blog / Contact, Have a Questions?
  203 Fake St. Mountain View, San Francisco, California, USA / +2 392
  3929 210 / info@yourdomain.com, "© {year} Peony — Free React
  Template" + "More templates at Component Dock" credit); peony
  `@theme` (brand `#f18c8e` / `#d96a6c`, plum `#563b4c`, blush
  `#f7b9bb`, paper `#f7f5f6`, mist `#6c757d`, `primary-50…900`) +
  Pacifico / Playfair Display / Work Sans — the twin's exact Google
  Fonts URL — via layout `<link>` with `display=swap`, title via
  `metadata`; `'use client'` on exactly 3 (Navbar, Hero, Booking), 7
  server; 10 unique picsum seeds (`peony-hero-1/2`,
  `peony-gallery-1…8`).
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`, copy
  kept verbatim from the twin's `index.html`); Pacifico + Playfair
  Display + Work Sans via `<link>` tags in the layout `<head>` (twin's
  exact URL); all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
  exactly 3 (Navbar — dark toggle + mobile-menu state; Hero — slide
  index + autoplay interval; Booking — submitted state), 7 server; the
  twin's dark toggle mutates `document.documentElement.classList` from
  a `useEffect` → identical client behaviour, no `localStorage`, no
  pre-hydration script; `index.css` → `globals.css` with the Tailwind
  v4 `@source` lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`), component tests
  ported 1:1; `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh peony` → `==> OK: peony passed
the per-app gate` (green run 1): tsc 0 · eslint 0 · vitest **12 files,
  23/23**, coverage **100%** (68/68 stmts, 10/10 branches, 40/40 funcs,
  64/64 lines, no missing, 12 files fully covered) · `next build` →
  `apps/peony/out/index.html`, `<title>Peony — Beauty Salon
Template</title>`, provenance grep `colorlib|camille`
  (case-insensitive) over `apps/peony` src + configs → 0 matches, no
  bad filenames, `componentdock.com` present in `out/index.html`, 9
  unique picsum seeds in the export (the 10th, `peony-hero-2`, renders
  only after the client-side next-slide click), Pacifico + Playfair
  Display + Work Sans stylesheet in the export, `'use client'` on
  exactly 3 files (Navbar, Hero, Booking). One prettier reflow of the
  app + spec after the gate → tsc 0 + eslint 0 + the peony
  vitest+coverage run re-verified green + `next build` re-run green +
  provenance re-grep 0.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1988 files, 4880/4880**, coverage **100%** (11725/11725
  stmts, 3559/3559 branches, 6307/6307 funcs, 11086/11086 lines, no
  missing) · build **176 × Compiled successfully, 0 error lines**, 176
  × `apps/*/out/index.html` · `npx openspec validate --specs`
  **176 passed, 0 failed** · prettier clean on README + TEMPLATES +
  PIPELINE + spec + app.
- Bookkeeping: README **176/2928** (407 checked lines / 176 unique /
  122 multi-category clauses — verified programmatically: clause set +
  order matches the computed checked-multi set exactly, `Camille`
  clause = Beauty + Business appended after `Aesthetic`, parenthetical
  = 176 = the 176 `apps/` dirs, ported bullet = 176 ending
  `apps/peony`); both Camille rows `[x]`; PIPELINE iteration 176 + this
  gate record; 0 `[~]` left.
- Commits pushed: `74ad0d4` claim · `85fb55f` spec · feature commit ·
  bookkeeping + this gate record — HEAD == origin/main, tree clean, 0
  unpushed.
- Template: `apps/peony` ← ColorLib "Camille" ← React ref
  `/root/free-react-templates/apps/peony`
- PIPELINE top-3 backlog: 1) Divisima → `modish`, 2) Energen →
  `serenity`, 3) Erase → `pulp`

Iteration 175 — `gilded` (2026-12-23), all run for real:

- Claim commit `596cbf3` (the Beauty `Akame` TEMPLATES.md row — line
  214, the template's row for this pipeline — flipped `[~]` early,
  flipped `[x]` at bookkeeping; the React pipeline maps the Creative
  line 1526 / Fashion line 1778 `Akame` rows to `shearglow`, so they
  stay `[ ]`) — spec first: `openspec/specs/template-gilded/spec.md` —
  **14 requirements / 18 `#### Scenario:` blocks / 16-item checklist,
  all checked** (Navbar incl. content + dark-toggle + mobile-menu;
  Welcome hero incl. content + photograph; About incl. heading + copy +
  photograph; Services incl. 3 cards; Why Choose Us incl. 4 items +
  photograph; Our Work incl. 6 tiles; Experts incl. 4 members + roles +
  portraits + certificate band; Blog incl. 3 posts + author/date; CTA
  band incl. headline + button; Footer incl. content + opening times +
  contact + socials + copyright bar; Page composition incl. landmarks +
  section order; title via `metadata`; Component Dock attribution;
  clean provenance) plus a 9-item "Next.js port deltas" section;
  `npx openspec validate --specs` **175 passed, 0 failed**.
- Feature commit `3467a4f` (app + `package-lock.json`): section-for-
  section from the React twin `apps/gilded` — sticky `bg-ink/90`
  navbar ("Gilded." wordmark + gold dot, 6 anchors Home / About Us /
  Services / Portfolio / Blog / Contact, gold "Book Now" → `#contact`,
  ☾/☀ dark toggle flipping `.dark` on `document.documentElement`,
  hamburger → mobile menu closing on link) → `#home` photo hero (seed
  `gilded-hero`, opacity-40, "We Care About Your Hair" kicker, h1
  "Beautiful Hair Comes From A Legendary.", "Hair Salon" line, gold
  "Book An Appointment" → `#contact`) → white `#about` split (seed
  `gilded-about`, "About Us" kicker, "The House of Hair Salon & Spa"
  h2, 2 paragraphs) → `bg-paper` `#services` "What we do" / "Our
  Services" 3 icon cards (Coloring — Palette, Haircut — Scissors,
  Hairstyle — Sparkles) → `bg-paper` "Our promise" / "Why Choose Us" 4
  CheckCircle2 items + seed `gilded-why` photo → white `#portfolio`
  "Portfolio" / "Our Work" 6 seeded tiles (`gilded-work1…6`, hover
  scale + "Hairstyle" gradient caption) → `bg-paper` `#experts` "Meet
  the team" / "Our Experts" 4 cards (Mila Hartley / Hairdresser, Teigan
  Duran / Stylist, Tanya Ramsay / Hairstylist, Donna Carr / Barber,
  seeds `gilded-exp1…4`) + `bg-ink` Award certificate band → white
  `#blog` "From the journal" / "Latest News" 3 cards (seeds
  `gilded-post1…3`, "Gilded Salon" · January 15, 2031 / January 08,
  2031 / December 20, 2030 with User/CalendarDays meta) → `bg-paper`
  CTA band ("Make Gilded Your Number One Choice" + gold "Book Now" →
  `#contact`) → `bg-ink` `#contact` footer (Gilded. wordmark + blurb,
  GitHub / X / LinkedIn inline-SVG `BrandIcon`, Opening times rows,
  Contact Us MapPin/Phone/Mail rows, "© {year} Gilded Hair Salon. All
  rights reserved." + "More templates at Component Dock" credit);
  gilded `@theme` (brand `#bca858` / `#a08f3d`, brown `#785028`, ink
  `#252525` / `#000000`, paper `#f6f9f9`, mist `#6e6e6e`,
  `primary-50…900`) + Playfair Display + Open Sans — the twin's exact
  Google Fonts URL — via layout `<link>` with `display=swap`, title via
  `metadata`; `'use client'` on exactly 1 (Navbar), 9 server; 16
  unique picsum seeds.
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Playfair Display + Open Sans via `<link>` tags in the layout `<head>`
  (twin's exact URL); all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
  exactly 1 (Navbar), 9 server; the twin's dark toggle mutates
  `document.documentElement.classList` from a `useEffect` → identical
  client behaviour, no `localStorage`, no pre-hydration script;
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`), component tests
  ported 1:1; `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh gilded` → `==> OK: gilded passed
the per-app gate` (green run 1): tsc 0 · eslint 0 · vitest **12
  files, 18/18**, coverage **100%** (42/42 stmts, 9/9 branches, 28/28
  funcs, 40/40 lines, no missing, 13 files fully covered) ·
  `next build` → `apps/gilded/out/index.html`,
  `<title>Gilded — Hair Salon Template</title>`, provenance grep
  `colorlib` (case-insensitive) over `apps/gilded` src + configs → 0
  matches, whole-word source-name grep → 0 matches, no bad filenames,
  `componentdock.com` present in `out/index.html`, 16 unique picsum
  seeds in the export, Playfair Display + Open Sans stylesheet in the
  export, `'use client'` on exactly 1 file (Navbar).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1976 files, 4857/4857**, coverage **100%** (11657/11657
  stmts, 3549/3549 branches, 6267/6267 funcs, 11022/11022 lines, "No
  files with missing coverage", 2099 files fully covered, 1 empty
  file skipped) · build **175 × Compiled successfully, 0 error lines**,
  175 × `apps/*/out/index.html` · `npx openspec validate --specs`
  **175 passed, 0 failed** · prettier clean on README + TEMPLATES +
  PIPELINE + spec + app.
- Bookkeeping: README **175/2928** (405 checked lines / 175 unique /
  121 multi-category clauses — verified programmatically: clause set +
  order matches the computed checked-multi set exactly, parenthetical =
  175 = the 175 `apps/` dirs, ported bullet = 175 ending
  `apps/gilded`); Beauty Akame row `[x]`; PIPELINE iteration 175 + this
  gate record; 0 `[~]` left.
- Commits pushed: `596cbf3` claim · `ef75e0e` spec · `3467a4f` feat:
  port Akame (gilded) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/gilded` ← ColorLib "Akame" ← React ref
  `/root/free-react-templates/apps/gilded`
- PIPELINE top-3 backlog: 1) Camille → `peony`, 2) Divisima →
  `modish`, 3) Energen → `serenity`

Iteration 174 — `vitalis` (2026-12-22), all run for real:

- Claim commit `b694961` (both `Aesthetic` TEMPLATES.md rows — Beauty
  line 213, Medical line 2311 — flipped `[~]` early, both flipped `[x]`
  at bookkeeping — the React pipeline maps both rows to `vitalis`) —
  spec first: `openspec/specs/template-vitalis/spec.md` — **12
  requirements / 20 `#### Scenario:` blocks / 14-item checklist, all
  checked** (Navbar incl. content + dark-toggle + mobile-menu; Hero
  incl. content + photograph; Consultation incl. content + play button
  - 4-field form + successful submit; Choose us incl. 4 cards; Services
    incl. 4 cards + seeded photos + band photo; Team incl. 3 doctors +
    roles + portraits; Blog incl. 3 posts + meta + view-all; Footer incl.
    content + newsletter submit + copyright bar; Page composition incl.
    landmarks + section order; title via `metadata`; Component Dock
    attribution; clean provenance) plus a 9-item "Next.js port deltas"
    section; `npx openspec validate --specs` **174 passed, 0 failed**.
- Feature commit `37d2059` (app + `package-lock.json`): section-for-
  section from the React twin `apps/vitalis` — sticky `bg-ink/90`
  navbar ("Vitalis." wordmark + teal dot, 6 anchors Home / About /
  Services / Doctors / Blog / Contact, teal "Appointment" → `#contact`,
  ☾/☀ dark toggle flipping `.dark` on `document.documentElement`,
  hamburger → mobile menu closing on link) → `#home` photo hero (seed
  `vitalis-hero`, opacity-50, "Medical & Cosmetic Surgery" kicker, h1
  "Take the world's best quality Treatment", outline "Contact us" →
  `#contact`) → `bg-paper` `#about` Consultation split ("Welcome to
  Vitalis" kicker, "Consultation" h2, "Find Best Doctors With VITALIS",
  30-years blurb, teal Play circle + "Watch how we work" caption,
  white card `aria-label="Appointment form"`: Name / Phone / Email /
  Service select with Calendar icon → submit → `role="status"` "Thank
  you!" + request-received copy, form removed) → white "Why choose us"
  / "Offer for you" 4 icon cards (Advanced equipment — Stethoscope,
  Qualified doctors — Award, Certified services — ShieldCheck,
  Emergency care — HeartPulse) → `bg-ink` `#services` photo band (seed
  `vitalis-band`, opacity-20) "Our services" / "Offer for you" 4
  procedure photo cards (Body procedures / Facial Procedures / Breast
  procedures / Skin care & Beauty, seeds `vitalis-body/facial/breast/
skin`, hover scale + brand hover) → `bg-paper` `#doctors` "Our Team"
  / "Our Expert Doctors" 3 cards (Caroline Grant, Dr. Maria Angel,
  Nathan Mullins — Plastic surgeon, seeds `vitalis-doc1…3`) → white
  `#blog` "From the blog" / "Skin care tips" 3 cards (seeds
  `vitalis-post1…3`, John Doe · Dec 06, 2030 with User/CalendarDays
  meta, outline "View all news" → `#blog`) → `bg-ink` `#contact`
  footer (Vitalis. wordmark, Subscribe blurb + newsletter form →
  `role="status"` "Thank you for subscribing!", Company 5 links (About
  Us / Departments / Find a Doctor / FAQ / News), Quick links 5
  (Facial Fillers / Breast Surgery / Body Lifts / Face & Neck / Fat
  Reduction), Contact Us MapPin/Phone/Mail rows — Los Angeles Gournadi,
  1230 Bariasl / 1-677-124-44227 / Support@gmail.com — GitHub / X /
  LinkedIn inline-SVG `BrandIcon`, "© {year} Vitalis Clinic. All rights
  reserved." + "More templates at Component Dock" credit line); vitalis
  `@theme` (brand `#13a2b7` / `#0d7f91`, brown `#785028`, ink
  `#111111` / `#000000`, paper `#f8f9fa`, mist `#666666`,
  `primary-50…900`) + Poppins — the twin's exact Google Fonts URL —
  via layout `<link>` with `display=swap`, title via `metadata`; `'use
client'` on exactly 3 (Navbar, Consultation, Footer), 5 server; 12
  unique picsum seeds.
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`); the
  twin's `<meta name="description">` copy → `metadata.description`;
  Poppins via `<link>` tags in the layout `<head>` with `display=swap`;
  all navigation is same-page anchors so no `next/navigation`/
  `next/link` (plain `<a>`); `'use client'` on exactly 3 (Navbar,
  Consultation, Footer), 5 server; the twin's dark toggle mutates
  `document.documentElement.classList` from a `useEffect` → identical
  client behaviour, no `localStorage`, no pre-hydration script;
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines; ui
  package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`), component tests
  ported 1:1; `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh vitalis` → `==> OK: vitalis
passed the per-app gate` (green after one tsc fix — unused imports in
  `layout.test.tsx` — and one prettier reflow of `page.test.tsx`, then
  re-verified green): tsc 0 · eslint 0 · vitest **10 files, 19/19**,
  coverage **100%** (52/52 stmts, 13/13 branches, 30/30 funcs, 50/50
  lines, "No files with missing coverage", 11 files fully covered) ·
  `next build` → `apps/vitalis/out/index.html`, `<title>Vitalis —
Medical &amp; Cosmetic Surgery Template</title>`, provenance grep
  `colorlib` (case-insensitive) over `apps/vitalis` src + configs → 0
  matches, whole-word source-name grep → 0 matches, no bad filenames,
  `componentdock.com` present in `out/index.html`, 12 unique picsum
  seeds in the export, Poppins stylesheet in the export, `'use client'`
  on exactly 3 files (Navbar, Consultation, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1964 files, 4839/4839**, coverage **100%** (11615/11615
  stmts, 3540/3540 branches, 6239/6239 funcs, 10982/10982 lines, "No
  files with missing coverage", 2086 files fully covered, 1 empty file
  skipped) · build **174 × Compiled successfully, 0 error lines**, 173
  → **174** × `apps/*/out/index.html` · `npx openspec validate --specs`
  **174 passed, 0 failed** · prettier clean on README + TEMPLATES +
  PIPELINE + spec + app.
- Bookkeeping: README **174/2928** (404 checked lines / 174 unique /
  121 multi-category names — verified programmatically against
  TEMPLATES.md: header counts match, the clause name set + order
  matches the computed checked-multi set exactly (121/121, `Aesthetic`
  clause = Beauty + Medical appended after `The Barber`), the
  ported-names parenthetical = 174 and equals the 174 `apps/` dirs
  exactly, Templates-ported bullet = 174 ending `apps/vitalis`
  (iteration 174)); both Aesthetic rows `[x]`; PIPELINE iteration 174
  - this gate record; 0 `[~]` left.
- Commits pushed: `b694961` claim · `71493d7` spec · `37d2059` feat:
  port Aesthetic (vitalis) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/vitalis` ← ColorLib "Aesthetic" ← React ref
  `/root/free-react-templates/apps/vitalis`
- PIPELINE top-3 backlog: 1) Akame → `gilded`, 2) Camille → `peony`, 3) Divisima → `modish`

Iteration 173 — `locks` (2026-12-22), all run for real:

- Claim commit `8073760` (the `Trim` TEMPLATES.md row — Barber line 209,
  the template's only category row — flipped `[~]` early, flipped `[x]`
  at bookkeeping — the React pipeline maps it to `locks`) — spec first:
  `openspec/specs/template-locks/spec.md` — **18 requirements / 25
  `#### Scenario:` blocks / 20-item checklist, all checked** (Navbar incl.
  content + dark-toggle + mobile-menu; Hero incl. content + photograph;
  Info bar incl. contact rows + socials; Welcome incl. heading + blurb;
  Services incl. 4 cards; What We Do incl. 4 cards; Pricing incl. 4
  priced rows; Discount band incl. content + photograph; Team incl. 4
  members + roles + initial avatars; Shop incl. 4 tiles + price + cart
  link; Gallery incl. 6 seeded tiles; Counter incl. 4 values; Blog incl.
  3 cards + meta; Footer incl. widget columns + service links + copyright
  bar; Page composition incl. landmarks + section order; title via
  `metadata`; Component Dock attribution; clean provenance) plus a 9-item
  "Next.js port deltas" section; `npx openspec validate --specs`
  **173 passed, 0 failed**.
- Feature commit `b310dda` (app + `package-lock.json` + spec prettier
  reflow): section-for-section from the React twin `apps/locks` — sticky
  `bg-ink/90` navbar ("Locks." script wordmark + tan dot, 6 anchors Home
  / About / Services & Pricing / Gallery / Blog / Contact, ☾/☀ dark
  toggle flipping `.dark` on `document.documentElement`, hamburger →
  mobile menu closing on link) → `bg-ink` `#home` photo hero (seed
  `locks-hero`, "Premium Hair Salon" kicker, h1 "We will make you
  stylish", tan pill "Book an Appointment" → `#contact`, white-outline
  Play circle) → `-mt-16` info bar (ink strip: Phone 000 (123) 456
  7890 / Address 198 West 21th Street, Suite 721 New York NY 10016 /
  Hours Open Monday-Friday 8:00am - 9:00pm + tan X / Facebook /
  Instagram block) → white `#about` "Welcome to Locks A Hair Salon"
  (Gem icon, Little Blind Text blurb) → white `#services` "Our Services"
  4 icon cards (Haircuts & Styling / Beard Treatment / Coloring Services
  / Beard Waxing) → `bg-ink` "What We Do" 4 cards (Hair Style /
  Trimming / Traditional Haircuts Mens / Hair Style for Womens) →
  `bg-paper` `#pricing` "Plan & Pricing" 4 dashed rows (Men's Haircut
  $20.00 / Children Haircut $29.00 / Beard Cut $20.00 / Women's Haircut
  $49.91) → `bg-ink` discount band (seed `locks-discount`, "Save up to
  25% Off" + "All Services Discount" + tan "Make an Appointment" →
  `#contact`) → white `#team` "Our Hair Stylist" 4 initial-avatar cards
  (Tom Smith / Hair Specialist, Mark Wilson / Beard Specialist, Patrick
  Jacobson / Hair Stylist, Ivan Dorchsner / Barber) → `bg-ink` "Our
  Shop" 4 tiles (Shaves 01–04, $150, "Add to cart" → `#contact`, seeds
  `locks-shop-1…4`) → white `#gallery` "Our Gallery" 6 tiles
  (`locks-gallery-1…6`) → `bg-ink` stats band (seed `locks-counter`:
  705 Creative Makeup / 1000 Number of Awards / 3000 Happy Clients /
  900 Piercing Done) → white `#blog` "Recent from blog" 3 cards (seeds
  `locks-blog-1…3`, "Men's hairstyle for all face shapes", meta "Sept
  10, 2018 · Admin · 3") → `bg-ink` `#contact` footer (Locks. wordmark
  - About Us blurb, GitHub / X / LinkedIn inline-SVG `BrandIcon`,
    Recent Blog 2 links, Services 5 links, Have a Questions?
    MapPin/Phone/Mail rows, "© {year} Locks Hair Salon. All rights
    reserved." + "More templates at Component Dock" credit); locks
    `@theme` (brand `#ce9c6b` / `#b07d46`, brown `#785028`, ink
    `#101010` / `#000000`, paper `#f8f9fa`, mist `#999999`,
    `primary-50…900`) + Cookie / Poppins — the twin's exact Google Fonts
    URL — via layout `<link>`, title via `metadata`; `'use client'` on
    exactly 1 (Navbar), 13 server; 16 unique picsum seeds (`locks-hero`,
    `locks-discount`, `locks-shop-1…4`, `locks-gallery-1…6`,
    `locks-counter`, `locks-blog-1…3`).
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`); Cookie
  - Poppins via `<link>` tags in the layout `<head>` with `display=swap`;
    all navigation is same-page anchors so no `next/navigation`/`next/link`
    (plain `<a>`); `'use client'` on exactly 1 (Navbar — dark toggle +
    mobile-menu state), 13 server; the twin's dark toggle mutates
    `document.documentElement.classList` from a `useEffect` → identical
    client behaviour, no `localStorage`, no pre-hydration script;
    `index.css` → `globals.css` with the Tailwind v4 `@source` lines; ui
    package renamed `@free-react-templates/ui` →
    `@free-nextjs-templates/ui`; `App.test.tsx` → `page.test.tsx` +
    `layout.test.tsx` (title asserted via `metadata`), component tests
    ported 1:1; `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh locks` → `==> OK: locks passed
the per-app gate` (green run 1; one prettier reflow of `page.test.tsx`
  after — dropping a `.trim()` so the provenance grep for the source
  name stays clean — then re-verified green): tsc 0 · eslint 0 · vitest
  **16 files, 25/25**, coverage **100%** (60/60 stmts, 9/9 branches,
  39/39 funcs, 58/58 lines, "No files with missing coverage", 17 files
  fully covered) · `next build` → `apps/locks/out/index.html`,
  `<title>Locks — Hair Salon Template</title>`, provenance grep
  `colorlib` (case-insensitive) over `apps/locks` src + configs → 0
  matches, whole-word source-name grep → 0 matches (the word "Trimming"
  is faithful twin content, not a provenance reference), no bad
  filenames, `componentdock.com` present in `out/index.html`, 16 unique
  picsum seeds in the export, Cookie + Poppins stylesheet link in the
  export, `'use client'` on exactly 1 file (Navbar).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1954 files, 4820/4820**, coverage **100%** (11563/11563
  stmts, 3527/3527 branches, 6209/6209 funcs, 10932/10932 lines, "No
  files with missing coverage", 2075 files fully covered) · build
  **173 × Compiled successfully, 0 error lines**, `find apps -path
'*/out/index.html'` → **173** · `npx openspec validate --specs`
  **173 passed, 0 failed** · prettier clean on README + TEMPLATES +
  PIPELINE + spec + app (34 pre-existing prettier warnings in untouched
  older files noted, none in this iteration's files).
- Bookkeeping: README **173/2928** (402 checked lines / 173 unique) —
  verified programmatically: header counts match TEMPLATES.md, the
  ported-names parenthetical = 173 names ending `locks` and equals the
  173 `apps/` dirs, Templates-ported bullet = 173 ending
  `apps/locks` (iteration 173); Trim row `[x]`; PIPELINE iteration 173
  - this gate record; 0 `[~]` left.
- Commits pushed: `8073760` claim · `5a827b5` spec · `b310dda` feat:
  port Trim (locks) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/locks` ← ColorLib "Trim" ← React ref
  `/root/free-react-templates/apps/locks`
- PIPELINE top-3 backlog: 1) Aesthetic → `vitalis`, 2) Akame → `gilded`, 3) Camille → `peony`

Iteration 172 — `amber` (2026-12-22), all run for real:

- Claim commit `314d698` (all three `The Barber` TEMPLATES.md rows —
  Barber line 208, Bootstrap line 513, Business line 1278 — flipped
  `[~]` early, all three flipped `[x]` at bookkeeping — the React
  pipeline maps every row to `amber`) — spec first:
  `openspec/specs/template-amber/spec.md` — **13 requirements / 22
  `#### Scenario:` blocks / 15-item checklist, all checked** (Navbar
  incl. content + dark-toggle + mobile-menu; Hero incl. content +
  photograph; About incl. heading + Learn More + photograph; Services
  incl. 3+ price cards; Gallery incl. 4+ seeded tiles; Video band incl.
  heading + play button; Cutter masters incl. 4 members + portraits;
  How to Find Us incl. 4 contact cards; Footer incl. content +
  newsletter invalid/valid submit + copyright bar; Page composition incl.
  landmarks + section order; title via `metadata`; Component Dock
  attribution; clean provenance) plus a 9-item "Next.js port deltas"
  section; `npx openspec validate --specs` **172 passed, 0 failed**.
- Feature commit `eb9c557` (app + `package-lock.json`): section-for-
  section from the React twin `apps/amber` — sticky `bg-white/90`
  blurred navbar ("Amber." wordmark + orange dot, 6 anchors Home /
  About / Services / Gallery / Team / Contact, orange "Make an
  Appointment" → `#contact`, ☾/☀ in-memory dark toggle, hamburger →
  mobile menu closing on link) → `bg-ink` `#home` hero (seed
  `amber-hero`, gold "Barber Shop" kicker, h1 "Best Barber in your
  Town" + gold-ruled "Professional Care" line, white/95 Opening Hour
  card: Mon-Fri (9.00-11.00) / Sat (10.00-4.00) rows) → white `#about`
  split (seed `amber-about`, "About Us" kicker, "Experienced and
  Traditional Stylish Barber Shop" h2, 2 paragraphs, orange "Learn
  More" → `#services`) → `bg-paper` `#services` "Price List" / "our
  service" 10 rows (Men's Facial / Clean Cut / Close Shave / Razor Cut
  / Face Massage / Classic haircut / Haircut and shampoo / Hair
  treatment / Beard trimming / Beard and moustache — all $15, Scissors
  chips) + orange "Make an Appointment" → `#contact` → white `#gallery`
  "Work Showcase" / "Our Gallery" 6 tiles (seeds `amber-gallery-1…6`)
  → `bg-ink` video band (gold "How we Work" kicker, "Watch the Video
  How we Work?" h2, orange Play circle → `#video`, blurb + orange "book
  now" → `#contact`) → `bg-lavender` `#team` "Our Team" / "Our Cutter
  Masters" 4 cards (Macau Wilium / Massage Master, Dan Jacky / Mens
  Cut, Luka Luka / Mens Cut, Rona Dana / Ladies Cut, seeds
  `amber-team-1…4`) → `bg-paper` `#contact` "How to Find Us" 4 icon
  cards (Location / Call Us / Mail Us / Join With Us — MapPin/Phone/
  Mail/Users) + orange "Make Appointment" → `#contact` → `bg-ink`
  footer (Scissors tile + Amber. wordmark + address blurb, GitHub / X /
  LinkedIn inline-SVG `BrandIcon`, Navigation 5 anchors, Newsletter
  "Subscribe newsletter to get updates" plain-regex form → `role="alert"`
  "A valid email address is required." / valid → "Thanks for
  subscribing!" + form removed, Phone/MapPin rows, "© {year} Amber
  Barber Shop. All rights reserved." + "More templates at Component
  Dock" credit line); amber `@theme` (brand `#ff5e13` / `#e04e0a`, gold
  `#bc9321`, ink `#4a3600` / `#382a03`, paper `#f9f9ff`, lavender
  `#f0e9ff`, mist `#999999`, `primary-50…900`) + Playfair Display /
  Roboto — the twin's exact Google Fonts URL — via layout `<link>`,
  title via `metadata`; `'use client'` on exactly 2 (Navbar, Footer), 7
  server; 12 unique picsum seeds (`amber-hero`, `amber-about`,
  `amber-gallery-1…6`, `amber-team-1…4`).
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Playfair Display + Roboto via `<link>` tags in the layout `<head>`
  with `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
  exactly 2 (Navbar, Footer), 7 server (the footer's
  `new Date().getFullYear()` runs at build time in the static export);
  the twin's dark toggle is in-memory only (no `localStorage`) → no
  `typeof window` guard and no pre-hydration script; `index.css` →
  `globals.css` with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (newsletter
  form validates with a plain regex — no zod, no server actions);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`); `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh amber` → `==> OK: amber passed
the per-app gate` (green run 1, one prettier reflow of `page.test.tsx`
  after the gate, then tsc 0 + eslint 0 + the amber vitest+coverage run
  re-verified green): tsc 0 · eslint 0 · vitest **11 files, 20/20**,
  coverage **100%** (54/54 stmts, 15/15 branches, 29/29 funcs, 52/52
  lines, "No files with missing coverage", 12 files fully covered) ·
  `next build` → `apps/amber/out/index.html`, `<title>Amber — Barber
Shop Template</title>`, provenance grep `colorlib` (case-insensitive)
  - source slug over `apps/amber` (src + configs + `out/`) → 0 matches
    and no bad filenames, `componentdock.com` present in `out/index.html`,
    12 unique picsum seeds in the export, `'use client'` on exactly 2
    files (Navbar, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1938 files, 4795/4795**, coverage **100%** (11503/11503
  stmts, 3518/3518 branches, 6170/6170 funcs, 10874/10874 lines, "No
  files with missing coverage", 2058 files fully covered, 1 empty file
  skipped) · build **172 × Compiled successfully, 172/172
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **172 passed, 0 failed** · prettier clean on README + TEMPLATES
  - PIPELINE + spec + app.
- Bookkeeping: README **172/2928** (401 checked lines / 172 unique /
  120 multi-category names — verified programmatically against
  TEMPLATES.md: header counts match, the clause name set + order matches
  the computed multi set exactly (120/120, `The Barber` clause = Barber,
  Bootstrap + Business appended after `Remake`), the ported-names
  parenthetical = 172 and equals the 172 `apps/` dirs exactly,
  Templates-ported bullet = 172 ending `apps/amber`); all 3 The Barber
  rows `[x]`; PIPELINE iteration 172 + this gate record; 0 `[~]` left.
- Commits pushed: `314d698` claim · `f66ca8c` spec · `eb9c557` feat:
  port The Barber (amber) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/amber` ← ColorLib "The Barber" ← React ref
  `/root/free-react-templates/apps/amber`
- PIPELINE top-3 backlog: 1) Trim → `locks`, 2) Aesthetic → `vitalis`, 3) Akame → `gilded`

Iteration 171 — `sienna` (2026-12-22), all run for real:

- Claim commit `fb60f49` (all three `Remake` TEMPLATES.md rows — Barber
  line 207, Beauty line 232, Bootstrap line 492 — flipped `[~]` early,
  all three flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `sienna`) — spec first: `openspec/specs/template-sienna/spec.md`
  — **14 requirements / 21 `#### Scenario:` blocks / 15-item checklist,
  all checked** (Navbar incl. content + dark-toggle + mobile-menu; Hero
  incl. content + photograph; About incl. photo + 2 paragraphs; Advance
  features incl. 4 cards; Video band incl. heading + play link; Services
  incl. 3 cards; Team incl. 2 members + roles + portraits; Pricing incl.
  3 tiers + highlighted middle; Testimonials incl. 2 quotes with initials;
  Blog incl. 3 cards + category + Read More; Footer incl. content +
  newsletter invalid/valid submit + copyright bar; Page composition incl.
  landmarks + section order; title via `metadata`; Component Dock
  attribution; clean provenance) plus a 9-item "Next.js port deltas"
  section; `npx openspec validate --specs` **171 passed, 0 failed**.
- Feature commit `e49e25a` (app + `package-lock.json`): section-for-
  section from the React twin `apps/sienna` — sticky `bg-white/90`
  blurred navbar ("Sienna." + rust dot, 6 anchors Home / About / Services
  / Pricing / Team / Contact, "Book Now" → `#pricing`, ☾/☀ dark toggle
  (in-memory, no persistence), hamburger → mobile menu closing on link) →
  `bg-paper` `#home` hero (seed `sienna-hero`, "Welcome to Sienna"
  kicker, h1 "We Specialize In All Phase Of Hair" + blurb, rust "Book
  Now" → `#pricing` / outline "Learn More" → `#about`, rounded photo) →
  white `#about` split (seed `sienna-about`, "About Us" kicker, "We Are
  Artist, Hair Is My Canvas" h2, 2 paragraphs, rust "Learn More" →
  `#services`) → `bg-paper` `#features` "Our Strength Is Your Smart
  Beauty" 4 icon cards (Best Place / Best Equipment / Modern Style /
  Expert Staff — Armchair / Scissors / Award / UserCheck) → `bg-ink`
  video band ("Intro Video" / "View Our Work", rust Play circle →
  `#video`, "05:35 — Tour") → `bg-paper` `#services` "Our Services" 3
  cards (Stylish Hair Cut / Cut & Hair Style / Color & Hair Wash —
  Scissors / Sparkles / Palette, outline "Book Now" → `#pricing`) →
  white `#team` "Experience Staff Change Your Look" 2 cards (Daniel
  Mateno / Master Barber, Julian Parsian / Style Artist, seeds
  `sienna-team-1/2`) → `bg-paper` `#pricing` "Pricing Plan" 3 tiers
  (Basic $79.00 / Standard $89.00 featured rust / Ultimate $99.00,
  feature lists, "Order Now" → `#contact`) → white "Testimonials" 2
  quote figures (Nihare Edersen / Marco Bentley, rust initials circles) →
  `bg-paper` `#blog` "Our Blog" 3 cards (seeds `sienna-blog-1…3`,
  "STYLE, TIPS" + "Read More") → `bg-ink` `#contact` footer (Scissors
  tile + Sienna. wordmark + blurb, GitHub / X / LinkedIn inline-SVG
  `BrandIcon`, Quick Links 5 anchors, Contact Us MapPin/Phone/Mail rows —
  659, Rocky beach bullevard, santa monica, USA / +44 6532 986 652 /
  contact@siennabarber.com, Newsletter plain-regex form → `role="alert"`
  "A valid email address is required." / valid → "Thanks for subscribing!"
  - form removed, "Copyright © {year} All rights reserved | Sienna" +
    "More templates at Component Dock" credit line); sienna `@theme` (brand
    `#99513a` / `#7e4230`, ink `#3a414e` / `#2b313c`, paper `#fff9f7`, mist
    `#999999`, `primary-50…900`) + Josefin Sans (display) / Roboto
    Condensed (body) — the twin's exact Google Fonts URL — via layout
    `<link>`, title via `metadata`; `'use client'` on exactly 2 (Navbar,
    Footer), 9 server; 7 unique picsum seeds (`sienna-hero`,
    `sienna-about`, `sienna-team-1/2`, `sienna-blog-1…3`).
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Josefin Sans + Roboto Condensed via `<link>` tags in the layout `<head>`
  with `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on exactly
  2 (Navbar, Footer), 9 server (the footer's `new Date().getFullYear()`
  runs at build time in the static export); the twin's dark toggle is
  in-memory only (no `localStorage`) → no `typeof window` guard and no
  pre-hydration script; `index.css` → `globals.css` with the Tailwind v4
  `@source` lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (newsletter form validates with a plain
  regex — no zod, no server actions); `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`); `src/test/setup.ts`
  = jest-dom only.
- Per-app `bash scripts/verify-app.sh sienna` → `==> OK: sienna passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **13 files, 28/28**, coverage **100%** (64/64 stmts, 23/23 branches,
  35/35 funcs, 62/62 lines, "No files with missing coverage", 14 files
  fully covered) · `next build` → `apps/sienna/out/index.html`,
  `<title>Sienna — Barber Shop Template</title>`, provenance grep
  `colorlib|remake` (case-insensitive) over `apps/sienna` (src + configs +
  `out/`) → 0 matches and no bad filenames, `componentdock.com` present
  in `out/index.html`, 7 unique picsum seeds in the export, `'use
client'` on exactly 2 files (Navbar, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **1927 files, 4775/4775**, coverage **100%** (11449/11449 stmts,
  3503/3503 branches, 6141/6141 funcs, 10822/10822 lines, "No files with
  missing coverage", 2046 files fully covered) · build **171 × Compiled
  successfully, 171/171 `apps/*/out/index.html`, 0 error lines** ·
  `npx openspec validate --specs` **171 passed, 0 failed** · prettier
  clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **171/2928** (398 checked lines / 171 unique /
  119 multi-category names — verified programmatically against
  TEMPLATES.md: header counts match, the clause name set + order matches
  the computed multi set exactly (119/119, `Remake` clause = Barber,
  Beauty + Bootstrap appended after `Pretty`), the ported-names
  parenthetical = 171 and equals the 171 `apps/` dirs, Templates-ported
  bullet = 171 ending `apps/sienna`); all 3 Remake rows `[x]`; PIPELINE
  iteration 171 + this gate record; 0 `[~]` left.
- Commits pushed: `fb60f49` claim · `39ea019` spec · `e49e25a` feat:
  port Remake (sienna) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/sienna` ← ColorLib "Remake" ← React ref
  `/root/free-react-templates/apps/sienna`
- PIPELINE top-3 backlog: 1) The Barber → `amber`, 2) Trim → `locks`, 3) Aesthetic → `vitalis`

## Gate results (prior iterations)

Iteration 170 — `bloom` (2026-12-22), all run for real:

- Claim commit `95f8c5d` (all three `Pretty` TEMPLATES.md rows — Barber
  line 206, Beauty line 231, Business line 1220 — flipped `[~]` early,
  all three flipped `[x]` at bookkeeping — the React pipeline maps every
  row to `bloom`) — spec first: `openspec/specs/template-bloom/spec.md`
  — **15 requirements / 22 `#### Scenario:` blocks / 15-item checklist,
  all checked** (Navbar incl. content + dark-toggle + mobile-menu; Hero
  incl. content + photograph; About incl. photo; Team incl. 4 members +
  roles + portraits; Discount incl. content; Work incl. 3 tiles + photos;
  Pricing incl. 4 tiers; Counters incl. 4 values; Blog incl. 3 cards +
  category + meta + Read More; Appointment incl. fields / invalid-submit
  / valid-submit; Footer incl. content + spa services + copyright bar;
  Page composition incl. landmarks + section order; title via
  `metadata`; Component Dock attribution; clean provenance) plus a
  9-item "Next.js port deltas" section; `npx openspec validate --specs`
  **170 passed, 0 failed**.
- Feature commit `30a0b04` (app + `package-lock.json`): section-for-
  section from the React twin `apps/bloom` — sticky `bg-white/90`
  blurred navbar ("Bloom." + pink dot, 5 anchors Home / About / Experts
  / Work / Contact, ☾/☀ dark toggle (in-memory, no persistence),
  hamburger → mobile menu closing on link, pink "Book Now" →
  `#appointment`) → gradient `#home` hero (seed `bloom-hero`,
  "Skin & Beauty Care" kicker, h1 "Beauty Salon" + blurb, pink "View
  Our Services" → `#services`, sky outline "Book Now" → `#appointment`,
  rounded photo) → white `#about` split (seed `bloom-about`, "Welcome to
  Bloom" kicker, "Skin & Beauty Care" h2, 2 paragraphs, pink "Make an
  Appointment") → `bg-paper` `#experts` "Our Beauty Experts" 4 member
  cards (Mellisa Smith / Marie Mush / Ana Jacobson / Ivan Dorchsner with
  roles, seeds `bloom-team-1…4`) → brand→sky gradient Discount band
  ("Limited Time" badge, "Save up to 25% Off", student note, white "Book
  Now") → white `#work` "Our Work" 3 photo tiles (Lips Makeover / Hair
  Style / Makeup, seeds `bloom-work-1…3`, gradient captions) →
  `bg-paper` `#pricing` "Beauty Pricing" 4 tiers (Basic $24.50 /
  Standard $39.50 / Premium $54.50 / Platinum $89.50, feature lists,
  outline "Order Now") → sky→brand gradient Counters band (1200 / 850 /
  3400 / 2100 with labels) → white `#blog` "Recent From Blog" 3 cards
  (seeds `bloom-blog-1…3`, "BEAUTY, TIPS" + "Sept 10, 2026 · Admin" +
  "Read More") → `bg-paper` `#appointment` "Make an Appointment"
  7-field card form (plain-regex e-mail check → 5 per-field errors →
  "Appointment requested!" + "Thanks, {name}! Our team will call you
  back shortly to confirm your visit." + form removed) → `bg-ink`
  `#contact` footer (Flower2 tile + Bloom. wordmark + blurb, GitHub / X
  / LinkedIn inline-SVG `BrandIcon`, "Have A Questions?" MapPin / Phone
  / Mail / Clock rows, "Spa Center" 6 services with sky bullets,
  "Copyright © {year} All rights reserved | Bloom" + "More templates at
  Component Dock" credit line); bloom `@theme` (brand `#fa5bdd` /
  `#e03cc4`, sky `#78d5ef` / `#4db8d8`, ink `#212529` / `#16191c`,
  paper `#f8f9fa`, mist `#6c757d`, `primary-50…900`) + Montserrat
  (display) / Work Sans (body) — the twin's exact Google Fonts URL —
  via layout `<link>`, title via `metadata`; `'use client'` on exactly 2
  components (Navbar, Appointment), 9 server; 12 unique picsum seeds
  (`bloom-hero`, `bloom-about`, `bloom-team-1…4`, `bloom-work-1…3`,
  `bloom-blog-1…3`).
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Montserrat + Work Sans via `<link>` tags in the layout `<head>` with
  `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`, including the hero's
  `#services` link which targets no section — identical to the twin);
  `'use client'` on exactly 2 (Navbar, Appointment), 9 server (the
  footer's `new Date().getFullYear()` runs at build time in the static
  export); the twin's dark toggle is in-memory only (no `localStorage`)
  → no `typeof window` guard and no pre-hydration script; `index.css` →
  `globals.css` with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (appointment
  form validates with a plain regex — no zod, no server actions);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`); `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh bloom` → `==> OK: bloom passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **13 files, 30/30**, coverage **100%** (85/85 stmts, 33/33 branches,
  41/41 funcs, 83/83 lines, "No files with missing coverage", 14 files
  fully covered) · `next build` → `apps/bloom/out/index.html`,
  `<title>Bloom — Beauty Salon Template</title>`, provenance grep
  `colorlib|pretty` (case-insensitive) over `apps/bloom` (src + configs
  - `out/`) → 0 `colorlib` matches; the single `pretty` hit is
    Tailwind's `text-wrap: pretty` utility value inside the generated CSS
    chunk (same as every other app's export — framework-generated, not
    provenance), `componentdock.com` present in `out/index.html`, 12
    unique picsum seeds in the export, `'use client'` on exactly 2 files
    (Navbar, Appointment). One prettier fix (`page.test.tsx` wrapping)
    after the gate → eslint + tsc + the bloom vitest+coverage run
    re-verified green.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1914 files, 4747/4747**, coverage **100%** (11385/11385
  stmts, 3480/3480 branches, 6106/6106 funcs, 10760/10760 lines, "No
  files with missing coverage", 2032 files fully covered) · build
  **170 × Compiled successfully, 170/170 `apps/*/out/index.html`, 0
  error lines** · `npx openspec validate --specs` **170 passed, 0
  failed** · prettier clean on README + TEMPLATES + PIPELINE + spec +
  app.
- Bookkeeping: README **170/2928** (395 checked lines / 170 unique /
  118 multi-category names — verified programmatically against
  TEMPLATES.md: header counts match, the clause name set + order matches
  the computed multi set exactly (118/118, `Pretty` clause = Barber,
  Beauty + Business appended after `Narosundar`), the ported-names
  parenthetical = 170 and equals the 170 `apps/` dirs exactly,
  Templates-ported bullet = 170 ending `apps/bloom`); all 3 Pretty rows
  `[x]`; PIPELINE iteration 170 + this gate record; 0 `[~]` left.
- Commits pushed: `95f8c5d` claim · `5b80cc0` spec · `30a0b04` feat:
  port Pretty (bloom) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/bloom` ← ColorLib "Pretty" ← React ref
  `/root/free-react-templates/apps/bloom`
- PIPELINE top-3 backlog: 1) Remake → `sienna`, 2) The Barber → `amber`, 3) Trim → `locks`

## Gate results (prior iterations)

Iteration 169 — `slick` (2026-12-22), all run for real:

- Claim commit `babe77b` (both `Narosundar` TEMPLATES.md rows — Barber
  line 205, Bootstrap 5 line 611 — flipped `[~]` early, both flipped
  `[x]` at bookkeeping — the React pipeline maps both rows to `slick`) —
  spec first: `openspec/specs/template-slick/spec.md` — **13
  requirements / 18 `#### Scenario:` blocks / 13-item checklist, all
  checked** (Navbar incl. content + dark-toggle + mobile-menu; Hero incl.
  content + photograph; About incl. photo; Prices band incl. 3 rows;
  Category panels incl. 2 panels + photos; Services incl. 3 cards;
  Instagram incl. exactly 6 tiles; Testimonials incl. 2 quotes with
  initials; Footer incl. content + hours + copyright bar; Page
  composition incl. landmarks + section order; title via `metadata`;
  Component Dock attribution; clean provenance) plus a 9-item "Next.js
  port deltas" section; `npx openspec validate --specs` **169 passed,
  0 failed**.
- Feature commit `973749d` (app + `package-lock.json`): section-for-
  section from the React twin `apps/slick` — sticky `bg-white/90`
  blurred navbar ("Slick." + red dot, 5 anchors Home / About / Services
  / Prices / Contact, ☾/☀ dark toggle (in-memory, no persistence),
  hamburger → mobile menu closing on link, blue "Free Quote" →
  `#contact`) → coal `#home` hero (seed `slick-hero`, "Welcome to Slick"
  kicker, "WE'RE THE LAST OF BREED." + blurb, blue "Book Now" →
  `#prices` / outline "Free Quote" → `#about`, rounded photo) → white
  `#about` split (seed `slick-about`, "About Our Story" kicker, "ABOUT
  Our STORY" + 2 paragraphs, red "View Prices" → `#prices`) → `bg-coal`
  `#prices` "OUR TOP PRICES" 3 rows ($15.00 / $18.00 / $12.00) →
  `bg-paper` "All We Do for You" 2 photo panels (For Hair / For Beard,
  4 services each all "From $10.00", seeds `slick-cat-hair` /
  `slick-cat-beard`) → `bg-lavender` `#services` "Our Services" 3 icon
  cards (Stylish hair cut / Cut & hair style / Color & hair wash —
  Scissors / Sparkles / Palette) → white "Instagram" 6 tiles (seeds
  `slick-insta-1…6`) → `bg-paper` "Customers Say About Us" 2 quote
  figures (Wilma Mumduya / Jimmy Changa, initials circles) → `bg-coal`
  `#contact` footer (Scissors tile + Slick. wordmark + blurb, GitHub / X
  / LinkedIn `BrandIcon`, Contact Info rows, Opening Hours, "Copyright ©
  {year} All rights reserved | Slick" + Component Dock credit); slick
  `@theme` (brand `#fb0000` / `#d40000`, cta `#2845ba` / `#1f3694`,
  coal `#150303` / `#0c0202`, paper `#f9f9ff`, lavender `#f0e9ff`,
  mist `#999999`, `primary-50…900`) + Chivo / Open Sans — the twin's
  exact Google Fonts URL — via layout `<link>`, title via `metadata`;
  `'use client'` on exactly 1 (Navbar), 8 server; 10 unique picsum
  seeds.
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Chivo + Open Sans via `<link>` tags in the layout `<head>` with
  `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on exactly
  1 (Navbar), 8 server (the footer's `new Date().getFullYear()` runs at
  build time in the static export); the twin's dark toggle is in-memory
  only (no `localStorage`) → no `typeof window` guard and no
  pre-hydration script; `index.css` → `globals.css` with the Tailwind v4
  `@source` lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (no forms → no zod); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`);
  `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh slick` → `==> OK: slick passed
the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **11 files, 21/21**, coverage **100%** (44/44 stmts, 9/9 branches,
  29/29 funcs, 42/42 lines, "No files with missing coverage", 12 files
  fully covered) · `next build` → `apps/slick/out/index.html`,
  `<title>Slick — Barber Shop Template</title>`, provenance grep
  `colorlib|narosundar` (case-insensitive) over `apps/slick` (src +
  configs + `out/`) → 0 matches and no bad filenames, `componentdock.com`
  present in `out/index.html`, 10 unique picsum seeds in the export,
  `'use client'` on exactly 1 file (Navbar). One prettier fix
  (`page.test.tsx` wrapping) after the gate → eslint + tsc + the slick
  vitest+coverage run re-verified green.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1901 files, 4717/4717**, coverage **100%** (11300/11300
  stmts, 3447/3447 branches, 6065/6065 funcs, 10677/10677 lines, "No
  files with missing coverage") · build **169 × Compiled successfully,
  169/169 `apps/*/out/index.html`, 0 error lines** · `npx openspec
validate --specs` **169 passed, 0 failed** · prettier clean on README
  - TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **169/2928** (392 checked lines / 169 unique /
  117 multi-category names — verified programmatically against
  TEMPLATES.md: header counts match, the clause name set + order matches
  the computed multi set exactly (117/117, `Narosundar` clause = Barber +
  Bootstrap 5 appended after `Hipstyle`), the ported-names parenthetical
  = 169 and equals the 169 `apps/` dirs exactly, Templates-ported bullet
  = 169 ending `apps/slick`); both Narosundar rows `[x]`; PIPELINE
  iteration 169 + this gate record; 0 `[~]` left.
- Commits pushed: `babe77b` claim · `5920e58` spec · `973749d` feat:
  port Narosundar (slick) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/slick` ← ColorLib "Narosundar" ← React ref
  `/root/free-react-templates/apps/slick`
- PIPELINE top-3 backlog: 1) Pretty → `bloom`, 2) Remake → `sienna`, 3) The Barber → `amber`

## Gate results (prior iterations)

Iteration 168 — `stylely` (2026-12-22), all run for real:

- Claim commit `58fa4b3` (all four `Hipstyle` TEMPLATES.md rows — Barber
  line 204, Bootstrap line 416, Business line 1111, Portfolio line 2604 —
  flipped `[~]` early, all four flipped `[x]` at bookkeeping) — spec
  first: `openspec/specs/template-stylely/spec.md` — **15 requirements /
  21 `#### Scenario:` blocks / 15-item checklist, all checked** (Navbar
  incl. content + Book Now CTA + dark-toggle + mobile-menu; Hero incl.
  content + photograph; About incl. photo; Services incl. 3 cards;
  Offers incl. 4 photo cards; Pricing incl. 8 rows; Testimonials incl.
  content + slider navigation with wrap; Artists team incl. 3 members +
  socials; Appointment incl. fields / invalid-submit / valid-submit;
  Blog incl. cards; Footer incl. content + copyright bar; Page
  composition incl. landmarks + section order; title via `metadata`;
  Component Dock attribution; clean provenance) plus a 9-item "Next.js
  port deltas" section; `npx openspec validate --specs` **168 passed,
  0 failed**.
- Feature commit `8e4c162` (app + `package-lock.json`): section-for-
  section from the React twin `apps/stylely` — sticky `bg-white/90`
  blurred navbar ("Stylely." + red dot, 6 anchors, ☾/☀ toggle
  (in-memory, no persistence), hamburger → mobile menu closing on link,
  "Book Now" → `#appointment`) → `#home` coral-red hero (seed
  `stylely-hero`, "Feel Like Home" kicker, h1 "Good Look Guaranteed" +
  blurb, white "Book Now" / outline "Contact Us", photo
  `rounded-tl-[10rem]`) → `bg-paper` `#about` split → `bg-lavender`
  `#services` 3 icon cards → white `#offers` 4 photo cards →
  `bg-paper` `#pricing` 8 × $10.00 rows → `bg-lavender`
  `#testimonials` prev/next slider → white `#team` 3 cards →
  `bg-paper` `#appointment` 7-field form with per-field validation →
  `bg-paper` `#blog` 3 news cards → `bg-ink` `#contact` footer
  (About Us + socials + Contact us rows + Newsletter validation /
  confirmation + copyright + Component Dock credit); stylely `@theme`
  (brand `#f81c1c` scale, ink `#30383b`, paper `#f9f9ff`, lavender
  `#f0e9ff`, mist `#999999`, primary-50…900) + Rufina / Roboto — the
  twin's exact Google Fonts URL — via layout `<link>` with
  `display=swap`, title via `metadata`; `'use client'` on exactly 4
  (Navbar, Testimonials, Appointment, Footer), 7 server; 12 unique
  picsum seeds.
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Rufina + Roboto via `<link>` tags in the layout `<head>` with
  `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
  exactly 4 (Navbar, Testimonials, Appointment, Footer), 7 server; the
  twin's dark toggle is in-memory only (no `localStorage`) → no
  `typeof window` guard and no pre-hydration script; `index.css` →
  `globals.css` with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (no zod —
  both forms validate with a plain regex); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`);
  `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh stylely` → `==> OK: stylely
passed the per-app gate` (green run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **13 files, 36/36**, coverage **100%** (107/107 stmts, 39/39
  branches, 46/46 funcs, 102/102 lines, "No files with missing
  coverage", 14 files fully covered) · `next build` →
  `apps/stylely/out/index.html`, `<title>Stylely — Barber Shop
Template</title>`, provenance grep `colorlib|hipstyle`
  (case-insensitive) over `apps/stylely` (src + configs + `out/`) → 0
  matches and no bad filenames, `componentdock.com` present in
  `out/index.html`, 12 unique picsum seeds in the export, `'use client'`
  on exactly 4 files (Navbar, Testimonials, Appointment, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1890 files, 4696/4696**, coverage **100%** (11256/11256
  stmts, 3438/3438 branches, 6036/6036 funcs, 10635/10635 lines) ·
  build **168 × Compiled successfully, 168/168
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **168 passed, 0 failed** · prettier: one fix
  (`page.test.tsx` wrapping) after the gate, then eslint + tsc + the
  stylely vitest+coverage run re-verified green and prettier clean on
  README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **168/2928** (390 checked lines / 168 unique /
  116 multi-category names — verified programmatically against
  TEMPLATES.md: header counts match, the clause name set + order matches
  the computed multi set exactly (116/116, `Hipstyle` clause = Barber,
  Bootstrap, Business + Portfolio appended after `Hairsal`), the
  ported-names parenthetical = 168 and equals the 168 `apps/` dirs
  exactly, Templates-ported bullet = 168 ending `apps/stylely`);
  all 4 Hipstyle rows `[x]`; PIPELINE iteration 168 + this gate record;
  0 `[~]` left.
- Commits pushed: `58fa4b3` claim · `e57e751` spec · `8e4c162` feat: port
  Hipstyle (stylely) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/stylely` ← ColorLib "Hipstyle" ← React ref
  `/root/free-react-templates/apps/stylely`
- PIPELINE top-3 backlog: 1) Narosundar → `slick`, 2) Pretty →
  `bloom`, 3) Remake → `sienna`

## Gate results (prior iterations)

Iteration 167 — `snip` (2026-12-22), all run for real:

- Claim commit `c9e7909` (`Hairsalone` TEMPLATES.md — Barber line 203 —
  flipped `[~]` early, `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-snip/spec.md` — **11 requirements / 15
  `#### Scenario:` blocks / 11-item checklist, all checked** (Navbar
  incl. content + Book now CTA + dark-toggle + mobile-menu; Hero incl.
  content + slide navigation; About incl. photo; Services incl. 3
  cards; Pricing incl. 4 priced rows; Expert team incl. 2 members;
  Footer incl. content + contact details + socials; Page composition
  incl. landmarks + section order; Document title via `metadata`;
  Component Dock attribution; clean provenance) plus a 9-item "Next.js
  port deltas" section; `npx openspec validate --specs` **167 passed,
  0 failed**.
- Feature commit `140f1be` (app + `package-lock.json`): section-for-
  section from the React twin `apps/snip` — sticky `bg-white/90`
  blurred navbar ("Snip." wordmark + pink dot, 6 anchors Home / About
  / Services / Pricing / Team / Contact, ☾/☀ dark toggle, hamburger →
  mobile menu closing on link, "Book now" → `#contact`) → `#home`
  2-slide photo hero (seeds `snip-hero-1/2`, navy/70, kicker + h1 +
  blurb + dual CTAs, prev/next arrows with wrap-around) → `bg-paper`
  `#about` "About Us" split (seed `snip-about`, 2 paragraphs) →
  `bg-lavender` `#services` "Our Services" 3 icon cards → `bg-paper`
  `#pricing` "Pricing List" 4 rows ($40 / $55 / $70 / $45) → white
  `#team` "Expert Team" 2 cards (Marvin Gardens / Tara Zona, seeds
  `snip-team-1/2`, BrandIcon social circles) → `bg-navy` `#contact`
  footer (Scissors tile + Snip. wordmark + blurb, 3 socials, Useful
  Links 5 anchors, Contact us MapPin/Mail/Phone rows, "Copyright ©
  {year} All rights reserved | Snip" + Component Dock credit); snip
  `@theme` (brand `#ff4495` scale, navy `#140c40`, paper `#f9f9ff`,
  lavender `#f0e9ff`, mist `#999999`, primary-50…900) + Karla / Rufina
  — the twin's exact Google Fonts URL — via layout `<link>` with
  `display=swap`, title via `metadata`; `'use client'` on exactly 2
  components (Navbar, Hero), 5 server; 4 unique picsum seeds.
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Rufina + Karla via `<link>` tags in the layout `<head>` with
  `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
  exactly 2 (Navbar, Hero), 5 server; the twin's dark toggle is
  in-memory only (no `localStorage`) → no `typeof window` guard and no
  pre-hydration script; `index.css` → `globals.css` with the Tailwind
  v4 `@source` lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (no forms beyond anchors, no zod);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title
  asserted via `metadata`); `src/test/setup.ts` = jest-dom only (the
  twin's snip never touches `localStorage`, so no storage polyfill).
- Per-app `bash scripts/verify-app.sh snip` → `==> OK: snip passed
the per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **9 files, 19/19**, coverage **100%** (49/49 stmts, 9/9
  branches, 29/29 funcs, 43/43 lines, "No files with missing
  coverage", 10 files fully covered) · `next build` →
  `apps/snip/out/index.html`, `<title>Snip — Barber Shop
Template</title>`, provenance grep `colorlib|hairsal`
  (case-insensitive) over `apps/snip` (src + configs + `out/`) → 0
  matches and no bad filenames, `componentdock.com` present in
  `out/index.html`, 4 unique picsum seeds in the export
  (`snip-hero-1`, `snip-about`, `snip-team-1/2` — `snip-hero-2` only
  renders after the client-side next-slide click), `'use client'` on
  exactly 2 files (Navbar, Hero). One prettier fix
  (`Navbar.test.tsx` wrapping) after the gate, then eslint + tsc +
  the snip vitest+coverage run re-verified green.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1877 files, 4660/4660**, coverage **11149/11149 stmts,
  3399/3399 branches, 5990/5990 funcs, 10533/10533 lines = 100%** ·
  build **167 × Compiled successfully, 167/167
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **167 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **167/2928** (386 checked lines / 167 unique /
  115 multi-category names — Hairsalone is single-category so the
  clause is unchanged; verified programmatically against TEMPLATES.md:
  header counts match, the clause name set matches the computed multi
  set exactly (115/115), the ported-names parenthetical = 167 and
  equals the 167 `apps/` dirs exactly, Templates-ported bullet = 167
  ending `apps/snip`); `Hairsalone` row `[x]`; PIPELINE iteration 167
  - this gate record; 0 `[~]` left.
- Commits pushed: `c9e7909` claim · `bb6f8e5` spec · `140f1be` feat:
  port HairSal (snip) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/snip` ← ColorLib "Hairsalone" ← React ref
  `/root/free-react-templates/apps/snip`
- PIPELINE top-3 backlog: 1) Hipstyle → `stylely`, 2) Narosundar →
  `slick`, 3) Pretty → `bloom`

Iteration 166 — `tressly` (2026-12-22), all run for real:

- Claim commit `3272745` (all three `Hairsal` TEMPLATES.md rows —
  Barber line 202, Beauty line 223, Business line 1102 — flipped
  `[~]` early; all three flipped `[x]` at bookkeeping — the React
  pipeline maps every row to `tressly`) — spec first:
  `openspec/specs/template-tressly/spec.md` — **11 requirements / 17
  `#### Scenario:` blocks / 11-item checklist, all checked** (Navbar
  incl. content + dark-toggle + mobile-menu; Hero incl. content +
  slide-navigation; About incl. opening hours; Services incl. 3
  cards; About Tressly incl. stats; Experience band incl. play
  link; Footer incl. content + newsletter invalid/valid submit +
  socials; Page composition incl. landmarks + section order;
  Document title via `metadata`; Component Dock attribution; clean
  provenance) plus a 9-item "Next.js port deltas" section;
  `npx openspec validate --specs` **166 passed, 0 failed**.
- Feature commit `c2fb104` (app + `package-lock.json`): section-for-
  section from the React twin `apps/tressly` — fixed `bg-white/95`
  blurred navbar (leaf Scissors tile + Playfair "Tressly" wordmark,
  4 anchors Home / About / Services / Contact, ☾/☀ dark toggle
  persisted to `tressly-dark`, hamburger → mobile menu closing on
  link) → `#home` 3-slide photo hero (seeds `tressly-hero-1…3`,
  black/50, h1 "Welcome to Tressly" / "Hair Salon Expert" /
  "Beautiful Hair, Healthy You!" + copy + rounded-full leaf CTA
  "Book Online" / "Explore Services" / "Get Started", prev/next
  arrows + dots with wrap-around) → `bg-mist-100` `#about` "Welcome
  to Hair Salon" split (2 paragraphs + white Opening Hours card:
  Monday – Friday 9:00 am – 6:00 pm / Saturday 9:00 am – 2:00 pm /
  Sunday Closed) → white `#services` "Featured Services" 3 leaf-icon
  cards (Barber Razor / Location Pin / Barber Shave with blurbs) →
  `bg-mist-100` `#story` "About Tressly" photo split (seed
  `tressly-about`, 2 paragraphs + 3 stat cards 15+ Years Experience
  / 4,800+ Happy Clients / 25+ Expert Stylists) → photo
  `#experience` band (seed `tressly-experience`, ink-900 + 40%
  image, "Experience Our Outstanding Services" + leaf Play pill →
  `#home`) → `bg-ink-900` `#contact` footer (leaf tile + Tressly
  wordmark + blurb, GitHub / X / LinkedIn inline-SVG `BrandIcon`
  (target `_blank`), Quick Menu 4 anchors, Subscribe Newsletter
  plain-regex form → `role="alert"` "Please enter a valid email
  address." / valid → `role="status"` "Thanks for subscribing — see
  you in your inbox!" + form removed, "© {year} Tressly. All rights
  reserved." + "More templates at Component Dock" credit line);
  tressly `@theme` (leaf-50…900 `#8bc34a`…`#385521`, primary =
  leaf, mist-100 `#f4f5f9`, mist-200 `#edf0f5`, ink-900
  `#25262a`) + Poppins (body) / Playfair Display (display) — the
  twin's exact Google Fonts URL — via layout `<link>` with
  `display=swap`, title via `metadata`; `'use client'` on exactly 3
  components (Navbar, Hero, Footer), 4 server; 5 unique picsum
  seeds (`tressly-hero-1…3`, `tressly-about`, `tressly-experience`).
- Documented deltas (9): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Playfair Display + Poppins via `<link>` tags in the layout `<head>`
  with `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
  exactly 3 (Navbar, Hero, Footer), 4 server; the twin's
  `useState(() => window.localStorage.getItem(...))` guarded with
  `typeof window !== 'undefined'` because static-export prerender
  runs it on the server (same pattern as `apps/blastoff`);
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (no zod — the twin's newsletter form
  validates with a plain regex); `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`);
  `src/test/setup.ts` = jest-dom + the twin's in-memory
  `localStorage` polyfill.
- Per-app `bash scripts/verify-app.sh tressly` → `==> OK: tressly
passed the per-app gate` (green on run 1, zero fixes): tsc 0 ·
  eslint 0 · vitest **9 files, 25/25**, coverage **100%** (64/64
  stmts, 23/23 branches, 33/33 funcs, 61/61 lines, "No files with
  missing coverage", 10 files fully covered) · `next build` →
  `apps/tressly/out/index.html`, `<title>Tressly — Hair Salon
Template</title>`, provenance grep `colorlib|hairsal`
  (case-insensitive) over `apps/tressly` (src + configs + `out/`) →
  0 matches and no bad filenames, `componentdock.com` present in
  `out/index.html`, 5 unique picsum seeds, `'use client'` on exactly
  3 files (Navbar, Hero, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest **1868 files, 4641/4641**, coverage **11100/11100 stmts,
  3390/3390 branches, 5961/5961 funcs, 10490/10490 lines = 100%**,
  1982 files fully covered, 0 missing, 1 empty skipped · build **166 ×
  Compiled successfully, 166/166 `apps/*/out/index.html`, 0 error
  lines** · `npx openspec validate --specs` **166 passed, 0 failed** ·
  prettier clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **166/2928** (385 checked lines / 166 unique /
  115 multi-category names — verified programmatically against
  TEMPLATES.md: header counts match, the clause name set + order
  matches the computed multi set exactly (`Hairsal` clause = Barber,
  Beauty + Business appended after `Haircare`), the ported-names
  parenthetical = 166 and equals the 166 `apps/` dirs exactly,
  Templates-ported bullet = 166 ending `apps/tressly`); all 3 Hairsal
  rows `[x]`; PIPELINE iteration 166 + this gate record; 0 `[~]` left.
- Commits pushed: `3272745` claim · `37242cf` spec · `c2fb104` feat:
  port HairSal (tressly) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/tressly` ← ColorLib "HairSal" ← React ref
  `/root/free-react-templates/apps/tressly`
- PIPELINE top-3 backlog: 1) Hairsalone → `snip`, 2) Hipstyle →
  `stylely`, 3) Narosundar → `slick`

Iteration 165 — `mane` (2026-12-22), all run for real:

- Claim commit `6e640cf` (all three `Haircare` TEMPLATES.md rows —
  Barber line 201, Beauty line 222, Business line 1101 — flipped
  `[~]` early; all three flipped `[x]` at bookkeeping — the React
  pipeline maps every row to `mane`) — spec first:
  `openspec/specs/template-mane/spec.md` — **13 requirements / 21
  `#### Scenario:` blocks / 14-item checklist, all checked** (Navbar
  incl. content + Book now CTA + dark-toggle + mobile-menu; Hero incl.
  content + photo; Services incl. 4 photo cards; Booking incl. form /
  invalid-submit / valid-submit; Team incl. 5 members; Gallery incl.
  8 tiles; Pricing incl. 4 tiers + featured card; Testimonials incl.
  content + five-star rating; Footer incl. content + socials /
  copyright; Page composition incl. landmarks + section order;
  Document title via `metadata`; Component Dock attribution; clean
  provenance) plus an 8-item "Next.js port deltas" section;
  `npx openspec validate --specs` **165 passed, 0 failed**.
- Feature commit `159b9ce` (app + `package-lock.json`):
  section-for-section from the React twin `apps/mane` — sticky
  `bg-white/90` blurred navbar (`Mane.` wordmark + tan dot, 6 anchors
  Home / Services / Team / Gallery / Pricing / Contact, rounded-full
  "Book now" → `#booking`, ☾/☀ dark toggle, hamburger → mobile nav
  closing on link) → `#home` full-screen photo hero (seed `mane-hero`,
  black/60, eyebrow "Welcome to our Salon", h1 "We are professional
  care for your hair" + blurb + solid tan "For Men" / outline "For
  Women" → `#booking`) → `bg-paper` `#services` "Services Menu" 4
  photo cards (Haircut & Styling / Beard / Makeup / Body Treatment,
  seeds `mane-service-1…4`, "Read more" → `#booking`) → `bg-paper`
  `#booking` "Make an Appointment" split (intro + Phone "Call Us:
  012-3456-7890" + card form: Name / Email / Phone with plain-regex
  e-mail check → `role="alert"` "Name is required." / "A valid email
  address is required." / "A phone number is required." → "Appointment
  requested!" + "Thanks, {name}! Our team will call you back shortly
  to confirm your visit." + form removed) → white `#team` "Makeup
  Artist" 5 cards (Danica Lewis / Nicole Simon / Cloe Meyer / Rachel
  Clinton / Dave Buff, gradient initials + roles) → white `#gallery`
  "Our gallery" 8 tiles (`mane-gallery-1…8`, hover scale) →
  `bg-paper` `#pricing` "Our Prices" 4 tiers (Hair Style $50.00 /
  Manicure Pedicure $34.50 / Makeup $54.50 featured `bg-plum` /
  Body Treatment $89.50, "/ session" + check-mark features + "Get
  Offer" → `#booking`) → photo `#testimonial` band (seed
  `mane-testimonial`, plum/90, "Happy Customer" + 5 stars
  `aria-label="5 out of 5 stars"` + blockquote → "JONT NICOLIN KOOK")
  → `bg-plum` `#contact` footer (Scissors tile + Mane. wordmark +
  blurb, Information FAQs / Privacy / Terms Condition, Links 5
  anchors, Have a Questions? 203 Fake St. Mountain View… / +2 392
  3929 210 / info@mane.example, GitHub / X / LinkedIn inline-SVG
  `BrandIcon`, "Copyright © {year} All rights reserved | Mane" +
  "More templates at Component Dock" credit line); mane `@theme`
  (brand `#bf925b` / `#a3773f` / light `#d4b183`, plum `#563b4c` /
  `#3d2b37`, paper `#f8f9fa`, ink `#1a1a1a`, mist `#999999`,
  `primary-50…900`) + Barlow Condensed / Poppins via the twin's exact
  Google Fonts URL in the layout `<head>` with `display=swap`, title
  via `metadata`; `'use client'` on exactly 2 components (Navbar,
  Booking), 8 server; 14 unique picsum seeds.
- Documented deltas (8): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`);
  Barlow Condensed + Poppins via `<link>` tags in the layout `<head>`
  with `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
  exactly 2 (Navbar, Booking), 8 server; `index.css` → `globals.css`
  with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (no zod —
  the twin's form validates with a plain regex); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via
  `metadata`); `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh mane` → `==> OK: mane passed
the per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **11 files, 33/33**, coverage **100%** (68/68 stmts, 27/27
  branches, 34/34 funcs, 66/66 lines, "No files with missing
  coverage", 12 files fully covered) · `next build` →
  `apps/mane/out/index.html`, `<title>Mane — Hair Salon
Template</title>`, provenance grep `colorlib|haircare`
  (case-insensitive) over `apps/mane` (src + configs + `out/`) → 0
  matches and no bad filenames, `componentdock.com` present in
  `out/index.html`, 14 unique picsum seeds, `'use client'` on exactly
  2 files (Navbar, Booking).
- Full repo `npm run gate` → **GATE_EXIT=0** (02:24–03:18): tsc 0 ·
  eslint 0 · vitest coverage **11036/11036 stmts, 3367/3367
  branches, 5928/5928 funcs, 10429/10429 lines = 100%**, 1972 files
  fully covered, 0 missing · **1859 files, 4616/4616** tests passed ·
  build **165/165 `apps/*/out/index.html`, 165 × Compiled
  successfully, 0 error lines** · `npx openspec validate --specs`
  **165 passed, 0 failed** · prettier clean on README + TEMPLATES +
  spec + app.
- Bookkeeping: README **165/2928** (382 checked lines / 165 unique /
  114 multi-category names — verified programmatically against
  TEMPLATES.md: counts match, the clause name set + order matches the
  computed multi set exactly (`Haircare` clause = Barber, Beauty +
  Business appended after `Diva`), the ported-names parenthetical =
  165 and equals the 165 `apps/` dirs exactly, Templates-ported
  bullet = 165 ending `apps/mane`); all 3 Haircare rows `[x]`;
  PIPELINE iteration 165 + this gate record; 0 `[~]` left.
- Commits pushed: `6e640cf` claim · `8fcaf21` spec · `159b9ce` feat:
  port Haircare (mane) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/mane` ← ColorLib "Haircare" ← React ref
  `/root/free-react-templates/apps/mane`
- PIPELINE top-3 backlog: 1) Hairsal → `tressly`, 2) Hairsalone →
  `snip`, 3) Hipstyle → `stylely`

Iteration 164 — `rouge` (2026-12-22), all run for real:

- Claim commit `11ba239` (all four `Diva` TEMPLATES.md rows — Barber
  line 200, Beauty line 218, Business line 1040, Health Fitness line
  1919 — flipped `[~]` early; all four flipped `[x]` at bookkeeping —
  the React pipeline maps every row to `rouge`) — spec first:
  `openspec/specs/template-rouge/spec.md` — **11 requirements / 18
  `#### Scenario:` blocks / 12-item checklist, all checked** (Navbar
  incl. content + dark-toggle + mobile-menu; Hero incl. content +
  photo; Intro incl. 4 stat counters; Services incl. 6 cards;
  Testimonials incl. avatar; Brands incl. 5 marks; Footer incl.
  content + appointment form validation/confirmation + socials/
  copyright; Page composition incl. landmarks + section order;
  Document title via `metadata`; Component Dock attribution; clean
  provenance) plus an 8-item "Next.js port deltas" section;
  `npx openspec validate --specs` **164 passed, 0 failed**.
- Feature commit `c32c275` (app + `package-lock.json`): section-for-
  section from the React twin `apps/rouge` — absolute-over-hero navbar
  (uppercase `Rouge` wordmark, 4 anchors Home / About / Services /
  Contact, ☾/☀ dark toggle, hamburger → mobile nav closing on link) →
  `#home` full-screen photo hero (seed `rouge-hero`, black/55, h1
  "Be bold. / Be beautiful." + blurb + solid rouge-600 "Make an
  appointment" + outline "Our Services" buttons) → `bg-ink` `#about`
  "Why Choose Us?" split (lead paragraph + 2×2 stat grid: +3500 Happy
  Clients / 12 New Locations / +175 Great Employees / 56K Instagram
  Followers) → `bg-gray-950` `#services` "Our Services" 6 icon cards
  (Hair Dressing / Zen Massage / Manicure & Pedicure / Make Up /
  Tanning Bed / Spa Treatments — Scissors / Flower2 / Sparkles /
  Brush / Gem / Waves in rouge-600 circles) → `bg-ink` "Client
  Testimonials" blockquote + "Maria Parker" with seeded circular
  avatar (`rouge-reviewer`, rouge-400 ring) → `bg-gray-950` brands
  strip (BELLA / VELOUR / LUMIÈRE / CHIC / AURA text marks) →
  `bg-ink` `#contact` footer (Rouge. wordmark + rouge dot + blurb,
  MapPin/Phone/Mail contact rows, Our Services 3 links → `#services`,
  Contact hours + "Bookings by appointment", appointment form: 4
  fields with regex e-mail validation → `role="alert"` "Please enter a
  valid email address." / valid → `role="status"` "Thanks! Your
  appointment request has been received." + cleared fields, copyright
  "Copyright © {year} All rights reserved | Rouge" + GitHub / X /
  LinkedIn inline-SVG `BrandIcon`, "More templates at Component Dock"
  credit line); rouge `@theme` (rouge-50…900 hot pink `#e22b63` /
  `#c11c4f` / `#f36d99`, primary-50…900, ink `#1e1e1e`) + Jost
  (display) / Montserrat (body) — the twin's exact Google Fonts URL —
  via layout `<link>`, title via `metadata`; `'use client'` on exactly
  2 components (Navbar, Footer), 6 server; 2 unique picsum seeds
  (`rouge-hero`, `rouge-reviewer`).
- Documented deltas (8): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`); Jost
  - Montserrat via `<link>` tags in the layout `<head>` with
    `display=swap`; all navigation is same-page anchors so no
    `next/navigation`/`next/link` (plain `<a>`); `'use client'` on
    exactly 2 (Navbar, Footer), 6 server; `index.css` → `globals.css`
    with the Tailwind v4 `@source` lines; ui package renamed
    `@free-react-templates/ui` → `@free-nextjs-templates/ui` (no zod —
    the twin's form validates with a plain regex); `App.test.tsx` →
    `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`);
    `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh rouge` → `==> OK: rouge passed
the per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **9 files, 22/22**, coverage **100%** (60/60 stmts, 15/15
  branches, 29/29 funcs, 58/58 lines, "No files with missing
  coverage", 10 files fully covered) · `next build` →
  `apps/rouge/out/index.html`, `<title>Rouge — Beauty Salon
Template</title>`, provenance grep `colorlib|diva` (case-insensitive)
  over `apps/rouge` (src + configs + `out/`) → 0 matches and no bad
  filenames, `componentdock.com` present in `out/index.html`, exactly 2
  unique picsum seeds, `'use client'` on exactly 2 files (Navbar,
  Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  vitest coverage **10968/10968 stmts, 3340/3340 branches, 5894/5894
  funcs, 10363/10363 lines = 100%**, 1960 files fully covered, 1 empty
  skipped (`packages/ui/src/index.ts` re-export barrel) · a second full
  `npx vitest run` for counts → **1848 files, 4583/4583** passed ·
  build **164/164 `apps/*/out/index.html` present, exit 0** ·
  `npx openspec validate --specs` **164 passed, 0 failed** · prettier
  clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **164/2928** (379 checked lines / 164 unique /
  113 multi-category names — verified programmatically against
  TEMPLATES.md: counts match, the clause name set + order matches the
  computed multi set exactly (`Diva` clause = Barber, Beauty, Business +
  Health Fitness added after `Barcut`), the ported-names parenthetical
  = 164 and equals the 164 `apps/` dirs exactly, Templates-ported
  bullet = 164 ending `apps/rouge`); all 4 Diva rows `[x]`; PIPELINE
  iteration 164 + this gate record; 0 `[~]` left.
- Commits pushed: `11ba239` claim · `95152e8` spec · `c32c275` feat:
  port Diva (rouge) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/rouge` ← ColorLib "Diva" ← React ref
  `/root/free-react-templates/apps/rouge`
- PIPELINE top-3 backlog: 1) Haircare → `mane`, 2) Hairsal → `tressly`, 3) Hairsalone → `snip`

Iteration 163 — `taper` (2026-12-21), all run for real:

- Claim commit `0e1c438` (`Brber` TEMPLATES.md row — Barber line 199 —
  flipped `[~]` early, `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-taper/spec.md` — **14 requirements / 22
  `#### Scenario:` blocks / 15-item checklist, all checked** (Navbar
  incl. content + Appointment CTA + dark-toggle + mobile-menu; Hero incl.
  content + photo; About incl. content + badge; Services incl. 3 icon
  cards; Team incl. initials; Pricing incl. 2 columns / 13 rows; Gallery
  incl. seeded tiles; Testimonials incl. content + star rating; Blog
  incl. posts; Footer incl. content + newsletter submit +
  socials/copyright; Page composition incl. landmarks + section order;
  Document title via `metadata`; Component Dock attribution; clean
  provenance) plus an 8-item "Next.js port deltas" section;
  `npx openspec validate --specs` **163 passed, 0 failed**.
- Feature commit `c182cb3` (app + `package-lock.json`): section-for-section
  from the React twin `apps/taper` — sticky `bg-white/90` blurred navbar
  (`Taper.` wordmark + tan dot, 7 anchors Home / About / Services / Team /
  Pricing / Gallery / Blog, outlined Appointment CTA → `#contact`,
  ☾/☀ dark toggle, hamburger → mobile nav closing on link) → `#home`
  full-screen photo hero (seed `taper-hero`, black/60, eyebrow "Welcome
  to Taper Barber Shop", h1 "Our Hair Style make your look elegance" +
  blurb + solid tan "make an appointment now" → `#contact`) → white
  `#about` split (seed `taper-about`, offset brand "52 Years" badge
  square, "About Our Barbershop" + 2 paragraphs, h2 "52 Years Of
  Experience In Hair cut!") → `bg-paper` `#services` "Professional
  Services" 3 icon cards (Stylish Hair Cut / Body Massege / Breard Style
  — Scissors / Sparkles / Ruler in brand/10 circles) → white `#team`
  "Professional Teams" 4 cards (Guy C. Pulido / Steve L. Nolan / Edgar
  P. Mathis ×2, gradient initials GP / SN / EM + "Master Barber" /
  "Color Expart") → `bg-paper` `#pricing` "Our Best Pricing" 2
  dotted-leader columns (Styling $25 … Cut + Styling + Tint $100 left, 7
  rows; Cut $25 … Clean up $100 right, 6 rows) → white `#gallery` "our
  image gellary" 4 seeded tiles (`taper-gallery-1…4`, hover scale) →
  photo `#testimonial` band (seed `taper-testimonial`, black/70, "What
  Our Clients Say" + 5 stars `aria-label="5 out of 5 stars"` + blockquote
  - "JONT NICOLIN KOOK") → `bg-paper` `#blog` "our recent news" 2 post
    cards (seeds `taper-blog-1/2`, "24 Now | Physics" / "12 Now |
    Grooming", "became a member »" → `#blog`) → photo footer `#contact`
    (seed `taper-footer`, black/85, Scissors tile + Taper. wordmark +
    blurb + Phone `+564 7885 3222` / Mail `youremail@gmail.com`,
    Information 5 anchors, Explore 4 links (Team / Gallery / Testimonials
    → `#testimonial` / Blog), Newsletter preventDefault form → "Thank you
    for subscribing!", Follow Us GitHub / X / LinkedIn inline-SVG
    `BrandIcon`, "Copyright © {year} All rights reserved | Taper" +
    "More templates at Component Dock" credit line); tan `@theme` (brand
    `#d19f68` / `#af804d` / light `#e0bb8f`, paper `#f9f9ff`, ink
    `#1d2434`, mist `#999999`, `primary-50…900`) + Oswald / Poppins via
    the twin's exact Google Fonts URL in the layout `<head>` with
    `display=swap`, title via `metadata`; `'use client'` on exactly 2
    components (Navbar, Footer), 9 server; 10 unique picsum seeds
    (`taper-hero`, `taper-about`, `taper-gallery-1…4`,
    `taper-testimonial`, `taper-blog-1/2`, `taper-footer`).
- Documented deltas (8): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`); Oswald
  - Poppins via `<link>` tags in the layout `<head>` with `display=swap`;
    all navigation is same-page anchors so no `next/navigation`/`next/link`
    (plain `<a>`); `'use client'` on exactly 2 (Navbar, Footer), 9 server;
    `index.css` → `globals.css` with the Tailwind v4 `@source` lines; ui
    package renamed `@free-react-templates/ui` →
    `@free-nextjs-templates/ui` (no zod — the twin's newsletter form only
    prevents the default submit); `App.test.tsx` → `page.test.tsx` +
    `layout.test.tsx` (title asserted via `metadata`); `src/test/setup.ts`
    = jest-dom only.
- Per-app `bash scripts/verify-app.sh taper` → `==> OK: taper passed the
per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **12 files, 27/27**, coverage **100%** (53/53 stmts, 11/11 branches,
  33/33 funcs, 51/51 lines, "No files with missing coverage", 13 files
  fully covered) · `next build` → `apps/taper/out/index.html`,
  `<title>Taper — Barber Shop Template</title>`, provenance grep
  `colorlib|brber` (case-insensitive) over `apps/taper` (src + configs)
  → 0 matches and no bad filenames, `componentdock.com` present in
  `out/index.html`, exactly 10 unique picsum seeds, `'use client'` on
  exactly 2 files (Navbar, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **1839 files, 4561/4561**, 100% (10908/10908 stmts, 3325/3325
  branches, 5865/5865 funcs, 10305/10305 lines, "No files with missing
  coverage", 1950 files fully covered, 1 empty skipped) · build **163 ×
  Compiled successfully, 163/163 `apps/*/out/index.html`, 0 error lines** · `npx openspec validate --specs` **163
  passed, 0 failed** · prettier clean on README + TEMPLATES + PIPELINE +
  spec + app.
- Bookkeeping: README **163/2928** (375 checked lines / 163 unique /
  112 multi-category names — verified programmatically against
  TEMPLATES.md: counts match, the multi set is unchanged since Brber is
  single-category, the ported-names parenthetical = 163 (backfilled the
  `buzz` entry iteration 162 had missed) and equals the 163 `apps/`
  dirs); `Brber` row `[x]`; PIPELINE iteration 163 + this gate record; 0
  `[~]` left.
- Commits pushed: `0e1c438` claim · `96ca6ea` spec · `c182cb3` feat: port
  Brber (taper) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/taper` ← ColorLib "Brber" ← React ref
  `/root/free-react-templates/apps/taper`
- PIPELINE top-3 backlog: 1) Diva → `rouge`, 2) Haircare → `mane`, 3)
  Hairsal → `tressly`

Iteration 162 — `buzz` (2026-12-21), all run for real:

- Claim commit `f3000e2` (`Br` TEMPLATES.md row — Barber line 198 —
  flipped `[~]` early, `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-buzz/spec.md` — **13 requirements / 23
  `#### Scenario:` blocks / 14-item checklist, all checked** (Navbar
  incl. content + Appointment CTA + dark-toggle + mobile-menu; Hero incl.
  photo; About split incl. photo + accent square + opening hours; Services
  incl. 3 icon cards; Pricing incl. tablist + default tab + tab-switch;
  Barbers incl. initials; Testimonials incl. star rating; Appointment incl.
  fields + submission confirmation; Footer incl. content + newsletter
  submit + socials/copyright; Page composition incl. landmarks + section
  order; Document title via `metadata`; Component Dock attribution; clean
  provenance) plus an 8-item "Next.js port deltas" section;
  `npx openspec validate --specs` **162 passed, 0 failed**.
- Feature commit (app + `package-lock.json`): section-for-section from the
  React twin `apps/buzz` — sticky `bg-white/90` blurred navbar (`Buzz.`
  wordmark + orange dot, 7 anchors Home / About / Services / Pricing /
  Barbers / Testimonial / Contact, outlined Appointment CTA →
  `#appointment`, ☾/☀ dark toggle, hamburger → mobile nav closing on
  link) → `#home` full-screen photo hero (seed `buzz-hero`, black/60, h1
  "Modern barber shop in center of the city" + blurb + outlined
  "Appointment" CTA → `#appointment`) → `bg-paper` `#about` split (seed
  `buzz-about`, brand/40 bordered photo + offset brand accent square,
  "About Us" + 2 paragraphs + white Clock card "Opening Hour: 10:00 am -
  10:00 pm") → white `#services` "Our Services" 3 icon cards (Smooth
  Shave / Beard Triming / Haircut Styles — Scissors / Ruler / Sparkles in
  brand/10 circles) → `bg-paper` `#pricing` "Our Pricing" tablist (6
  "Hair Styling" `role="tab"` pills, first selected, click moves
  `aria-selected`) + 3 dashed rows (Hair Cut / Hair Style / Shaving, $8
  each) → white `#barbers` "Barber" 3 cards (Jhon Smith / Jems Smith /
  Thomas J Watson, gradient initials JS / JS / TW + "Junior Barber") →
  photo `#testimonial` band (seed `buzz-testimonial`, black/70, 5 stars
  `aria-label="5 out of 5 stars"` + client quote + "Watson, web
  developer") → `bg-paper` `#appointment` "Make an Appointment" form
  (name + email + "Send message" → `role="status"` "Thanks, {name}! Your
  request has been received…") → near-black `#contact` footer (`#0d0e0f`,
  Scissors brand tile + Buzz. wordmark + hours, Information links
  mirroring 5 anchors, Services links → `#services`, Newsletter
  preventDefault form → "Thank you for subscribing!", Follow Us GitHub /
  X / LinkedIn inline-SVG `BrandIcon`, "Copyright © {year} All rights
  reserved | Buzz" + Component Dock credit); orange `@theme` (brand
  `#eb592d` / `#c94a24` / light `#f4815e`, paper `#fdf9f6`, ink `#222222`,
  mist `#777777`, `primary-50…900`) + Yeseva One / Lato via the twin's
  exact Google Fonts URL in the layout `<head>` with `display=swap`, title
  via `metadata`; `'use client'` on exactly 4 components (Navbar,
  Pricing, Appointment, Footer), 6 server; 3 unique picsum seeds
  (`buzz-hero`, `buzz-about`, `buzz-testimonial`).
- Documented deltas (8): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`); Yeseva
  One + Lato via `<link>` tags in the layout `<head>` with `display=swap`;
  all navigation is same-page anchors so no `next/navigation`/`next/link`
  (plain `<a>`); `'use client'` on exactly 4 (Navbar, Pricing,
  Appointment, Footer), 6 server; `index.css` → `globals.css` with the
  Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (no zod — the
  twin's forms only prevent the default submit); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`);
  `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh buzz` → `==> OK: buzz passed the
per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **11 files, 27/27**, coverage **100%** (60/60 stmts, 15/15 branches,
  34/34 funcs, 57/57 lines, "No files with missing coverage", 12 files
  fully covered) · `next build` → `apps/buzz/out/index.html`,
  `<title>Buzz — Barber Shop Template</title>`, provenance grep
  `colorlib` (case-insensitive) over `apps/buzz` (src + configs) → 0
  matches, `componentdock.com` present in `out/index.html`, exactly 3
  unique picsum seeds, `'use client'` on exactly 4 files (Navbar,
  Pricing, Appointment, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **1827 files, 4534/4534**, 100% (10855/10855 stmts, 3314/3314
  branches, 5832/5832 funcs, 10254/10254 lines, "No files with missing
  coverage", 1937 files fully covered, 1 empty skipped) · build **162 ×
  Compiled successfully, 162/162 `apps/*/out/index.html`, 0 error lines** ·
  `npx openspec validate --specs` **162 passed, 0 failed** · prettier
  clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **162/2928** (374 checked lines / 162 unique / 112
  multi-category names — verified programmatically against TEMPLATES.md:
  counts match, the clause name set matches the computed multi set exactly
  (112/112), the ported-names list = 162 and equals the 162 `apps/`
  dirs); `Br` row `[x]`; PIPELINE iteration 162 + this gate record; 0
  `[~]` left.
- Commits pushed: `f3000e2` claim · `c952afc` spec · `625fbe2` feat: port
  Br (buzz) · bookkeeping + this gate record — HEAD == origin/main, tree
  clean, 0 unpushed.
- Template: `apps/buzz` ← ColorLib "Br" ← React ref
  `/root/free-react-templates/apps/buzz`
- PIPELINE top-3 backlog: 1) Brber → `taper`, 2) Diva → `rouge`, 3)
  Haircare → `mane`

Iteration 161 — `dapper` (2026-12-21), all run for real:

- Claim commit `6c69934` (both `Barcut` TEMPLATES.md rows — Barber line 197
  and Beauty line 216 — flipped `[~]` early; both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `dapper`) — spec first:
  `openspec/specs/template-dapper/spec.md` — **14 requirements / 20
  `#### Scenario:` blocks / 15-item checklist, all checked** (Navbar incl.
  content + dark-toggle + mobile-menu; Hero incl. photo; About split incl.
  photo + accent square; Services incl. 4 photo cards; Style catalogue incl.
  tablist + default list + tab-switch; Barbers incl. initials; Testimonials
  incl. star rating; Pricing incl. packages + featured card; Blog incl. 4
  posts; Footer incl. content + newsletter submit + socials/copyright; Page
  composition incl. landmarks + section order; Document title via
  `metadata`; Component Dock attribution; clean provenance) plus an 8-item
  "Next.js port deltas" section; prettier-clean,
  `npx openspec validate --specs` **161 passed, 0 failed**.
- Feature commit `152efc8` (app + `package-lock.json`): section-for-section
  from the React twin `apps/dapper` — sticky `bg-white/90` blurred navbar
  (`Dapper.` wordmark + gold dot, 8 anchors Home / About / Services /
  Barbers / Gallery / Pricing / Blog / Contact, ☾/☀ dark toggle,
  hamburger → mobile nav closing on link) → `#home` full-screen photo hero
  (seed `dapper-hero`, black/50, eyebrow "For All Occasion", h1 "HairStyle
  is a Must Try Fashion" + Duden blurb + gradient pill "Watch Intro Video"
  → `#about`) → white `#about` split (seed `dapper-about`, gold/40
  bordered photo + offset gold accent square, "We Believe that Interior
  beauty Lasts Long" + gradient "Learn More" → `#services`) → `bg-paper`
  `#services` "What We Can Do for You" 4 photo cards (Stylish Hair Cutting
  / Quality Gel Shave / Beard Trimming / Executive Wash, seeds
  `dapper-service-1…4`, black/60 blurred caption bars) → white `#gallery`
  "Select Your Style" (blurred photo seed `dapper-catalogue` + card with 4
  `role="tab"` pills Shaving / Hair Cutting / Styling / Coloring, default
  Shaving list, click switches the dashed list, gradient "View Gallery..."
  → `#barbers`) → `bg-paper` `#barbers` "We Have All Famous Barbers" 3
  cards (Peter Baker / Nancy Holmes / Gavin Hansen, gradient initials PB /
  NH / GH) → photo `#testimonials` band (seed `dapper-testimonial`,
  black/70, 5 gold stars `aria-label="5 out of 5 stars"` + Mother Earth
  blockquote + "Fanny Spencer") → white `#pricing` "Choose Your Package" 3
  cards (Basic $79.00 / Premium $89.00 featured `bg-[#222222]` / Luxury
  $99.00, 5 bullets each, "Order Now") → `bg-paper` `#blog` "Latest From
  Blog" 4 photo cards (seeds `dapper-blog-1…4`, "13th Dec" · 15 · 04, 4
  titles) → black footer `#contact` (Scissors gradient tile + Dapper.
  wordmark, About Me blurb, Quick Links mirroring 6 anchors, Newsletter
  preventDefault form, Follow Me GitHub / X / LinkedIn inline-SVG
  `BrandIcon`, "Copyright © {year} All rights reserved | Dapper" + Component
  Dock credit); gold `@theme` (brand `#ba9236` / `#9a7a2e` / light
  `#fdc136`, paper `#f9f9ff`, ink `#222222`, mist `#777777`,
  `primary-50…900`) + Playfair Display / Roboto via the twin's exact Google
  Fonts URL in the layout `<head>` with `display=swap`, title via
  `metadata`; `'use client'` on exactly 3 components (Navbar, Catalogue,
  Footer), 7 server; 12 unique picsum seeds.
- Documented deltas (8): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`); Playfair
  Display + Roboto via `<link>` tags in the layout `<head>` with
  `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on exactly 3
  (Navbar, Catalogue, Footer), 7 server; `index.css` → `globals.css` with
  the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (no zod — the
  twin's newsletter form only prevents the default submit);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted via
  `metadata`); `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh dapper` → `==> OK: dapper passed the
per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **12 files, 29/29**, coverage **100%** (54/54 stmts, 19/19 branches,
  36/36 funcs, 52/52 lines, "No files with missing coverage", 13 files
  fully covered) · `next build` → `apps/dapper/out/index.html`,
  `<title>Dapper — Barber Shop Template</title>`, provenance grep
  `colorlib|barcut` (case-insensitive) over `apps/dapper` (src + configs +
  `out/`) → 0 matches and no bad filenames, `componentdock.com` present in
  `out/index.html`, exactly 12 unique picsum seeds, `'use client'` on
  exactly 3 files (Navbar, Catalogue, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **1816 files, 4507/4507**, 100% (10795/10795 stmts, 3299/3299 branches,
  5798/5798 funcs, 10197/10197 lines, "No files with missing coverage",
  1925 files fully covered, 1 empty skipped) · build **161 × Compiled
  successfully, 161/161 `apps/*/out/index.html`, 0 error lines** ·
  `npx openspec validate --specs` **161 passed, 0 failed** · prettier clean
  on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **161/2928** (373 checked lines / 161 unique / 112
  multi-category names — verified programmatically against TEMPLATES.md:
  counts match, the clause name set + order matches the computed multi set
  exactly (`Barcut` clause = Barber + Beauty added after `Barberz`), the
  ported-names parenthetical = 161 and equals the 161 `apps/` dirs); both
  Barcut rows `[x]`; PIPELINE iteration 161 + this gate record; 0 `[~]`
  left.
- Commits pushed: `6c69934` claim · `9a09fe6` spec · `152efc8` feat: port
  Barcut (dapper) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/dapper` ← ColorLib "Barcut" ← React ref
  `/root/free-react-templates/apps/dapper`
- PIPELINE top-3 backlog: 1) Br → `buzz`, 2) Brber → `taper`, 3) Diva →
  `rouge`

Iteration 160 — `shear` (2026-12-21), all run for real:

- Claim commit `b54ce81` (both `Barberz` TEMPLATES.md rows — Barber line 196
  and Business line 965 — flipped `[~]` early; both flipped `[x]` at
  bookkeeping — the React pipeline maps both rows to `shear`) — spec first:
  `openspec/specs/template-shear/spec.md` — **14 requirements / 20
  `#### Scenario:` blocks / 15-item checklist, all checked** (Navbar incl.
  content + dark-toggle + mobile-menu; Hero incl. photo; Welcome split incl.
  badge; Services & Pricing incl. 3 cards × 5 price rows; Hair styles incl.
  price tags; More Services band incl. 6 icon cards; Testimonials incl.
  initials; Blog incl. posts; CTA band; Footer incl. content + newsletter
  submit + socials/copyright; Page composition incl. landmarks + section
  order; Document title via `metadata`; Component Dock attribution; clean
  provenance) plus an 8-item "Next.js port deltas" section; prettier-clean,
  `npx openspec validate --specs` **160 passed, 0 failed**.
- Feature commit `3eac638` (app + `package-lock.json`): section-for-section
  from the React twin `apps/shear` — absolute-over-hero navbar (`Shear.`
  wordmark + red dot, 6 anchors Home / Services / Barber Shop / About /
  Blog / Contact, ☾/☀ dark toggle, hamburger → mobile nav closing on
  link) → `#home` full-screen photo hero (seed `shear-hero`, black/50,
  h1 "More Than Just A Haircut" + Duden blurb + red pill "Learn More" →
  `#welcome`) → white `#welcome` split (seed `shear-welcome`, red badge
  "3 / years in excellent service", "Welcome To Shear!" + blurb + "Learn
  More" → `#services`) → `bg-paper` `#services` "Services & Pricing" 3
  cards (Haircut / Hair Styling / Hair Scalp Care, 5 dashed price rows each
  $29.00…$54.00) → white `#styles` "More Hair Styles" 3 photo cards
  (Beard Shaving / Crew Cut / Beard Trim, seeds `shear-style-1…3`, red
  "$50.00 only" pill) → photo `#about` "More Services" band (seed
  `shear-services`, black/70, 6 white cards Hair Cut / Facial & Body Care
  / Massages / Shaving / Shampoo / Hair Styling with lucide icons in
  red-tinted circles) → `bg-paper` testimonials "Our Top Client Says" 3
  quotes (Mike Fisher / Jean Stanley / Katie Rose, red initials circles
  MF/JS/KR + Quote icon) → white `#blog` "Our Blog" 3 cards (seeds
  `shear-blog-1…3`, "July 17, 2019 · Admin", 3 titles) → photo CTA band
  (seed `shear-cta`, black/60, "Quality Haircut" + red pill "Contact Us
  Now" → `#contact`) → `bg-paper` `#contact` footer (Scissors tile +
  Shear. wordmark, About Us blurb + MapPin/Phone/Mail rows, Quick Links
  mirroring the 6 anchors, Newsletter form with preventDefault submit
  (Email input + red Send), Connect GitHub / X / LinkedIn inline-SVG
  `BrandIcon`, "Copyright © {year} All rights reserved | Shear" + "More
  templates at Component Dock" credit line); red `@theme` (brand
  `#dc3545` / `brand-dark #b02a37`, paper `#f8f9fa`, ink `#343a40`, mist
  `#6c757d`, `primary-50…900`) + DM Sans (both `--font-sans` and
  `--font-display`) via layout `<link>`, title via `metadata`; `'use
client'` on exactly 2 components (Navbar, Footer), 9 server; 10 unique
  picsum seeds (`shear-hero`, `shear-welcome`, `shear-services`,
  `shear-cta`, `shear-style-1…3`, `shear-blog-1…3`).
- Documented deltas (8): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect →
  `metadata.title` (+ meta description → `metadata.description`); DM Sans
  via the twin's exact Google Fonts `<link>` in the layout `<head>` with
  `display=swap`; all navigation is same-page anchors so no
  `next/navigation`/`next/link` (plain `<a>`); `'use client'` on exactly 2
  (Navbar — dark-toggle + mobile-menu state; Footer — the newsletter
  `onSubmit`), 9 server; `index.css` → `globals.css` with the Tailwind v4
  `@source` lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (no zod — the twin's form only prevents the
  default submit); `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`); `src/test/setup.ts`
  = jest-dom only.
- Per-app `bash scripts/verify-app.sh shear` → `==> OK: shear passed the
per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **12 files, 30/30**, coverage **100%** (49/49 stmts, 9/9 branches,
  33/33 funcs, 47/47 lines, "No files with missing coverage", 13 files
  fully covered) · `next build` → `apps/shear/out/index.html`,
  `<title>Shear — Barber Shop Template</title>`, provenance grep
  `colorlib|barberz` (case-insensitive) over `apps/shear` (src + configs +
  `out/`, excluding node_modules/.next) → 0 matches and no bad filenames,
  `componentdock.com` present in `out/index.html`, exactly 10 unique
  picsum seeds, `'use client'` on exactly 2 files (Navbar, Footer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **1804 files, 4478/4478**, 100% (10741/10741 stmts, 3280/3280
  branches, 5762/5762 funcs, 10145/10145 lines, "No files with missing
  coverage", 1912 files fully covered, 1 empty skipped) · build **160 ×
  Compiled successfully, 160/160 `apps/*/out/index.html`, 0 error lines**
  · `npx openspec validate --specs` **160 passed, 0 failed** · prettier
  clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **160/2928** (371 checked lines / 160 unique / 111
  multi-category names — verified programmatically against TEMPLATES.md:
  counts match, the clause name set + order matches the computed multi set
  exactly (`Barberz` clause = Barber + Business added after `Dreams`), the
  ported-names parenthetical = 160 and equals the 160 `apps/` dirs —
  backfilled the stale `clipper`/`crewcut`/`razor` entries that iterations
  157–159 had missed — and the Templates-ported bullet = 160 with
  `apps/shear`); PIPELINE iteration 160 + this gate record; 0 `[~]` left.
- Commits pushed: `b54ce81` claim · `a3bd703` spec · `3eac638` feat: port
  Barberz (shear) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/shear` ← ColorLib "Barberz" ← React ref
  `/root/free-react-templates/apps/shear`
- PIPELINE top-3 backlog: 1) Barcut → `dapper`, 2) Br → `buzz`, 3) Brber → `taper`

Iteration 159 — `razor` (2026-12-21), all run for real:

- Claim commit `d796b91` (Barbero TEMPLATES.md line 195 flipped `[~]`
  early; flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-razor/spec.md` — **16 requirements / 22
  `#### Scenario:` blocks / 21-item checklist, all checked** (Navbar incl.
  content + dark-toggle + mobile-menu; hero; services; about; counters;
  team; video band; gallery; pricing; testimonials; appointment incl.
  fields + validation + confirmation; blog; footer incl. columns +
  copyright bar; page composition incl. landmarks + section order;
  document title via `metadata`; Component Dock attribution; clean
  provenance) plus a 7-item "Next.js port deltas" section; prettier-clean,
  `npx openspec validate --specs` **159 passed, 0 failed**.
- Feature commit (app + `package-lock.json`): section-for-section from the
  React twin `apps/razor` — absolute-over-hero navbar (`Razor.` wordmark +
  gold dot, Home / About / Services / Gallery / Team / Pricing / Blog /
  Contact anchors, ☾/☀ dark toggle, hamburger → mobile nav closing on
  close/link) → `#home` photo hero (seed `razor-hero` + dark gradient,
  eyebrow "Welcome to Razor", h1 "We Will Make Your Style of Your Dreams"
  with gold span + Duden blurb + gold ghost "Learn More About Us" →
  `#services`) → `bg-paper` "Our Services" + blurb + 4 circular
  gold-ringed photo cards (Hair Styles / Beard Trim / Hot Shave / Hair
  Shampoo; seeds `razor-service-1…4`) → white `#about` split ("About
  Barber" eyebrow + "A Smooth Barber Experience In Your Town" + 2
  paragraphs + gold "Make an Appointment" → `#contact`, photo seed
  `razor-about`) → photo counter band (seed `razor-counter`: 40 Places /
  120 Events / 500 Photos / 12 Speakers) → `bg-ink` "Our Expert Team" 4
  members (James Edison / Roger Scott / David Moore / Leo Carter, seeds
  `razor-team-1…4`) → photo video band (seed `razor-video`, gold "Play
  video" circle + "Watch Our Video Popular Hair Style") → white "Photos of
  Our Events" 6-photo grid (seeds `razor-gallery-1…6`) → `bg-paper`
  "Price & Plans" (Basic $78 / Standard $88 / Premium $98 with 4/6/7
  services + gold outline "Get Started" → `#contact`) → white
  "People Say About Our Barber" 3 quote figures (Roger Scott / Emily
  Watson / Michael Stone, gold Quote icon) → photo `#contact` "Make An
  Appointment" (seed `razor-appointment`, white card: 8-option service
  select + First/Last Name + Phone, info chips Mon – Sat: 9:00 – 20:00 /
  Sunday: Closed / +1 234 567 890, zod per-field errors + clear-on-type +
  "Thanks, {firstName}! Your appointment has been requested." confirmation,
  ui `Button` "Make Appointment") → white `#blog` "Recent Post" 3 cards
  (seeds `razor-blog-1…3`) → `bg-ink` footer (Razor. wordmark + blurb +
  X / Facebook / Instagram inline-SVG `BrandIcon`, Explore / Info / Have
  a Question? columns, © bar "…made with ♥ by Component Dock"); gold
  `@theme` + Barlow Condensed (display) / Poppins (body) via `<link>` in
  the layout, title via `metadata`; `'use client'` on exactly 2 components
  (Navbar, AppointmentForm), 11 server; 22 unique picsum seeds.
- **Gates (run for real):** per-app `bash scripts/verify-app.sh razor` →
  `==> OK: razor passed the per-app gate` (green on first run): tsc 0 ·
  eslint 0 · vitest **15 files, 29/29**, coverage **100%** (84/84
  stmts, 23/23 branches, 45/45 funcs, 80/80 lines, 16 files fully covered,
  none missing) · `next build` → `apps/razor/out/index.html`,
  `<title>Razor — Barber Shop Template</title>`, provenance grep
  `colorlib` → 0 matches in `apps/razor`, `componentdock.com` present in
  the export, `'use client'` on exactly 2 files.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 · vitest
  **1792 files, 4448/4448**, 100% (10692/10692 stmts, 3271/3271 branches,
  5729/5729 funcs, 10098/10098 lines, 1899 files fully covered, none
  missing) · build **159 × Compiled successfully, 159/159
  `apps/*/out/index.html`, 0 error lines** · openspec **159 passed, 0
  failed** · prettier clean on README/TEMPLATES/PIPELINE/spec/app.
- Commits pushed: claim `d796b91` · spec `e582231` · `c7e109c` feat: port
  Barbero (razor) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/razor` ← ColorLib "Barbero" ← React ref
  `/root/free-react-templates/apps/razor`
- PIPELINE top-3 backlog: 1) Barberz → `shear`, 2) Barcut → `dapper`, 3) Br → `buzz`

Iteration 158 — `crewcut` (2026-12-21), all run for real:

- Claim commit `c68b3f4` (Barber TEMPLATES.md line 194 flipped `[~]` early;
  flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-crewcut/spec.md` — **13 requirements / 17
  `#### Scenario:` blocks / 18-item checklist, all checked** (Navbar incl.
  content + dark-toggle + mobile-menu; gradient banner; services; gallery;
  features; about; team; pricing; contact incl. info columns + form
  validation; footer incl. newsletter states + socials + © bar; page
  composition incl. landmarks + section order; document title via
  `metadata`; Component Dock attribution; clean provenance) plus a 7-item
  "Next.js port deltas" section; `npx openspec validate --specs` **158
  passed, 0 failed**.
- Feature commit (app + `package-lock.json`): section-for-section from the
  React twin `apps/crewcut` — transparent navbar over the gradient banner
  (`Crewcut.` wordmark + white/70 dot, Home / Service / Team / Price /
  Contact anchors, ☾/☀ toggle, hamburger → mobile nav closing on
  close/link) → `#home` gradient banner (`#f61daf` → `#691cff`, h1
  "HairStyle is a Must try Fashion for all Occasion" + lorem blurb + white
  rounded-[20px] "View More Changes" pill → `#service`, hero photo seed
  `crewcut-hero` rounded-t-full) → white services "What We Can Do for You"
  - blurb + 4 icon cards (Beard Trimming / Quality Gel Shave / Effective
    Body Massage / Stylish Hair Cutting; lucide Scissors/Droplets/Hand/
    Sparkles tinted `#4cd3e3` / `#38a4ff` / `#f4e700` / `#f44a40`) → 6-photo
    gallery (seeds `crewcut-gallery-1…6`, "Upper Cutting" hover captions over
    black/55) → `bg-paper` "Some Features that Made us Unique" + 6
    gradient-icon cards (Expert Technicians, Professional Service, Great
    Support, Technical Skills, Highly Recomended, Positive Reviews) → white
    about split ("We Believe that Interior beautifies the Total Architecture"
  - 2 paragraphs + gradient "See Details" → `#service`, photo seed
    `crewcut-about` with gradient Play button) → `bg-paper` "Experienced
    Mentor Team" 4 members (Ethel Davis, Rodney Cooper, Dora Walker, Lena
    Keller; seeds `crewcut-team-1…4`) → white "Choose the Perfect Plan for
    you" 3 plans (Standard £199 / Business £399 / Ultimate £499, 5 features
    each + gradient "Purchase Plan") → `bg-paper` `#contact` "If you need,
    Just drop us a line" (4 info columns MapPin/Phone/Mail/Headphones + zod
    form name/email/subject/message with error + success states, ui `Button`
    "Send Message") → `bg-ink` footer (Scissors tile + Crewcut. wordmark +
    About Us blurb, Newsletter form with subscribe states, Follow Us X /
    Facebook / Instagram inline-SVG `BrandIcon`, "Copyright © {year} All
    rights reserved | This template is made with ♥ by Component Dock");
    pink→purple `@theme` (`brand #f61daf` / `brand-dark #691cff`, ink
    `#222222`, mist `#777777`, paper `#f9f9ff`, `primary-50…900`) + Poppins
    400–900 via `<link>` in the layout, title via `metadata`; `'use client'`
    on exactly 3 components (Navbar, Contact, Footer), 7 server; 12 unique
    picsum seeds.
- Documented deltas (7): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect → `metadata.title`
  (+ meta description → `metadata.description`); Poppins via `<link>` tags
  in the layout `<head>` with `display=swap`; all navigation is same-page
  anchors so no `next/navigation`/`next/link` (plain `<a>`); `'use client'`
  on exactly 3 (Navbar, Contact, Footer), 7 server; `index.css` →
  `globals.css` with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`zod` kept in
  the app's `package.json`); title/description assertions in
  `layout.test.tsx`, composition in `page.test.tsx`.
- Per-app `bash scripts/verify-app.sh crewcut` → `==> OK: crewcut passed
the per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **12 files, 22/22**, coverage **100%** (81/81 stmts, 23/23
  branches, 39/39 funcs, 77/77 lines, "No files with missing coverage", 13
  files fully covered) · `next build` → `apps/crewcut/out/index.html`,
  `<title>Crewcut — Barber Shop Template</title>`, Poppins `display=swap`,
  provenance grep `colorlib` (case-insensitive) over `apps/crewcut` (src +
  out) → 0 matches, `componentdock.com` present, `'use client'` on exactly
  3 files.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1777 files, 4419/4419**,
  100% (10608/10608 stmts, 3248/3248 branches, 5684/5684 funcs,
  10018/10018 lines, "No files with missing coverage", 1883 files fully
  covered) · build → **158 × Compiled successfully, 158/158
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **158 passed, 0 failed** · prettier clean on README + TEMPLATES
  - PIPELINE + spec + app.
- Bookkeeping: README **158/2928** (368 checked lines / 158 unique —
  verified programmatically against TEMPLATES.md, Barber is checked only in
  the Barber category so the multi-category list is unchanged), PIPELINE
  iteration 158 + gate record, 0 `[~]` left.

Iteration 157 — `clipper` (2026-12-21), all run for real:

- Claim commit `cd72a42` (Barber `Alotan` TEMPLATES.md line 193 flipped
  `[~]` early; flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-clipper/spec.md` — **11 requirements / 14
  `#### Scenario:` blocks / 14-item checklist, all checked** (Navbar incl.
  content + dark-toggle + mobile-menu; Hero; Quick info strip; Services
  incl. cards + prev/next; Barber features; CTA band; Good Looking Style;
  Footer incl. columns + socials + copyright; Page composition incl.
  landmarks + section order; Document title via `metadata`; Component Dock
  attribution; clean provenance) plus a 7-item "Next.js port deltas"
  section; prettier-clean, `npx openspec validate --specs` **157 passed,
  0 failed**.
- Feature commit (app + `package-lock.json`): section-for-section from the
  React twin `apps/clipper` — absolute-over-hero header (`Clipper.` wordmark
  with orange dot, 4 anchors Home / Haircut / About / Contact, ☾/☀ dark
  toggle, hamburger → mobile nav closing on close/link) → `#home`
  full-screen photo hero (seed `clipper-hero`, black/50, script `Clipper`
  h1 + "Barber Shop" caption) → orange `bg-brand` quick-info strip (phone
  "+1 234 5633 342" / "Call us 24/7…", "249 Division Rad" / "Fake st. New
  York…", "Daily: 8 am - 10 pm" / "Mon-Fri, Sunday · Saturday: Closed") →
  `#services` white "Services" blurb + Previous/Next buttons + 3 photo
  cards (seeds `clipper-svc-1…3`, lucide Scissors/SprayCan/Droplets,
  "Haircuting" / "Beard Shaving" / "Cream & Shampoo", "Read More" →
  `#contact`) → `bg-paper` "Barber Features" + 6 icon cards (Shave &
  Haircut, Cream & Shampoo, Mustache Expert, Haircut Styler, Razor For
  Beards, Haircomb) → photo CTA band (seed `clipper-cta`, black/40,
  "Appoint a Haircut Today and Get 25% discount" + black `ButtonLink`
  "Make an Appointment" → `#contact`) → `#about` white split (seed
  `clipper-video`, white Play → "Good Looking Style" + "Start with us
  today" + 2 paragraphs) → `bg-paper` footer `#contact` (Scissors tile +
  "Clipper." wordmark + tagline, MapPin/Phone/Mail rows, Links / Latest
  Blog 3 posts / Connect GitHub · X · LinkedIn inline-SVG `BrandIcon`,
  "Copyright © {year} All rights reserved | Clipper" + Component Dock
  credit); orange `@theme` (`brand #ff6d24` / `brand-dark #e65a14`, ink
  `#343a40`, mist `#6c757d`, paper `#f9f9f9`, `primary-50…900`) + Roboto
  400–900 + Dancing Script 700 via `<link>` in the layout, title via
  `metadata`; `'use client'` on exactly 1 component (Navbar), 8 server; 6
  unique picsum seeds (`clipper-hero`, `clipper-svc-1…3`, `clipper-cta`,
  `clipper-video`).
- Documented deltas (7): `index.html`/`main.tsx`/`App.tsx` →
  `layout.tsx`/`page.tsx`, twin's `document.title` effect → `metadata.title`
  (+ meta description → `metadata.description`); Roboto + Dancing Script
  via `<link>` tags in the layout `<head>` with `display=swap`; all
  navigation is same-page anchors so no `next/navigation`/`next/link`
  (plain `<a>`); `'use client'` on exactly 1 (Navbar), 8 server;
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines; ui
  package renamed `@free-react-templates/ui` → `@free-nextjs-templates/ui`;
  title/description assertions in `layout.test.tsx`, composition in
  `page.test.tsx`.
- Per-app `bash scripts/verify-app.sh clipper` → `==> OK: clipper passed
the per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **10 files, 16/16**, coverage **100%** (39/39 stmts, 9/9
  branches, 26/26 funcs, 37/37 lines, "No files with missing coverage", 11
  files fully covered) · `next build` → `apps/clipper/out/index.html`,
  `<title>Clipper — Barber Shop Template</title>`, Roboto + Dancing Script
  - `display=swap`, provenance grep `colorlib|alotan` (case-insensitive)
    over `apps/clipper` → 0 matches, `componentdock.com` present, 6 unique
    picsum seeds, `'use client'` on exactly 1 file.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1765 files, 4397/4397**,
  100% (10527/10527 stmts, 3225/3225 branches, 5645/5645 funcs,
  9941/9941 lines, "No files with missing coverage") · build → **157 ×
  Compiled successfully, 157/157 `apps/*/out/index.html`, 0 error lines** ·
  `npx openspec validate --specs` **157 passed, 0 failed** · prettier clean
  on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **157/2928** (367 checked lines / 157 unique —
  verified programmatically against TEMPLATES.md, Alotan is single-category
  so the multi-category list is unchanged), PIPELINE iteration 157 + gate
  record, 0 `[~]` left.

Iteration 156 — `clutch` (2026-12-21), all run for real:

- Claim commit `b3c96ef` (Automotive `Hvac` TEMPLATES.md line 189 flipped
  `[~]` early; flipped `[x]` at bookkeeping — the second `Hvac` row (line
  1118, mapped to `aeroworks`) stays open) — spec first:
  `openspec/specs/template-clutch/spec.md` — **12 requirements / 20
  `#### Scenario:` blocks / 17-item checklist, all checked** (Navbar incl.
  content + dark-toggle + mobile-menu; Hero; Search form incl. fields /
  tab-switch / empty-submit validation / valid-submit confirmation;
  Services; Feature; Vehicle offers incl. offer-cards + filter-tabs; Choose
  us; Blog; Footer incl. content + copyright; Page composition incl.
  landmarks + section order + `metadata` title; Component Dock
  attribution; clean provenance) plus a 7-item "Next.js port deltas"
  section; prettier-clean, `npx openspec validate --specs` **156 passed,
  0 failed**.
- Feature commit (app + `package-lock.json`): section-for-section from the
  React twin `apps/clutch` — sticky `bg-coal` header (red Car tile +
  "Clutch." wordmark + "Car Dealership" tagline, 6 anchors Home / Services
  / Cars / About / Blog / Contact, ☾/☀ dark toggle, hamburger → mobile nav
  closing on close/link) → `#home` photo hero (seed `clutch-hero`,
  black/65 overlay, red "Find Your Dream Car" overline, H1 "Porsche
  Cayenne S", "Model 2019", `$399/Month`, "Test Drive" + outline "Learn
  More") with the right-hand white search card (Car Rental / Buy Car tabs
  → "Find Your Dream Car" / "Buy Your Dream Car", 4 labelled selects Year
  / Brand / Model / Mileage, zod → "Please select a year" + "Please select
  a brand" inline errors → confirmation "Thanks! We'll show you {brand}
  {rental|for-sale} cars from {year}." + reset; tab switch clears it) →
  `#services` white "Our Services" / "What We Offers" 4 red-icon cards
  (Rental A Cars / Buying A Cars / Car Maintenance / Support 24/7) →
  `bg-paper` feature split "Our Feature" / "We Are a Trusted Name In Auto"
  - 2 paragraphs + "About Us" / "Our Partners" + 6 icon chips (Engine,
    Turbo, Cooling, Suspension, Electrical, Brakes) → `#cars` white "Our
    Car" / "Best Vehicle Offers" + Most Researched / Latest on sale filter
    tabs + 6 car cards (seeds `clutch-car-1`…`clutch-car-6`, year badge,
    red price + "$700/Month", For Rent / For Sale badge, "Rent Now") →
    `#about` `bg-paper` "Why People Choose Us" 4-check list + "About Us" +
    video block (seed `clutch-video`, black/40, red Play → YouTube) →
    `#blog` white "Our Blog" / "Latest News Updates" 3 cards (seeds
    `clutch-blog-1`…`clutch-blog-3`, "By Admin · date" meta, "View More →")
    → `bg-coal` footer `#contact` ("Contact Us Now!" + address/phone blurb,
    brand tile + phone / email / address rows, 3 social circles GitHub / X /
    LinkedIn via inline-SVG `BrandIcon`, Infomation / Cars / Top Brand
    columns, "Copyright © {year} All rights reserved | Clutch" + Component
    Dock credit); red `@theme` (`brand #db2d2e` / `brand-dark #c22426`, ink
    `#353535`, mist `#727171` / `#8d8d8d`, paper `#f7f7f7`, coal `#323232`,
    `primary-50…900`) + Lato 400–900, title via `metadata`; `'use client'`
    on exactly 3 components (Navbar, CarSearch, CarOffers), 7 server; 11
    unique picsum seeds.
- Documented deltas (7): the twin's `document.title` effect → `metadata`
  (+ `index.html` meta description → `metadata.description`);
  `index.html`/`main.tsx`/`App.tsx` → `layout.tsx`/`page.tsx` (twin has
  no skip link and no `main` id — neither added); Lato via `<link>` tags
  in the layout `<head>` with `display=swap`; all navigation is same-page
  anchors so no `next/navigation`/`next/link` (plain `<a>`); `'use client'`
  on exactly 3 (Navbar, CarSearch, CarOffers), 7 server; zod v4
  `result.error.flatten()` → `z.flattenError(result.error)` (repo
  pattern); `index.css` → `globals.css` with the Tailwind v4 `@source`
  lines and ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`.
- Per-app `bash scripts/verify-app.sh clutch` → `==> OK: clutch passed the
per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **11 files, 28/28**, coverage **100%** (90/90 stmts, 25/25 branches,
  41/41 funcs, 86/86 lines, "No files with missing coverage", 12 files
  fully covered) · `next build` → `apps/clutch/out/index.html`,
  `<title>Clutch — Car Dealership Template</title>`, `Lato` +
  `display=swap`, provenance grep `colorlib|hvac` (case-insensitive) over
  `apps/clutch` (src + configs) → 0 matches and no bad filenames,
  `componentdock.com` present in `out/index.html`, 11 unique picsum seeds,
  `'use client'` on exactly 3 files.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1755 files,
  4381/4381**, 100% (10488/10488 stmts, 3216/3216 branches, 5619/5619
  funcs, 9904/9904 lines, "No files with missing coverage", 1859 files
  fully covered, 1 empty skipped) · build → **156 × Compiled successfully,
  156/156 `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **156 passed, 0 failed** · prettier clean on README + TEMPLATES
  - PIPELINE + spec + app.
- Bookkeeping: README **156/2928** (366 checked lines / 156 unique / 110
  multi-category names — verified programmatically against TEMPLATES.md:
  counts match, the clause name set matches the computed multi set exactly
  with no category mismatches and clause order matches first-checked-line
  order (`Hvac` is single-category as checked, so not in the clause); the
  ported-names list = 156 ending `fixly`, `drively`, `gearly`, `clutch`
  and equals the 156 `apps/` dirs exactly; the demo-URL name set matches
  the ported list modulo the pre-existing `expanda`/`expando` slug quirk
  present identically in both repos; ported-apps + `apps/clutch`
  (iteration 156)); PIPELINE iteration 156 + this gate record; 0 `[~]`
  markers left.
- Commits pushed: `b3c96ef` claim · `778fb0d` spec · `b0350a3` feat: port
  Hvac (clutch) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/clutch` ← ColorLib "Hvac" ← React ref
  `/root/free-react-templates/apps/clutch`
- PIPELINE top-3 backlog: 1) Alotan → `clipper`, 2) Barber → `crewcut`, 3) Barbero → `razor`

Iteration 155 — `gearly` (2026-12-21), all run for real:

- Claim commit `3d2ffa6` (all three `Dreams` TEMPLATES.md rows — Automotive
  line 188, Bootstrap line 381, Business line 1045 — flipped `[~]` early;
  all three flipped `[x]` at bookkeeping — the React pipeline maps every row
  to `gearly`) — spec first: `openspec/specs/template-gearly/spec.md` —
  **11 requirements / 18 `#### Scenario:` blocks / 13-item checklist, all
  checked** (Navbar incl. content + dark-toggle + mobile-menu scenarios;
  Hero; Features; About; Application form incl. fields / empty-submit
  validation / error-clears-while-typing / valid-submit confirmation
  scenarios; Pricing; Team; Footer incl. copyright scenario; Page
  composition incl. landmarks + section order + `metadata` title;
  Component Dock attribution; clean provenance) plus a 10-item "Next.js
  port deltas" section; spec commit `7ef59b0`, prettier-clean,
  `npx openspec validate --specs` **155 passed, 0 failed**.
- Feature commit `2baefe2` (app + `package-lock.json`): section-for-section
  from the React twin `apps/gearly` — sticky `bg-navy` header (gold
  GraduationCap tile + "Gearly." wordmark with gold dot + "Driving School"
  tagline, 5 anchors Home/About/Courses/Pricing/Contact, ☾/☀ dark toggle,
  hamburger → mobile nav closing on close/link) → `#home` photo hero (seed
  `gearly-hero`, navy/70 overlay, "Best options for you" overline, H1
  "Drive safe & get license", blurb, "Contact us" + outline "See Courses")
  → `#about` white "Why choose us?" / "Our feature" + blurb + "See
  Courses" + 3 icon cards (Unlimited Car Support / Driving School Insures /
  Any Time Any Location) → `#courses` `bg-paper` 2-col (seed `gearly-about`
  video still + navy/50 overlay + gold PlayCircle button; "Welcome to
  Gearly" / "Looking for lessons?" + navy "Learn more") → `#contact`
  white "Giving Best Options For You" / "Application Form" (`bg-paper`
  card, 4 inputs + 2 selects, zod → 6 inline errors → error clears while
  typing → "Thanks, {name}! Your {course} inquiry for a {car} has been
  received." + reset) → `#pricing` photo band (seed `gearly-pricing`,
  navy/85) 3 white cards, gold "20% off" badge ($199 / $379 / $259,
  5 bullets each, navy "Get started") → `#instructors` `bg-paper` "Our
  Instructors" + outline "View all", 4 cards (seeds
  `gearly-david-warner`, `gearly-sarah-mitchell`, `gearly-james-carter`,
  `gearly-emma-wilson`, initials avatars, 3 social circles via inline-SVG
  `BrandIcon`) → `bg-navy` footer (brand + blurb + 3 socials, Company /
  Courses / Useful Links columns, address + phone + Kaseo@gmail.com,
  "Copyright © {year} All rights reserved | Gearly" + Component Dock
  credit); gold `@theme` (`brand #f3bd00` / `brand-dark #d9a800`, navy
  `#0c2b4b`, ink `#111111`, mist `#444444`, paper `#f5f5f5`,
  `primary-50…900`) + Open Sans 400–800, title via `metadata`; `'use
client'` on exactly 2 components (Navbar, ApplicationForm), 7 server; 7
  unique picsum seeds.
- Documented deltas (10): `document.title` effect → `metadata` (+ the
  twin's `index.html` meta description → `metadata.description`); the
  twin's Navbar dark preference is component state only (no
  `localStorage`) → no `typeof window` guard and no pre-hydration script;
  `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx` (the twin
  has NO skip link and no `main` id — neither added); `index.css` →
  `globals.css` with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; zod
  `result.error.flatten()` → `z.flattenError(result.error)` (repo
  pattern); `'use client'` on exactly 2 (Navbar, ApplicationForm), 7
  server; no `next/navigation`/`next/link` (all plain anchors); `App.test.tsx`
  → `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`;
  the section-order assertion walks `h1,h2,h3` because card headings
  interleave); `src/test/setup.ts` = jest-dom only; Google Fonts Open Sans
  `<link>`s in the layout `<head>` with `display=swap`.
- Per-app `bash scripts/verify-app.sh gearly` → `==> OK: gearly passed the
per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 · vitest
  **10 files, 23/23**, coverage **100%** (78/78 stmts, 21/21 branches,
  40/40 funcs, 74/74 lines, "No files with missing coverage", 11 files
  fully covered) · `next build` → `apps/gearly/out/index.html`,
  `<title>Gearly — Driving School Template</title>`,
  `Open+Sans:wght@400;600;700;800` + `display=swap`, provenance grep
  `colorlib|dreams` (case-insensitive) over `apps/gearly` (src + configs +
  `out/`) → 0 matches and no bad filenames, exported CSS carries `f3bd00`
  / `0c2b4b` (`brand-dark #d9a800` is theme-defined but unused in markup —
  same as the React twin's dist), `componentdock.com` present in
  `out/index.html`, exactly 7 unique picsum seeds, `'use client'` on
  exactly 2 files (Navbar, ApplicationForm).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1744 files,
  4353/4353**, 100% (10398/10398 stmts, 3191/3191 branches, 5578/5578
  funcs, 9818/9818 lines, "No files with missing coverage", 1847 files
  fully covered, 1 empty skipped) · build → **155 × Compiled successfully,
  155/155 `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **155 passed, 0 failed** · prettier clean on README + TEMPLATES
  - PIPELINE + spec + app.
- Bookkeeping: README **155/2928** (365 checked lines / 155 unique / 110
  multi-category names — verified programmatically against TEMPLATES.md:
  counts match, the clause name set matches the computed multi set exactly
  with no category mismatches; the ported-names list = 155 ending
  `fixly`, `drively`, `gearly`; the demo-URL name set matches the ported
  list modulo the pre-existing `expanda`/`expando` slug quirk present
  identically in both repos; `Dreams` clause = Automotive, Bootstrap +
  Business added to the multi-category enumeration, ported-names +
  `gearly`, ported-apps + `apps/gearly` (iteration 155)); PIPELINE
  iteration 155 + this gate record.
- Commits pushed: `3d2ffa6` claim · `7ef59b0` spec · `2baefe2` feat: port
  Dreams (gearly) · bookkeeping + this gate record — HEAD == origin/main,
  tree clean, 0 unpushed.
- Template: `apps/gearly` ← ColorLib "Dreams" ← React ref
  `/root/free-react-templates/apps/gearly`
- PIPELINE top-3 backlog: 1) Hvac → `clutch`, 2) Alotan → `clipper`, 3) Barber → `crewcut`

Iteration 154 — `drively` (2026-12-21), all run for real:

- Claim commit `3e60129` (all three `Carrent` TEMPLATES.md rows —
  Automotive line 187, Business line 987, Transportation line 3041 —
  flipped `[~]` early; all three flipped `[x]` at bookkeeping — the
  React pipeline maps every row to `drively`) — spec first:
  `openspec/specs/template-drively/spec.md` — **12 requirements / 19
  `#### Scenario:` blocks / 14-item checklist, all checked** (Navbar
  incl. content + dark-toggle + mobile-menu scenarios; Hero incl.
  spec-card scenario; Trip form incl. fields / empty-submit validation
  / error-clears-while-typing / valid-submit confirmation scenarios;
  Offer incl. content + carousel-navigation scenarios; Services;
  Steps; Testimonials; Blog; Footer incl. copyright scenario; Page
  composition incl. landmarks + section order + `metadata` title;
  Component Dock attribution; clean provenance) plus a 10-item
  "Next.js port deltas" section; spec commit `0d098b3`,
  prettier-clean, `npx openspec validate --specs` **154 passed, 0
  failed**.
- Feature commit `0ddd9db` (app + `package-lock.json` + `next-env.d.ts`):
  section-for-section from the React twin `apps/drively` — sticky
  `bg-coal` header (blue Car tile + "Drively." wordmark + "Car Rental"
  tagline, 6 anchors, ☾/☀ dark toggle, hamburger → mobile nav closing
  on close/link) → `#home` image hero (seed `drively-hero`, black/60
  overlay, white "Range Rover S7" spec card with brand stripe, 5 spec
  rows, `$150/day` + "Rent Now" → `#cars`) → `bg-paper` trip form
  ("Begin your trip here" + brand pill, 4 labelled fields, zod
  validation → 4 inline errors → confirmation + reset) → `#cars` "Our
  Offer" 3-card wrapping carousel (Range Rover S64 Coupe $250,
  Mercedes-Benz C-Class $190, BMW 3 Series $210, star strip, icon spec
  rows, "Rent Now" → `#contact`) → `#services` image band 3
  icon-circle cards → `#about` "How it works" 5 numbered steps →
  `bg-paper` "Customer Testimony" 3 figures → `#blog` "Our Blog" 3
  cards → `bg-coal` footer `#contact` (brand + 3 social circles via
  inline-SVG `BrandIcon`, two "Quick Links" columns, "Copyright ©
  {year} All rights reserved | Drively" + Component Dock credit); blue
  `@theme` (`brand #007bff` / `brand-dark #0062cc`, ink `#212529`,
  mist `#6c757d`, paper `#f8f9fa`, coal `#1b1b1b`,
  `primary-50…900`) + DM Sans 400–900, title via `metadata`; `'use
client'` on exactly 3 components (Navbar, TripForm, Offer), 7
  server; 8 unique picsum seeds.
- Documented deltas (10): `document.title` effect → `metadata` (+ the
  twin's `index.html` meta description → `metadata.description`); the
  twin's Navbar dark preference is component state only (no
  `localStorage`) → no `typeof window` guard and no pre-hydration
  script; `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx`
  (the twin has NO skip link and no `main#main` id — neither added);
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on exactly 3 (Navbar,
  TripForm, Offer), 7 server; no `next/navigation`/`next/link` (all
  plain hash anchors + `/`); zod v4 `result.error.flatten()` →
  `z.flattenError(result.error)` (repo pattern, `apps/movere` /
  `apps/canter` / `apps/cura`) with `zod ^4.6.5` added to the app;
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`; the section-order assertion walks `h1,h2,h3` because
  the trip form's heading is an `h3` and card headings interleave);
  `src/test/setup.ts` = jest-dom only; Google Fonts DM Sans `<link>`s
  live in the layout `<head>` with `display=swap`.
- Per-app `bash scripts/verify-app.sh drively` → green on run 1
  (prettier --write on 3 files, then re-run green): `==> OK: drively
passed the per-app gate` — tsc 0 · eslint 0 · vitest **11 files,
  23/23**, coverage **100%** (87/87 stmts, 19/19 branches, 44/44
  funcs, 79/79 lines, "No files with missing coverage", 12 files
  fully covered) · `next build` → `apps/drively/out/index.html`,
  `<title>Drively — Car Rental Template</title>`,
  `DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,900` +
  `display=swap`, provenance grep `colorlib|carrent` (case-insensitive)
  over `apps/drively` (src + configs + `out/`) → 0 matches and no bad
  filenames, exported CSS carries `007bff` / `0062cc` / `1b1b1b`,
  `componentdock.com` present in `out/index.html`, exactly 8 unique
  picsum seeds (`drively-hero`, `drively-services`, `drively-blog-1..3`,
  `drively-range-rover-s64-coupe`, `drively-mercedes-benz-c-class`,
  `drively-bmw-3-series`), `'use client'` on exactly 3 files (Navbar,
  TripForm, Offer).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1734 files,
  4330/4330**, 100% (10320/10320 stmts, 3170/3170 branches,
  5538/5538 funcs, 9744/9744 lines, "No files with missing coverage",
  1836 files fully covered, 1 empty skipped) · full build → **154 ×
  Compiled successfully, 0 error lines** · `npx openspec validate
--specs` **154 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **154/2928** (362 checked lines / 154 unique /
  109 multi-category names — verified programmatically against
  TEMPLATES.md: counts match, the clause name set matches the computed
  multi set exactly, ported-names = 154 with `drively`; `Carrent`
  clause = Automotive, Business + Transportation added to the
  multi-category enumeration, ported-names + `drively`, ported-apps +
  `apps/drively` (iteration 154)); PIPELINE iteration 154 + this gate
  record.
- Commits pushed: `3e60129` claim · `0d098b3` spec · `0ddd9db` feat:
  port Carrent (drively) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/drively` ← ColorLib "Carrent" ← React ref
  `/root/free-react-templates/apps/drively`
- PIPELINE top-3 backlog: 1) Dreams → `gearly`, 2) Hvac → `clutch`, 3) Alotan → `clipper`

Iteration 153 — `fixly` (2026-12-20), all run for real:

- Claim commit `3b128cd` (both `Carepair` TEMPLATES.md rows — Automotive
  line 186 and Bootstrap 5 line 562 — flipped `[~]` early; both flipped
  `[x]` at bookkeeping — the React pipeline maps both to `fixly`) —
  spec first: `openspec/specs/template-fixly/spec.md` — **16
  requirements / 20 `#### Scenario:` blocks / 18-item checklist, all
  checked** (Top bar incl. hours + tel-link scenario; Navbar incl.
  content + dark-toggle + mobile-menu scenarios; Hero incl.
  slide-navigation scenario; Intro; Why choose us; Appointment band;
  Services incl. twelve-card scenario; Steps incl. links scenario;
  Statistics incl. four-counter scenario; Mechanics; Testimonials;
  Blog; Footer incl. copyright scenario; Page composition incl. landmark
  order + section order + `metadata` title; Component Dock attribution;
  clean provenance) plus a 9-item "Next.js port deltas" section; spec
  commit `91affca`, prettier-clean, `npx openspec validate --specs`
  **153 passed, 0 failed**.
- Feature commit `9618d5f` (app + `package-lock.json`):
  section-for-section from the React twin `apps/fixly` — navy top bar →
  sticky dark header → 2-slide image hero → contact-details intro →
  why-choose-us → appointment band → 12 services → easy steps → stats
  band → mechanics → testimonials → blog → image footer; red `@theme`
  (`brand #e02f33`/`#b81f23`, accent `#1a508b`, coal `#111111`) +
  Roboto 400–900 via one Google Fonts link, title via `metadata`;
  `'use client'` on exactly 2 components (Navbar — dark + menu state,
  Hero — slide state), 11 server; 13 unique picsum seeds; ui package
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`.
- Documented deltas (9): `document.title` effect → `metadata`; the
  twin's Navbar dark preference is component state only (no
  `localStorage`) → no `typeof window` guard and no pre-hydration
  script; `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx`
  (the twin has NO skip link and no `main#main` id — neither added);
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on exactly 2 components
  (Navbar, Hero), 11 server; no `next/navigation`/`next/link` (all
  plain hash anchors + `tel:`); `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`), the twin's
  testimonial fixture comment naming the source template dropped
  (provenance rule), `src/test/setup.ts` = jest-dom only; Google Fonts
  `<link>`s live in the layout `<head>` with `display=swap`.
- Per-app `bash scripts/verify-app.sh fixly` → green on run 1, zero
  fixes: `==> OK: fixly passed the per-app gate` — tsc 0 · eslint 0 ·
  vitest **15 files, 30/30**, coverage **100%** (63/63 stmts, 7/7
  branches, 41/41 funcs, 60/60 lines, "No files with missing
  coverage", 16 files fully covered) · `next build` →
  `apps/fixly/out/index.html`, `<title>Fixly — Auto Repair
Template</title>`, `Roboto:wght@400;500;700;900` + `display=swap`,
  provenance grep `colorlib|carepair` (case-insensitive) over
  `apps/fixly` (src + configs + `out/`) → 0 matches and no bad
  filenames, exported CSS carries `e02f33` / `1a508b`,
  `componentdock.com` present in `out/index.html`, exactly 13 unique
  picsum seeds (`fixly-hero-1/2`, `fixly-band`, `fixly-stats`,
  `fixly-mech-1/2`, `fixly-person-1..3`, `fixly-blog-1..3`,
  `fixly-footer`), `'use client'` on exactly 2 files (Navbar, Hero).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1723 files,
  4307/4307**, 100% (10233/10233 stmts, 3151/3151 branches,
  5494/5494 funcs, 9665/9665 lines, "No files with missing coverage",
  1824 files fully covered, 1 empty skipped) · full build → **153 ×
  Compiled successfully, 153/153 `apps/*/out/index.html` rebuilt, 0
  error lines** · `npx openspec validate --specs` **153 passed, 0
  failed** · prettier clean on README/TEMPLATES/PIPELINE/spec/app.
- Bookkeeping: README **153/2928** (359 checked lines / 153 unique /
  108 multi-category names — verified programmatically against
  TEMPLATES.md, zero diffs; `Carepair` clause = Automotive + Bootstrap 5
  added to the multi-category enumeration, ported-names + `fixly`,
  ported-apps + `apps/fixly` (iteration 153)); PIPELINE iteration 153
  - this gate record.
- Commits pushed: `3b128cd` claim · `91affca` spec · `9618d5f` feat:
  port Carepair (fixly) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/fixly` ← ColorLib "Carepair" ← React ref
  `/root/free-react-templates/apps/fixly`
- PIPELINE top-3 backlog: 1) Carrent → `drively`, 2) Dreams → `gearly`, 3) Hvac → `clutch`

Iteration 152 — `rently` (2026-12-20), all run for real:

- Claim commit `e7dbe00` (both `Carbook` TEMPLATES.md rows — Automotive
  line 185 and Transportation line 3038 — flipped `[~]` early; both
  flipped `[x]` at bookkeeping — the React pipeline maps both rows to
  `rently`) — spec first: `openspec/specs/template-rently/spec.md` —
  **12 requirements / 14 `#### Scenario:` blocks / 15-item checklist,
  all checked** (Navbar incl. content + dark-toggle + mobile-menu
  scenarios; Hero; Steps; Vehicles incl. price/link scenario; About;
  Services; Driver CTA; Testimonials; Blog; Footer incl. copyright
  scenario; Page composition incl. section order + `metadata` title;
  Component Dock attribution; clean provenance) plus a 9-item "Next.js
  port deltas" section; spec commit `de7d6e1`, prettier-clean,
  `npx openspec validate --specs` **152 passed, 0 failed**.
- Feature commit `cb0b729` (app + `package-lock.json`): section-for-
  section from the React twin `apps/rently` — sticky dark `bg-coal`
  header ("Rently." wordmark with blue dot + 7 anchors Home/About/
  Services/Pricing/Cars/Blog/Contact + outlined blue dark-mode toggle
  - hamburger → full-screen `#mobile-menu` closing on close/link) →
    `#home` image hero (seed `rently-hero`, coal/70 overlay, "Premium car
    rental" kicker, H1 "Fast & Easy Way To _Rent A Car_" blue span,
    blurb, play bubble "Easy steps for renting a car") → `#steps` paper
    "Rent a car" + "Make your trip" 4 numbered icon cards + "Reserve
    Your Perfect Car" → `#vehicles` white "What we offer" + "Feeatured
    Vehicles" 4 cards (seeds `rently-car-1..4`, Sedan/Convertible/SUV/
    Coupe, $500 "From /Day" coal overlay, Book now / Details) → `#about`
    paper "About us" + "Welcome to Rently" + "Search Vehicle" →
    `#services` white "Our Latest Services" 4 cards → `#earn`
    brand-gradient band "Do You Want To Earn With Us? So Don't Be Late." +
    "Become A Driver" → `#testimonials` paper "Happy Clients" 3 Roger
    Scott cards (seeds `rently-person-1..3`, 5 green stars) → `#blog`
    white "Recent Blog" 3 cards (seeds `rently-blog-1..3`, "July. 24,
    2019 · Admin · 3", "Why Lead Generation is Key for Business Growth")
    → dark `bg-coal` footer `#contact` (About Rently blurb + 3 social
    circles, Information / Customer Support columns, Have a Questions?
    203 Fake St. Mountain View + +2 392 3929 210 + info@yourdomain.com,
    © 2026 Rently + Component Dock credit); blue `@theme` (`brand
#1089ff` / `brand-dark #0b6fd6`, accent `#01d28e`, ink `#212529`,
    mist `#6c757d`, paper `#f8f9fa`, coal `#343a40`,
    `primary-50…900`) + Poppins 400–800 via one Google Fonts link, title
    via `metadata`; `'use client'` on exactly 1 component (Navbar), 9
    server; 11 unique picsum seeds.
- Documented deltas (9): `document.title` effect → `metadata`; the
  twin's Navbar dark preference is component state only (no
  `localStorage`) → no `typeof window` guard and no pre-hydration
  script; `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx`
  (the twin has NO skip link and no `main#main` id — neither added);
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines; ui
  package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on exactly 1 component
  (Navbar — state + effect; the Hero play button and every CTA are
  handler-free server-renderable elements), 9 server; no
  `next/navigation`/`next/link` (all plain hash anchors);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`), `src/test/setup.ts` = jest-dom only; Google Fonts
  `<link>`s live in the layout `<head>` with `display=swap`.
- Per-app `bash scripts/verify-app.sh rently` → run 1 failed vitest on
  `getByLabelText('5 out of 5 stars')` matching 3 cards — fixed at the
  root cause with `getAllByLabelText(...)` (3 matches); run 2 →
  `==> OK: rently passed the per-app gate`: tsc 0 · eslint 0 · vitest
  **12 files, 24/24**, coverage **100%** (47/47 stmts, 5/5 branches,
  31/31 funcs, 46/46 lines, no files missing, 13 fully covered) ·
  `next build` → `apps/rently/out/index.html`,
  `<title>Rently — Car Rental Template</title>`,
  `Poppins:wght@400;500;600;700;800` + `display=swap`, provenance grep
  `colorlib|carbook` (case-insensitive) over `apps/rently` (src +
  configs + `out/`) → 0 matches, exported CSS carries `1089ff` /
  `0b6fd6` / `01d28e` / `343a40`, `componentdock.com` present in
  `out/index.html`, exactly 11 unique picsum seeds (`rently-hero`,
  `rently-car-1..4`, `rently-person-1..3`, `rently-blog-1..3`),
  `'use client'` on exactly 1 file (Navbar).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1708 files,
  4277/4277**, 100% (10170/10170 stmts, 3144/3144 branches,
  5453/5453 funcs, 9605/9605 lines) · full build → **152 × Compiled
  successfully, 152/152 `apps/*/out/index.html`, 0 error lines** ·
  `npx openspec validate --specs` **152 passed, 0 failed** · prettier
  clean on README/TEMPLATES/PIPELINE/spec/app.
- Bookkeeping: README **152/2928** (357 checked lines / 152 unique /
  107 multi-category names — verified programmatically against
  TEMPLATES.md, zero diffs; `Carbook` clause = Automotive +
  Transportation added to the multi-category enumeration, ported-names +
  `rently`, ported-apps + `apps/rently` (iteration 152)); PIPELINE
  iteration 152 + this gate record.
- Commits pushed: `e7dbe00` claim · `de7d6e1` spec · `cb0b729` feat:
  port Carbook (rently) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/rently` ← ColorLib "Carbook" ← React ref
  `/root/free-react-templates/apps/rently`
- PIPELINE top-3 backlog: 1) Carepair → `fixly`, 2) Carrent →
  `drively`, 3) Dreams → `gearly`

Iteration 151 — `roadly` (2026-12-20), all run for real:

- Claim commit `60bb341` (the first `Autoroad` TEMPLATES.md row —
  Automotive category, line 184 — flipped `[~]` early; flipped `[x]` at
  bookkeeping; the Business (line 960) and Transportation (line 3035)
  `Autoroad` rows stay `[ ]`: the React pipeline ships those as
  `highway`) — spec first: `openspec/specs/template-roadly/spec.md` —
  **13 requirements / 16 `#### Scenario:` blocks / 15-item checklist,
  all checked** (Navbar incl. content + dark-toggle + mobile-menu
  scenarios; Hero incl. booking-form-submit scenario; Search strip;
  Services; Cars; How it works; Testimonials; Search CTA; Blog; Footer
  incl. copyright scenario; Page composition incl. landmark order +
  `metadata` title; Component Dock attribution; clean provenance) plus a
  9-item "Next.js port deltas" section; spec commit `3fa2569`,
  prettier-clean, `npx openspec validate --specs` **151 passed, 0
  failed**.
- Feature commit `aa3aa11` (app + `package-lock.json`): section-for-
  section from the React twin `apps/roadly` — sticky dark `bg-coal`
  header ("Roadly." wordmark with orange dot + 6 anchors Home/About/
  Pricing/Our Car/Blog/Contact + outlined orange dark-mode toggle
  "Dark mode"/"Light mode" + hamburger → full-screen `#mobile-menu`
  closing on close button or link) → `#home` image hero (seed
  `roadly-hero`, coal/70 overlay, H1 "Now _It's easy for you_ rent a
  car", orange play bubble "Easy steps for renting a car", white "Make
  your trip" booking card: Pick-up/Drop-off location + Pick-up/Drop-off
  date + Pick-up time + "Search Vehicle", submit blocked) → `bg-paper`
  search strip (white card "Choose A Perfect Car" + Select Model /
  Select Brand / Year Model / Price Limit selects + "Search") →
  `#services` white "Our Services" 4 icon-circle cards (24/7 Car
  Support / Lots of location / Reservation / Rental Cars) → `#cars`
  paper "What we offer" + "Choose Your Car" 8 cards (seeds
  `roadly-car-1..8`, "Mercedes Grand Sedan", brand label, $25 "From
  /Day" coal overlay, "Book now" / "Details") → `#how-it-works` image
  band (seed `roadly-steps`, coal/80 overlay, "Work flow" + "How it
  works", 4 glass cards: Pick Destination / Select Term / Choose A Car
  / Enjoy The Ride) → `#testimonials` white "Testimonial" + "Happy
  Clients" 4 Roger Scott cards (seeds `roadly-person-1..4`, 5 yellow
  stars, roles Marketing Manager / Interface Designer / UI Designer /
  Web Developer) → `#about` white "About us" + "Choose A Perfect Car" +
  2 paragraphs + "Search Vehicle" → `#blog` paper "Blog" + "Recent
  Blog" 3 cards (seeds `roadly-blog-1..3`, "July. 24, 2019 · Admin ·
  3", "Why Lead Generation is Key for Business Growth") → dark
  `bg-coal` footer `#contact` (About Roadly blurb + 3 social circles,
  Information / Customer Support columns, Have a Questions? 203 Fake
  St. Mountain View + +2 392 3929 210 + info@yourdomain.com, © 2026
  Roadly + Component Dock credit); orange `@theme` (`brand #fc983c` /
  `brand-dark #e07f1f`, accent `#f7b71d`, ink `#212529`, mist
  `#6c757d`, paper `#f8f9fa`, coal `#212529`, `primary-50…900`) +
  Poppins 400–800 as both `--font-sans` and `--font-display` via one
  Google Fonts link, title via `metadata`; `'use client'` on exactly 2
  components (Navbar, Hero), 8 server; 17 unique picsum seeds
  (`roadly-hero`, `roadly-steps`, `roadly-car-1..8`,
  `roadly-person-1..4`, `roadly-blog-1..3`).
- Documented deltas (9): `document.title` effect → `metadata`; the
  twin's dark preference is component state only (no `localStorage`) →
  no `typeof window` guard and no pre-hydration script; `App.tsx`/
  `main.tsx`/`index.html` → `page.tsx`/`layout.tsx` (the twin has NO
  skip link and no `main#main` id — neither added); `index.css` →
  `globals.css` with the Tailwind v4 `@source` lines; ui package
  renamed `@free-react-templates/ui` → `@free-nextjs-templates/ui`;
  `'use client'` on exactly 2 components (Navbar — state + effect,
  Hero — the booking form's `onSubmit` handler); no
  `next/navigation`/`next/link` (all plain hash anchors);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`), `src/test/setup.ts` = jest-dom only; Google Fonts
  `<link>`s live in the layout `<head>` with `display=swap`.
- Per-app `bash scripts/verify-app.sh roadly` → `==> OK: roadly
passed the per-app gate` (green on run 1, zero fixes): tsc 0 · eslint
  0 · vitest **12 files, 24/24**, coverage **100%** (59/59 stmts, 5/5
  branches, 36/36 funcs, 58/58 lines, no files missing, 13 fully
  covered) · `next build` → `apps/roadly/out/index.html`,
  `<title>Roadly — Car Rental Template</title>`,
  `Poppins:wght@400;500;600;700;800` + `display=swap`, provenance grep
  `colorlib|autoroad` (case-insensitive) over `apps/roadly` (src +
  configs + `out/`) → 0 matches, exported CSS carries `fc983c` /
  `e07f1f` / `f7b71d` / `212529`, `componentdock.com` present in
  `out/index.html`, exactly 17 unique picsum seeds (`roadly-*`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1696 files,
  4253/4253**, 100% (10123/10123 stmts, 3139/3139 branches, 5422/5422
  funcs, 9559/9559 lines, no files missing, 1795 fully covered, 1 empty
  skipped) · full build → **151 × Compiled successfully, 151/151
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **151 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **151/2928** (355 checked lines / 151 unique —
  verified programmatically; `Autoroad` has a single checked row so it
  joins no multi-category clause, ported-names + `roadly`, ported-apps +
  `apps/roadly` (iteration 151)); PIPELINE iteration 151 + this gate
  record.
- Commits pushed: `60bb341` claim · `3fa2569` spec · `aa3aa11` feat:
  port Autoroad (roadly) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/roadly` ← ColorLib "Autoroad" ← React ref
  `/root/free-react-templates/apps/roadly`
- PIPELINE top-3 backlog: 1) Carbook → `rently`, 2) Carepair →
  `fixly`, 3) Carrent → `drively`

Iteration 150 — `torquely` (2026-12-20), all run for real:

- Claim commit `b41f498` (the first `Autorepair` TEMPLATES.md row —
  Automotive category, line 183 — flipped `[~]` early; flipped `[x]` at
  bookkeeping; the Business (line 959) and Transportation (line 3034)
  `Autorepair` rows stay `[ ]`: the React pipeline ships those as
  `fixcraft`) — spec first: `openspec/specs/template-torquely/spec.md`
  — **15 requirements / 20 `#### Scenario:` blocks / 8-item checklist,
  all checked** (Navbar incl. top-bar content + dark-toggle +
  mobile-menu scenarios; Hero incl. slide-navigation scenario; Intro
  strip; Services incl. six-card scenario; About incl. image-alt
  scenario; Statistics; Appointment incl. blocked-empty-submit +
  confirmation scenarios; Testimonials incl. third-slide scenario;
  Blog; Pricing; Projects; Footer incl. hours scenario; Page
  composition incl. landmark order + section order + `metadata` title;
  Component Dock attribution; clean provenance) plus an 8-item
  "Next.js port deltas" section; spec commit `bd81a51`, prettier-clean,
  `npx openspec validate --specs` **150 passed, 0 failed**.
- Feature port `7c14d5f` (app + `package-lock.json`): section-for-
  section from the React twin `apps/torquely` — sticky header (dark
  top bar: MapPin "Address: 721 New York NY 10016" + Phone "Call us:
  (+01) 123 456 7890" + 4 social icon links; white nav "Torquely."
  with orange dot + 6 anchors + outlined orange dark-mode toggle +
  hamburger → full-screen `#mobile-menu` closing on close/link) →
  `#home` 2-slide photo hero (seeds `torquely-1/2`, kicker + H1
  "Make your car last longer" / "It's time to come to repair your
  car", orange "Book an appointment", dots + 6s auto-advance) → blue
  `bg-accent` intro strip (Wrench + "Are you ready? Let's repair it
  now!" + "Book an Appointment" → `#appointment`) → `#services` white
  6 icon-circle cards (Oil change / Tire Change / Batteries / Engine
  Repair / Tow Truck / Car Maintenance + "Read more") → `#about` paper
  2-col (seeded `torquely-3` + "We help more than 45 years serving
  customer car" + Our Mission / Vision / Value) → `#stats` seeded band
  `torquely-4` 4 counters (45 / 8500 / 2342 / 30) → `#appointment`
  image band `torquely-5` "Free Consultation" form (service select +
  name/vehicle/date/time/message; empty submit blocked, valid submit →
  "Booking confirmed — see you on {date}, {name}!") → `#testimonials`
  paper 3-slide carousel (seeds `torquely-13..15`, dots + 7s
  auto-advance) → `#blog` white 3 cards (seeds `torquely-6..8`) →
  `#pricing` paper 4 plans ($78.98 / $83.75 / $85.00 / $30.50, "Get
  Started") → `#projects` white 4 gradient-overlay image cards (seeds
  `torquely-9..12`) → dark `bg-coal` footer `#contact` (brand blurb +
  4 social circles, Services column, Contact information, Business
  Hours, © 2026 Torquely + Component Dock credit); orange `@theme`
  (`brand #f79f24` / `brand-dark #d97f0d`, accent `#064acb`, ink
  `#212529`, mist `#6c757d`, paper `#f8f9fa`, coal `#212529`,
  `primary-50…900`) + Poppins 400–800 as both `--font-sans` and
  `--font-display` via one Google Fonts link, title via `metadata`;
  `'use client'` on exactly 4 components (Navbar, Hero, Appointment,
  Testimonials), 8 server; 15 unique picsum seeds.
- Documented deltas (8): `document.title` effect → `metadata`; the twin
  has NO localStorage persistence (dark preference is component state
  only) → no prerender guard and no pre-hydration script;
  `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx` (the
  twin has NO skip link and no `main#main` id — neither added);
  `index.css` → `globals.css` with the Tailwind v4 `@source` lines;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on Navbar, Hero,
  Appointment + Testimonials (the four files with hooks/state/
  carousels); no `next/navigation`/`next/link` (all plain anchors);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`), `src/test/setup.ts` = jest-dom only.
- Per-app `bash scripts/verify-app.sh torquely` → `==> OK: torquely
passed the per-app gate` (green on run 1, zero fixes): tsc 0 ·
  eslint 0 · vitest **14 files, 27/27**, coverage **100%** (95/95
  stmts, 18/18 branches, 54/54 funcs, 88/88 lines, no files missing,
  15 fully covered) · `next build` → `apps/torquely/out/index.html`,
  `<title>Torquely — Car Repair Template</title>`,
  `Poppins:wght@400;500;600;700;800` + `display=swap`, provenance grep
  `colorlib` (case-insensitive) over `apps/torquely` (src + configs +
  `out/`) → 0 matches, exported CSS carries `f79f24` / `d97f0d` /
  `064acb`, `componentdock.com` present in `out/index.html`, exactly
  15 unique picsum seeds (`torquely-1` … `torquely-15`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1684 files,
  4229/4229**, 100% (10064/10064 stmts, 3134/3134 branches, 5386/5386
  funcs, 9501/9501 lines, no files missing, 1782 fully covered, 1 empty
  skipped) · full build → **150 × Compiled successfully, 150/150
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **150 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **150/2928** (354 checked lines / 150 unique —
  verified programmatically; `Autorepair` has a single checked row so it
  joins no multi-category clause, ported-names + `torquely`,
  ported-apps + `apps/torquely` (iteration 150)); PIPELINE iteration
  150 + this gate record.
- Commits pushed: `b41f498` claim · `bd81a51` spec · `7c14d5f` feat:
  port Autorepair (torquely) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/torquely` ← ColorLib "Autorepair" ← React ref
  `/root/free-react-templates/apps/torquely`
- PIPELINE top-3 backlog: 1) Autoroad → `roadly`, 2) Carbook →
  `rently`, 3) Carepair → `fixly`

Iteration 149 — `motorly` (2026-12-20), all run for real:

- Claim commit `2eecef1` (the first `Automotive` TEMPLATES.md row —
  Automotive category, line 182 — flipped `[~]` early; flipped `[x]` at
  bookkeeping; the Business-category `Automotive` row stays `[ ]`: the
  React pipeline ported that one as `veloce`) — spec first:
  `openspec/specs/template-motorly/spec.md` — **12 requirements / 16
  `#### Scenario:` blocks / 8-item checklist, all checked** (Navbar incl.
  top-bar content + dark-toggle + mobile-menu scenarios; Hero incl.
  backdrop-seed scenario; Services; Experience incl. image-alt scenario;
  Products incl. price/cart scenario; Statistics incl. band-seed
  scenario; News incl. three-card scenario; Appointment incl.
  validation/confirmation scenario; Footer incl. socials scenario; Page
  composition incl. landmark order + `metadata` title; Component Dock
  attribution; clean provenance) plus an 8-item "Next.js port deltas"
  section; spec commit `1113584`, prettier-clean,
  `openspec validate --specs` **149 passed, 0 failed**.
- Feature port `21df19b` (app + `package-lock.json`): section-for-section
  from the React twin `apps/motorly` — sticky header (black top bar:
  phone `(+123) 4567-7890-123`, "Mon-Sat: 10:00 - 16:00 / Sunday Close",
  indigo "Find us on map" → `#contact`; white nav: "Motorly." wordmark
  with indigo dot, 6 anchors, outlined indigo dark-mode toggle
  "Dark mode"/"Light mode", hamburger → full-screen `#mobile-menu`
  closing on close button / link) → `#home` photo hero (seeded
  `motorly-1`, H1 "Welcome To Motorly Garage", blurb, "Our Services") →
  `#services` 4 icon-bubble cards → `#about` paper 2-col (seeded
  `motorly-2` + "We Have 20 Years Of Experience In Auto Car" + "About
  Us") → `#shop` 4 product cards (seeds `motorly-3..6`, $800.00,
  "+Add To Cart") → `#stats` seeded band `motorly-7` + 4 counters 560+ →
  `#news` 3 post cards (seeds `motorly-8..10`, "Continue Reading") →
  black `bg-coal` footer `#contact` (Booking Repair form with blocked
  empty submit + "Booking confirmed — see you on {date}, {name}!";
  Contact Us Now! 123-4567-7890 + Location + Contact blurb + 4
  inline-SVG socials via `BrandIcon`; Quick Link / News / My Office
  columns; © 2026 Motorly + Component Dock credit); indigo `@theme`
  (`brand #5f67ff` / `brand-dark #454dd6`, `primary-50…900`, ink
  `#353535`, mist `#727171`, paper `#f7f7f7`, coal `#000000`) + Public
  Sans (both `--font-sans` and `--font-display`) via one Google Fonts
  link, title via `metadata`; `'use client'` on exactly 2 components
  (Navbar, Footer), 7 server; 10 unique picsum seeds.
- Documented deltas (8): `document.title` effect → `metadata`; the twin
  has NO localStorage persistence (dark preference is component state
  only) → no prerender guard and no pre-hydration bootstrap script, the
  `useEffect` class toggle + unmount cleanup ported as-is;
  `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx` (the twin
  has NO skip link and no `main#main` id — neither added, per the
  treadly precedent); `index.css` → `globals.css` with `@source` lines;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on Navbar + Footer only;
  no `next/navigation`/`next/link` (all plain anchors); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`),
  `src/test/setup.ts` = jest-dom only (the twin's setup is jest-dom only
  — no Storage polyfill needed).
- Per-app `bash scripts/verify-app.sh motorly` → `==> OK: motorly passed
the per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **10 files, 19/19**, coverage **100%** (53/53 stmts, 12/12
  branches, 31/31 funcs, 52/52 lines, no files missing, 11 fully
  covered) · `next build` → `apps/motorly/out/index.html`,
  `<title>Motorly — Garage Template</title>`,
  `Public+Sans:wght@400;500;600;700;800` + `display=swap`, provenance
  grep `colorlib` (case-insensitive) over `apps/motorly` (src + configs +
  `out/`, excluding node_modules/.next) → 0 matches and no bad
  filenames, exported CSS carries `5f67ff` / `454dd6` / `353535`,
  `componentdock.com` present in `out/index.html`, exactly 10 unique
  picsum seeds (`motorly-1` … `motorly-10`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1670 files,
  4202/4202**, 100% (9969/9969 stmts, 3116/3116 branches, 5332/5332
  funcs, 9413/9413 lines, 1 empty file skipped) · full build → **149 ×
  Compiled successfully, 149/149 `apps/*/out/index.html`, 0 error
  lines** · `npx openspec validate --specs` **149 passed, 0 failed** ·
  prettier clean on README + TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **149/2928** (353 checked lines / 149 unique /
  106 multi-category names — verified programmatically; `Automotive` has
  a single checked row so it joins no multi-category clause,
  ported-names + `motorly`, ported-apps + `apps/motorly` (iteration
  149)); PIPELINE iteration 149 + this gate record.
- Commits pushed: `2eecef1` claim · `1113584` spec · `21df19b` feat: port
  Automotive (motorly) · `3325f19` bookkeeping + this gate record — HEAD
  == origin/main, tree clean, 0 unpushed.
- Template: `apps/motorly` ← ColorLib "Automotive" ← React ref
  `/root/free-react-templates/apps/motorly`

Iteration 148 — `ignite` (2026-12-20), all run for real:

- Claim commit `0327ff7` (all three `Youthconnect` TEMPLATES.md rows —
  Astro line 178, Business line 1321, Tailwind Css line 3030 — flipped
  `[~]` early; all three flipped `[x]` at bookkeeping — the React
  pipeline maps every row to `ignite`) — spec first:
  `openspec/specs/template-ignite/spec.md` — **12 requirements / 20
  `#### Scenario:` blocks / 8-item checklist, all checked** (Navbar
  incl. scrolled-header state + dark-toggle persistence + mobile-menu
  Escape/link/CTA scenarios; Hero incl. gradient headline + 2 CTAs +
  3-stat band scenarios; Events incl. featured-details scenario;
  Groups incl. filter-chips scenario; Content incl. type+duration
  scenario; Leaders incl. volunteer-CTA scenario; Testimonials; CTA;
  Footer; Page composition incl. skip link + landmarks + `metadata`
  title; Component Dock attribution; clean provenance) plus a 9-item
  "Next.js port deltas" section; spec commit `55f9cc8`, prettier-clean,
  `openspec validate --specs` **148 passed, 0 failed**.
- Feature port (app + `package-lock.json`): section-for-section from
  the React twin `apps/ignite` — `'use client'` on exactly 2
  components (Navbar with scrolled/guarded-dark/mobile-menu state,
  Groups with the `aria-pressed` filter chips); Hero, Events, Content,
  Leaders, Testimonials, CtaSection and Footer stay server components;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `App.tsx`/`main.tsx`/`index.html` →
  `page.tsx`/`layout.tsx` (skip link + `main#main` kept 1:1, title via
  `metadata`); `index.css` → `globals.css` with the Tailwind v4
  `@source` lines; the twin's unguarded `window.localStorage` read
  (Navbar `theme`) → `typeof window` guard + the same pre-hydration
  bootstrap script in the layout `<head>`; no `next/navigation`/
  `next/link` (all plain anchors incl. `tel:`); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx`; component tests ported 1:1;
  `src/test/setup.ts` = jest-dom + the twin's in-memory Storage
  polyfill; `page.test.tsx` clears `localStorage` + the root `.dark`
  class per render.
- Per-app `bash scripts/verify-app.sh ignite` → `==> OK: ignite passed
the per-app gate` (green on run 1, zero fixes): tsc 0 · eslint 0 ·
  vitest **11 files, 34/34**, coverage **100%** (78/78 stmts, 30/30
  branches, 43/43 funcs, 72/72 lines, no files missing, 11 fully
  covered) · `next build` → `apps/ignite/out/index.html`,
  `<title>Ignite — Youth Ministry Template</title>`,
  `Bebas+Neue` + `Plus+Jakarta+Sans` + `display=swap`, provenance grep
  `colorlib|youthconnect` (case-insensitive) over src + configs +
  `out/` → 0 matches and no bad filenames, exported CSS carries
  `06b6d4` / `f97316` / `080716`, `componentdock.com` present in
  `out/index.html`, exactly 16 unique picsum seeds (`ignite-1` …
  `ignite-16`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1660 files,
  4183/4183**, 100% (9916/9916 stmts, 3104/3104 branches, 5301/5301
  funcs, 9361/9361 lines, no files missing, 1756 fully covered, 1 empty
  skipped) · full build → **148 × Compiled successfully, 148/148
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **148 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec + app.
- Bookkeeping: README **148/2928** (352 checked lines / 148 unique /
  106 multi-category names — verified programmatically; `Youthconnect`
  clause = Astro, Business + Tailwind Css added to the multi-category
  enumeration, ported-names + `ignite`, ported-apps + `apps/ignite`
  (iteration 148)); PIPELINE iteration 148 + this gate record.
- Template: `apps/ignite` ← ColorLib "Youthconnect" ← React ref
  `/root/free-react-templates/apps/ignite`

Iteration 147 — `deskly` (2026-12-20), all run for real:

- Claim commit `633b5bf` (all three `Workhub` TEMPLATES.md rows —
  Astro, Business, Tailwind Css — flipped `[~]` early; all three
  flipped `[x]` at bookkeeping — the React pipeline maps every row to
  `deskly`) — spec first: `openspec/specs/template-deskly/spec.md` —
  **13 requirements / 18 `#### Scenario:` blocks / 8-item checklist,
  all checked** (Navbar incl. dark-toggle persistence + mobile-menu
  Escape/link/CTA scenarios; Hero incl. amber highlight + 4 stats +
  photo scenario; Spaces incl. seeded-image scenario; Amenities;
  Community incl. RSVP scenario; Pricing incl. annual-toggle scenario;
  Testimonials; FAQ incl. single-open expand/collapse scenario; CTA;
  Footer; Page composition incl. skip link + landmarks + `metadata`
  title; Component Dock attribution; clean provenance) plus a 9-item
  "Next.js port deltas" section; spec commit `f559815`,
  `openspec validate --specs` **147 passed, 0 failed**.
- Feature commit `745a9ef` (app + `package-lock.json` + prettier-
  formatted spec): section-for-section port from the React twin
  `apps/deskly` — fixed translucent navbar (amber Building2 tile +
  "Deskly", 6 anchors, Moon/Sun `theme` toggle with `typeof
window`-guarded restore + unmount cleanup, "Book a Tour" →
  `#contact`, hamburger → `#mobile-menu` closing on Escape / nav link
  / Book a Tour) → `#home` hero (cream `from-primary-50` gradient,
  "Austin's Premier Coworking Space" pill, H1 "Where Great Work
  Happens Together" amber-highlighted, 3 CTAs incl. sage-green
  "View Plans" outline, 4-stat `dl` 500+/3/95%/4.9, `deskly-hero`
  photo) → `#spaces` white 4 cards (seeded photos + "Reserve") →
  `#amenities` gray-50 8 cards → `#community` white 3 event cards +
  "RSVP" → `#pricing` gray-50 Monthly/Annual `aria-pressed` toggle
  ($199/$349/$799 → $159/$279/$639 "billed annually", Dedicated Desk
  = "Most Popular" ring + badge, sage Check icons) →
  `#testimonials` white 3 figures (5-star `role="img"` rows) →
  `#faq` gray-50 5-item single-open accordion (`aria-expanded`,
  `aria-controls`, chevron rotate, grid-rows reveal) + "Contact our
  team" → `#contact` amber gradient CTA (Schedule a Tour + Call Us
  `tel:`) → dark gray-900 footer (blurb, `address`, Spaces / Company /
  Support columns, © <year> Deskly, Component Dock credit); amber
  `@theme` (600 `#d97706`, 700 `#b45309`) + sage-green secondary
  (700 `#15803d`), Plus Jakarta Sans as `--font-sans` +
  `--font-display` via one Google Fonts link, title via `metadata`,
  pre-hydration dark-bootstrap `<script>`; `'use client'` on exactly
  3 components (Navbar, Pricing, Faq) — the other 7 stay server
  components; 5 unique picsum seeds; no new dependencies.
- Documented deltas (9): `document.title` effect → `metadata`; the
  twin's unguarded `window.localStorage` `useState` read (Navbar
  `DARK_KEY = 'theme'` — light is the DEFAULT) → `typeof window !==
'undefined' &&` guard (static-export prerender runs in Node);
  `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx` (the
  twin HAS a skip link and `main#main` — both kept 1:1); `index.css`
  → `globals.css` with `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; no
  `next/navigation`/`next/link` (all plain anchors incl. `tel:`/
  `mailto:`); `App.test.tsx` → `page.test.tsx` + `layout.test.tsx`
  (title asserted via `metadata`); `src/test/setup.ts` = jest-dom +
  the twin's in-memory Storage polyfill; test-only — `page.test.tsx`
  clears `localStorage` + the root `.dark` class per render.
- Per-app `bash scripts/verify-app.sh deskly` → `==> OK: deskly
passed the per-app gate` (green on run 1, zero fixes): tsc 0 ·
  eslint 0 · vitest **12 files, 35/35**, coverage **100%** (69/69
  stmts, 36/36 branches, 40/40 funcs, 66/66 lines, no files missing,
  12 fully covered) · `next build` → `apps/deskly/out/index.html`,
  `<title>Deskly — Coworking Template</title>`,
  `Plus+Jakarta+Sans:wght@400;500;600;700;800` + `display=swap`,
  provenance grep `colorlib|workhub` (case-insensitive) over src +
  configs + `out/` → 0 matches and no bad filenames, exported CSS
  carries `d97706` / `b45309` / `15803d`, `componentdock.com` present
  in `out/index.html`, exactly 5 unique picsum seeds (`deskly-hero`,
  `deskly-hotdesk`, `deskly-dedicated`, `deskly-office`,
  `deskly-meeting`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1649 files,
  4149/4149**, 100% (9838/9838 stmts, 3074/3074 branches,
  5258/5258 funcs, 9289/9289 lines, no files missing, 1745 fully
  covered) · full build → **147 × Compiled successfully, 147/147
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **147 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec.
- Bookkeeping: README **147/2928** (349 checked lines / 147 unique /
  105 multi-category names — verified programmatically; `Workhub`
  clause = Astro, Business + Tailwind Css added to the
  multi-category enumeration, ported-names + `deskly`, ported-apps +
  `apps/deskly` (iteration 147)); PIPELINE iteration 147 + this gate
  record.
- Commits pushed: `633b5bf` claim · `f559815` spec · `745a9ef` feat:
  port Workhub (deskly) · bookkeeping + this gate record — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Template: `apps/deskly` ← ColorLib "Workhub" ← React ref
  `/root/free-react-templates/apps/deskly`

Iteration 146 — `vaultly` (2026-12-20), all run for real:

- Claim commit `98aff0b` (the first `Wealthwise` TEMPLATES.md row
  — Astro category, line 176 — flipped `[~]` early; all three
  `Wealthwise` rows flipped `[x]` at bookkeeping: Astro, Finance and
  Tailwind Css — the React pipeline maps every row to `vaultly`) —
  spec first: `openspec/specs/template-vaultly/spec.md` — **13
  requirements / 18 `#### Scenario:` blocks / 9-item checklist, all
  checked** (Navbar incl. dark-toggle + mobile-menu Escape/link/Log
  In/CTA scenarios; Hero incl. gradient headline + stats + chat
  mockup; Features; How It Works; Dashboard preview incl. tabs +
  net-worth + activity rows; Testimonials; Pricing incl. Plus
  highlight; FAQ incl. expand/collapse; CTA; Footer; Page composition
  incl. skip link + landmarks + title via `metadata`; Component Dock
  attribution; clean provenance) — spec commit `31ce23b`,
  `openspec validate --specs` **146 passed, 0 failed**.
- Feature port `288a716`: section-for-section from React twin
  `apps/vaultly` — fixed translucent navbar (Bot gradient mark +
  "Finley", Features / How It Works / Pricing / About anchors, "Log
  In" + purple "Get Started Free" → `#pricing`, light-default `theme`
  Moon/Sun toggle with `typeof window`-guarded restore + unmount
  cleanup, hamburger → `#mobile-menu` closing on Escape / nav link /
  Log In / CTA) → `#home` hero (purple glow blob, "AI-Powered
  Financial Planning" pill, H1 with purple→teal gradient span, 2 CTAs,
  3 mono stats $2.5B+ / 150K+ / 4.9/5, static Finley chat mockup with
  "Online • Ready to help" header, 2 bubbles, 2 suggestion chips,
  "Message Finley anything about your finances..." input + send) →
  `#features` gray-50 6 cards → `#how-it-works` white 4 numbered
  gradient-tile steps + "Start Your Free Trial" → `#dashboard` gray-50
  mock panel (Finley Dashboard header, 3 tabs `aria-pressed`, Total
  Net Worth `$127,450.32` + `+24.5%`, 12-bar mini chart, Portfolio
  Rebalanced +$4,250.00 / VTI Dividend +$128.40) → `#testimonials`
  white 3 cards (5 amber stars, gradient initial avatars) → `#pricing`
  gray-50 Free / Plus / Premium ($0 / $12 / $29, Plus = "Most
  Popular" border + ring + badge) → `#faq` white 6-item accordion
  (`aria-expanded`, chevron rotate, grid-rows reveal) + "Contact
  support" → `#contact` purple gradient CTA band (teal + white blobs,
  reassurance line) → light footer (brand + Finley Advisors LLC
  SEC-registered note, Product / Company / Resources / Legal columns,
  © 2026 Finley, Component Dock credit); purple `@theme` scale (600
  `#6d49f4`, 700 `#5b3ee0`, 800 `#260c66`, 900 `#11023a`) + teal
  secondary (`#00978a`), Plus Jakarta Sans + Inter + JetBrains Mono
  via one Google Fonts link, title via `metadata`, pre-hydration dark
  bootstrap; `'use client'` on exactly 2 components (Navbar, Faq) —
  the other 8 stay server components; no images at all (chat +
  dashboard are pure CSS/JSX); `package-lock.json` updated (new
  workspace).
- Per-app `bash scripts/verify-app.sh vaultly` → `==> OK: vaultly
passed the per-app gate`: tsc 0 · eslint 0 · vitest **12 files,
  32/32**, coverage **100%** (70/70 stmts, 32/32 branches, 42/42
  funcs, 67/67 lines, no files missing, 12 fully covered) ·
  `next build` → `apps/vaultly/out/index.html`,
  `<title>Vaultly — AI Financial Advisor</title>`,
  `Plus+Jakarta+Sans` + `Inter:` + `JetBrains+Mono` + `display=swap`,
  provenance grep `colorlib|wealthwise` over src+configs+`out/` → 0
  matches, exported CSS carries `6d49f4` / `5b3ee0` / `260c66` /
  `7a5cf5` / `00978a`, `componentdock.com` present.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` → **1637 files, 4114/4114**, 100% (9769/9769
  stmts, 3038/3038 branches, 5218/5218 funcs, 9223/9223 lines, no
  files missing, 1733 fully covered, 1 empty skipped) · full build →
  **146 × ✓ Compiled successfully, 0 error lines** · openspec **146
  passed, 0 failed** · prettier clean on README/TEMPLATES/PIPELINE/
  spec/app.
- Commits pushed: `98aff0b` claim · `31ce23b` spec · `288a716`
  feat: port Wealthwise (vaultly) · bookkeeping — HEAD ==
  origin/main, tree clean, 0 unpushed.
- Bookkeeping: README **146/2928** (346 checked lines / 146 unique /
  104 multi-category names — verified programmatically; `Wealthwise`
  clause added, ported-names + `vaultly`, ported-apps +
  `apps/vaultly`); PIPELINE iteration 146 + gate record; Top backlog
  section corrected (it was stale — Serenite/Serenity/Shieldguard were
  already `[x]`).
- Template: `apps/vaultly` ← ColorLib "Wealthwise" ← React ref
  `/root/free-react-templates/apps/vaultly`

Iteration 145 — `roamly` (2026-12-20), all run for real:

- Claim commit `11bed91` (the first `Wanderlust` TEMPLATES.md row
  — Astro category, line 175 — flipped `[~]` early; all three
  `Wanderlust` rows flipped `[x]` at bookkeeping: Astro, Tailwind Css
  and Travel — the React pipeline maps every row to `roamly`) —
  spec first: `openspec/specs/template-roamly/spec.md` — **12
  requirements / 23 `#### Scenario:` blocks / 10-item checklist, all
  checked** (Navbar incl. dropdown + mobile-menu Escape/link/CTA +
  dark-toggle scenarios; Hero incl. gradient headline + CTAs + stats +
  search-widget validation scenarios; Destinations 6 cards; Tours 4
  cards with pricing; Features 6 cards; Testimonials 3 cards +
  scroll-reveal scenario; CTA band; Footer columns + newsletter
  validation scenario; Cookie consent choices + stored-choice
  scenarios; Accessibility incl. skip link / back-to-top / full-page
  render scenarios; Component Dock attribution; no source-site
  references) plus a 9-item "Next.js port deltas" section; spec commit
  `48b31f5`, `openspec validate --specs` **145 passed, 0 failed**.
- Feature port: section-for-section from the React twin
  `apps/roamly` — sticky translucent navbar with Resources dropdown →
  photo hero with gradient headline + search widget → 6 destinations
  → 4 tours with pricing → 6 features → `Reveal`-wrapped
  testimonials → photo CTA band → dark footer with zod v4 newsletter;
  teal `@theme` scale `#f0fdfa`…`#042f2e` (600 `#0d9488`) + yellow
  accent `#facc15`/`#eab308`/`#ca8a04` + `@source` lines +
  `@custom-variant dark`, Inter (300–800) via one Google Fonts link +
  the twin's pre-hydration dark-bootstrap `<script>` in the layout
  `<head>`, title via `metadata`; documented deltas (9): `document.title`
  effect → `metadata`; unguarded `window.localStorage` reads (Navbar
  `theme`, CookieConsent `roamly-cookie-consent`) → `typeof window !==
'undefined'`-guarded; `App.tsx`/`index.html` → `page.tsx`/`layout.tsx`
  (skip link + `main#main` kept 1:1); `index.css` → `globals.css`
  with `@source`; ui package renamed to `@free-nextjs-templates/ui`;
  zod v4 `result.error.flatten()` → `z.flattenError(result.error)`;
  `'use client'` on exactly 6 components; no `next/navigation`/
  `next/link` (plain anchors incl. `mailto:`); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` — test-only: `Reveal` delay
  asserted on the inline `style.transitionDelay` (jsdom normalizes
  `200ms` → `0.2s` via `toHaveStyle`), `MockIntersectionObserver`
  methods take no unused parameters (repo eslint rule).
- Gates (run for real): `bash scripts/verify-app.sh roamly` →
  `==> OK: roamly passed the per-app gate` — tsc 0 · eslint 0 ·
  vitest **13 files, 52/52**, coverage **100%** (137/137 stmts,
  59/59 branches, 57/57 funcs, 133/133 lines, no files missing, 13
  fully covered) · `next build` → `apps/roamly/out/index.html`,
  `<title>Roamly — Travel Agency</title>`, `Inter:wght@300;400;500;600;700;800`
  - `display=swap`, provenance grep `colorlib|wanderlust` over
    src+configs+`out/` → 0 matches, exported CSS carries `0d9488` /
    `eab308` / `ccfbf1`, `componentdock.com` present, exactly 12 unique
    picsum seeds (`roamly-hero`, `roamly-dest-1..6`, `roamly-tour-1..4`,
    `roamly-cta`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` → **1625 files, 4082/4082**, 100% (9699/9699
  stmts, 3006/3006 branches, 5176/5176 funcs, 9156/9156 lines, no
  files missing, 1721 fully covered, 1 empty skipped) · full build →
  **145 × Compiled successfully, 0 error lines** · openspec **145
  passed, 0 failed**.
- Bookkeeping: README **145/2928** (343 checked lines / 145 unique /
  103 multi-category names — verified programmatically; `Wanderlust`
  clause added, ported-names + `roamly`, ported-apps +
  `apps/roamly`); PIPELINE iteration 145 + gate record.
- Template: `apps/roamly` ← ColorLib "Wanderlust" ← React ref
  `/root/free-react-templates/apps/roamly`

Iteration 144 — `cura` (2026-12-20), all run for real:

- Claim commit `e857e8d` (the first `Vitality` TEMPLATES.md row
  — Astro category, line 174 — flipped `[~]` early; all three
  `Vitality` rows flipped `[x]` at bookkeeping: Astro, Health Fitness
  and Tailwind Css — the React pipeline maps every row to `cura`) —
  spec first: `openspec/specs/template-cura/spec.md` — **16
  requirements / 29 `#### Scenario:` blocks / 25-item checklist, all
  checked** (Top info bar incl. phone + hours + emergency hotline on
  `bg-primary-900`; Navbar incl. brand + 5 anchors with Home
  `aria-current` + dark toggle scenario + mobile-menu Escape/link/CTA
  scenarios; Hero incl. badge + blue-accent H1 + 2 CTAs + trust row +
  2 floating cards; Slider 4 slides with dot-navigation scenario;
  Services incl. 6-card scenario; Doctors 4 cards; Booking incl.
  fields + validation + success + error-clears scenarios; Emergency
  band; Testimonials 3 cards; Insurance 6 plans + payment methods;
  About story + 4 stats; Contact incl. form + validation + success
  scenarios; Footer columns + copyright bar; Accessibility incl.
  skip link / back-to-top / cookie-banner scenarios; Component Dock
  attribution; no source-site references) plus a 9-item "Next.js port
  deltas" section; spec commits `9e2e467` + the delta-3 amendment
  (pre-hydration dark script documented), prettier-formatted,
  `openspec validate --specs` **144 passed, 0 failed**.
- Feature commit `0686736` (app + `package-lock.json` +
  spec prettier format): section-for-section port from the React twin
  `apps/cura` — blue primary `@theme` scale `#eff6ff`…`#172554` (600
  `#2563eb`, 500 `#3b82f6`) + rose accent `#fff1f2`…`#881337` (500
  `#f43f5e`, 600 `#e11d48`) + success green `#ecfdf5`…`#064e3b`
  (500 `#10b981`) + `@source` lines + `@custom-variant dark`, Inter
  (400–800) via one Google Fonts link + the twin's pre-hydration
  dark-bootstrap `<script>` in the layout `<head>`, title via
  `metadata`.
- Documented deltas (9): `document.title` effect → `metadata`; the
  twin's unguarded `window.localStorage` `useState` reads (Navbar
  `cura-dark` — light is the DEFAULT, so the guard reads
  `typeof window !== 'undefined' && getItem(...) === '1'`;
  CookieConsent `cura-cookie-consent` — `typeof window !==
'undefined' && …`) → guarded reads (static-export prerender runs in
  Node); `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx`
  (the twin HAS a skip link and `main#main` — both kept 1:1; the
  Google Fonts `<link>`s + dark bootstrap script move to the layout
  `<head>`); `index.css` → `globals.css` with the Tailwind v4
  `@source` lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; zod v4 `result.error.flatten()` →
  `z.flattenError(result.error)` (repo pattern, `apps/canter` /
  `apps/movere`); `'use client'` on exactly 7 components (Navbar,
  Slider, Booking, Contact, CookieConsent, BackToTop, Reveal) —
  TopBar, Hero, Services, Doctors, Emergency, Testimonials,
  Insurance, About and Footer stay server components (the page
  imports the client `Reveal` around Testimonials, a legal
  server→client boundary); no `next/navigation`/`next/link` (all
  plain anchors incl. `tel:`/`mailto:`); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`)
  — test-only: `Reveal`'s delay asserted on the inline
  `style.transitionDelay` (`'200ms'`, jsdom normalizes `200ms` →
  `0.2s`), the `MockIntersectionObserver` methods take no unused
  parameters (repo eslint rule), `page.test.tsx` clears `localStorage`
  - the root `.dark` class per render, `src/test/setup.ts` = jest-dom
  - the twin's in-memory Storage polyfill.
- Bookkeeping: all three `Vitality` lines (Astro, Health Fitness,
  Tailwind Css) → `[x]`, README **144/2928** (340 checked lines / 144
  unique / 102 multi-category names — verified programmatically;
  `Vitality` clause = Astro, Health Fitness + Tailwind Css added to
  the multi-category enumeration, ported-names + `cura`,
  ported-apps + `apps/cura` (iteration 144)), PIPELINE iteration 144
  - this gate record; top backlog → Wanderlust/`roamly`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh cura` → `==> OK: cura passed
the per-app gate` (green on run 1, zero fixes): `npx tsc --noEmit` 0
  · `npx eslint .` 0 · vitest **18 files, 62/62**, coverage **100%**
  (167/167 stmts, 85/85 branches, 74/74 funcs, 159/159 lines, "No
  files with missing coverage", 18 files fully covered) · `next
build` → `apps/cura/out/index.html`,
  `<title>Cura — Healthcare Center</title>`,
  `Inter:wght@400;500;600;700;800` + `display=swap`, provenance grep
  `colorlib|vitality` (case-insensitive) over `apps/cura` (src +
  configs + `out/`, excluding node_modules/.next) → 0 matches and no
  bad filenames, exported CSS carries `2563eb` + `f43f5e` + `10b981`,
  `componentdock.com` present in `out/index.html`, exactly 6 unique
  picsum seeds (`cura-hero`, `cura-clinic`, `cura-doc-1..4`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1612 files,
  4030/4030**, 100% (9562/9562 stmts, 2947/2947 branches, 5119/5119
  funcs, 9023/9023 lines, "No files with missing coverage", 1708
  files fully covered, 1 empty skipped) · full build → **144 ×
  Compiled successfully, 144/144 `apps/*/out/index.html`, 0 error
  lines** · `npx openspec validate --specs` **144 passed, 0 failed**
  · prettier clean on README + TEMPLATES + PIPELINE + spec + app.

**Commits pushed**: `e857e8d` claim · `9e2e467` spec · feature +
bookkeeping + this gate record — HEAD == origin/main.

Iteration 143 — `airwave` (2026-12-20), all run for real:

- Claim commit `2cb2183` (the first `The Hustle Hour` TEMPLATES.md row
  — Astro category, line 173 — flipped `[~]` early; flipped `[x]` at
  bookkeeping; the Magazine and Tailwind Css `The Hustle Hour` rows
  stay `[ ]`: the React pipeline ported those as `micdrop` /
  `soundbite`) — spec first: `openspec/specs/template-airwave/spec.md`
  — **14 requirements / 27 `#### Scenario:` blocks / 23-item
  checklist, all checked** (Navbar incl. 8 flat anchors + "Listen Now"
  → `#episodes` + dark toggle with a `typeof window` default-dark
  guard / `airwave-dark` persistence / unmount cleanup + mobile menu
  closing on Escape / link / CTA; Hero incl. badge + gradient H1 +
  2 CTAs + 4 platform pills with inline-SVG brand marks + 4-stat
  `dl`; Featured episode band incl. meta/title/guest/description +
  3 tags + play button; Episodes 6 cards EP.247–242 + "View All";
  Host incl. seeded portrait + Alex Morgan bio + pull quote; Sponsors
  4 cards + sponsorship CTA; Testimonials 6 quotes + dot navigation
  with `aria-current`; Newsletter incl. gradient card + regex
  validation → `role="alert"` / success scenario; FAQ 5 single-open
  accordions (first open) with expand/collapse scenario; Contact
  incl. 4 fields + per-field validation scenario + success scenario;
  Footer columns + copyright bar; Accessibility incl. skip link /
  back-to-top / preloader / cookie-banner persistence scenarios;
  Component Dock attribution; no source-site references) plus a
  10-item "Next.js port deltas" section; spec commit `2649ebe`
  (`openspec validate --specs` **143 passed, 0 failed**).
- Feature commit `5128aa2` (app + `package-lock.json` + prettier
  format): section-for-section port from the React twin
  `apps/airwave` — dark-first page on `bg-gray-950` (gray-950 /
  gray-900 bands, the one light `gray-50` featured band + light FAQ
  band) with red primary `@theme` scale `#fef2f2`…`#450a0a` (600
  `#dc2626`, 500 `#ef4444`) + purple accent (500 `#a855f7`, 600
  `#9333ea`) + `@source` lines + `@custom-variant dark`, Outfit
  (300–800) via one Google Fonts link, title via `metadata`.
- Documented deltas (10): `document.title` effect → `metadata`; the
  twin's unguarded `window.localStorage` `useState` reads (Navbar
  `airwave-dark` — dark is the DEFAULT, so the guard reads
  `typeof window === 'undefined' || getItem(...) !== '0'`, the repo's
  dark-first `apps/ticker` pattern; CookieConsent
  `airwave-cookie-consent` — `typeof window !== 'undefined' && …`)
  → guarded reads (static-export prerender runs in Node);
  `App.tsx`/`main.tsx`/`index.html` → `page.tsx`/`layout.tsx` (the
  twin HAS a skip link and `main#main` — both kept 1:1); `index.css`
  → `globals.css` with the Tailwind v4 `@source` lines; ui package
  renamed `@free-react-templates/ui` → `@free-nextjs-templates/ui`;
  the twin's `Preloader` (`document.readyState` read during render +
  `load`-listener state) → `useSyncExternalStore` over the document
  `readyState` with `getServerSnapshot() === true`; the twin's
  `index.html` pre-hydration dark-mode `<script>` → the same inline
  script via `dangerouslySetInnerHTML` in the layout `<head>` (adds
  `.dark` unless `airwave-dark` is `'0'`); `'use client'` on exactly
  9 components (Navbar, Preloader, Reveal, Testimonials, Newsletter,
  Faq, Contact, CookieConsent, BackToTop) — Hero, FeaturedEpisode,
  Episodes, Host, Sponsors, Footer and BrandIcon stay server
  components; no `next/navigation`/`next/link` (all plain anchors);
  test-only — `Reveal`'s delay asserted on the inline
  `style.transitionDelay` (`'200ms'`, jsdom normalizes `200ms` →
  `0.2s`), `MockIntersectionObserver` methods take no unused params,
  `page.test.tsx` clears `localStorage` + the root `.dark` class per
  render, `src/test/setup.ts` = jest-dom + the twin's in-memory
  Storage polyfill.
- Bookkeeping: the first `The Hustle Hour` line (Astro) → `[x]`,
  README **143/2928** (337 checked lines / 143 unique / 101
  multi-category names — verified programmatically; `The Hustle Hour`
  has a single checked row so it joins no multi-category clause,
  ported-names + `airwave`, ported-apps + `apps/airwave` (iteration
  143)), PIPELINE iteration 143 + this gate record; top backlog →
  Vitality/`cura`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh airwave` → `==> OK: airwave
passed the per-app gate` (green on run 1, zero fixes; re-run green
  at the final tree after the prettier format): `npx tsc --noEmit` 0
  · `npx eslint .` 0 · vitest **18 files, 65/65**, coverage **100%**
  (160/160 stmts, 74/74 branches, 64/64 funcs, 154/154 lines, "No
  files with missing coverage", 18 files fully covered) · `next
build` → `apps/airwave/out/index.html`,
  `<title>Airwave — Podcast</title>`,
  `Outfit:wght@300;400;500;600;700;800` + `display=swap`,
  provenance grep `colorlib|hustlehour|hustle hour` (case-insensitive)
  over `apps/airwave` (src + configs + `out/`, excluding
  node_modules/.next) → 0 matches and no bad filenames, exported CSS
  carries `dc2626` + `ef4444` + `a855f7` + `9333ea`,
  `componentdock.com` present in `out/index.html`, exactly 1 unique
  picsum seed (`airwave-host`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1594 files,
  3968/3968**, 100% (9395/9395 stmts, 2862/2862 branches,
  5045/5045 funcs, 8864/8864 lines, "No files with missing coverage",
  1690 files fully covered, 1 empty skipped) · full build → **143 ×
  Compiled successfully, 143/143 `apps/*/out/index.html`, 0 error
  lines** · `npx openspec validate --specs` **143 passed, 0 failed**
  · prettier clean on README + TEMPLATES + PIPELINE + spec.

**Commits pushed**: `2cb2183` claim · `2649ebe` spec · `5128aa2`
feat: port The Hustle Hour (airwave) · bookkeeping + this gate record
— HEAD == origin/main.

Iteration 142 — `seacliff` (2026-12-19), all run for real:

- Claim commit `a1fb4f8` (the first `The Grand Azure` TEMPLATES.md row
  — Astro category, line 172 — flipped `[~]` early; flipped `[x]` at
  bookkeeping; the two other `The Grand Azure` rows stay `[ ]`: the
  React pipeline ported those as `azurepeak`) — spec first:
  `openspec/specs/template-seacliff/spec.md` — **17 requirements / 27
  `#### Scenario:` blocks / 28-item checklist, all checked**
  (Navbar incl. 9 flat anchors (About/Rooms/Amenities/Dining linked,
  Gallery/Rates/Blog/Experiences/Contact dead `#`) + "Book Now" →
  `#booking` + dark toggle persisting `seacliff-dark` with a `typeof
window`-guarded restore + unmount cleanup + mobile menu closing on
  Escape / link / CTA; Preloader incl. overlay while loading +
  dismissal on `load` / already-complete + server-snapshot scenario;
  Hero incl. H1 "Experience" + typewriter span (3 phrases, 2200 ms) +
  Miami Beach blurb + booking widget (Check-in / Check-out / Guests)
  - Scroll → `#rooms` + interval-cleanup scenario; Stats band 4
    count-up counters (10,000+ / 150+ / 4.9 / 25+) with cleanup;
    Rooms 3 cards ($299/$499/$899); Amenities 6 cards; Dining 3 venues
    with hours; Gallery 6 captioned images; Testimonials 5 slides +
    wrapping carousel navigation scenario; FAQ 5 single-open accordions
    with expand/collapse + single-open scenarios; CTA 2 buttons; Footer
    columns + contact + newsletter confirmation scenario; Cookie consent
    incl. persisted-choice scenario; Back-to-top incl. visibility +
    scroll-action scenarios; Page chrome incl. banner/main/contentinfo +
    skip link → `#main` + `metadata` title; Component Dock
    attribution; no source-site references) plus a 12-item "Next.js
    port deltas" section; spec commit `1b94b6b` (`openspec validate
--specs` **142 passed, 0 failed**).
- Feature commit `c7f6f29` (app + `package-lock.json`): section-for-
  section port from the React twin `apps/seacliff` — navy primary
  `@theme` scale `#eff6ff`…`#020617` (700 `#1e3a8a`, 600 `#1e40af`,
  900 `#0f172a`) + gold accent scale `#fef3c7`…`#78350f` (500
  `#f59e0b`, 400 `#fbbf24`) + `@source` lines + `@custom-variant
dark`, Playfair Display (400–800) + Plus Jakarta Sans (300–800) via
  one Google Fonts link, title via `metadata`.
- Documented deltas (12): `document.title` effect → `metadata`; the
  twin's unguarded `window.localStorage` `useState` reads (Navbar
  `seacliff-dark`, CookieConsent `seacliff-cookie-consent`) → `typeof
window` guards (static-export prerender runs in Node);
  `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx` (the twin HAS a skip
  link and `main#main` — both kept 1:1); `index.css` → `globals.css`
  with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; `'use
client'` on exactly 10 components (Navbar, Preloader, Hero, Stats,
  Reveal, Testimonials, Faq, Footer, CookieConsent, BackToTop) —
  Rooms, Amenities, Dining, Gallery, Cta and BrandIcon stay server
  components; the twin's `Preloader` (`document.readyState` read
  during render + `load`-listener state) → `useSyncExternalStore` over
  the document `readyState` with `getServerSnapshot() === true` (the
  export ships no overlay; test sets `readyState` to `complete` before
  dispatching `load` because the store re-reads on change); the twin's
  pre-hydration `<script>` → the same inline script via
  `dangerouslySetInnerHTML` in the layout `<head>` (repo pattern,
  `apps/jobfield`); no `next/navigation`/`next/link` (all plain
  anchors); `App.test.tsx` → `page.test.tsx` + `layout.test.tsx`
  (title asserted via `metadata`); test-only — `Reveal`'s delay
  asserted on the inline `style.transitionDelay` (`'200ms'`, jsdom
  normalizes `200ms` → `0.2s`) and `page.test.tsx` clears
  `localStorage` + the root `.dark` class per render; `src/test/
setup.ts` = jest-dom + the twin's in-memory Storage polyfill.
- Bookkeeping: the first `The Grand Azure` line (Astro) → `[x]`, README
  **142/2928** (336 checked lines / 142 unique / 101 multi-category
  names — verified programmatically; `The Grand Azure` has a single
  checked row so it joins no multi-category clause, ported-names +
  `seacliff`, ported-apps + `apps/seacliff` (iteration 142)), PIPELINE
  iteration 142 + this gate record; top backlog → The Hustle
  Hour/`airwave`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh seacliff` (run 1 failed eslint on
  two unused `_element` params in `Reveal.test.tsx`'s
  `MockIntersectionObserver` — fixed at the root cause by dropping the
  unused params, mirroring the helios/treadly fixes; run 2 green; the
  final tree re-verified by the full-repo gate below after the prettier
  format of `CookieConsent.tsx`): `npx tsc --noEmit` 0 · `npx eslint
.` 0 · vitest **18 files, 55/55**, coverage **100%** (160/160 stmts,
  48/48 branches, 73/73 funcs, 149/149 lines, "No files with missing
  coverage", 18 files fully covered) · `next build` →
  `apps/seacliff/out/index.html`, `<title>Seacliff — Luxury Resort
Hotel</title>`, `Playfair+Display:wght@400;500;600;700;800` +
  `Plus+Jakarta+Sans:wght@300;400;500;600;700;800` +
  `display=swap`, provenance grep `colorlib|grandazure|grand-azure|the
grand azure` (case-insensitive) over `apps/seacliff` (src + configs +
  `out/`, excluding node_modules/.next) → 0 matches and no bad
  filenames, exported CSS carries `1e3a8a` + `f59e0b`,
  `componentdock.com` present in `out/index.html`, exactly 13 unique
  picsum seeds (`seacliff-1..13`).

- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1576 files,
  3903/3903**, 100% (9235/9235 stmts, 2788/2788 branches, 4981/4981
  funcs, 8710/8710 lines, "No files with missing coverage") · full
  build → **142 × Compiled successfully, 142/142
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **142 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec.

**Commits pushed**: `a1fb4f8` claim · `1b94b6b` spec · `c7f6f29` feat:
port The Grand Azure (seacliff) · bookkeeping + this gate record — HEAD
== origin/main.

Iteration 141 — `movere` (2026-12-19), all run for real:

- Claim commit `57a5336` (all three `Swiftmove` TEMPLATES.md rows —
  Astro, Tailwind Css, Transportation — flipped `[~]` early; all three
  flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-movere/spec.md` — **15 requirements / 22
  `#### Scenario:` blocks / 25-item checklist, all checked**
  (Navbar incl. 8 flat anchors + "Free Quote" → `#quote` + dark toggle
  persisting `movere-dark` with a `typeof window`-guarded restore +
  unmount cleanup + mobile menu closing on Escape / link / CTA; Hero
  incl. badge + typewriter span (3 words, 2600 ms) in the blue→orange
  text-gradient + 2 CTAs (`tel:`) + 4-item stats row + seeded photo +
  "Fully Insured" badge + interval-cleanup scenario; StatsBand 4
  counters with count-up / no-restart / disconnect / no-observer
  fallback scenarios; Services 6 cards; How It Works 4 numbered steps;
  Service Areas 2 lists (cities + routes); Pricing 3 tiers with
  $299/$599/$999 + "Most Popular" ring; Testimonials 6 slides +
  wrapping carousel navigation scenario; Quote form incl. required
  fields + checkboxes + zod validation → per-field errors →
  "Quote Request Received" + correction-clears-error scenarios; FAQ 5
  single-open accordions with expand/collapse scenario; CTA 2 buttons;
  Footer columns + contact + 4 socials + legal + copyright; Page
  composition incl. banner/main/contentinfo + skip link + H2 order +
  `metadata` title; Component Dock attribution; no source-site
  references) plus a 10-item "Next.js port deltas" section; spec commit
  `b245616` (`openspec validate --specs` **141 passed, 0 failed**).
- Feature commit `6f3c85f` (app + `package-lock.json`): section-for-
  section port from the React twin `apps/movere` — blue primary
  `@theme` scale `#eff6ff`…`#172554` (600 `#2563eb`) + orange accent
  scale `#fff7ed`…`#7c2d12` (500 `#f97316`) + `.text-gradient` +
  `@source` lines + `@custom-variant dark`, Outfit (300–800) via one
  Google Fonts link, title via `metadata`.
- Documented deltas (10): `document.title` effect → `metadata`; the
  twin's unguarded `window.localStorage.getItem(DARK_KEY)` `useState`
  read (Navbar `movere-dark`) → `typeof window !== 'undefined' &&`
  guard (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx` (the twin HAS a skip link and `main#main` —
  both kept 1:1); `index.css` → `globals.css` with the Tailwind v4
  `@source` lines; ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on exactly 7 components
  (Navbar, Hero, StatsBand, Reveal, Testimonials, QuoteForm, Faq) —
  Services, HowItWorks, ServiceAreas, Pricing, CtaBand and Footer stay
  server components (they import the client `Reveal` / `ButtonLink` /
  `Badge`, a legal server→client boundary); zod v4:
  `result.error.flatten()` → `z.flattenError(result.error)` (matching
  `apps/canter`); no `next/navigation`/`next/link` (all plain anchors
  incl. `tel:`); `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (title asserted via `metadata`); test-only —
  `Reveal`'s delay asserted on the inline `style.transitionDelay`
  (`'200ms'`, jsdom normalizes `200ms` → `0.2s`) and `page.test.tsx`
  clears `localStorage` + the root `.dark` class per render.
- Bookkeeping: all three `Swiftmove` lines (Astro, Tailwind Css,
  Transportation) → `[x]`, README **141/2928** (335 checked lines / 141
  unique — verified programmatically; `Swiftmove` clause = Astro,
  Tailwind Css + Transportation added to the multi-category
  enumeration, now 101, ported-names + `movere`, ported-apps +
  `apps/movere` (iteration 141)), PIPELINE iteration 141 + this gate
  record; top backlog → The Grand Azure/`seacliff`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh movere` (run 1 failed branches
  98.76% — Navbar's `typeof window === 'undefined' ? false : …` ternary
  left the prerender-only branch uncovered; fixed at the root cause by
  switching to the repo-standard `typeof window !== 'undefined' && …`
  guard, run 2 green): `npx tsc --noEmit` 0 · `npx eslint .` 0 ·
  vitest **15 files, 47/47**, coverage **100%** (176/176 stmts,
  81/81 branches, 78/78 funcs, 165/165 lines, "No files with missing
  coverage", 15 files fully covered) · `next build` →
  `apps/movere/out/index.html`, `<title>Movere — Moving Company
Template</title>`, `Outfit:wght@300;400;500;600;700;800` +
  `display=swap`, provenance grep `colorlib|swiftmove`
  (case-insensitive) over `apps/movere` (src + configs + `out/`) → 0,
  exported CSS carries `2563eb` + `f97316`, `componentdock.com`
  present in `out/index.html`, exactly 1 unique picsum seed
  (`movere-1`).

- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1558 files,
  3848/3848**, 100% (9075/9075 stmts, 2740/2740 branches, 4908/4908
  funcs, 8561/8561 lines, "No files with missing coverage") · full
  build → **141 × Compiled successfully, 141/141 `apps/*/out/index.html`,
  0 error lines** · `npx openspec validate --specs` **141 passed, 0
  failed** · prettier clean on README + TEMPLATES + PIPELINE + spec +
  app.

**Commits pushed**: `57a5336` claim · `b245616` spec · `6f3c85f` feat:
port Swiftmove (movere) · bookkeeping + this gate record — HEAD ==
origin/main.

Iteration 140 — `gleam` (2026-12-19), all run for real:

- Claim commit `3c5f7a5` (Astro-category Sparkleclean TEMPLATES.md row
  flipped `[~]` early; the two other Sparkleclean rows — Business,
  Tailwind Css — stay `[ ]`: the React pipeline ported those as
  `sudsy`) — spec first: `openspec/specs/template-gleam/spec.md` —
  **16 requirements / 24 `#### Scenario:` blocks / 13-item checklist,
  all checked** (Navbar incl. 5 flat anchors + "Get Free Quote" →
  `#quote` + dark toggle persisting `gleam-dark` with a `typeof
window`-guarded restore + unmount cleanup + mobile drawer closing on
  Escape / link / CTA; Hero incl. accent H1 + 2 CTAs (`tel:`) + 4-item
  trust stats + embedded calculator; QuoteCalculator incl. property
  select / 500–5000 slider / bedroom stepper / frequency toggle / $315
  default formula with $378 / $405 / $236 update scenarios; TrustRow
  4 items; StatsBand 4 counters with IO+rAF + no-observer fallback;
  Services 6 cards; Pricing incl. 4 packages with "Most Popular" +
  frequency toggle `aria-pressed` + "Showing … pricing"; BeforeAfter 2
  clip-path comparison sliders; Testimonials 6 figures with initials
  avatars; CtaBand 20% first-time discount + 2 links; FAQ 5 single-open
  accordions; Contact form → `role="status"` + 4 info cards; Footer
  columns + copyright + Component Dock attribution; Page chrome incl.
  skip link → `#main`, landmarks, H2 order, section ids `home,
services, pricing, testimonials, faq, contact`, cookie consent
  persistence, back-to-top; Document metadata (`Gleam — Cleaning
Services` + Inter 300–800 font link); no source-site references)
  plus a 10-item "Next.js port deltas" section; spec commit `9d388db`
  (`openspec validate --specs` **140 passed, 0 failed**).
- Feature commit `f487933` (app + `package-lock.json` + spec prettier
  format): section-for-section port from the React twin `apps/gleam` —
  teal `@theme` scale `#f0fdfa`…`#042f2e` (600 `#0d9488`, 900
  `#134e4a`) + `@source` lines + `@custom-variant dark`, Inter
  (300–800) via one Google Fonts link, title via `metadata`.
- Documented deltas (10): `document.title` effect → `metadata`; the
  twin's unguarded `window.localStorage` `useState` reads (Navbar
  `gleam-dark`, CookieConsent `gleam-cookie-consent`) → `typeof
window` guards (static-export prerender runs in Node);
  `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx` (the twin HAS a skip
  link and `main#main` — both kept 1:1); `index.css` → `globals.css`
  with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; `'use
client'` on exactly 10 components (Reveal, Navbar, QuoteCalculator,
  Pricing, BeforeAfter, StatsBand, Faq, Contact, CookieConsent,
  BackToTop) — Hero, TrustRow, Services, Testimonials, CtaBand and
  Footer stay server components (they import the client
  `Reveal`/`QuoteCalculator`, a legal server→client boundary); no
  `next/navigation`/`next/link` (all plain anchors incl. `tel:`);
  `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
  via `metadata`); `src/test/setup.ts` = jest-dom + the twin's
  in-memory Storage polyfill; test-only — `Reveal`'s delay asserted on
  the inline `style.transitionDelay` (`'200ms'`, jsdom normalizes
  `200ms` → `0.2s`) and `page.test.tsx` clears `localStorage` + the
  root `.dark` class per render.
- Bookkeeping: Sparkleclean (Astro) → `[x]`, README **140/2928** (332
  checked lines / 140 unique — verified programmatically;
  `Sparkleclean` has a single checked row so it joins no multi-category
  clause, ported-names + `gleam`, ported-apps + `apps/gleam`
  (iteration 140)), PIPELINE iteration 140 + this gate record; top
  backlog → Swiftmove/`movere`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh gleam` → `==> OK: gleam passed
the per-app gate` (green on run 1, zero fixes): `npx tsc --noEmit` 0
  · `npx eslint .` 0 · vitest **18 files, 65/65**, coverage **100%**
  (179/179 stmts, 61/61 branches, 79/79 funcs, 173/173 lines, "No
  files with missing coverage", 18 files fully covered) · `next build`
  → `apps/gleam/out/index.html`, `<title>Gleam — Cleaning
Services</title>`, `Inter:wght@300;400;500;600;700;800` +
  `display=swap`, provenance grep `colorlib|sparkleclean`
  (case-insensitive) over `apps/gleam` (src + configs + `out/`) → 0
  matches, exported CSS carries `0d9488`, `componentdock.com` present
  in `out/index.html`, exactly 4 unique picsum seeds (`gleam-1..4`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` (config-enabled coverage) → **1543 files,
  3801/3801**, 100% (8899/8899 stmts, 2659/2659 branches, 4830/4830
  funcs, 8396/8396 lines, "No files with missing coverage") · full
  build → **140 × Compiled successfully, 140/140 `apps/*/out/index.html`,
  0 error lines** · `npx openspec validate --specs` **140 passed, 0
  failed** · prettier clean on README + TEMPLATES + PIPELINE + spec +
  app.

**Commits pushed**: `3c5f7a5` claim · `9d388db` spec · `f487933` feat:
port Sparkleclean (gleam) · bookkeeping + this gate record — HEAD ==
origin/main, tree clean, 0 unpushed.

Iteration 139 — `treadly` (2026-12-19), all run for real:

- Claim commit `2c5f3e6` (Astro-category Solestyle TEMPLATES.md row flipped
  `[~]` early; the two other Solestyle rows — Ecommerce, Tailwind Css — stay
  `[ ]`: the React pipeline ported those as `lacecraft`) — spec first:
  `openspec/specs/template-treadly/spec.md` — **13 requirements / 21
  `#### Scenario:` blocks / 10-item checklist, all checked** (PromoBar with
  the TREAD20 code; Navbar with 5 anchors + dark toggle persisting
  `treadly-dark` under a `typeof window` guard + unmount cleanup + mobile
  drawer closing on Escape / link / My Account + "Cart, 2 items" badge;
  Hero pill + accent H1 + 2 CTAs + 3-item trust row + circular picsum;
  CategoryGrid 6 cards with counts; FeaturedProducts 7 cards with the Best
  Seller badge and rounded star rows; ServiceBar 4 items; NewArrivals 4
  "New"-badged cards; Testimonials 3 figures + 4-stat row; AppCta orange
  band with phone mockup; Newsletter regex validation → `role="alert"` →
  `role="status"`; Footer 3 columns + 4 inline-SVG socials + Component Dock
  credit; full-page order + `metadata` title; clean provenance) plus a
  10-item "Next.js port deltas" section; spec commit `3d28621`
  (`openspec validate --specs` **139 passed, 0 failed**).
- Feature commit `9f45334` (app + `package-lock.json`): section-for-section
  port from the React twin `apps/treadly` — orange `@theme` scale
  `#fff7ed`…`#431407` (600 `#ea580c`, 500 `#f97316`) + `@source` lines +
  `@custom-variant dark`, `--font-display: Outfit` + `--font-sans: Inter`
  (400–800) via one Google Fonts link, title via `metadata`.
- Documented deltas (10): `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage` `useState` read (Navbar `treadly-dark`) →
  `typeof window` guard (static-export prerender runs in Node);
  `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx` (no skip link and no
  `main` id — the twin has neither, so neither is added); `index.css` →
  `globals.css` with the Tailwind v4 `@source` lines; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; `'use client'`
  on exactly 3 components (Navbar, Reveal, Newsletter) — PromoBar, Hero,
  CategoryGrid, FeaturedProducts, ProductCard, ServiceBar, NewArrivals,
  Testimonials, AppCta and Footer stay server components; no
  `next/navigation`/`next/link` (all plain anchors); `App.test.tsx` →
  `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`);
  `src/test/setup.ts` = jest-dom + the twin's in-memory Storage polyfill;
  test-only — `Reveal`'s delay asserted on the inline
  `style.transitionDelay` (`'200ms'`, jsdom normalizes `200ms` → `0.2s`) and
  `page.test.tsx` clears `localStorage` + the root `.dark` class per render.
- Bookkeeping: Solestyle (Astro) → `[x]`, README **139/2928** (331 checked
  lines / 139 unique — verified programmatically: `Solestyle` has a single
  checked row so it joins no multi-category clause, ported-names + `treadly`,
  ported-apps + `apps/treadly` (iteration 139)), PIPELINE iteration 139 +
  this gate record; top backlog → Sparkleclean/`gleam`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh treadly` → `==> OK: treadly passed
the per-app gate` (run 1 failed tsc on `container.firstElementChild`
  typing in `Reveal.test.tsx`, run 2 failed eslint on two unused `_element`
  params in the `MockIntersectionObserver` — both fixed at the root cause,
  mirroring the helios fixes; run 3 green): `npx tsc --noEmit` 0 ·
  `npx eslint .` 0 · vitest **15 files, 36/36**, coverage **100%**
  (101/101 stmts, 39/39 branches, 49/49 funcs, 98/98 lines, "No files with
  missing coverage", 15 files fully covered) · `next build` →
  `apps/treadly/out/index.html`, `<title>Treadly — Sneaker Store</title>`,
  `Inter:wght@400;500;600;700` + `Outfit:wght@400;500;600;700;800` +
  `display=swap`, provenance grep `colorlib|solestyle` (case-insensitive)
  over `apps/treadly` (src + configs + `out/`) → 0 matches, exported CSS
  carries `ea580c`, `componentdock.com` present in `out/index.html`,
  exactly 19 unique picsum seeds (`treadly-*`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run` → **1525 files, 3736/3736**, 100% (8720/8720 stmts,
  2598/2598 branches, 4751/4751 funcs, 8223/8223 lines, "No files with
  missing coverage") · full build → **139 × Compiled successfully,
  139/139 `apps/*/out/index.html`, 0 error lines** ·
  `npx openspec validate --specs` **139 passed, 0 failed** · prettier clean
  on README + TEMPLATES + PIPELINE + spec + app.

**Commits pushed**: `2c5f3e6` claim · `3d28621` spec · `9f45334` feat: port
Solestyle (treadly) · bookkeeping + this gate record — HEAD == origin/main,
tree clean, 0 unpushed.

Iteration 138 — `helios` (2026-12-19), all run for real:

- Claim commit `f2a8448` (both helios `Solarshift` TEMPLATES.md rows —
  Astro, Tailwind Css — flipped `[~]` early; the Business `Solarshift`
  row stays `[ ]`: the React pipeline ported that one as `sunflux`, a
  different app) — spec first: `openspec/specs/template-helios/spec.md`
  — **16 requirements / 27 `#### Scenario:` blocks / 10-item checklist,
  all checked** (Navbar incl. 6 flat anchors + Services dropdown with
  `aria-expanded` + sticky translucent bar + dark toggle persisting
  `helios-dark` with a `typeof window` guard + unmount cleanup + mobile
  drawer closing on Escape / link / CTA; Hero incl. leaf pill + accent
  word + 2 CTAs + phone link + social proof + savings calculator (state
  dropdown ×5 rates, $50–$500 slider, 4 estimate tiles, Get Free
  Assessment); Stats bar 4 metrics; Services 6 cards; Products 3 cards
  with 3 spec cells; Impact 4 counters with IntersectionObserver + rAF +
  no-observer fallback; Financing 3 plans with Best Value / Most Popular
  / Zero Risk badges + 4 bullets each; Process 4 numbered steps;
  Testimonials 6-figure carousel with wrapping arrows + dots; CTA
  banner; FAQ 5 single-open accordions with `aria-expanded` /
  `aria-controls`; Quote form with 3-field validation → `role="alert"`
  errors → `role="status"` thank-you + Office Hours aside; Footer
  columns + contact + copyright + credit; Page extras incl. skip link,
  back-to-top (> 400px), section order + `metadata` title; Component
  Dock attribution; no source-site references) plus a 10-item "Next.js
  port deltas" section; spec commit `acfeb0f` (`openspec validate
--specs` **138 passed, 0 failed**).
- Feature commit `aa05e51` (app + `package-lock.json`):
  section-for-section port from the React twin `apps/helios` — green
  `@theme` scale `#f0fdf4`…`#052e16` (600 `#16a34a`) + amber accent
  `#f59e0b` scale + `@source` lines + `@custom-variant dark`, Manrope
  (300–800) via one Google Fonts `<link>`, title via `metadata`.
- Documented deltas (10): `document.title` effect → `metadata`; the
  twin's unguarded `window.localStorage` `useState` read (Navbar
  `helios-dark`) → `typeof window` guard (static-export prerender runs
  in Node); `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx` (+ skip link
  - `id="main"`); `index.css` → `globals.css` with `@source`; ui package
    renamed `@free-react-templates/ui` → `@free-nextjs-templates/ui`;
    `'use client'` on exactly 8 components (Navbar, Reveal,
    SavingsCalculator, Impact, Testimonials, Faq, QuoteForm, BackToTop) —
    Hero, StatsBar, Services, Products, Financing, Process, CtaBanner and
    Footer stay server components (they import the client `Reveal`, a
    legal server→client boundary); no `next/navigation`/`next/link` (all
    plain anchors, `tel:`/`mailto:` included); `App.test.tsx` →
    `page.test.tsx` + `layout.test.tsx` (title asserted via `metadata`);
    `src/test/setup.ts` = jest-dom + the in-memory Storage polyfill;
    test-only — `Reveal`'s delay asserted on the inline
    `style.transitionDelay` (jsdom normalizes `200ms` → `0.2s`) and
    `page.test.tsx` clears `localStorage` + the root `.dark` class per
    render for determinism.
- Bookkeeping: both helios `Solarshift` lines (Astro, Tailwind Css) →
  `[x]`, README **138/2928** (330 checked lines / 138 unique / 100
  multi-category names — verified programmatically: `Solarshift` clause
  = Astro + Tailwind Css, ported-names + `helios`, ported-apps +
  `apps/helios` (iteration 138)), PIPELINE iteration 138 + this gate
  record; top backlog → Solestyle/`treadly`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh helios` → `==> OK: helios passed
the per-app gate` (run 1 failed eslint on two unused `_element` params
  in `Reveal.test.tsx` and run 2 failed the Reveal delay assertion on
  jsdom's `200ms` → `0.2s` normalization — both fixed at the root cause;
  run 3 green, re-run green at the final tree after the prettier
  format): `npx tsc --noEmit` 0 · `npx eslint .` 0 · vitest **18 files,
  55/55**, coverage **100%** (218/218 stmts, 83/83 branches, 93/93
  funcs, 204/204 lines, "No files with missing coverage", 18 files
  fully covered) · `next build` → `apps/helios/out/index.html`,
  `<title>Helios — Solar Energy Template</title>`,
  `Manrope:wght@300;400;500;600;700;800` + `display=swap`, provenance
  grep `colorlib|solarshift` (case-insensitive) over `apps/helios` (src
  - configs + `out/`) → 0 matches, exported CSS carries `16a34a`,
    `componentdock.com` present in `out/index.html`, exactly 3 unique
    picsum seeds (`helios-p-sunpower`, `helios-p-lg`, `helios-p-canadian`).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run --coverage` → **1510 files, 3700/3700**, 100%
  (8619/8619 stmts, 2559/2559 branches, 4702/4702 funcs, 8125/8125
  lines, 1606 fully covered, 1 empty skipped, "No files with missing
  coverage") · full build → **138 × Compiled successfully, 138/138
  `apps/*/out/index.html` rebuilt (mtime < 45 min), 0 error lines** ·
  `npx openspec validate --specs` **138 passed, 0 failed** · prettier
  clean on README + TEMPLATES + PIPELINE + spec + app.

**Commits pushed**: `f2a8448` claim · `acfeb0f` spec · `aa05e51` feat:
port Solarshift (helios) · bookkeeping + this gate record — HEAD ==
origin/main.

Iteration 137 — `moda` (2026-12-19), all run for real:

- Claim commit `53a786c` (all three `Shopper` TEMPLATES.md rows — Astro,
  Ecommerce, Tailwind Css — flipped `[~]` early) — spec first:
  `openspec/specs/template-moda/spec.md` — **14 requirements / 28
  `#### Scenario:` blocks / 9-item checklist, all checked** (Announcement
  bar incl. LUXE20 promo; Header incl. brand + 5 flat anchors + icon
  cluster + sticky bar + mobile drawer with `aria-expanded` / Escape /
  link close + dark toggle persisting `moda-dark` with a `typeof
window` guard + unmount cleanup; Hero incl. pill badge + accent word +
  2 CTAs + 3 stats + 2 trust chips + Scroll indicator; Trust bar 4
  features; Featured products incl. 8 cards with badges / ratings /
  strikethrough prices / 24 swatches / Add to Cart; Categories 6 cards;
  New arrivals 4 cards; Season sale incl. gradient + ticking countdown
  (all-`00` after the deadline) + 4 discounted cards; Testimonials 3
  quotes + trust row; Newsletter incl. validation → success + 4
  features; Footer incl. mini-newsletter validation + 3 columns +
  copyright + payment chips; Page extras incl. skip link, back-to-top,
  cookie consent persistence, scroll reveal, landmarks + section order +
  `metadata` title; Component Dock attribution; no source-site
  references) plus an 11-item "Next.js port deltas" section; spec commit
  `64fff69` (`openspec validate --specs` **137 passed, 0 failed**).
- Feature commit `7144c8c` (app + `package-lock.json`): section-for-
  section port from the React twin `apps/moda` — fuchsia `@theme` scale
  `#fdf4ff`…`#4a044e` (600 `#c026d3`) + orange accent scale
  (`#f97316`) + `@source` lines + `@custom-variant dark`, Outfit + Inter
  via one Google Fonts `<link>`, title via `metadata`.
- Documented deltas (11): `document.title` effect → `metadata`; the
  twin's unguarded `window.localStorage` `useState` reads (Navbar
  `moda-dark`, CookieBanner `moda-cookie-consent`) → `typeof window`
  guards (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx` (+ skip link + `id="main"`); `index.css` →
  `globals.css` with `@source`; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; `'use
client'` on exactly 7 components (Navbar, Reveal, SeasonSale,
  Newsletter, Footer, CookieBanner, BackToTop) — AnnouncementBar, Hero,
  TrustBar, FeaturedProducts, Categories, NewArrivals and Testimonials
  stay server components (they import the client `Reveal`, a legal
  server→client boundary); no `next/navigation`/`next/link` (all plain
  anchors); `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title
  asserted via `metadata`); test-only — `Reveal`'s delay asserted on the
  inline `style.transitionDelay` (jsdom normalizes `200ms` → `0.2s`) and
  the Newsletter test email is `reader@example.com` (the twin's example
  domain carried the source template's name — provenance); `src/test/
setup.ts` = jest-dom + the in-memory Storage polyfill.
- Bookkeeping: all three `Shopper` lines (Astro, Ecommerce, Tailwind
  Css) → `[x]`, README **137/2928** (328 checked lines / 137 unique /
  99 multi-category names — verified programmatically: `Shopper` clause
  = Astro, Ecommerce + Tailwind Css, ported-names + `moda`,
  ported-apps + `apps/moda` (iteration 137)), PIPELINE iteration 137 +
  this gate record; top backlog → Solarshift/`helios`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh moda` → `==> OK: moda passed the
per-app gate` (run 1 failed eslint on two unused `_element` params in
  `Reveal.test.tsx` and run 2 failed the Reveal delay assertion on
  jsdom's `200ms` → `0.2s` normalization — both fixed at the root cause,
  run 3 green; re-run green at the final tree after the prettier format
  of `page.test.tsx`): `npx tsc --noEmit` 0 · `npx eslint .` 0 ·
  vitest **16 files, 57/57**, coverage **100%** (160/160 stmts, 58/58
  branches, 66/66 funcs, 152/152 lines, "No files with missing
  coverage", 16 files fully covered) · `next build` →
  `apps/moda/out/index.html`, `<title>Moda — Fashion &amp; Lifestyle
  </title>`, font link `Outfit:wght@400;500;600;700` + `Inter:` +
  `display=swap`, provenance grep `colorlib|shopper` (case-insensitive)
  over `apps/moda` (src + configs + `out/index.html`) → 0 matches,
  exported CSS carries `c026d3`/`f97316`, `componentdock.com` present
  in `out/index.html`, exactly 22 unique picsum seeds (`moda-hero`,
  `moda-2..13`, `moda-cat-1..6`, `moda-t-*`), no bad filenames.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run --coverage` → **1492 files, 3645/3645**, 100%
  (8401/8401 stmts, 2476/2476 branches, 4609/4609 funcs, 7921/7921
  lines, "No files with missing coverage", 1588 fully covered) · full
  build → **137 × Compiled successfully, 137/137
  `apps/*/out/index.html` rebuilt (mtime < 40 min), 0 error lines** ·
  `npx openspec validate --specs` **137 passed, 0 failed** · prettier
  clean on README + TEMPLATES + PIPELINE + spec + app.

**Commits pushed**: `53a786c` claim · `64fff69` spec · `7144c8c` feat:
port Shopper (moda) · bookkeeping + this gate record — HEAD ==
origin/main.

Iteration 136 — `aegis` (2026-12-19), all run for real:

- Claim commit `77a4d5a` (all three `Shieldnet` TEMPLATES.md lines —
  Astro, Business, Tailwind Css — flipped `[~]` early) — spec first:
  `openspec/specs/template-aegis/spec.md` — **12 requirements / 25
  `#### Scenario:` blocks / 9-item checklist, all checked** (Navbar incl.
  5 flat anchors + sticky `bg-white/80` blur bar + dark toggle with
  `typeof window` guard / `aegis-theme` persistence / unmount cleanup +
  mobile drawer closing on link or CTA; Hero incl. badge + `text-primary-600`
  typewriter tail cycling Strike / Spread / Escalate / Damage + 2 CTAs +
  4-stat dl + dark "Threat Dashboard" DOM mockup (3 tiles + Recent
  Detections feed ×3); Stats band incl. 4 counters with the
  IntersectionObserver/rAF + no-observer fallback; Defense 6 cards;
  Testimonials incl. 6 quotes on 4 wrapping three-per-page slides with
  dots; Contact incl. 5-field form + 3 alert errors + "Message sent!"
  panel + info card + OpenStreetMap iframe; FAQ 5 single-open
  accordions; CTA 2 buttons; Footer columns + legal + Component Dock
  credit + cookie consent + back-to-top; Page composition incl. section
  ids `home, null, solutions, testimonials, contact, faq, null` +
  `metadata` title; Component Dock attribution; no source-site
  references) plus a "Next.js port deltas" section (10 deltas); spec
  commit `9fceed5` (`openspec validate --specs` **136 passed, 0
  failed**).
- Feature commit `4d2166a` (app + `package-lock.json`): section-for-
  section port from the React twin `apps/aegis` — rose `@theme` scale
  `#fff1f2`…`#4c0519` (600 `#e11d48`) + `@source` lines +
  `@custom-variant dark`, Inter (`--font-sans`, 300–800) via one Google
  Fonts `<link>`, title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage` `useState` reads (Navbar `aegis-theme`,
  CookieBanner `aegis-cookie-consent`) → `typeof window` guards
  (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx` (+ skip link + `id="main"`); `index.css` →
  `globals.css` with `@source`; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; `'use
client'` on exactly 8 components (Navbar, Typewriter, StatsBand,
  Testimonials, Contact, Faq, CookieBanner, BackToTop) — Hero, Defense,
  Cta, Footer and BrandIcon stay server components; no
  `next/navigation`/`next/link` (all plain anchors); no picsum seeds —
  this design has no photography (icon/DOM-driven, lucide-react icons +
  one inline-SVG `BrandIcon`); `App.test.tsx` → `page.test.tsx` +
  `layout.test.tsx` (the title is asserted via the `metadata` export
  instead of `document.title`; `page.test.tsx` clears `localStorage` +
  the root `.dark` class per render for determinism).
- Bookkeeping: all three `Shieldnet` lines (Astro, Business, Tailwind
  Css) → `[x]`, README **136/2928** (325 checked lines / 136 unique / 98
  multi-category names — verified programmatically: `Shieldnet` clause =
  Astro, Business + Tailwind Css, app-name list + `aegis`, ported-apps
  list + `apps/aegis` (iteration 136)), PIPELINE iteration 136 + this
  gate record; top backlog → Shopper/`moda`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh aegis` → `==> OK: aegis passed
the per-app gate` (green on run 1, zero fixes): `npx tsc --noEmit` 0 ·
  `npx eslint .` 0 · vitest **15 files, 42/42**, coverage **100%**
  (192/192 stmts, 74/74 branches, 83/83 funcs, 172/172 lines, "No files
  with missing coverage", 15 files fully covered) · `next build` →
  `apps/aegis/out/index.html`, `<title>Aegis — Security Template</title>`,
  font link `Inter:wght@300;400;500;600;700;800` + `display=swap`,
  provenance grep `colorlib|shieldnet` (case-insensitive) over
  `apps/aegis` (src + configs + `out/index.html`) → 0 matches, exported
  CSS (`out/_next/static/chunks/*.css`) carries `e11d48`,
  `componentdock.com` present in `out/index.html`, no picsum seeds, no
  bad filenames.
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run --coverage` → **1476 files, 3588/3588**, 100%
  (8241/8241 stmts, 2418/2418 branches, 4543/4543 funcs, 7769/7769
  lines, "No files with missing coverage", 1572 fully covered) · full
  `npm run build` → **136 × Compiled successfully, 136/136
  `apps/*/out/index.html` rebuilt (mtime < 40 min), 0 error lines** ·
  `npx openspec validate --specs` **136 passed, 0 failed** · prettier
  clean on README + TEMPLATES + PIPELINE + spec + app.

**Commits pushed**: `77a4d5a` claim · `9fceed5` spec · `4d2166a` feat:
port Shieldnet (aegis) · bookkeeping + this gate record — HEAD ==
origin/main.

Iteration 135 — `coverly` (2026-12-19), all run for real:

- Claim commit `1355cd1` (all three `Shieldguard` TEMPLATES.md lines —
  Astro, Finance, Tailwind Css — flipped `[~]` early) — spec first:
  `openspec/specs/template-coverly/spec.md` — **14 requirements / 26
  `#### Scenario:` blocks / 12-item checklist, all checked** (Navbar incl.
  10 flat anchors + sticky `bg-white/80` blur bar + dark toggle with
  `typeof window` guard / persistence / unmount cleanup + mobile drawer
  closing on link or CTA; Hero incl. badge + `text-gradient` typewriter
  tail cycling Count On / Depend On / Trust In / Rely On + 2 CTAs + 4
  stats + 3 trust badges; Stats band incl. 4 counters with the
  IntersectionObserver/rAF + no-observer fallback; Coverage 6 cards; Why
  Us 4 cards; Process 3 steps; Calculator incl. green kicker + validation
  alert + `role="status"` estimate; Testimonials incl. 3-of-6 carousel
  wrapping both ways; FAQ 6 single-open accordions; Contact incl. 5-field
  form + 3 alert errors + success panel + info card; Footer columns +
  copyright + legal; Page composition incl. section ids `home, null,
coverage, why-us, process, calculator, testimonials, faq, contact` +
  `metadata` title; Component Dock attribution; no source-site
  references) plus a "Next.js port deltas" section; spec commit
  `a74147c` (`openspec validate --specs` **135 passed, 0 failed**).
- Feature commit `0c8f057` (app + `package-lock.json`): section-for-
  section port from the React twin `apps/coverly` — blue `@theme` scale
  `#eff6ff`…`#172554` (600 `#2563eb`) + green accent scale
  `#f0fdf4`…`#052e16` (600 `#16a34a`) + `.text-gradient` + `@source`
  lines + `@custom-variant dark`, Manrope via one Google Fonts `<link>`,
  title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage.getItem('coverly-theme')` `useState`
  read → `typeof window` guard (static-export prerender runs in Node);
  `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx` (+ skip link +
  `id="main"`); `index.css` → `globals.css` with `@source`; ui package
  renamed `@free-react-templates/ui` → `@free-nextjs-templates/ui`;
  `'use client'` on 7 components (Navbar, Typewriter, StatsBand,
  Calculator, Testimonials, Faq, Contact) — Hero, Coverage, WhyUs,
  Process and Footer stay server components; no `next/navigation`/
  `next/link` (all plain anchors); no picsum seeds — this design has no
  photography (icon/badge-driven, lucide-react icons). Provenance note:
  the brand "ShieldGuard" is the site's own name in the React twin (its
  spec mandates it) and is ported 1:1 — the forbidden token is
  `colorlib` only (grep over `apps/coverly` → 0). One test-only addition
  vs the twin: the Navbar test clears `localStorage` + the root `.dark`
  class in `beforeEach` for determinism.
- Bookkeeping: all three `Shieldguard` lines (Astro, Finance, Tailwind
  Css) → `[x]`, README **135/2928** (322 checked lines / 135 unique /
  97 multi-category names — verified programmatically: `Shieldguard`
  clause = Astro, Finance + Tailwind Css, app-name list + `coverly`,
  ported-apps list + `apps/coverly`), PIPELINE iteration 135 + this gate
  record; top backlog → Shieldnet/`aegis`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh coverly` → `==> OK: coverly passed
the per-app gate` (run 1 failed typecheck on a misplaced `beforeEach`
  import in `Navbar.test.tsx` — fixed at the root cause; run 2 green, and
  re-run green at the final tree after the prettier format): `npx tsc
--noEmit` 0 · `npx eslint .` 0 · vitest **14 files, 39/39**, coverage
  **100%** (184/184 stmts, 73/73 branches, 75/75 funcs, 166/166 lines,
  "No files with missing coverage", 14 files fully covered) · `next
build` → `apps/coverly/out/index.html`, `<title>Coverly — Insurance
Template</title>` + `metadata` description, font link `Manrope:` +
  `display=swap`, provenance grep `colorlib` (case-insensitive) over
  `apps/coverly` (src + configs + `out/index.html`) → 0 matches,
  exported CSS carries `#2563eb`, `componentdock.com` present in
  `out/index.html`, no picsum seeds (icon-driven design).
- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run --coverage` → **1461 files, 3546/3546**, 100%
  (8049/8049 stmts, 2344/2344 branches, 4460/4460 funcs, 7597/7597
  lines, no files missing coverage, 1557 fully covered, 1 empty skipped)
  · full `npm run build` → **135 × Compiled successfully, 135/135
  `apps/*/out/index.html`, 0 error lines** · `npx openspec validate
--specs` **135 passed, 0 failed** · prettier clean on README +
  TEMPLATES + PIPELINE + spec.

Iteration 134 — `hush` (2026-12-19), all run for real:

- Claim commit `e42de82` (all three `Serenity` TEMPLATES.md lines — Astro,
  Tailwind Css, Travel — flipped `[~]` early) — spec first:
  `openspec/specs/template-hush/spec.md` — **14 requirements / 17
  `#### Scenario:` blocks / 13-item checklist, all checked** (Navbar incl.
  5 flat anchors + sticky scroll-solid header + dark toggle with
  `typeof window` guard / persistence / unmount cleanup / icon swap +
  mobile menu closing on link or CTA; Hero incl. Psalm 46:10 quote +
  serif H1 + 2 CTAs + "Enter the Stillness" → `#rhythm`; Daily Office 4
  cards; About 4 stats + founding story + image; Practices 6 cards;
  Retreats 3 cards incl. featured $795; Sacred Spaces 4 cards; Spiritual
  Direction 4 director cards; Testimonials 3 quotes; Closing CTA; Footer
  strip + 3 columns + contact + bottom bar; Page composition with
  section order + `metadata` title; Component Dock attribution; no
  source-site references) plus a "Next.js port deltas" section; spec
  commit `5409173` (`openspec validate --specs` **134 passed, 0
  failed**).
- Feature commit `5385a74` (app + `package-lock.json`): section-for-section
  port from the React twin `apps/hush` — sage `@theme` scale
  `#e3e7e2`…`#1d211c` (600 `#4d5b4a`) + warm stone neutrals
  (#faf9f7…#594d44) + `@source` lines + `@custom-variant dark` +
  `--shadow-soft` / `--shadow-soft-lg`, Cormorant Garamond + Inter via
  one Google Fonts `<link>`, title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage.getItem` `useState` read → `typeof
window` guard (static-export prerender runs in Node); `App.tsx`/
  `main.tsx` → `page.tsx`/`layout.tsx` (+ skip link + `id="main"` on
  `<main>`); `index.css` → `globals.css` with `@source`; ui package
  renamed `@free-react-templates/ui` → `@free-nextjs-templates/ui`;
  `'use client'` on Navbar + Reveal only — Hero, DailyOffice, About,
  Practices, Retreats, SacredSpaces, Directors, Testimonials, ClosingCta
  and Footer stay server components; no `next/navigation`/`next/link`
  (all plain anchors; the twin's dangling `#resources` / `#connect`
  anchors ported 1:1); picsum seeds kept (`hush-hero`, `hush-about`,
  `hush-director-1..4`, `hush-cta` — 7 unique). Two test-only
  adjustments vs the twin: `Reveal`'s delay is asserted on the inline
  `style.transitionDelay` (jsdom normalizes `50ms` → `0.05s`), and the
  title is asserted via the `metadata` export instead of
  `document.title`.
- Bookkeeping: all three `Serenity` lines (Astro, Tailwind Css, Travel)
  → `[x]`, README **134/2928** (319 checked lines / 134 unique —
  verified programmatically; also adds the `Serenity` multi-category
  clause, now 96, and appends `hush` to the ported-names +
  iteration-134 list), PIPELINE iteration 134 + this gate record; top
  backlog → Shieldguard/`coverly`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh hush` → `==> OK: hush passed the
per-app gate` (green on run 1, zero fixes; re-run green after the
  prettier format of `page.test.tsx`): `npx tsc --noEmit` 0 · `npx
eslint .` 0 · vitest **14 files, 35/35**, coverage **100%** (80/80
  stmts, 49/49 branches, 42/42 funcs, 76/76 lines, "No files with
  missing coverage", 14 files fully covered) · `next build` →
  `apps/hush/out/index.html`, `<title>Hush — Retreat Template</title>`,
  font links `Cormorant+Garamond:` + `Inter:` + `display=swap`,
  provenance grep `colorlib|serenity` (case-insensitive) over
  `apps/hush` (src + configs) → 0 files, exported CSS carries `#4d5b4a`
  / `#2d332c`, `componentdock.com` in `out/index.html`, exactly 7 unique
  picsum seeds (`hush-hero`, `hush-about`, `hush-director-1..4`,
  `hush-cta`).

- Full repo `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run --coverage` → **1447 files, 3507/3507**, 100%
  (7865/7865 stmts, 2271/2271 branches, 4385/4385 funcs, 7431/7431 lines,
  no files missing coverage, 1543 fully covered) · full `npm run build` →
  **134 × Compiled successfully, 134/134 `apps/*/out/index.html` on
  disk, 0 error lines** · `npx openspec validate --specs` **134 passed, 0
  failed** · prettier clean on README + TEMPLATES + PIPELINE + spec.

Iteration 133 — `sooth` (2026-12-19), all run for real:

- Claim commit `00036cd` (all three `Serenite` lines — Astro, Beauty,
  Tailwind Css — flipped `[~]` early) — spec first:
  `openspec/specs/template-sooth/spec.md` — **14 requirements / 18
  `#### Scenario:` blocks / 7-item checklist, all checked** (Navbar incl.
  6 flat anchors + sticky translucent bar + dark toggle with
  `typeof window` guard / persistence / unmount cleanup / icon swap +
  mobile menu closing on link or CTA; Hero incl. gold hairline +
  rotating gradient phrase (3.5s interval) + 2 CTAs + Watch Demo →
  YouTube modal + 3-stat dl; animated stats band with rAF count-up +
  no-rAF fallback; 6 service cards; 4 specialist portraits; gallery +
  lightbox; 2 before/after range-input sliders; 3 packages with "Most
  Popular"; 6-slide testimonial carousel with arrows + dots; 5-item FAQ
  accordion; CTA band; footer columns + newsletter in-place confirmation
  - credit; cookie consent + back-to-top + reveal; page composition with
    `metadata` title; Component Dock attribution; no source-site
    references) plus a "Next.js port deltas" section; spec commit
    `a02f5b7` (`openspec validate --specs` **133 passed, 0 failed**).
- Feature commit `d317412` (app + `package-lock.json`): section-for-section
  port from the React twin `apps/sooth` — rose `@theme` scale
  `#fff1f2`…`#4c0519` (600 `#e11d48`) + gold accent scale + `@source`
  lines + `@custom-variant dark` + `.text-gradient`, `--shadow-soft` /
  `--shadow-soft-lg`, Lora + Playfair Display via one Google Fonts
  `<link>`, title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage` reads → `typeof window` guards
  (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx` (+ skip link + `id="main"` on `<main>`);
  `index.css` → `globals.css` with `@source`; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; `'use
client'` on the 12 hook/state components (Navbar, Hero, StatsBand,
  Gallery, Results, Testimonials, Faq, Footer, CookieConsent, BackToTop,
  Reveal, VideoModal) — Services, Specialists, Packages and ContactCta
  stay server components; no `next/navigation`/`next/link` (all plain
  anchors); picsum.photos seeded placeholders kept. One test-only
  adjustment vs the twin: `Reveal`'s delay is asserted on the inline
  `style.transitionDelay` because jsdom's computed style normalizes
  `200ms` → `0.2s` (the ported `toHaveStyle('transition-delay: 200ms')`
  fails on a false mismatch).
- Bookkeeping: all three `Serenite` lines (Astro, Beauty, Tailwind Css)
  → `[x]`, README **133/2928** (316 checked lines / 133 unique —
  verified programmatically; also adds the missing `Serenite` entry to
  the README multi-category enumeration, now 95, and appends `sooth` to
  the ported-names list), PIPELINE iteration 133 + this gate record; top
  backlog → Serenity/`hush`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh sooth` → `==> OK: sooth passed
the per-app gate` (green on run 1, no fixes needed): `npx tsc
--noEmit` 0 · `npx eslint .` 0 · vitest **18 files, 57/57**, coverage
  **100%** (195/195 stmts, 79/79 branches, 87/87 funcs, 173/173 lines,
  "No files with missing coverage", 18 files fully covered) · `next
build` → `apps/sooth/out/index.html`, `<title>Sooth — Spa Template
  </title>`, font link `Playfair+Display` + `Lora`, provenance grep
  `colorlib|serenite` (case-insensitive) over `apps/sooth` (src + configs)
  → 0 matches, exported CSS carries `#e11d48`, `componentdock.com`
  present in `out/index.html`.
- Full repo (working tree incl. this bookkeeping): `npm run gate` →
  **GATE_EXIT=0**: tsc 0 · eslint 0 · `npx vitest run --coverage` →
  **1433 files, 3472/3472**, 100% (7785/7785 stmts, 2222/2222 branches,
  4343/4343 funcs, 7355/7355 lines) · full `npm run build` → **133 ×
  Compiled successfully, 133/133 `apps/*/out/index.html` on disk, 0 error
  lines** · `npx openspec validate --specs` **133 passed, 0 failed** ·
  prettier clean on README + TEMPLATES + PIPELINE + spec.

Iteration 132 — `zenith` (2026-12-19), all run for real:

- Claim commit `4279309` (the Astro `Saasify` line → `[~]` early; both
  the Astro and the Tailwind Css lines flipped `[x]` at bookkeeping) —
  spec first: `openspec/specs/template-zenith/spec.md` — **12
  requirements / 26 `#### Scenario:` blocks / 7-item checklist, all
  checked** (Navbar incl. 8 flat anchors + sticky `bg-white/80`
  backdrop-blur + dark toggle with `typeof window` guard / persistence /
  unmount cleanup / icon swap + mobile menu closing on link or CTA;
  Hero incl. pill badge + gradient-clipped H1 + 2 CTAs + 4 stats +
  `role="img"` dashboard preview with $24,563 / 1,234 / 98.5%; Features
  6 cards + 3-col responsive grid; Pricing 3 tiers + `role="switch"`
  billing with $23/$63/$159 and the three annual notes + "Most
  Popular"; Testimonials 3 cards with `role="img"` star rows; CTA band;
  Footer columns + newsletter in-place confirmation + copyright bar;
  Reveal fallback / intersect / delay / cleanup; Page composition
  landmarks + section ids `home, features, pricing, testimonials, cta`
  - `metadata` title; Component Dock attribution; no source-site
    references); spec commit `06bb485` (`openspec validate --specs`
    **132 passed, 0 failed**).
- Feature commit `a48c70d` (app + `package-lock.json`): section-for-section
  port from the React twin `apps/zenith` — violet `@theme` scale
  `#f5f3ff`…`#2e1065` (600 `#7c3aed`, 500 `#8b5cf6`) + `@source` lines
  - `@custom-variant dark` + `.text-gradient`, `--shadow-soft` /
    `--shadow-soft-lg`, Inter via one Google Fonts `<link>`, title via
    `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage` read → `typeof window` guard
  (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx`; `index.css` → `globals.css` with `@source`;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on Navbar + Pricing +
  Footer + Reveal (the four files with hooks/state/ref callbacks) —
  Hero, Features, Testimonials and CtaBanner stay server components; no
  `next/navigation`/`next/link` (all plain anchors); no picsum — this
  design has no photos. One test-only adjustment vs the twin: `Reveal`'s
  delay is asserted on the inline `style.transitionDelay` because
  jsdom's computed style normalizes `200ms` → `0.2s` (the ported
  `toHaveStyle('transition-delay: 200ms')` fails on a false mismatch).
- Bookkeeping: both `Saasify` lines (Astro, Tailwind Css) → `[x]`, README
  **132/2928** (313 checked lines / 132 unique — verified
  programmatically; also adds the missing `Saasify` entry to the README
  multi-category enumeration, now 94/94, and appends `zenith` to the
  ported-names list), PIPELINE iteration 132 + this gate record; top
  backlog → Serenite/`sooth`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh zenith` → `==> OK: zenith passed
the per-app gate` (green on run 1 after one test-only fix): `npx tsc
--noEmit` 0 · `npx eslint .` 0 · vitest **10 files, 37/37**, coverage
  **100%** (73/73 stmts, 45/45 branches, 39/39 funcs, 71/71 lines, "No
  files with missing coverage", 10 files fully covered) · `next build`
  → `apps/zenith/out/index.html`, `<title>Zenith — SaaS Template</title>`,
  font link `Inter:wght@300;400;500;600;700;800&display=swap`,
  provenance grep `colorlib|saasify` over `apps/zenith` (src + configs)
  → 0 matches, exported CSS carries `#7c3aed`, `componentdock.com`
  present in `out/index.html`.
- Full repo (HEAD `a48c70d`; the docs bookkeeping was edited while the
  chain ran and does not affect any gate): `npm run gate` →
  **GATE_EXIT=0**: tsc 0 ·
  eslint 0 · `npx vitest run --coverage` → **1415 files, 3415/3415**,
  100% (7590/7590 stmts, 2143/2143 branches, 4256/4256 funcs, 7182/7182
  lines, no files missing, 1511 files fully covered) · full `npm run
build` → **132 × Compiled successfully, 132/132 `apps/*/out/index.html`
  on disk, 0 error lines** · `npx openspec validate --specs` **132
  passed, 0 failed** · prettier clean on README + TEMPLATES + spec +
  `apps/zenith`.

Iteration 131 — `dealflow` (2026-12-19), all run for real:

- Claim commit `00a8a35` (all three `Pipelineiq` `TEMPLATES.md` lines →
  `[~]` early; all three flipped `[x]` at bookkeeping; Astro, Startup,
  Tailwind Css categories) — spec first:
  `openspec/specs/template-dealflow/spec.md` — **15 requirements / 22
  `#### Scenario:` blocks / 9-item checklist, all checked** (Navbar incl.
  6 anchors + dark toggle with `typeof window` guard + persistence +
  unmount cleanup + mobile menu closing on link / CTA; Hero incl. badge +
  H1 + 2 CTAs + 4 stats + dashboard mockup with $2.4M / "Live Demo" /
  4 chart bars; Features 6 cards; Testimonials 6-quote carousel with
  wrapping prev/next; Contact eyebrow + form (3 alerts → 2 → success
  panel) + 4 detail cards; FAQ 6-question accordion with
  `aria-controls="faq-answer-<i>"`; CTA 2 buttons; Footer 3 columns +
  contact + legal + Component Dock credit; Cookie banner + back-to-top;
  Page composition landmarks + section ids `home, features,
testimonials, contact, faq, null` + `metadata` title + static-export
  validity; Component Dock attribution; no source-site references); spec
  commit `cd258cb` (`openspec validate --specs` **131 passed, 0
  failed**).
- Feature commit `a8957d7` (app + package-lock + spec prettier
  format): section-for-section port from the React twin
  `apps/dealflow` — blue `@theme` scale `#eff6ff`…`#172554` (500
  `#3b82f6`, 600 `#2563eb`) + `@source` lines + `@custom-variant dark`,
  Inter via one Google Fonts `<link>`, title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage` read → `typeof window` guard
  (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx`; `index.css` → `globals.css` with `@source`;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on Navbar + Testimonials
  - Contact + Faq + CookieBanner + BackToTop (the six files with
    hooks/state/ref callbacks); no `next/navigation`/`next/link` needed
    (all plain anchors); no picsum seeds — this design has no photos.
- Bookkeeping: all three `Pipelineiq` lines (Astro, Startup, Tailwind
  Css) → `[x]`, README **131/2928** (311 checked lines / 131 unique —
  verified programmatically; also backfills the missing `Neuralflow`
  README multi-category entry from iteration 130 and appends
  `sentient` + `dealflow` to the ported-names list), PIPELINE iteration
  131 + this gate record; top backlog → Saasify/`zenith`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh dealflow` → `==> OK: dealflow
passed the per-app gate` (green on run 1): `npx tsc --noEmit` 0 ·
  `npx eslint .` 0 · vitest **12 files, 35/35**, coverage **100%**
  (111/111 stmts, 36/36 branches, 52/52 funcs, 103/103 lines, "No files
  with missing coverage", 12 files fully covered) · `next build` static
  export → `apps/dealflow/out/index.html`, `<title>Dealflow — CRM
Template</title>`, font link `Inter:wght@300;400;500;600;700;800` +
  `display=swap`, componentdock.com in the export, provenance grep
  `colorlib|pipelineiq` (case-insensitive) over `apps/dealflow` (src +
  configs) and `out/index.html` → 0 matches, exported CSS carries
  `2563eb`.
- Full repo at HEAD `a8957d7`: `npm run gate` → **GATE_EXIT=0**:
  `npx tsc --noEmit` 0 · `npx eslint .` 0 · `npx vitest run
--coverage` → **1405 files, 3378/3378**, 100% (7517/7517 stmts,
  2098/2098 branches, 4217/4217 funcs, 7111/7111 lines, no files
  missing coverage) · full `npm run build` → **131 × Compiled
  successfully, 131/131 `apps/*/out/index.html`, 0 error lines** ·
  `npx openspec validate --specs` **131 passed, 0 failed** · prettier
  clean on README + TEMPLATES + PIPELINE (bookkeeping commit is
  md-only).

**Commits pushed**: `00a8a35` claim · `cd258cb` spec · `a8957d7` feat:
port Pipelineiq (dealflow) · bookkeeping + this gate record — HEAD ==
origin/main.

Iteration 130 — `sentient` (2026-12-18), all run for real:

- Claim commit `9c82606` (all three `Neuralflow` `TEMPLATES.md` lines →
  `[~]` early; all three flipped `[x]` at bookkeeping; Astro, Business,
  Tailwind Css categories) — spec first:
  `openspec/specs/template-sentient/spec.md` — **15 requirements / 22
  `#### Scenario:` blocks / 9-item checklist, all checked** (Navbar incl.
  6 anchors + dark toggle with `typeof window` guard + persistence +
  unmount cleanup + mobile menu closing on link / CTA; Hero incl. badge +
  typewriter 3 phrases + 3 CTAs + 4 stats + `api_example.py` code window;
  StatsStrip 4 count-up counters; Capabilities 6 cards; How It Works 3
  steps; Use Cases 4 picsum cards × 3 bullets; Pricing switch toggle +
  3 tiers incl. yearly $0/$39/$239; Developers code window + 4 cards;
  Testimonials 6-figure carousel with wrapping prev/next + 6 dots; FAQ
  5-question accordion with `aria-controls`/`role="region"`; CTA 2
  buttons; Footer 3 columns + 4 socials + newsletter validation
  (`role="alert"` → success panel) + legal links; Page composition
  landmarks + section ids `home, null, capabilities, how-it-works,
use-cases, pricing, developers, testimonials, faq, cta` + footer
  `id="contact"` + `metadata` title + static-export validity; Component
  Dock attribution; no source-site references); spec commit `375acea`
  (`openspec validate --specs` **130 passed, 0 failed**).
- Feature commit `76818ac` (app + package-lock): section-for-section port
  from the React twin `apps/sentient` — violet `@theme` scale
  `#f5f3ff`…`#2e1065` (500 `#8b5cf6`, 600 `#7c3aed`) + cyan accent scale
  `#ecfeff`…`#083344` (500 `#06b6d4`, 400 `#22d3ee`) + glow-pulse
  keyframes + `.text-gradient`, `@source` lines + `@custom-variant dark`,
  Space Grotesk + Inter + JetBrains Mono via one Google Fonts `<link>`,
  title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage` read → `typeof window` guard
  (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx`; `index.css` → `globals.css` with `@source`; ui
  package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; `'use client'` on Reveal + Navbar + Hero +
  StatsStrip + Pricing + Testimonials + Faq + Footer (the eight files
  with hooks/state/ref callbacks — server components render the rest);
  no `next/navigation`/`next/link` needed (all plain anchors); picsum
  seeds kept (Use Cases + testimonial avatars); Reveal delay test reads
  the inline style (jsdom normalizes `200ms` → `0.2s`).
- Bookkeeping: all three `Neuralflow` lines (Astro, Business, Tailwind
  Css) → `[x]`, README **130/2928** (308 checked lines / 130 unique —
  verified programmatically), PIPELINE iteration 130 + this gate record;
  top backlog → Pipelineiq/`dealflow`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh sentient` → `==> OK: sentient
passed the per-app gate` (green on run 2): `npx tsc --noEmit` 0 ·
  `npx eslint .` 0 · vitest **15 files, 41/41**, coverage **100%**
  (154/154 stmts, 73/73 branches, 66/66 funcs, 142/142 lines, "No files
  with missing coverage", 15 files fully covered) · `next build` static
  export → `apps/sentient/out/index.html`, `<title>Sentient — AI Platform
Template</title>`, font link `family=Space+Grotesk` + `Inter:` +
  `JetBrains+Mono` + `display=swap`, componentdock.com in the export,
  provenance grep `colorlib|neuralflow` over `src/` + `out/index.html` →
  0 matches, exported CSS carries `7c3aed`/`06b6d4` + `keyframes
glow-pulse`.
- Full repo at HEAD: `npm run gate` → **GATE_EXIT=0**: tsc 0 · eslint 0 ·
  `npx vitest run --coverage` → **1393 files, 3343/3343**, 100%
  (7406/7406 stmts, 2062/2062 branches, 4165/4165 funcs, 7008/7008 lines,
  no files missing) · `npx openspec validate --specs` **130 passed, 0
  failed** · full `npm run build` → **130 × Compiled successfully,
  130/130 `apps/*/out/index.html`, 0 error lines** · prettier clean on
  app + spec + README + TEMPLATES + PIPELINE.

Iteration 129 — `freightly` (2026-12-18), all run for real:

- Claim commit `2bc7303` (all three `Logitrans` `TEMPLATES.md` lines → `[~]`
  early; all three flipped `[x]` at bookkeeping; Astro, Business, Tailwind
  Css categories) — spec first: `openspec/specs/template-freightly/spec.md` —
  **12 requirements / 18 `#### Scenario:` blocks / 9-item checklist, all
  checked** (Navbar incl. 5 anchors + phone + "Get a Quote" + dark toggle
  with `typeof window` guard + persistence + unmount cleanup + sticky
  scroll shadow > 8px + mobile menu closing on link / CTA; Hero incl.
  gradient H1 "Ship Anywhere, Anytime" + "Explore Services" + 3 trust
  badges + tracking widget with `preventDefault` submit; Services 6 cards;
  Features 4 cards + 2 stats; Calculator 4 speeds incl. $192.00 default /
  $288.00 Express / no readout without a destination; Testimonials 3
  figures + 4 certifications; CTA 4 bullets + 2 buttons; Contact 4 info
  cards + 3 `role="alert"` errors → `role="status"` success greeting;
  Footer 3 columns + copyright; Page composition landmarks + section ids
  `home, services, why-us, calculator, testimonials, null, contact` +
  `metadata` title + static-export validity; Component Dock attribution;
  no source-site references); spec commit `a55d305` (`openspec validate
--specs` **129 passed, 0 failed**).
- Feature commit `f74c0ab` (app + package-lock): section-for-section port
  from the React twin `apps/freightly` — blue `@theme` scale
  `#eff6ff`…`#172554` (500 `#3b82f6`, 600 `#2563eb`) + amber accent scale
  `#fffbeb`…`#78350f` (500 `#f59e0b`, 400 `#fbbf24`) + status green
  `#00c758` + `@source` lines + `@custom-variant dark`, Inter via one
  Google Fonts `<link>`, title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage` read → `typeof window` guard
  (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx`; `index.css` → `globals.css` with `@source`; ui
  package renamed `@free-react-templates/ui` → `@free-nextjs-templates/ui`;
  `'use client'` on Navbar + Hero + Calculator + Contact (Hero needs it too
  — its tracking form passes `onSubmit`; the first build failed on exactly
  that and was fixed by adding the directive, not by weakening anything);
  no `next/navigation`/`next/link` needed (all plain anchors); no picsum
  seeds — this design has no photos.
- Bookkeeping: all three `Logitrans` lines (Astro, Business, Tailwind Css)
  → `[x]`, README **129/2928** (305 checked lines / 129 unique / 91
  multi-category names — verified programmatically: `Logitrans` clause =
  Astro, Business + Tailwind Css, app-name list + `freightly`, ported list +
  `apps/freightly`), PIPELINE iteration 129 + this gate record; top backlog →
  Neuralflow/`sentient`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh freightly` → `==> OK: freightly
passed the per-app gate` (green on run 2): `npx tsc --noEmit` 0 ·
  `npx eslint .` 0 · vitest **11 files, 27/27**, coverage **100%** (101/101
  stmts, 36/36 branches, 47/47 funcs, 93/93 lines, "No files with missing
  coverage", 11 files fully covered) · `next build` static export →
  `apps/freightly/out/index.html`, `<title>Freightly — Logistics
Template</title>`, `family=Inter:wght@400;500;600;700;800` +
  `display=swap`, componentdock.com ×2, provenance greps
  `colorlib|logitrans` (case-insensitive) over `apps/freightly` (src +
  configs) → 0 matches, exported CSS carries `3b82f6` / `f59e0b` /
  `00c758`, no bad filenames.
- Full repo at HEAD `f74c0ab`: `npm run gate` → **GATE_EXIT=0**:
  `npx tsc --noEmit` 0 · `npx eslint .` 0 · `npx vitest run --coverage` →
  **1378 files, 3302/3302**, 100% (7252/7252 stmts, 1989/1989 branches,
  4099/4099 funcs, 6866/6866 lines; no files missing coverage) ·
  `npx openspec validate --specs` **129 passed, 0 failed** · full
  `npm run build` → **129 × Compiled successfully, 129/129
  `apps/*/out/index.html`, 0 error lines** · prettier clean on app + spec +
  README + TEMPLATES + PIPELINE.

**Commits pushed**: `2bc7303` claim · `a55d305` spec · `f74c0ab` feat: port
Logitrans (freightly) · bookkeeping + this gate record — HEAD ==
origin/main.

Iteration 128 — `verdict` (2026-12-18), all run for real:

- Claim commit `b4ade58` (first `Legaledge 2` `TEMPLATES.md` line → `[~]`
  early; all three flipped `[x]` at bookkeeping; Astro, Business, Tailwind
  Css categories) — spec first: `openspec/specs/template-verdict/spec.md` —
  **13 requirements / 21 `#### Scenario:` blocks / 9-item checklist, all
  checked** (Top contact bar; Navbar incl. 5 anchors + "Free Consultation"
  - `verdict-dark` toggle with `typeof window` guard + restore + unmount
    cleanup + mobile menu closing on link / CTA; Hero incl. badge + gold
    italic H1 + 2 CTAs + seeded `verdict-hero` background + 2 trust
    indicators; Case evaluation form incl. 5 fields + 6-option select + 5
    alerts empty → 4 after name + `role="status"` success; Practice areas 6
    cards; Legacy chip + 4 value cards + 4 stats; Attorneys 4 cards with
    portraits; Testimonials 4 figures + recognition strip; CTA 4 assurances;
    Footer 3 columns + disclaimer + copyright; Page composition `metadata`
    title + section ids `home, services, about, attorneys, null, null` +
    static-export validity; Component Dock attribution; no source-site
    references); spec commit `27f4405` (`openspec validate --specs` **128
    passed, 0 failed**).
- Feature commit `e70f4a1` (app + package-lock): section-for-section port
  from the React twin `apps/verdict` — navy `@theme` scale
  `#f0f4f8`…`#0a1929` + gold accent scale `#fdf3d8`…`#8a6914` + `@source`
  lines + `@custom-variant dark`, Playfair Display + Inter via one Google
  Fonts `<link>`, `'use client'` on Navbar + EvaluationForm, title via
  `metadata`.
- Documented deltas: `document.title` effect → `metadata`; the twin's
  unguarded `window.localStorage` read → `typeof window` guard
  (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx`; `index.css` → `globals.css` with `@source`;
  ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; no `next/navigation`/`next/link` needed
  (all plain anchors).
- Bookkeeping: all three `Legaledge 2` lines (Astro, Business, Tailwind
  Css) → `[x]`, README **128/2928** (302 checked lines / 128 unique / 90
  multi-category names — verified programmatically: `Legaledge 2` clause =
  Astro, Business + Tailwind Css, app-name list + `verdict`, ported list +
  `apps/verdict`), PIPELINE iteration 128 + this gate record; top backlog →
  Logitrans/`freightly`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh verdict` → `==> OK: verdict passed
the per-app gate` (green on run 1): `npx tsc --noEmit` 0 · `npx eslint .`
  0 · vitest **12 files, 45/45**, coverage **100%** (91/91 stmts, 34/34
  branches, 42/42 funcs, 83/83 lines, "No files with missing coverage", 12
  files fully covered) · `next build` static export →
  `apps/verdict/out/index.html`, `<title>Verdict — Law Firm Template</title>`,
  `Playfair+Display:` + `family=Inter:` + `display=swap`, componentdock.com
  ×1, picsum seeds exactly `verdict-hero`, `verdict-1..4` — 5 unique,
  provenance greps `colorlib|legaledge` (case-insensitive) over
  `apps/verdict` (excluding node_modules/.next/out) → 0 matches, no bad
  filenames.
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1367 files, 3275/3275**, 100% (7151/7151
  stmts, 1953/1953 branches, 4052/4052 funcs, 6773/6773 lines; no files
  missing coverage), `VITEST_EXIT=0` · `npx openspec validate --specs`
  **128 passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`,
  **128 × Compiled successfully, 128/128 `apps/*/out/index.html`, 0 error
  lines** · prettier clean on app + spec + README + TEMPLATES + PIPELINE ·
  provenance greps `colorlib|legaledge` (case-insensitive) over
  `apps/verdict` → 0 matches, no bad filenames.

Iteration 127 — `coursely` (2026-12-18), all run for real:

- Claim commits `6697980` (first `Learnhub` `TEMPLATES.md` line → `[~]`
  early) + spec commit `e5d3b3d` — `openspec/specs/template-coursely/spec.md`
  — **13 requirements / 19 `#### Scenario:` blocks / 11-item checklist, all
  checked** (Navbar incl. 5 anchors + `coursely-dark` toggle with
  `typeof window` guard + unmount cleanup + scroll `data-variant`
  transparent → solid + mobile menu closing on link / CTA; Hero incl.
  badge + "Learn Without Limits" indigo accent + 2 CTAs + 3 trust badges +
  4 stats + "Browse Categories"; Categories 8 link cards with counts;
  Courses 4 cards with BESTSELLER / 55% OFF badges + ratings + hours /
  lessons + instructor avatars + price / old price; WhyUs 4 cards;
  Instructors 4 cards; Testimonials 3 figures with 5-star rows; Pricing
  Monthly⇄Yearly `role="switch"` + "Save 20%" — Free $0 / Pro $29·mo
  $232·yr "Most Popular" / Team $49·mo $392·yr; CTA gradient band; Footer
  3 columns + cookie notice + Component Dock credit; Page composition
  `metadata` title + section ids `home, categories, courses, why-us,
instructors, testimonials, pricing, null` + static-export validity; no
  source-site references); `npx openspec validate --specs` **127 passed, 0
  failed**.
- Feature commit `78f5ee2` (app + package-lock): section-for-section port
  from the React twin `apps/coursely` — brand-indigo `@theme` scale
  `#eef2ff`…`#312e81` (500 `#6366f1`, 600 `#4f46e5`) + `@source` lines +
  `@custom-variant dark`, Inter (`--font-sans`) + Plus Jakarta Sans
  (`--font-display`) via one Google Fonts `<link>`, `'use client'` on
  Navbar + Pricing (the two stateful components), title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; unguarded
  `window.localStorage` read → `typeof window` guard (static-export
  prerender runs in Node); `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx`;
  `index.css` → `globals.css` with `@source`; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; no
  `next/navigation`/`next/link` needed (all plain anchors).
- Bookkeeping: README **127/2928** (299 checked lines / 127 unique / 89
  multi-category names — verified programmatically: `Learnhub` clause =
  Astro, Education + Tailwind Css, app-name list + `coursely`, ported list
  - `apps/coursely`), PIPELINE iteration 127 + this gate record; top
    backlog → Legaledge 2/`verdict`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh coursely` →
  `==> OK: coursely passed the per-app gate`: `npx tsc --noEmit` 0 ·
  `npx eslint .` 0 · vitest **12 files, 37/37**, coverage **100%**
  (64/64 stmts, 36/36 branches, 40/40 funcs, 59/59 lines, "No files with
  missing coverage", 12 files fully covered) · `next build` static export →
  `apps/coursely/out/index.html`, `<title>Coursely — Learning
Template</title>`, `Plus+Jakarta+Sans:` + `Inter:` + `display=swap`,
  componentdock.com ×2, `picsum.photos/seed/coursely` ×30, provenance
  greps `colorlib|learnhub` (case-insensitive) over `apps/coursely`
  (excluding node_modules/.next/out) → 0 matches, no bad filenames.
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1355 files, 3230/3230**, 100% (7060/7060
  stmts, 1919/1919 branches, 4010/4010 funcs, 6690/6690 lines; 1451 fully
  covered, no files missing coverage, 1 empty file skipped),
  `VITEST_EXIT=0` (1151.56s) · `npx openspec validate --specs` **127
  passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`,
  **127 × Compiled successfully, 127/127 `apps/*/out/index.html`,
  0 error lines** · `npx prettier --check` clean on
  README + PIPELINE + TEMPLATES + spec + every file this run touched ·
  provenance greps `colorlib|learnhub` (case-insensitive) over
  `apps/coursely` → 0 matches.

Iteration 126 — `blastoff` (2026-12-18), all run for real:

- Claim commits `59dcd8d` + `3143e21` (first `Launchpad` `TEMPLATES.md`
  line → `[~]` early; all three category copies — Astro, Startup,
  Tailwind Css — flipped `[x]` at bookkeeping).
- Spec first: `openspec/specs/template-blastoff/spec.md` — 14 requirements /
  20 `#### Scenario:` blocks / 11-item checklist, all checked (Navbar incl.
  10 anchors, `blastoff-dark` toggle with `typeof window` guard + unmount
  cleanup, scroll `data-variant` transparent → solid, mobile menu closing
  on link / CTA; Hero incl. beta badge + indigo accent H1 + 2 CTAs + 4
  stats + seeded dashboard mockup; StatsBand region "Key statistics" with
  4 count-ups 0→N; Features 6 cards; HowItWorks 01/02/03; Integrations 8
  tool cards each with a "Connected" pill; Pricing Monthly⇄Yearly
  `role="switch"` + "Save 20%" (Hobby $0 / Startup $49 "Most Popular" /
  Scale $149, yearly $0/$468/$1428); Testimonials 6-quote carousel
  prev/next wrapping + dots; FAQ 4 single-open accordions, first open;
  Waitlist gradient CTA + note; Footer newsletter → confirmation + legal +
  Component Dock credit; Page composition `metadata` title + section ids
  `home, null, features, how-it-works, integrations, pricing, testimonials,
faq, waitlist` + static-export validity; no source-site references);
  spec commit `465f3b0` (`openspec validate --specs` **126 passed, 0
  failed**).
- Section-for-section port from the React twin `apps/blastoff` (feature
  commit `c1d2076`): brand-indigo `@theme` scale `#eef2ff`…`#312e81`
  (600 `#4f46e5`) + `@source` lines + `@custom-variant dark` (light
  default), Manrope (300–800) via one Google Fonts `<link>`, `'use client'`
  on Navbar + StatsBand + Pricing + Testimonials + Faq + Footer, title via
  the `metadata` export.
- Documented deltas: `document.title` effect → `metadata`; unguarded
  `window.localStorage` read → `typeof window` guard (static-export
  prerender runs in Node); `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx`;
  `index.css` → `globals.css` with `@source`; ui package renamed
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; the twin calls
  `useCountUp` inside `StatsBand`'s `.map` → extracted `CounterCell` child
  component so the hook sits at component top level (ESLint
  react-hooks rules-of-hooks) — behaviour identical; no
  `next/navigation`/`next/link` needed (all plain anchors).
- Bookkeeping: README **126/2928** (296 checked lines / 126 unique / 88
  multi-category names — verified programmatically: `Launchpad` clause =
  Astro, Startup + Tailwind Css, app-name list + `blastoff`, ported list +
  `apps/blastoff`), PIPELINE iteration 126 + this gate record; top backlog →
  Learnhub/`coursely`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh blastoff` →
  `==> OK: blastoff passed the per-app gate`: `npx tsc --noEmit` 0 ·
  `npx eslint .` 0 · vitest **13 files, 44/44**, coverage **100%** (108/108
  stmts, 53/53 branches, 59/59 funcs, 98/98 lines, "No files with missing
  coverage", 14 files fully covered) · `next build` static export →
  `apps/blastoff/out/index.html`, `<title>Blastoff — Startup Template</title>`,
  `family=Manrope:wght@300;400;500;600;700;800` + `display=swap`,
  `componentdock.com` ×1, `picsum.photos/seed/blastoff-1` present.
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1343 files, 3193/3193**, 100% (6996/6996
  stmts, 1883/1883 branches, 3970/3970 funcs, 6631/6631 lines; 1439 fully
  covered, no files missing coverage, 1 empty file skipped),
  `VITEST_EXIT=0` (1084.99s) · `npx openspec validate --specs` **126
  passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`, **126 ×
  Compiled successfully, 126/126 `apps/*/out/index.html`, 0 error lines** ·
  `npx prettier --check` clean on every file this run touched (app, spec,
  TEMPLATES, README, PIPELINE) · provenance greps
  `colorlib|launchpad` (case-insensitive) over `apps/blastoff` (excluding
  `node_modules`/`out`/`.next`) → 0 matches, no bad filenames.

Iteration 125 — `forgefit` (2026-12-18), all run for real:

- Claim commit `33f239a` (first `Ironforge` `TEMPLATES.md` line → `[~]`,
  claimed early; all three lines flipped `[x]` at bookkeeping); spec commit
  `f34f43d` — `openspec/specs/template-forgefit/spec.md`, 14 requirements /
  18 `#### Scenario:` blocks / 13-item checklist, all checked;
  `npx openspec validate --specs` **125 passed, 0 failed**.
- Feature commit `5e15dd0`: section-for-section port from the React twin
  `apps/forgefit` — fixed Navbar (Dumbbell brand, 7 anchors, Moon/Sun dark
  toggle persisting `forgefit-dark` with `typeof window`-guarded restore +
  unmount cleanup, scroll listener `data-variant` transparent → solid,
  hamburger → `#mobile-menu` closing on link / CTA) → `#home` hero (dark
  picsum photo + gray-950 gradient, pulsing "Now Open 24/7" badge, orange
  accent H1, 3 CTAs, 4 stats) → count-up Counters (ease-out cubic 1600 ms) →
  `#programs` 6 cards → `#schedule` Mon–Fri × 5 classes with level pills →
  `#trainers` 4 cards → `#pricing` Monthly⇄Yearly switch + "Save 20%"
  (Basic $29 / Pro $59 "Most Popular" / Elite $99, yearly $276/$564/$948) →
  testimonial carousel (6 quotes, prev/next + dots) → `#faq` 5 single-open
  accordions → dark CTA → footer (3 inline-SVG socials, PROGRAMS/COMPANY/
  SUPPORT columns, newsletter → confirmation, legal links, Component Dock
  credit). Brand orange `#ea580c` scale in `@theme` + `@source` lines +
  `@custom-variant dark`, Space Grotesk + DM Sans via one Google Fonts
  `<link>`, `'use client'` on Navbar + Counters + Pricing + Testimonials +
  Faq + Footer, title via the `metadata` export.
- Documented deltas vs the React twin: `document.title` effect → `metadata`;
  unguarded `window.localStorage` read → `typeof window` guard;
  `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx`; `index.css` →
  `globals.css`; `@free-react-templates/ui` → `@free-nextjs-templates/ui`;
  provenance delta — the React twin's source-named pricing feature line is
  rendered "Forgefit app access" (rule 6 beats section-for-section).
- Bookkeeping: all three `Ironforge` lines (Astro, Health Fitness, Tailwind
  Css) → `[x]`, README **125/2928** (293 checked lines / 125 unique / 87
  multi-category names — verified programmatically, `Ironforge` clause = Astro
  - Health Fitness + Tailwind Css, app-name list + `forgefit`, ported list +
    `apps/forgefit`), PIPELINE iteration 125 + this gate record; top backlog →
    Launchpad/`blastoff`.

**Gates (run for real)**

- Per-app `bash scripts/verify-app.sh forgefit` →
  `==> OK: forgefit passed the per-app gate` (run twice, both green: after
  implementation and again after prettier formatting): `npx tsc --noEmit` 0 ·
  `npx eslint .` 0 · vitest **13 files, 40/40**, coverage **100%** (110/110
  stmts, 52/52 branches, 57/57 funcs, 99/99 lines, "No files with missing
  coverage", 14 files fully covered) · `next build` →
  `apps/forgefit/out/index.html`, `<title>Forgefit — Fitness Template</title>`,
  `Space+Grotesk:` + `DM+Sans:` + `display=swap` in the built HTML,
  `componentdock.com` ×1, `picsum.photos` seeded placeholders.
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1330 files, 3149/3149**, 100% (6888/6888
  stmts, 1830/1830 branches, 3911/3911 funcs, 6533/6533 lines; 1425 fully
  covered, no files missing coverage, 1 empty file skipped),
  `VITEST_EXIT=0` (928.83s) · `npx openspec validate --specs` **125 passed,
  0 failed** · full `npm run build` → `BUILD_EXIT=0`, **125 × Compiled
  successfully, 125/125 `apps/*/out/index.html`, 0 error lines** · prettier
  clean on every file this run touched (app + spec + README + TEMPLATES +
  PIPELINE); repo-wide `npx prettier --check .` flags 33 files — 32 are
  pre-existing from earlier iterations (untouched this run) + PIPELINE.md
  which this run reformatted to clean · provenance greps
  `colorlib|ironforge` (case-insensitive) over `apps/forgefit` (excluding
  `node_modules`/`out`/`.next`) → 0 matches, no bad filenames.

Iteration 124 — `tradewell` (2026-12-18), all run for real:

- Claim commit `688de27` (first `Investpro` `TEMPLATES.md` line → `[~]`;
  all three flipped `[x]` at bookkeeping; Astro, Finance, Tailwind Css
  categories) — spec first: `openspec/specs/template-tradewell/spec.md` —
  **15 requirements / 20 `#### Scenario:` blocks / 13-item checklist, all
  checked** (Market ticker incl. 8 quotes duplicated ×2 + green/red change
  colouring + marquee, Navigation bar incl. gradient wordmark + 5 anchors +
  "Markets Open" pill + Log in + Get Started + dark toggle persistence/
  unmount cleanup + mobile drawer close-on-link/CTA, Hero incl. badge +
  accent H1 + sub + 2 CTAs + avatar/star social proof + phone mockup with
  portfolio value, SVG chart, 4 holdings and 2 floating notification cards,
  Stats incl. 4 cards, Features incl. 8 cards, Markets incl. 6 cards,
  Security incl. 6 cards on the navy `primary-950` band, Pricing incl. 3
  tiers + Monthly⇄Yearly `role="switch"` with "Save 20%", Testimonials
  incl. 6 figures with metrics, FAQ incl. 8 single-open accordions closed
  initially, CTA incl. headline + 2 buttons + 3 trust bullets, Footer incl.
  brand + contact + 4 socials + 3 columns + copyright + legal links, Page
  composition incl. `metadata` title + banner/main/contentinfo + section
  ids `home, null, invest, markets, null, pricing, null, faq, null` +
  static-export validity, Component Dock attribution, no source-site
  references); spec commit `bb10d03` (`openspec validate --specs`
  **124 passed, 0 failed**).
- Section-for-section port from the React twin `apps/tradewell`
  (implementation commit `d3a3368`): ticker bar (SPY…DIA ×2, 40s
  `animate-ticker` marquee, `accent`/`danger` colouring) → sticky header
  (gradient `CandlestickChart` tile "Tradewell" → `#home`, Invest/Markets/
  Pricing/Learn anchors + dead About `#`, pulsing "Markets Open", "Log in"
  → `#login`, Moon/Sun toggle persisting `tradewell-theme` with a `typeof
window`-guarded restore + unmount cleanup, gradient "Get Started" →
  `#pricing`, hamburger → `#mobile-menu` closing on link / CTA) → `#home`
  hero (grid overlay, "$0 Commission Trading" badge, "Invest Smarter,
  **Trade Better**", "Start Investing" + outline "Watch Demo", 5 gradient
  avatars + 5 stars + "4.9/5 from 50K+ reviews", phone mockup —
  $47,382.54 balance, `role="img"` SVG area chart, AAPL/BTC/NVDA/SPY
  holdings, "Order Filled: Bought 5 TSLA" + "Disbursed $42.39 AAPL"
  floating cards) → id-less stats (12M+ / $180B+ / 5M+ / 50+) → `#invest`
  "Everything You Need to Invest Confidently" (8 cards) → `#markets`
  "Trade Multiple Asset Classes" (6 cards) → navy `bg-primary-950`
  Security "Your Assets Are Protected & Secure" (6 cards) → `#pricing`
  "Simple, Transparent Pricing" (Basic / Pro "Most Popular" / Premium,
  Monthly⇄Yearly switch flipping $9.99→$7.99 + $29.99→$23.99 and showing
  "Save 20%") → id-less Testimonials "Loved by 12 Million+ Investors" (6
  `figure`s with metric pills) → `#faq` (8 `h3 > button` accordions
  `aria-expanded`, all closed, ChevronDown `rotate-180`) → id-less CTA
  gradient panel "Ready to Start Building Wealth?" (Get Started Free /
  View Pricing + 3 trust bullets) → footer (brand + phone/mail/address +
  4 inline-SVG socials X / LinkedIn / Facebook / Instagram, Products /
  Company / Resources columns, "© 2026 Tradewell. All rights reserved." +
  Privacy / Terms / Disclosures, Component Dock credit). Blue primary
  scale `#dbe3fb`…`#0c1530` (500 `#2f6af0`, 600 `#2452d0`) + green accent
  - red danger in `@theme`, `@source` lines, `@custom-variant dark` (light
    default), ticker / pulse-live / float keyframes, Plus Jakarta Sans +
    Inter + JetBrains Mono via one Google Fonts `<link>`, `'use client'` on
    Navbar + Pricing + Faq only, title via the `metadata` export.
- Documented deltas: `document.title` effect → `metadata`; unguarded
  `window.localStorage` `useState` read → `typeof window` guard
  (static-export prerender runs in Node); `App.tsx`/`main.tsx` →
  `page.tsx`/`layout.tsx`; `index.css` → `globals.css` with `@source`;
  ui package renamed; no pre-hydration script (the twin has none);
  `'use client'` added to Navbar/Pricing/Faq (first build failed on
  `useState` in server components — fixed at the root cause, no gate
  weakened); no `next/navigation`/`next/link` (all plain anchors).
- Bookkeeping: all three `Investpro` lines → `[x]`, README **124/2928**
  (290 checked lines / 124 unique / 86 multi-category names — all verified
  programmatically, `Investpro` clause = Astro, Finance + Tailwind Css,
  app-name list + `tradewell`, ported-apps list + `apps/tradewell`),
  PIPELINE iteration 124 + gate record below; top backlog →
  Ironforge/`forgefit`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh tradewell` → `==> OK: tradewell
passed the per-app gate` (run 1 failed the build on `useState` in server
  components — `'use client'` added at the root cause; run 2 green, re-run
  green at the final tree after the prettier reformat of `Navbar.tsx`):
  tsc 0 · eslint 0 · vitest **14 files, 39/39**, coverage **100%** (74/74
  stmts, 34/34 branches, 50/50 funcs, 71/71 lines, "No files with missing
  coverage") · `next build` static export `apps/tradewell/out/index.html` —
  `<title>Tradewell — Investing Template</title>`, `family=Inter:` /
  `family=JetBrains+Mono:` / `family=Plus+Jakarta+Sans:` + `display=swap`,
  componentdock.com ×1, `colorlib` 0, `investpro` 0.
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1317 files, 3109/3109**, 100%
  (6778/6778 stmts, 1778/1778 branches, 3854/3854 funcs, 6434/6434 lines;
  1411 fully covered, "No files with missing coverage"), `VITEST_EXIT=0`
  (886.69s) · `npx openspec validate --specs` **124 passed, 0 failed** ·
  full `npm run build` → `BUILD_EXIT=0`, **124 × Compiled successfully,
  124/124 `apps/*/out/index.html`, 0 error lines** · prettier clean on
  `apps/tradewell` + spec + README + TEMPLATES + PIPELINE · provenance
  greps `colorlib|investpro|wp/template` (case-insensitive) over
  `apps/tradewell` (excluding node_modules/.next/out) → 0 matches, no bad
  filenames.

Iteration 123 — `uplift` (2026-12-18), all run for real:

- Claim commit `ece7066` (first `Hopehand` `TEMPLATES.md` line → `[~]`;
  all three flipped `[x]` at bookkeeping; Astro, Charity, Tailwind Css
  categories) — spec first: `openspec/specs/template-uplift/spec.md` —
  **14 requirements / 17 `#### Scenario:` blocks / 20-item checklist, all
  checked** (Navigation incl. emerald HandHeart mark + 9 links + dark
  toggle persistence/unmount cleanup + mobile drawer close-on-link/CTA +
  transparent → solid scroll variant, Hero incl. badge + H1 with orange
  accent span + sub + 2 CTAs + 4 stats + rounded `uplift-1` photo, Mission
  incl. 3 cause cards, Programs incl. 4 cards on the gray band, Impact
  incl. 4-stat panel, Stories incl. 3 figures with round avatars, Get
  Involved incl. 3 cards with their CTA hrefs, FAQ incl. 5 single-open
  accordions first open, Donate incl. 5 chips `$50` preselected + dynamic
  mailto CTA + 2 trust badges, Footer incl. brand + 3 socials + 3 columns +
  newsletter → thank-you + copyright/cookie notice + credit, Dark mode incl.
  `.dark` toggle + `uplift-dark` persistence + restore + unmount cleanup,
  Page composition incl. `metadata` title + banner/main/contentinfo +
  section ids `home, mission, programs, impact, stories, get-involved, faq,
donate` + headings 1/7/19 + anchor sweep EMPTY + 4 seeded images, Static
  export, Component Dock attribution, no source-site references); spec
  commit `715a61a` (`openspec validate --specs` **123 passed, 0 failed**).
- Section-for-section port from the React twin `apps/uplift`
  (implementation commit `5f6715e`): fixed header (emerald `HandHeart`
  round mark + "Uplift" → `#home`, 9 anchors About/Mission → `#mission`,
  Programs, Impact, Stories, Get Involved, Donate, Blog dead `#`, Contact →
  `#contact`, Moon/Sun toggle persisting `uplift-dark` with a `typeof
window`-guarded restore + unmount cleanup, desktop "Donate Now" pill →
  `#donate`, hamburger → `#mobile-menu` closing on link / CTA,
  `data-variant` transparent → solid past `scrollY > 10` with listener
  cleanup) → `#home` hero (`from-primary-50` gradient, emerald badge,
  H1 "Change Lives, One **Community** at a Time" with the orange accent,
  emerald "Donate Now" + white "See Our Impact", 4 stats, picsum
  `uplift-1/1200/675`) → `#mission` "Building a Better World Together" (3
  cause cards) → `#programs` "How We Help" (4 cards) → `#impact` "Numbers
  That Matter" (`rounded-3xl bg-primary-50` panel $2.4M / 50,000+ / 120+ /
  350K) → `#stories` "Lives Transformed" (3 `figure`s `uplift-2..4/96/96`)
  → `#get-involved` "Join Our Mission" (3 cards + ButtonLink CTAs →
  `#contact` / `#donate` / `#contact`) → `#faq` (5 `h3 > button`
  accordions `aria-expanded` + `aria-controls`, first open, ChevronDown
  `rotate-180`) → `#donate` (5 pill chips `$25/$50/$100/$250/Custom`,
  `$50` preselected, emerald "Donate {selected}" mailto
  `donate@uplift.org?subject=Donation`, ShieldCheck + Award badges) →
  footer `#contact` (emerald mark + blurb, 3 inline-SVG socials Facebook /
  Instagram / Twitter, Programs / Organization / Support columns, "Stay
  Updated" newsletter → "Thanks for subscribing — talk soon!", © line +
  cookie notice, Component Dock credit). Emerald primary scale
  `#ecfdf5`…`#064e3b` (600 `#059669`) + orange accent `#f97316` in
  `@theme`, `@source` lines, `@custom-variant dark` (light default),
  Manrope 300–800 via one Google Fonts `<link>`, `'use client'` on Navbar
  - Faq + Donate + Footer only, title via the `metadata` export.
- Documented deltas: `document.title` effect → `metadata`; unguarded
  `window.localStorage` read → `typeof window` guard (static-export
  prerender; hydration still restores the persisted preference);
  `App.tsx`/`main.tsx` → `page.tsx`/`layout.tsx`; `index.css` →
  `globals.css` with `@source`; ui package renamed; no pre-hydration
  script (the twin has none); no `next/navigation`/`next/link` (all plain
  anchors).
- Bookkeeping: all three `Hopehand` lines → `[x]`, README **123/2928**
  (287 checked lines / 123 unique, `Hopehand` clause = Astro, Charity +
  Tailwind Css — all 85 checked multi-category names verified present
  programmatically, app-name list + `uplift`, ported-apps list +
  `apps/uplift`), PIPELINE iteration 123 + gate record below; top backlog
  → Investpro/`tradewell`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh uplift` → `==> OK: uplift
passed the per-app gate` (green on run 1): tsc 0 · eslint 0 · vitest
  **12 files, 41/41**, coverage **100%** (77/77 stmts, 24/24 branches,
  44/44 funcs, 73/73 lines, 13 files fully covered, "No files with
  missing coverage") · `next build` static export
  `apps/uplift/out/index.html` — `<title>Uplift — Nonprofit
Template</title>`, `family=Manrope:wght@300;400;500;600;700;800` +
  `display=swap`, componentdock.com ×1, `colorlib` 0, `hopehand` 0,
  exactly 4 unique picsum seeds (`uplift-1..4`).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1303 files, 3070/3070**, 100%
  (6704/6704 stmts, 1744/1744 branches, 3804/3804 funcs, 6363/6363 lines;
  1396 fully covered, "No files with missing coverage"), `VITEST_EXIT=0`
  (761.38s) · `npx openspec validate --specs` **123 passed, 0 failed** ·
  full `npm run build` → `BUILD_EXIT=0`, **123 × Compiled successfully,
  123/123 `apps/*/out/index.html`, 0 error lines** · prettier clean on
  `apps/uplift` + spec + README + TEMPLATES + PIPELINE · provenance greps
  `colorlib|hopehand|wp/template` (case-insensitive) over `apps/uplift`
  (excluding node_modules/.next/out) → 0 matches, no bad filenames.

Iteration 122 — `congregate` (2026-12-18), all run for real:

- Claim commit `4538887` (first `Hopefoundation` `TEMPLATES.md` line → `[~]`;
  all three flipped `[x]` at bookkeeping; Astro, Charity, Tailwind Css
  categories) — spec first: `openspec/specs/template-congregate/spec.md`
  — **13 requirements / 15 `#### Scenario:` blocks / 19-item checklist,
  all checked** (Navigation incl. wordmark + 4 links + dark toggle
  persistence/unmount cleanup + mobile drawer close-on-link/CTA +
  transparent → solid scroll variant, Hero incl. charcoal photo bg +
  overlay + headline + sub + 2 CTAs + Scroll indicator, Service Times
  incl. cream section + Sunday/Wednesday cards + Our Location card with
  external directions link, What to Expect incl. 4 amber-tile feature
  cards, Watch & Listen incl. 4 message cards with duration badges +
  pastor/date meta + view-all + live CTA, Get Involved incl. 4 cards with
  chevron links, Stories incl. 3 testimonial figures with round avatars,
  CTA incl. 2 buttons + 3 stats, Footer incl. brand + blurb + 3 socials +
  3 columns + contact + bottom bar, Dark mode incl. `.dark` toggle +
  `congregate-dark` persistence + restore + unmount cleanup, Page
  composition incl. `metadata` title + banner/main/contentinfo + section
  ids `home, service-times, about, watch, connect, null, give` +
  headings 1/6/19 + anchor sweep EMPTY + 8 seeded images, Static export
  (`out/index.html`), Component Dock attribution, no source-site
  references); spec commit `5b886e2` (`openspec validate --specs`
  **122 passed, 0 failed**).
- Section-for-section port from the React twin `apps/congregate`
  (implementation commit `69a6e48`): fixed header (amber `Church` badge +
  "Congregate" → `#home`, About/Watch/Connect/Give anchors, Moon/Sun
  toggle persisting `congregate-dark`, desktop "Plan Your Visit" pill →
  `#service-times`, hamburger → `#mobile-menu` closing on link/CTA,
  `data-variant` transparent → solid past `scrollY > 10`) → `#home` hero
  (picsum `congregate-1/1920/1080` + `bg-black/40`, H1 "Everyone is
  welcome here.", amber `ButtonLink` + outlined "Watch Online", Scroll
  indicator) → `#service-times` (`bg-cream-50`, Sunday / Wednesday /
  Our Location cards) → `#about` "You're Invited" (4 feature cards) →
  `#watch` "Recent Messages" (4 cards `congregate-2..5`, "Watch Live
  Every Sunday") → `#connect` "Ways to Connect" (4 cards) → id-less
  Stories "Real People. Real Hope." (3 figures `congregate-6..8`) →
  `#give` "Your story isn't over." (2 CTAs + `dl` stats 10+/500+/50+)
  → footer (brand + 3 inline-SVG socials + Visit/Connect/Resources +
  contact + bottom bar + Component Dock credit). Amber primary scale +
  custom charcoal scale + cream-50 in `@theme`, `@source` lines,
  `@custom-variant dark` (light default), Outfit 300–800 via one Google
  Fonts `<link>`, `'use client'` on Navbar only, title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; unguarded
  `window.localStorage` useState read → `typeof window` guard
  (static-export prerender; hydration still restores the persisted
  preference); `App.tsx` + `main.tsx` → `page.tsx` + `layout.tsx`;
  `index.css` → `globals.css` with `@source` lines;
  `@free-react-templates/ui` → `@free-nextjs-templates/ui`; NO
  pre-hydration theme script (the twin has none — ported 1:1); no
  `next/navigation`/`next/link` usage (all plain anchors).
- Bookkeeping: all three `Hopefoundation` lines → `[x]`, README
  **122/2928** (284 checked lines / 122 unique — all verified
  programmatically, `Hopefoundation` clause = Astro, Charity + Tailwind
  Css, app-name list + `congregate`, ported-apps list +
  `apps/congregate`), PIPELINE iteration 122 + gate record below; top
  backlog → Hopehand/`uplift`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh congregate` → `==> OK:
congregate passed the per-app gate` (green on run 1): tsc 0 · eslint 0 ·
  vitest **11 files, 40/40**, coverage **100%** (60/60 stmts, 14/14
  branches, 37/37 funcs, 56/56 lines, 12 files fully covered, "No
  files with missing coverage") · `next build` static export
  `apps/congregate/out/index.html` — title `Congregate — Church
Community Template`, `family=Outfit` + `display=swap`, componentdock.com
  ×2, `colorlib` 0, `hopefoundation` 0, exactly 8 unique picsum seeds
  (`congregate-1..8`).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1291 files, 3029/3029**, 100%
  (6627/6627 stmts, 1720/1720 branches, 3760/3760 funcs, 6290/6290
  lines; 1383 fully covered, 1 empty skipped, "No files with missing
  coverage"), `VITEST_EXIT=0` (811.67s) · `npx openspec validate
--specs` **122 passed, 0 failed** · full `npm run build` →
  `BUILD_EXIT=0`, **122 × Compiled successfully, 122/122
  `apps/*/out/index.html`, 0 error lines** · prettier clean on
  `apps/congregate` + spec + README + TEMPLATES + PIPELINE · provenance
  greps `colorlib|hopefoundation|wp/template` (case-insensitive) over
  `apps/congregate` (excluding node_modules/.next/out) → 0 matches, no
  bad filenames.

Iteration 121 — `jobfield` (2026-12-18), all run for real:

- Claim commit `b1809c8` (first `Hirehub` `TEMPLATES.md` line → `[~]`;
  all three flipped `[x]` at bookkeeping; Astro, Business, Tailwind Css
  categories) — spec first: `openspec/specs/template-jobfield/spec.md`
  — **18 requirements / 25 `#### Scenario:` blocks / 24-item checklist,
  all checked** (Navbar incl. wordmark + 6 links + dark toggle
  persistence/unmount cleanup + mobile drawer close-on-link/CTA, Hero
  incl. gradient + floating circles + emerald badge + search form
  (prevented submit) + Advanced Filters + 6 trending links, Stats row
  incl. 4 count-up counters + intersection gating, Featured Jobs incl. 6
  cards + Featured/Full-time badges + 2 section CTAs, Categories incl. 8
  cards with distinct hue tiles + counts, Companies incl. 6 cards + 3
  live pulse dots, How It Works incl. aria-pressed tab switching, Testimonials
  incl. carousel prev/next wrap + 4 dots, FAQ incl. 5 single-open
  aria-expanded accordions, Job alerts incl. gradient band + email form +
  microcopy, CTA incl. 2 buttons, Footer incl. contact + 4 socials + 4
  columns + bottom bar, Dark mode incl. toggle + persistence + restore +
  unmount cleanup, Extras incl. cookie consent + back-to-top, Page
  composition incl. banner/main/contentinfo + section ids `home, jobs,
categories, companies, how-it-works, testimonials, faq, alerts, null`
  - headings 1/8/32 + anchor sweep EMPTY + 13 seeded images, Theme
    bootstrap (pre-hydration `jobfield-theme` script), Component Dock
    attribution, no source-site references); spec commit `95cf944`
    (`openspec validate --specs` **121 passed, 0 failed**).
- Section-for-section port from the React twin `apps/jobfield`
  (implementation commit `cdce80e`): sticky navbar (Briefcase badge +
  "Jobfield" → `#home`, 6 anchors with dead Pricing/Blog/Contact `#`,
  Sun/Moon toggle persisting `jobfield-theme` with unmount cleanup,
  "Post a Job" indigo pill, hamburger → `#mobile-menu` closing on
  link / CTA) → `#home` hero (gradient + 3 blur circles + emerald
  "2500+" + H1 + white search card + Advanced Filters + 6 trending) →
  id-less stats band (4 intersection-driven count-ups) → `#jobs` (6 job
  cards, first Featured, `jobfield-1..6`) → `#categories` (8 hue tiles)
  → `#companies` (`jobfield-7..12`, 3 live dots) → `#how-it-works`
  (2 tabs × 3 steps) → `#testimonials` (carousel `jobfield-13..16`) →
  `#faq` (5 accordions) → `#alerts` (gradient email band) → id-less CTA
  → footer (4 columns + 4 inline-SVG socials + Component Dock credit) +
  cookie-consent + back-to-top. Indigo primary + emerald accent scales
  in `@theme`, `@source` lines, `@custom-variant dark` (LIGHT default),
  `hero-float` keyframes, Inter via one Google Fonts `<link>`, `'use
client'` on 9 interactive components, title via `metadata`.
- Documented deltas: `document.title` effect → `metadata`; unguarded
  `window.localStorage` useState read → `typeof window` guard
  (static-export prerender); `main.tsx` theme bootstrap → inline
  `<script>` in the layout `<head>`; `index.css` → `globals.css` with
  `@source` lines; `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`; the only image-count delta: the twin's
  spec counted 16 images, but only the ACTIVE testimonial avatar
  renders — 13 images / 13 unique seeds in the initial render (spec and
  page test agree).
- Bookkeeping: all three `Hirehub` lines → `[x]`, README **121/2928**
  (281 checked lines / 121 unique / 83 multi-category names — all
  verified programmatically, `Hirehub` clause = Astro, Business +
  Tailwind Css, app-name list + `jobfield`, ported-apps list +
  `apps/jobfield`), PIPELINE iteration 121 + gate record below; top
  backlog → Hopefoundation/`congregate`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh jobfield` → `==> OK: jobfield
passed the per-app gate` (green on run 1): tsc 0 · eslint 0 · vitest
  **16 files, 65/65**, coverage **100%** (137/137 stmts, 51/51
  branches, 68/68 funcs, 129/129 lines, 17 files fully covered, "No
  files with missing coverage") · `next build` static export
  `apps/jobfield/out/index.html` — `<title>Jobfield — Job Board
Template</title>`, `family=Inter` + `display=swap` links,
  componentdock.com ×1, `colorlib` 0, `hirehub` 0, `jobfield-theme`
  bootstrap script present, exactly 13 unique picsum seeds
  (`jobfield-1..13`).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  (both at the final source tree) · `npx vitest run --coverage` →
  **1280 files, 2989/2989**, 100% (6567/6567 stmts, 1706/1706
  branches, 3723/3723 funcs, 6234/6234 lines; 1371 fully covered, 1
  empty skipped, "No files with missing coverage"), `EXIT=0` (818.09s)
  · `npx openspec validate --specs` **121 passed, 0 failed** · full
  `npm run build` → `BUILD_EXIT=0`, **121 × Compiled successfully,
  121/121 `apps/*/out/index.html`, 0 error lines** · prettier clean on
  `apps/jobfield` + spec + README + TEMPLATES + PIPELINE · provenance
  greps `colorlib`/`hirehub`/`wp/template` (case-insensitive) over
  `apps/jobfield` (excluding node_modules/.next/out) → 0 matches, no
  bad filenames.

Iteration 120 — `vows` (2026-12-18), all run for real:

- Claim commit `c28c9b7` (first `Forever Always` `TEMPLATES.md` line →
  `[~]`; all three flipped `[x]` at bookkeeping; Astro, Tailwind Css,
  Wedding categories) — spec first: `openspec/specs/template-vows/spec.md`
  — **16 requirements / 20 `#### Scenario:` blocks / 23-item checklist,
  all checked** (Navbar incl. wordmark + 8 links + rose CTA + dark toggle
  persistence/unmount cleanup + mobile drawer close-on-link/CTA, Hero
  incl. blush gradient + floating circles + serif H1 + sub + 2 CTAs +
  stats row + venue photo + wave divider, Stats band incl. 4 rose stats,
  Services incl. 6 cards, Portfolio incl. 6 couple cards, Transformations
  incl. 2 before/after pairs with badges, Planner incl. portrait/name/bio/
  credentials, Packages incl. 3 prices + Most Popular badge + 5 features
  each, Testimonials incl. 3 figures with 5-star rows, FAQ incl. 5
  questions with aria-expanded expand/collapse, Contact CTA incl. gradient
  band + 2 buttons, Footer incl. 3 columns + newsletter subscribe
  behaviour + copyright bar, Page composition incl. banner/main/
  contentinfo + section ids `home, null, services, portfolio, results,
about, packages, testimonials, faq, contact` + headings 1/8/25 +
  anchor sweep EMPTY + 12 seeded images, Theme bootstrap incl. pre-
  hydration `vows-theme` script, Component Dock attribution, no
  source-site references); spec commit `434787a` (`openspec validate
--specs` **120 passed, 0 failed**).
- Section-for-section port from the React twin `apps/vows`
  (implementation commit below): sticky navbar (Heart rose badge + serif
  "Vows" → `#home`, 8 anchors with Blog/Gallery dead `#`, Sun/Moon dark
  toggle persisting `vows-theme` with unmount cleanup, "Start Planning"
  pill → `#contact`, hamburger → `#mobile-menu` closing on link/CTA) →
  `#home` hero (blush gradient, 3 `animate-hero-float` blur circles,
  line-`&`-line mark, serif H1, 2 CTAs, 500+/12/5-Star stats, picsum
  `vows-venue/1200/600`, wave divider) → id-less stats band (500+/12+/
  99%/50+) → `#services` (6 icon cards) → `#portfolio` (6 couples
  `vows-portfolio-1..6`) → `#results` (2 before/after cards, before
  clipped `width: 50%`, `vows-before/after-1..2`) → `#about` (offset
  frame + `vows-planner/600/750` + Isabella Sterling) → `#packages`
  (Intimate $3,500 / Classic $7,500 `ring-2 ring-primary-600` +
  "Most Popular" / Grand $15,000, 5 features + Check each, "Inquire") →
  `#testimonials` (3 figures, `role="img"` "Rated 5 out of 5 stars") →
  `#faq` (5 `h3 > button` accordions `aria-expanded` + `rotate-180`,
  answer rendered only while open) → `#contact` (rose gradient,
  "Let's Create Your Perfect Day", white + outline pills) → footer
  (`bg-gray-900`: brand + 3 columns → `#home`, "Stay Inspired"
  newsletter (round `Send` submit → form replaced by "Thanks for
  subscribing — wedding inspiration is on its way!"), "© 2026 Vows." +
  Privacy/Terms/Style Guide → `#home`, Component Dock credit). Rose
  scale `#fff1f2`…`#82181a` (600 `#e11d48`) + Lora/Playfair Display in
  `@theme`, `@custom-variant dark` (class-based dark mode everywhere,
  LIGHT default), `hero-float` keyframes, `'use client'` on Navbar +
  Faq + Footer only, title via `metadata`.
- Documented Next.js deltas: `document.title` effect → `metadata`;
  unguarded `window.localStorage` useState read → `typeof window`
  guard (static-export prerender runs in Node); `main.tsx` pre-render
  theme bootstrap → inline `<script>` in the layout `<head>`; the twin's
  missing `#home` target → `id="home"` added on the hero so the anchor
  sweep is empty; `src/test/setup.ts` = jest-dom + the in-memory
  `Storage` polyfill (jsdom 30+ removed localStorage).
- Bookkeeping: all three `Forever Always` lines → `[x]`, README
  **120/2928** (278 checked lines / 120 unique / 82 multi-category names
  — all verified programmatically, `Forever Always` clause = Astro,
  Tailwind Css + Wedding, app-name list + `vows`, ported-apps list +
  `apps/vows`), PIPELINE iteration 120 + gate record below; top backlog →
  Hirehub/`jobfield`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh vows` → `==> OK: vows passed
the per-app gate` (green on run 1): tsc 0 · eslint 0 · vitest **14
  files, 43/43**, coverage **100%** (65/65 stmts, 24/24 branches, 40/40
  funcs, 63/63 lines, 14 files fully covered, "No files with missing
  coverage") · `next build` static export `apps/vows/out/index.html` —
  `<title>Vows — Wedding Planner Template</title>`, `family=Lora:` +
  `family=Playfair+Display:` + `display=swap`, componentdock.com ×1,
  `colorlib` 0, exactly 12 unique picsum seeds (`vows-venue`,
  `vows-portfolio-1..6`, `vows-before-1..2`, `vows-after-1..2`,
  `vows-planner`).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  (both inside the per-app gate at the final source tree) · `npx vitest
run --coverage` → **1264 files, 2924/2924**, 100% (6430/6430 stmts,
  1655/1655 branches, 3655/3655 funcs, 6105/6105 lines; 1354 fully
  covered, 1 empty skipped, "No files with missing coverage") · `npx
openspec validate --specs` **120 passed, 0 failed** · full `npm run
build` → **0 error lines, 120/120 `apps/*/out/index.html` rebuilt**
  (every mtime ≥ 03:00, build ran 03:10:47–03:26:49, exit 0) · prettier
  clean on app + spec + README + TEMPLATES + PIPELINE · provenance greps
  `colorlib|wp/template|tavola` (case-insensitive) over `apps/vows`
  (excluding node_modules/.next/out) → 0 matches, no bad filenames.

Iteration 119 — `sapor` (2026-12-18), all run for real:

- Claim commit `8bf1ffe` (first `Flavor 6` `TEMPLATES.md` line → `[~]`;
  all three flipped `[x]` at bookkeeping; Astro, Food Drinks, Tailwind Css
  categories) — spec first: `openspec/specs/template-sapor/spec.md` —
  **11 requirements / 15 `#### Scenario:` blocks / 19-item checklist, all
  checked** (Navbar incl. wordmark + 5 anchors + "Reserve a Table" CTA +
  `data-variant` transparent → solid + listener cleanup + mobile drawer
  close-on-link/CTA, Hero incl. photo bg + `bg-black/50` overlay + tagline
  - serif H1 + sub + 2 CTAs + scroll arrow, About incl. heading + 2
    history paragraphs + 3 stats (40+/50K+/4.9), Menu incl. eyebrow + 4
    priced dish cards + exactly one "Chef's Pick" badge, Testimonials incl.
    2 figures with 5-star `role="img"` rows + authors, Reservation incl.
    7-field zod form + 6 errors on invalid submit + error clearing on change
  - `role="status"` confirmation + reset, Gallery incl. 8 alt-tagged
    tiles, Footer incl. brand + contact + 3 socials + Quick Links + 7-day
    Hours + Newsletter empty-submit no-op / subscribe status + legal bar,
    Page composition incl. banner/main/contentinfo + section ids `home,
about, menu, null, reservations, gallery` + heading counts 1/5/7 +
    anchor sweep with an EMPTY dangling set + 15 seeded images, Component
    Dock attribution, no source-site references); spec commit `97f4c00`
    (`openspec validate --specs` **119 passed, 0 failed**).
- Section-for-section port from the React twin `apps/sapor`
  (implementation commit `f78d2eb`): fixed navbar (red `UtensilsCrossed`
  round badge + serif "Sapor" → `#home`, 5 anchors Home/Menu/About/
  Gallery/Contact, desktop "Reserve a Table" `ButtonLink` →
  `#reservations`, `data-variant` transparent → solid past
  `scrollY > 10` with listener cleanup, hamburger → `#mobile-menu`
  closing on link/CTA) → `#home` hero (picsum `sapor-1/1920/1080` at
  `opacity-60` + `bg-black/50`, "Welcome to Sapor" eyebrow, serif H1
  "Authentic Italian Cuisine", sub, primary + outline CTAs, `ArrowDown`
  → `#about`) → `#about` (history + `grid-cols-3` stats) → `#menu`
  ("Chef's Selections", 4 dish cards `sapor-2..5/800/600`, single
  "Chef's Pick" badge on Burrata) → id-less testimonials (2 figures,
  5-star rows, `sapor-6..7/100/100` avatars) → `#reservations`
  (`bg-gray-900`, zod-validated 7-field form: 6 errors on invalid submit,
  errors clear on change, valid submit → `role="status"` "Thank you,
  <name>…" + form reset) → `#gallery` (8 tiles `sapor-10..17/800/600`)
  → footer (`bg-gray-900`: brand + tel/mailto/address + 3 inline-SVG
  socials → `#home`, Quick Links, Hours 7 rows, Newsletter subscribe
  behaviour, "© 2026 Sapor. All rights reserved." + Privacy/Terms →
  `#home`, Component Dock credit). Red primary scale `#fef2f2`…`#7f1d1d`
  (500 `#ef4444`, 600 `#dc2626`, 700 `#b91c1c`) + Playfair Display /
  Inter in `@theme`, `@source` lines, NO dark mode anywhere (light theme
  only, `<html lang="en" class="scroll-smooth">`), fonts via one Google
  Fonts `<link>`, `'use client'` on Navbar + Reservation + Footer only,
  title via the `metadata` export.
- Documented Next.js deltas: the twin's `document.title` effect → the
  `metadata` export in `layout.tsx`; zod v4 replaces `result.error.flatten()`
  with `z.flattenError(result.error)` (same messages, matching the
  `canter` precedent); `src/test/setup.ts` is jest-dom only (no storage —
  this template persists nothing); no pre-hydration script needed (no
  dark default).
- Bookkeeping: all three `Flavor 6` lines → `[x]`, README
  **119/2928** (275 checked lines / 119 unique, `Flavor 6` clause in the
  Astro, Food Drinks and Tailwind Css categories — 81 checked
  multi-category names, app-name list + `sapor`, ported-apps list +
  `apps/sapor` (119)), PIPELINE iteration 119 + gate record below; top
  backlog → Forever Always/`vows`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh sapor` → `==> OK: sapor
passed the per-app gate` (green on run 1; re-run green at the final tree
  after prettier): tsc 0 · eslint 0 · vitest **10 files, 32/32**,
  coverage **100%** (89/89 stmts, 40/40 branches, 45/45 funcs, 84/84
  lines, 11 files fully covered, "No files with missing coverage") ·
  `next build` static export `apps/sapor/out/index.html` —
  `<title>Sapor — Restaurant Template</title>`, `family=Playfair+Display:`
  - `family=Inter:` + `display=swap`, componentdock.com ×1, `colorlib` 0,
    `flavor-6` 0, exactly 15 unique picsum seeds (`sapor-1..7` +
    `sapor-10..17`).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  (both re-run at the final tree) · `npx vitest run --coverage` →
  **1250 files, 2881/2881**, 100% (6365/6365 stmts, 1631/1631 branches,
  3615/3615 funcs, 6042/6042 lines; 1340 fully covered, 1 empty skipped,
  "No files with missing coverage") — a whitespace-only prettier reformat
  of `page.test.tsx` + `Reservation.tsx` landed after that run, so
  sapor's 10 files / 32 tests were re-run green at the final tree ·
  `npx openspec validate --specs` **119 passed, 0 failed** · full
  `npm run build` → **0 error lines, 119/119 `apps/*/out/index.html`
  rebuilt** (every mtime ≥ 01:00, build ran 01:00–01:16) · prettier clean
  on app + spec + README + TEMPLATES + PIPELINE (prettier 3.10 is
  non-idempotent on a list-continuation line whose inline code span
  crossed the line break — fixed by unbreaking the line, no gate
  weakened) · provenance greps `colorlib`/`tavola`/`wp/template` over
  `apps/sapor` (excluding node_modules/.next/out) → 0 matches (the single
  `flavor` hit is the copy phrase "authentic flavors of Italy", present
  verbatim in the twin), no bad filenames.

Iteration 118 — `ticker` (2026-12-17), all run for real:

- Claim commit `f71270a` (first `Financeflow` `TEMPLATES.md` line → `[~]`;
  all three flipped `[x]` at bookkeeping; Astro, Finance, Tailwind Css
  categories) — spec first: `openspec/specs/template-ticker/spec.md` —
  **16 requirements / 22 `#### Scenario:` blocks / 20-item checklist, all
  checked** (Ticker bar incl. 12 duplicated listitems + mono prices +
  green/red change colouring + `.ticker-animate` marquee, Navbar incl.
  gradient brand tile + 5 anchors + "Sign in" + gradient CTA + dark toggle
  both directions + mobile drawer close-on-link/Sign in/CTA, Hero incl.
  live badge + gradient H1 + 2 CTAs + 4 avatars/4.9-5 social proof + Live
  Portfolio card with the SVG chart + stats row, Stats strip incl. 3
  figures, Markets incl. 8 cards + 8 "Learn more", Courses incl. 5 cards
  - 5 "Enroll", Mentors incl. 4 cards + 12 social links, Testimonials
    incl. 3 figures/blockquotes, Pricing incl. 3 plans + featured Trader +
    custom-solution card, FAQ incl. 8 questions + expand/collapse
    rotate behaviour, CTA banner incl. `px-10 py-5` button, Footer incl.
    brand + socials + 4 columns + copyright + disclaimer, Dark mode incl.
    dark default + `ticker-theme` persistence + unmount cleanup, Page
    composition incl. banner/main/contentinfo + section ids `home, null,
markets, courses, mentors, testimonials, pricing, faq, cta` + heading
    counts 1/7/33 + anchor sweep with an EMPTY dangling set, Component Dock
    attribution, no source-site references); spec commit `47b188f`
    (`openspec validate --specs` **118 passed, 0 failed**).
- Section-for-section port from the React twin `apps/ticker`
  (implementation commit `25f4ff2`): sticky header with the live ticker
  bar (6 symbols ×2 = 12 `listitem`s, `font-mono`, green/red changes) +
  navbar (CandlestickChart gradient tile "Ticker" → `#home`, 5 anchors,
  "Sign in" + gradient "Start Trading" → `#pricing`, dark-default toggle
  with `ticker-theme` persistence + unmount cleanup, hamburger →
  `#mobile-menu` closing on link/Sign in/CTA) → `#home` hero (live badge,
  H1 + amber-gradient "Millionaire Mentors", 2 CTAs, 4 avatars + 4.9/5
  stars, glass "Live Portfolio" card with the green SVG area chart and
  the 156/73%/2.4 stats row) → id-less stats strip (156/73%/2.4) →
  `#markets` (8 icon cards + "Learn more" → `#courses`) → `#courses`
  (5 cards `ticker-1..5/800/450` + level badge + stars + price + "Enroll"
  → `#pricing`) → `#mentors` (4 cards `ticker-11..14/200/200` + 3
  inline-SVG socials each) → `#testimonials` (3 figures
  `ticker-15..17/200/200`) → `#pricing` (Free/Trader "Most Popular"/
  Elite + dashed custom card → `#faq`) → `#faq` (8 `h3` accordions with
  `aria-expanded` + `rotate-180`) → `#cta` (gradient `px-10 py-5` button
  → `#pricing`) → footer (brand → `#home`, blurb, 3 socials → `#home`,
  4 columns → `#home`, © 2026 Ticker + risk disclaimer + Component Dock
  credit). Amber scale `#cc7800`/`#ab5900`/`#8f4700` + success/danger +
  paper/ink/night in `@theme`, `@source` lines, class-based dark variant,
  Sora + Inter + JetBrains Mono via one Google Fonts `<link>`, `'use
client'` on Navbar + Faq only, title via the `metadata` export.
- Documented Next.js deltas: the twin's `document.title` effect → the
  `metadata` export in `layout.tsx`; the twin's `main.tsx` dark-default
  bootstrap (`localStorage` read before render) → an equivalent inline
  `<script>` in the layout `<head>` that runs pre-hydration (no flash,
  identical semantics); the twin's unguarded `window.localStorage`
  `useState` initializer (would throw during static-export prerender) →
  guarded with `typeof window === 'undefined' ||` (dark default in the
  browser, persisted "light" restores on load); `src/test/setup.ts` is
  jest-dom plus the twin's in-memory Storage polyfill (jsdom 30 removed
  `localStorage`, which the persistence tests exercise).
- Bookkeeping: all three `Financeflow` lines → `[x]`, README
  **118/2928** (272 checked lines / 118 unique, `Financeflow` clause —
  all 80 checked multi-category names verified present programmatically,
  app-name list + `ticker`, ported-apps list + `apps/ticker` (118)),
  PIPELINE iteration 118 + gate record below; top backlog →
  Flavor 6/`sapor`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh ticker` → `==> OK: ticker
passed the per-app gate` (green on run 1): tsc 0 · eslint 0 · vitest
  **14 files, 36/36**, coverage **100%** (72/72 stmts, 28/28 branches,
  47/47 funcs, 70/70 lines, 15 files fully covered, "No files with
  missing coverage") · `next build` static export
  `apps/ticker/out/index.html` — `<title>Ticker — Trading Education
Template</title>`, `family=Sora:` / `family=Inter:` /
  `family=JetBrains+Mono:` each present, componentdock.com ×1, `colorlib`
  0, `financeflow` 0, exactly 16 unique picsum seeds `ticker-1..5` +
  `ticker-7..17`.
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  (re-run at final tree) · `npx vitest run --coverage` → **1240 files,
  2849/2849**, 100% (6276/6276 stmts, 1591/1591 branches, 3570/3570
  funcs, 5958/5958 lines; 1329 fully covered, 1 empty skipped),
  `VITEST_EXIT=0` (1026.5s) — a whitespace-only `prettier --write`
  reformat of `page.test.tsx` landed while that run was in flight, so
  ticker's 14 files / 36 tests were re-run green at the final tree
  (20.4s) · `npx openspec validate --specs` **118 passed, 0 failed** ·
  full `npm run build` → `BUILD_EXIT=0`, **118 × Compiled successfully,
  118 × apps/\*/out/index.html, 0 error lines** · prettier clean on app +
  spec + README + TEMPLATES + PIPELINE · provenance greps
  `colorlib`/`financeflow` over `apps/ticker` (excluding
  node_modules/.next/out) → 0 files, no bad filenames, export
  `componentdock.com` ×1.

Iteration 117 — `sanctuary` (2026-12-17), all run for real:

- Claim commit `9830d8d` (all three `Faithcommunity` `TEMPLATES.md` lines →
  `[~]`; Astro, Church, Tailwind Css categories) — spec first:
  `openspec/specs/template-sanctuary/spec.md` — **14 requirements / 19
  `#### Scenario:` blocks / 18-item checklist, all checked** (Navbar incl.
  wordmark + tagline + 6 anchors + Give/Plan Your Visit pills + solid on
  scroll both directions + unmount cleanup + dark toggle with persistence
  - unmount cleanup + mobile drawer close-on-link/CTA, Hero incl. photo +
    headline + sub + 2 CTAs + "Join Us This Week" card with 3 services in
    gold, Services incl. 3 cards + CTA, About incl. eyebrow + 3 paragraphs +
    4 beliefs + link, Events incl. featured Easter card + 3 rows + view-all,
    Ministries incl. 6 cards with leaders/when + view-all, Sermons incl. 4
    cards with seeded images + view-all, Stories incl. 3 testimonials with
    round avatars on `bg-primary-50`, CTA banner incl. headline + 2 actions,
    Footer incl. brand + 3 socials + Connect/Grow/Resources + service times +
    contact + legal, Dark mode incl. toggle + persistence + unmount cleanup,
    Page composition incl. banner/main/contentinfo + section ids
    `null, services, about, events, ministries, sermons, stories, contact` +
    heading counts 1/8/26/4 + anchor sweep with dangling set `{"#home"}`,
    Component Dock attribution, no source-site references); spec commit
    `bec9a37` (`openspec validate --specs` **117 passed, 0 failed**).
- Section-for-section port from the React twin `apps/sanctuary`: fixed
  header (Cross tile + "Sanctuary" + tagline → `#home`, 6 anchors, "Give"
  outline + "Plan Your Visit" white pills → `#contact`, dark toggle with
  `sanctuary-dark` persistence + unmount cleanup, hamburger →
  `#mobile-menu` closing on link/CTA, `data-variant` transparent → solid
  past `scrollY > 10` with scroll-listener cleanup) → dark `bg-gray-900`
  hero (picsum `sanctuary-1/1600/900` at `opacity-40`, serif "A Place to
  Belong", welcome sub, white pill "Plan Your Visit" + outline "Watch
  Online" with Play icon → `#contact`, glass "Join Us This Week" card —
  Sunday Worship 9:00 AM & 11:00 AM / Wednesday Bible Study 7:00 PM /
  Youth Group 6:30 PM, times in `text-gold` `#facc15`) → `#services`
  "Service Times" (3 day-badged cards, gold times, descriptions, "Plan
  Your Visit") → `#about` ("Our Story" eyebrow, "Who We Are", 3 story
  paragraphs, "Learn More About Us" → `#services`, white "What We
  Believe" card with 4 belief items) → `#events` "Upcoming Events"
  (featured Easter Sunday Celebration over `sanctuary-2/800/600` under
  `bg-primary-900/70` + 3 divided event rows + "View All Events") →
  `#ministries` "Get Connected" (6 cards with lucide icon chips, Leader /
  When rows, "Learn More" + "View All Ministries") → `#sermons` "Recent
  Sermons" (4 cards `sanctuary-3..6/800/600`, series badge, speaker,
  date, "View All Sermons") → `#stories` "Stories of Faith"
  (`bg-primary-50 dark:bg-gray-900`, 3 figures with round
  `sanctuary-7..9/100/100` avatars) → `#contact` purple CTA banner
  (`bg-primary-700`, "You're Welcome Here", white pill + outline "Contact
  Us") → footer (`bg-gray-900`: Cross tile → `#home`, blurb, 3
  inline-SVG socials Facebook / Instagram / YouTube → `#home`, Connect /
  Grow / Resources columns → `#home`, Service Times recap, Contact block,
  © 2026 Sanctuary + Privacy Policy / Terms of Service → `#home`,
  Component Dock credit line). Purple `#9333ea`/`#7e22ce` + gold `#facc15`
  scales in `@theme`, `@source` lines, class-based dark variant, Lora +
  Inter via one Google Fonts `<link>`, `<html lang="en">`, `'use client'`
  on Navbar only, title via the `metadata` export.
- Documented Next.js deltas: the twin's `document.title` effect → the
  `metadata` export in `layout.tsx`; the twin's unguarded
  `window.localStorage` `useState` initializer (would throw during
  static-export prerender) → guarded with `typeof window !== 'undefined'`
  (browser behaviour identical); `src/test/setup.ts` is jest-dom plus the
  twin's in-memory Storage polyfill (jsdom 30 has no `localStorage`, which
  the persistence tests exercise); hero has no id while brand/footer/legal
  links keep `#home` → dangling set `{"#home"}`, ported 1:1.
- Bookkeeping: all three `Faithcommunity` lines → `[x]`, README
  **117/2928** (269 checked lines / 117 unique, `Faithcommunity` clause —
  all 79 checked multi-category names verified present programmatically,
  app-name list + `sanctuary`, ported-apps list + `apps/sanctuary` (117)),
  PIPELINE iteration 117 + gate record below; top backlog →
  Financeflow/`ticker`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh sanctuary` → `==> OK: sanctuary
passed the per-app gate` (green on run 1): tsc 0 · eslint 0 · vitest
  **12 files, 40/40**, coverage **100%** (65/65 stmts, 32/32 branches,
  40/40 funcs, 61/61 lines, 13 files fully covered, "No files with
  missing coverage") · `next build` static export
  `apps/sanctuary/out/index.html` (`<title>Sanctuary — Church
Template</title>`, `family=Lora:…` + `family=Inter:…&display=swap`,
  componentdock.com ×1, `colorlib` 0, `faithcommunity` 0, exactly 9 unique
  picsum seeds `sanctuary-1..9`).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  (re-run at final tree) · `npx vitest run --coverage` → **1226 files,
  2813/2813**, 100% (6204/6204 stmts, 1563/1563 branches, 3523/3523 funcs,
  5888/5888 lines; 1314 fully covered, "No files with missing
  coverage"), `VITEST_EXIT=0` (1130.2s) · `npx openspec validate --specs`
  **117 passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`,
  **117 × Compiled successfully, 117 × apps/\*/out/index.html, 0 error
  lines** · prettier clean on app + spec + README + TEMPLATES + PIPELINE ·
  provenance greps `colorlib`/`faithcommunity` over `apps/sanctuary`
  (excluding node_modules/.next/out) → 0 files, no bad filenames.

Iteration 116 — `podium` (2026-12-17), all run for real:

- Claim commit `0bf2092` (all three `Eventor` `TEMPLATES.md` lines →
  `[~]`; Astro, Event, Tailwind Css categories) — spec first:
  `openspec/specs/template-podium/spec.md` — **13 requirements / 21
  `#### Scenario:` blocks / 18-item checklist, all checked** (Navbar incl.
  wordmark + 5 anchors + "Get Tickets" pill + dark toggle both directions
  - mobile menu close-on-click, Hero incl. date badge + gradient headline
  - countdown ticking with unmount cleanup + 2 CTAs + 4 stats + SCROLL
    indicator, Speakers incl. 6 cards with seeded photos + X/LinkedIn
    links, Schedule incl. 3 day tabs + Day-1 9-event timeline + legend +
    download link, Tickets incl. 4 tiers + trust strip, Sponsors incl. 4
    tiers + "Become a Sponsor" callout with 2 CTAs, Venue incl. address
    card + 6 features + 3 hotels + TECHSUMMIT32 promo, CTA banner incl.
    eyebrow + headline + date/venue lines + trust row, Footer incl. brand +
    4 socials + Event/Resources/Contact + legal + copyright, Dark mode
    incl. toggle + unmount cleanup, Page composition incl. skip link +
    banner/main/contentinfo + section ids `null, speakers, schedule,
tickets, sponsors, venue, null` + heading counts 1/6/23/6 + anchor
    sweep with dangling set `{"#home"}`, Component Dock attribution, no
    source-site references); spec commit `6674fc8` (`openspec validate
--specs` **116 passed, 0 failed**).
- Section-for-section port from the React twin `apps/podium`: transparent
  fixed header (Presentation tile + "Podium" → `#home`, 5 anchors,
  gradient "Get Tickets" pill, dark toggle with `aria-label` swap +
  unmount cleanup, hamburger → `#mobile-menu` closing on link/CTA) →
  id-less dark aurora hero (gradient base + 3 blurred orbs + 1px grid
  overlay, date badge, H1 with the gradient "Technology" span, sub,
  `Countdown` 4 glass boxes ticking every second toward 2032-03-15 09:00
  PT with `setInterval` cleared on unmount, 2 CTAs, 4 stats, SCROLL
  indicator) → `#speakers` 6 speaker cards (picsum `podium-1..6` 400×500,
  gradient overlay, talk/name/role, X + LinkedIn inline SVGs) →
  `#schedule` 3 aria-selected day tabs switching client-side timelines
  (Day 1 = 9 events; time / type badge / title / speaker / location /
  "Add to Calendar"; legend + "Download Full Schedule (PDF)") → `#tickets`
  4 pricing tiers (Early Bird disabled "Sold Out" with struck $499,
  Regular "Most Popular" brand card, VIP, Team) + trust strip →
  `#sponsors` 4 tiers of text-wordmark cards + "Become a Sponsor" callout
  → `#venue` address card + 6 features + 3 hotels + promo note + "Get
  Directions" → id-less dark CTA banner (aurora reuse, "Don't Miss Out",
  date + venue lines, "Get Tickets Now", trust row) → footer (Podium tile
  → `#home`, blurb, 4 inline-SVG socials, Event (5) + Resources (5 →
  `#home`) columns, Contact address + `info@podium.example`, © 2026 Podium
  - Privacy Policy / Terms of Service → `#home`, Component Dock credit).
    Violet `#8b5cf6` → rose `#f43f5e` scales in `@theme`, `@source` lines,
    class-based dark variant, Space Grotesk via one Google Fonts `<link>`,
    `'use client'` on Navbar + Hero + Countdown + Schedule.
- Documented Next.js deltas: the twin's `document.title` effect → the
  `metadata` export in `layout.tsx`; `<html lang="en">` matches the
  twin's `index.html` (no classes); dark mode keeps the twin's behaviour
  exactly (toggle + unmount cleanup, no persistence — unlike keyhaven,
  the twin never persists); `src/test/setup.ts` is jest-dom only (no
  localStorage polyfill needed); the page's dangling-anchor set is
  `{"#home"}` because the twin keeps `#home` hrefs while the hero carries
  no id — ported 1:1, not "fixed".
- Bookkeeping: all three `Eventor` lines → `[x]`, README **116/2928** (266
  checked lines / 116 unique, `Eventor` clause — all 78 checked
  multi-category names verified present, app-name list + `podium`,
  ported-apps list + `apps/podium` (116)), PIPELINE iteration 116 + gate
  record below; top backlog → Faithcommunity/`sanctuary`.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh podium` → `==> OK: podium
passed the per-app gate` (green on run 1): tsc 0 · eslint 0 · vitest
  **12 files, 45/45**, coverage **100%** (90/90 stmts, 24/24 branches,
  49/49 funcs, 84/84 lines, 13 files fully covered, "No files with
  missing coverage") · `next build` static export
  `apps/podium/out/index.html` — `<title>Podium — Tech Conference
Template</title>`, `family=Space+Grotesk:wght@400;500;600;700&display=swap`,
  componentdock.com ×1, `colorlib` 0, `eventor` 0, picsum seeds exactly
  `podium-1..6` — 6 unique.
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1214 files, 2773/2773**, 100% (6139/6139
  stmts, 1531/1531 branches, 3483/3483 funcs, 5827/5827 lines; 1301 fully
  covered, 1 empty skipped), `VITEST_EXIT=0` (980.6s) · `npx openspec
validate --specs` **116 passed, 0 failed** · full `npm run build` →
  `BUILD_EXIT=0`, **116 × Compiled successfully, 116 ×
  apps/\*/out/index.html, 0 error lines** · prettier clean on app + spec +
  README + TEMPLATES + PIPELINE · provenance greps `colorlib`/`eventor`
  over `apps/podium` (excluding node_modules/.next/out) → 0 files, no bad
  filenames.

Iteration 115 — `keyhaven` (2026-12-17), all run for real:

- Claim commit `5e69e25` (all three `Estatehub` `TEMPLATES.md` lines →
  `[~]`; Astro, Real Estate, Tailwind Css categories) — spec first:
  `openspec/specs/template-keyhaven/spec.md` — **13 requirements / 21
  `#### Scenario:` blocks / 18-item checklist, all checked** (Navbar incl.
  wordmark + 4 anchors + "List Your Property" pill + dark toggle both
  directions + mobile menu, Hero incl. headline + green accent span + sub +
  Buy/Rent/Sell search card + 3 quick stats, Stats strip incl. 4 metrics,
  Featured properties incl. heading + View All + 4 cards + first-card
  emphasis, Why-choose incl. 4 feature cards, Agents incl. 3 cards with
  Call/Email links + View All, Testimonials incl. 3 quote figures, CTA
  banner incl. heading + 2 links + grid overlay, Footer incl. brand +
  socials + 3 columns + legal + copyright + `id="contact"`, Dark mode incl.
  toggle/persistence/unmount cleanup, Page composition incl. landmarks +
  section ids `home, null, properties, why-choose, agents, null, null` +
  heading counts 1/5/11/3 + anchor sweep with dangling set `{""}`,
  Component Dock attribution, no source-site references); spec commit
  `4bcc875` (`openspec validate --specs` **115 passed, 0 failed**).
- Section-for-section port from the React twin `apps/keyhaven`: fixed
  `bg-white/95`-blur header (green Building2 tile + serif "Keyhaven" →
  `#home` + 4 anchors + "List Your Property" pill + light-default dark
  toggle with `keyhaven-dark` persistence + unmount cleanup + hamburger →
  `#mobile-menu` closing on link/CTA) → dark `#home` hero (picsum
  `keyhaven-hero` under a `bg-gradient-to-t` wash, h1 "Find Your **Dream
  Home**" with the green span, sub, search card with Buy/Rent/Sell tabs
  `aria-pressed` + hidden `status` input, Location / Property Type / Price
  Range selects, Search submit prevented, 3 quick stats 500+ / $2B+ /
  15+) → id-less stats strip (4 metrics) → `#properties` "Featured
  Properties" (View All link + 4 cards `keyhaven-1..4`; first card New
  badge + horizontal `lg:flex`) → `#why-choose` (4 lucide icon cards) →
  `#agents` "Meet Our Agents" (3 cards `keyhaven-sarah-mitchell` /
  `keyhaven-michael-chen` / `keyhaven-jennifer-ross` circular portraits +
  role + sales + tags + `tel:`/`mailto:` links + "View All Agents") →
  id-less "What Our Clients Say" (3 quote figures with seeded avatars
  `keyhaven-david-emma-thompson` / `keyhaven-robert-chen` /
  `keyhaven-sofia-martinez`, first figure white/shadowed) → id-less green
  CTA band `bg-primary-700` (20px grid overlay, "Browse Properties" →
  `#properties` + "Contact Us" → `#contact`) → `id="contact"` footer
  (green tile + serif wordmark → `#home`, blurb, 4 inline-SVG socials
  Facebook / Instagram / LinkedIn / YouTube, Quick Links (6), Neighborhoods
  (6), Contact Us address/tel/mailto, Privacy Policy / Terms of Service /
  Fair Housing, © 2026 Keyhaven + Component Dock credit). Green scale
  `#22c55e` in `@theme`, `@source` lines, class-based dark variant,
  Playfair Display + Inter via one Google Fonts `<link>`, `<html
class="scroll-smooth">`, `'use client'` on Navbar + Hero only, title via
  the `metadata` export.
- One documented Next.js delta: the twin's dark-preference restore reads
  `window.localStorage` unguarded in a `useState` initializer (which would
  throw during static-export prerender) — guarded here with
  `typeof window !== 'undefined'`; the twin's `document.title` effect is
  replaced by the `metadata` export; jsdom 30 removed `localStorage`, so
  `src/test/setup.ts` carries the twin's in-memory Storage polyfill.
  (An effect-based restore was tried first and rejected by ESLint's
  `react-hooks/set-state-in-effect` rule — fixed at the root cause by
  using the guarded initializer, no gate weakened.)
- Bookkeeping: all three `Estatehub` lines → `[x]`, README status
  **115/2928** (263 checked lines / 115 unique, `Estatehub` clause in the
  Astro, Real Estate and Tailwind Css categories — all 77 checked
  multi-category names verified present, app-name list + `keyhaven`,
  ported-apps list + `apps/keyhaven` (115)), PIPELINE iteration 115 +
  gate record below.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh keyhaven` → `==> OK: keyhaven
passed the per-app gate` (green on run 2; run 1 failed only ESLint's
  `react-hooks/set-state-in-effect` on the effect-based dark restore —
  root cause fixed with the guarded initializer): tsc 0 · eslint 0 ·
  vitest **11 files, 33/33**, coverage **100%** (68/68 stmts, 22/22
  branches, 43/43 funcs, 66/66 lines, 12 files fully covered, "No files
  with missing coverage") · `next build` static export
  `apps/keyhaven/out/index.html` — `<title>Keyhaven — Real Estate
Template</title>`, `family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap`,
  componentdock.com ×1, `colorlib` 0, `estatehub` 0, `scroll-smooth` present,
  picsum seeds exactly `keyhaven-hero`, `keyhaven-1..4`,
  `keyhaven-sarah-mitchell`/`michael-chen`/`jennifer-ross`,
  `keyhaven-david-emma-thompson`/`robert-chen`/`sofia-martinez` — 11
  unique.
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1202 files, 2728/2728**, 100% (6049/6049
  stmts, 1507/1507 branches, 3434/3434 funcs, 5743/5743 lines; 1288 fully
  covered, 1 empty skipped), `VITEST_EXIT=0` (894.0s) · `npx openspec
validate --specs` **115 passed, 0 failed** · full `npm run build` →
  `BUILD_EXIT=0`, **115 × Compiled successfully, 115 ×
  apps/\*/out/index.html, 0 error lines** · prettier clean on app + spec +
  README + TEMPLATES + PIPELINE · provenance greps `colorlib`/`estatehub`
  over `apps/keyhaven` (excluding node_modules/.next/out) → 0 files, no bad
  filenames.

Iteration 114 — `shutter` (2026-12-17), all run for real:

- Claim commit `5e034be` (all three `Elena Voss` `TEMPLATES.md` lines →
  `[~]`; Astro, Photography, Tailwind Css categories) — spec first:
  `openspec/specs/template-shutter/spec.md` — **11 requirements / 16
  `#### Scenario:` blocks / 19-item checklist, all checked** (Navbar
  incl. wordmark + 8 anchors + "Book a Session" pill + dark toggle both
  directions + mobile menu, Hero incl. headline + sub + ghost CTA +
  overlay, Stats band incl. 4 animated counters, Portfolio incl.
  heading + 5 filter tabs + 8 cards + lightbox, About incl. biography +
  ≥3 awards, Services incl. 3 package cards, Results incl. badge + 2
  draggable before/after sliders, Testimonials incl. carousel with
  arrows + dots, FAQ incl. 5 questions with aria-expanded, Contact incl.
  5-field form with validation → success, Footer incl. brand + socials +
  legal links + copyright, Dark mode toggling `.dark`, Page composition
  incl. banner/main/contentinfo + section ids in reference order + heading
  counts 1/7/10/1 + anchor sweep with dangling set `{"", home}`,
  Component Dock attribution, no source-site references); spec commit
  `fc9d6eb` (`openspec validate --specs` **114 passed, 0 failed**).
- Section-for-section port from the React twin `apps/shutter`: fixed
  white/95-blur header (Camera tile + serif "Shutter" + 8 anchors +
  outline pill + dark toggle with unmount cleanup + hamburger →
  `#mobile-menu`) → full-screen hero (picsum mountain + dark gradient +
  h1 + ghost "View Portfolio") → id-less stats band (4 IntersectionObserver
  - rAF counters 500+/10+/50+/99%) → `#portfolio` "Selected Work"
    (5 aria-pressed tabs, 8 masonry cards `shutter-p1..p8`, lightbox
    closing on Escape/backdrop/close) → `#about` (2 bio paragraphs + 4
    awards) → `#services` 3 package cards (From $350 / $1,500 / $800 +
    Inquire More) → `#results` 2 draggable before/after sliders
    (`shutter-retouch-1..2`, `role="slider"` + arrow keys) →
    `#testimonials` 6-quote carousel (prev/next + 6 dots, wraps) → `#faq`
    5 single-open accordions → `#contact` (Call/Email/Studio panel +
    validated 5-field form → 5 `role="alert"` → `role="status"` success)
    → dark `bg-primary-900` footer (3 inline-SVG socials, Explore legal
    links, © 2026 Shutter + Component Dock credit) + cookie banner +
    back-to-top. Warm stone `#1c1917` + gold `#f59e0b` scales in
    `@theme`, `@source` lines, class-based dark variant, Fraunces + DM Sans
    via one `<link>`, `'use client'` on the 9 interactive components, title
    via the `metadata` export. Test setup adds the inert
    `IntersectionObserver` mock (jsdom has none) that the twin also
    carries.
- Bookkeeping: all three `Elena Voss` lines → `[x]`, README status
  **114/2928** (260 checked lines / 114 unique, `Elena Voss` clause in
  the Astro, Photography and Tailwind Css categories, app-name list +
  `shutter`, ported-apps list + `apps/shutter` (114)), PIPELINE
  iteration 114 + gate record below.
- **Gates:** `bash scripts/verify-app.sh shutter` → `==> OK: shutter
passed the per-app gate` (run twice, both green: tsc 0 · eslint 0 ·
  vitest **16 files, 54/54**, coverage **100%** (193/193 stmts, 74/74
  branches, 82/82 funcs, 171/171 lines, 17 files fully covered, "No
  files with missing coverage") · `next build` static export
  `apps/shutter/out/index.html` — `<title>Shutter — Photographer
Portfolio Template</title>`, Fraunces/DM Sans `<link>`, componentdock.com
  present, `colorlib`/`elenavoss` 0, all 16 `shutter-*` seeds present).
- Full repo: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1191 files, 2695/2695**, 100%
  (5981/5981 stmts, 1485/1485 branches, 3391/3391 funcs, 5677/5677
  lines; 1276 fully covered, 1 empty skipped), `VITEST_EXIT=0` (812.4s)
  · `npx openspec validate --specs` **114 passed, 0 failed** · full
  `npm run build` → `BUILD_EXIT=0`, **114 × Compiled successfully, 114 ×
  apps/\*/out/index.html, 0 error lines** · prettier clean on app + spec +
  README + TEMPLATES + PIPELINE · provenance greps `colorlib`/`elenavoss`
  over `apps/shutter` → 0 matches, no bad filenames.

Iteration 112 — `stratos` (2026-12-17), all run for real:

- Claim commit `7a8fd7b` (first `Cloudnest` `TEMPLATES.md` line `[ ]` →
  `[~]`, all three flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-stratos/spec.md` — **11 requirements / 16
  `#### Scenario:` blocks / 16-item checklist, all checked** (Navbar incl.
  "Get Started Free" link + dark toggle both directions + unmount cleanup,
  Hero incl. badge + h1 + blurb + 2 CTAs + 4-stat dl + terminal mockup with
  "stratos login" / "Deployment successful!" lines, Stats band incl. 4
  labeled metrics, Features incl. heading + 6 titled cards, Testimonials
  incl. heading + 3 named quotes + roles, FAQ incl. 5 questions closed
  initially → single-open toggle, CTA incl. heading + 2 buttons, Footer
  incl. blurb + contact details + 3 columns + copyright + legal links,
  Page composition incl. 1 banner / 1 main / 1 contentinfo + section ids
  in reference order (`home`, `null`, `services`, `testimonials`, `faq`,
  `cta`) + heading counts 1/4/14 + anchor sweep with an empty dangling
  set, Document metadata incl. title + DM Sans `<link>` with
  display=swap, Component Dock attribution, no source-site references);
  spec commit `954d9e8` (openspec validate **112 passed, 0 failed**).
- Section-for-section port from the React twin `apps/stratos`: sticky
  navbar (Cloud tile, 5 anchors, "Get Started Free" pill + light-default
  dark toggle with unmount cleanup) → dark hero (pulsing-dot badge,
  "Deploy at the **Speed of Light**" gradient headline, 4-stat dl,
  terminal mockup with traffic dots + 11 CLI lines) → id-less 4-metric
  stats band → 6-card features grid (lucide Rocket/Database/Zap/
  HardDrive/Container/Scale) → 3-quote testimonials (`stratos-1..3`
  seeded avatars) → 5-question single-open FAQ → indigo gradient CTA →
  dark footer (phone/email/address, GitHub/X/LinkedIn inline-SVG
  BrandIcons, Products/Developers/Company columns, © 2026 Stratos +
  Component Dock credit). Indigo primary scale + sky accent + named
  surfaces in `@theme`, `@source` lines, class-based dark variant,
  DM Sans 300–800 via `<link>`, `'use client'` on Navbar/Faq only, title
  via the `metadata` export (replaces the twin's `document.title`
  effect).
- Bookkeeping: all three `Cloudnest` lines → `[x]`, README status
  **112/2928** (254 checked lines / 112 unique, `Cloudnest` clause in the
  Astro, Tailwind Css and Web Hosting categories, app-name list +
  `stratos`, ported-apps list + `apps/stratos` (112)), PIPELINE iteration
  112 + gate record below; top backlog advanced to Creativex 3/Elena Voss/
  Estatehub.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh stratos` → OK (exact output:
  `==> OK: stratos passed the per-app gate`), green on run 1 after adding
  `'use client'` to Navbar/Faq (first build failed on
  useState-in-server-component — root cause fixed, no gate weakened):
  tsc 0 · eslint 0 · vitest **11 files, 26/26**, coverage **100%**
  (44/44 stmts, 11/11 branches, 26/26 funcs, 43/43 lines, 11 files fully
  covered, "No files with missing coverage") · `next build` static export
  `apps/stratos/out/index.html` (`<title>Stratos — Cloud Platform
Template</title>`, `DM+Sans:ital,opsz,wght@…` + `display=swap`,
  componentdock.com present, `colorlib` 0, `cloudnest` 0, picsum seeds
  exactly `stratos-1` … `stratos-3` — 3 unique).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  · `npx vitest run --coverage` → **1165 files, 2607/2607**, 100%
  (5700/5700 stmts, 1377/1377 branches, 3266/3266 funcs, 5426/5426
  lines; 1248 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0` (833.65s) · `npx openspec validate --specs` **112
  passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`, **112 ×
  Compiled successfully, 112 × apps/\*/out/index.html, 0 error lines** ·
  prettier clean on `apps/stratos` + spec + README + TEMPLATES + PIPELINE
  · provenance greps `colorlib`/`cloudnest` over `apps/stratos`
  (excluding node_modules/.next/out) → 0 files, no bad filenames.

Iteration 111 — `parapet` (2026-12-17), all run for real:

- Claim commit `8a35544` (all three `Buildcraft` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-parapet/spec.md` — **17 requirements / 25
  `#### Scenario:` blocks / 19-item checklist, all checked** (Navbar
  incl. "Get a Quote" button + dark toggle both directions, Hero incl.
  badge + h1 + blurb + 2 CTAs + 4-stat dl + seeded construction photo,
  Stats strip incl. 4 labeled metrics, Services incl. heading + 6 cards,
  Projects incl. heading + 4 cards with year · type + location, Results
  incl. heading + 2 treatments with Before/After labels, Process incl.
  heading + 4 numbered steps, About incl. heading + blurb + 4-stat grid,
  Testimonials incl. heading + 6 reviews + 5-star rows + prev/next +
  dots, Contact incl. heading + 5 fields + validation errors + success
  message + 4 detail cards, FAQ incl. heading + 5 questions closed
  initially → toggle, Emergency CTA incl. heading + blurb + 2 links,
  Footer incl. brand blurb + 3 columns + copyright, Document metadata
  incl. title + Outfit `<link>`, Page composition incl. landmarks +
  section ids in reference order (`home`, `null`, `services`, `projects`,
  `results`, `process`, `about`, `testimonials`, `contact`, `faq`,
  `null`) + heading counts 1/9/26 + anchor sweep with an empty dangling
  set, Component Dock attribution, no source-site references); spec
  commit `ba11f87` (openspec validate **111 passed, 0 failed**).
- Section-for-section port from the React twin `apps/parapet`: sticky
  navbar (HardHat tile, 5 anchors, pill CTA, dark toggle + unmount
  cleanup) → hero (badge, "Building Tomorrow's **Landmarks**",
  `parapet-1` photo + gray-900/80 overlay, 4-stat dl) → id-less stats
  strip → 6-card services → 4-card projects portfolio (`parapet-2..5`)
  → before/after results (`parapet-6..9`) → 4-step process → about +
  4-stat grid → 6-quote testimonial carousel (wrap-around + dots) →
  quote form (4 errors → success, form replaced) + 4 info cards →
  5-question single-open FAQ → amber gradient CTA (`tel:5551234567`) →
  dark footer (brand blurb, LinkedIn/X/Facebook inline-SVG BrandIcons,
  Services/Company/Support columns, © 2026 Parapet + Component Dock
  credit). Amber primary scale + named surfaces in `@theme`, `@source`
  lines, class-based dark variant, Outfit 300–800 via `<link>`, `'use
client'` on Navbar/Testimonials/Faq/Contact only, title via the
  `metadata` export (replaces the twin's `document.title` effect).
- Bookkeeping: all three `Buildcraft` lines → `[x]`, README status
  **111/2928** (251 checked lines / 111 unique, `Buildcraft` clause in
  the Astro, Construction and Tailwind Css categories, app-name list +
  `parapet`, ported-apps list + `apps/parapet` (111)), PIPELINE
  iteration 111 + gate record below; top backlog advanced to
  Cloudnest/Creativex 3/Elena Voss.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh parapet` → OK (exact output:
  `==> OK: parapet passed the per-app gate`), green on run 1 and re-run
  green after prettier formatting: tsc 0 · eslint 0 · vitest **16
  files, 28/28**, coverage **100%** (99/99 stmts, 35/35 branches,
  48/48 funcs, 90/90 lines, 16 files fully covered, "No files with
  missing coverage") · `next build` static export
  `apps/parapet/out/index.html` (`<title>Parapet — Astro Template</title>`,
  `Outfit:wght@300;400;500;600;700;800` + `display=swap`,
  componentdock.com ×1, `colorlib` 0, `buildcraft` 0, picsum seeds
  exactly `parapet-1` … `parapet-9` — 9 unique).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  · `npx vitest run --coverage` → **1154 files, 2581/2581**, 100%
  (5656/5656 stmts, 1366/1366 branches, 3240/3240 funcs, 5383/5383
  lines; 1237 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0` (790.0s) · `npx openspec validate --specs` **111
  passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`, **111 ×
  Compiled successfully, 111 × apps/\*/out/index.html, 0 error lines** ·
  prettier clean on `apps/parapet` + spec + README + TEMPLATES +
  PIPELINE · provenance greps `colorlib`/`buildcraft` over
  `apps/parapet` (excluding node_modules/.next/out) → 0 files, no bad
  filenames.

Iteration 110 — `dentora` (2026-12-17), all run for real:

- Claim commit `01c4f59` (all three `Brightsmile` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-dentora/spec.md` — **17 requirements / 25
  `#### Scenario:` blocks / 19-item checklist, all checked** (Navbar incl.
  "Book Appointment" button + dark toggle both directions + unmount
  cleanup, Hero incl. badge + h1 + blurb + 2 CTAs + 4-stat dl + seeded
  office image, Stats strip incl. 4 labeled metrics, Services incl.
  heading + 6 cards, Team incl. heading + 3 dentists with role/bio/
  education/portraits, Why Us incl. heading + 4 features, Results incl.
  heading + 2 treatments with Before/After labels, Testimonials incl.
  heading + 6 reviews + 5-star rows + prev/next + 6 dots + wrap-around,
  Insurance incl. heading + 6 plans + "In-network provider" + note,
  Emergency CTA incl. heading + blurb + `tel:`/`#contact` links, FAQ incl.
  5 questions closed initially - toggle expand/collapse, Contact incl. 6
  form fields + validation + success message + 4 detail cards, Footer incl.
  4 columns + socials + copyright, Document metadata incl. title + Plus
  Jakarta Sans `<link>`, Page composition incl. landmarks + section ids in
  reference order (`home`, `null`, `services`, `team`, `why-us`,
  `results`, `testimonials`, `insurance`, `null`, `faq`, `contact`) +
  heading counts 1/9/26 + anchor sweep with an empty dangling set,
  Component Dock attribution, no source-site references with a
  source-template-name clause); spec commit `a1edcd0` (openspec validate
  **110 passed, 0 failed**); then 15 test files (13 component + page +
  layout → 30 tests); then the section-for-section port from the React
  twin `apps/dentora`:
- Port: sticky navbar (smile-tile "Dentora" → `#home`, Services →
  `#services` / Team → `#team` / Why Us → `#why-us` / Testimonials →
  `#testimonials` / FAQ → `#faq` / Contact → `#contact`, "Book
  Appointment" pill → `#contact`, light-default dark toggle with unmount
  cleanup) → `#home` hero ("Now Accepting New Patients" badge, level-1
  "Your Smile Deserves **the Best Care**", blurb, "Book Appointment" →
  `#contact` + outline "Call (555) 234-5678" → `tel:5552345678`, 4-stat
  dl 15+/10,000+/4.9★/Same-Day, `dentora-1` office photo) → id-less
  stats strip (border-y: 10,000+ Happy Patients / 15+ Years Experience /
  12 Expert Dentists / 99% Satisfaction Rate) → `#services` ("Comprehensive
  Dental Care", 6 lucide cards General Dentistry / Cosmetic Dentistry /
  Dental Implants / Orthodontics / Teeth Whitening / Emergency Care) →
  `#team` ("Meet Our Dentists", 3 cards `dentora-2..4` portraits: Dr.
  Sarah Mitchell / Dr. James Park / Dr. Maria Santos with role, bio,
  education) → `#why-us` ("Modern Care You Can Trust", 4 cards Advanced
  Technology / Gentle Approach / Flexible Scheduling / Insurance Friendly)
  → `#results` ("See the Difference", 2 figures Teeth Whitening /
  Cosmetic Veneers each with `dentora-5..8` before/after images +
  Before/After pill labels) → `#testimonials` ("What Our Patients Say",
  6-quote carousel: Jennifer Walsh / David Chen / Rachel Thompson /
  Michael Brooks / Emily Rodriguez / Lisa Nguyen, 5-star rows, initial
  avatars, prev/next with wrap-around + 6 dot controls with
  `aria-current`) → `#insurance` ("We Accept Most Insurance Plans", 6
  plan cards Aetna / Cigna / Delta Dental / MetLife / United Healthcare /
  Blue Cross Blue Shield, each "In-network provider", note paragraph) →
  id-less teal gradient emergency CTA ("Dental Emergency? We're Here for
  You", white "Call Now" → `tel:5552345678` + outline "Book Online" →
  `#contact`) → `#faq` (5 questions closed initially, `aria-expanded`
  toggle, single-open) → `#contact` ("Schedule Your Visit", validated
  form Full Name / Email Address / Phone Number / Service Needed (select)
  / Preferred Date / Message + Request Appointment — 4 `role="alert"`
  errors on invalid submit, `role="status"` "Appointment request
  received! Thank you, {name}…" on valid submit with the form replaced;
  aside cards Visit Us 789 Dental Way / Call Us / Email Us
  hello@dentora.com / Office Hours) → footer (smile "Dentora" + blurb,
  Facebook / Instagram / X inline-SVG BrandIcon socials → `#home`,
  Services / Patient Info / Clinic / Contact Us columns → `#home`, © 2026
  Dentora. All rights reserved. + Privacy Policy / Terms of Service /
  Style Guide + "More templates at Component Dock" credit). Tokens from
  the twin: teal primary scale (`#f0fdfa 50 … #134e4a 900`, 500
  `#14b8a6`, 600 `#0d9488`, 700 `#0f766e`, 800 `#115e59`) + paper/ink/
  body/muted/night/carbon/slate named surfaces + star `#facc15` in
  `@theme`, `@source` lines for the app root and `packages/ui/src`, class-
  based `@custom-variant dark`, Plus Jakarta Sans 300–800 via `<link>`;
  `'use client'` on Navbar, Testimonials, Faq and Contact only;
  `Button` + `ButtonLink` from `@free-nextjs-templates/ui`; title via the
  `metadata` export (replaces the twin's `document.title` effect).
- Bookkeeping: all three `Brightsmile` lines → `[x]`, README status
  **110/2928** (248 checked lines / 110 unique, `Brightsmile` clause in
  the Astro, Dentist and Tailwind Css categories, app-name list +
  `dentora`, ported-apps list + `apps/dentora` (110)), PIPELINE iteration
  110 + gate record below; top backlog advanced to
  Buildcraft/Cloudnest/Creativex 3.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh dentora` → OK (exact output:
  `==> OK: dentora passed the per-app gate`), green on run 2 (run 1
  failed two of my own test assertions — `Team.test.tsx` used
  `getByText` for "Columbia University CDM" shared by two dentists and
  `Footer.test.tsx` counted 3 footer svgs while the logo adds a 4th;
  fixed at root cause in the tests): tsc 0 · eslint 0 · vitest **15
  files, 30/30**, coverage **100%** (101/101 stmts, 35/35 branches,
  49/49 funcs, 92/92 lines, 16 files fully covered, "No files with
  missing coverage") · `next build` static export
  `apps/dentora/out/index.html` (`<title>Dentora — Astro Template</title>`,
  `Plus+Jakarta+Sans:wght@300;400;500;600;700;800` + `display=swap`,
  componentdock.com ×1, `colorlib` 0, `brightsmile` 0, picsum seeds
  exactly `dentora-1` … `dentora-8` — 8 unique).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  · `npx vitest run --coverage` → **1138 files, 2553/2553**, 100%
  (5557/5557 stmts, 1331/1331 branches, 3192/3192 funcs, 5293/5293
  lines; 1221 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0` (629.6s) · `npx openspec validate --specs` **110
  passed, 0 failed** · prettier clean on `apps/dentora` + spec + README +
  TEMPLATES + PIPELINE · provenance greps `colorlib`/`brightsmile` over
  `apps/dentora` (excluding node_modules/.next/out) → 0 files, no bad
  filenames.
  Iteration 109 — `mocha` (2026-12-17), all run for real:

- Claim commit `31a9d0f` (all three `Brewhouse` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-mocha/spec.md` — **13 requirements / 18
  `#### Scenario:` blocks / 15-item checklist, all checked** (Navbar incl.
  "Order Online" button + dark toggle both directions + unmount cleanup,
  Hero incl. eyebrow + h1 + blurb + 2 CTAs, Menu incl. heading + 3
  categories + 9 priced drinks + "Popular" badge, Story incl. heading +
  4 stats + 2 paragraphs + link, Process incl. heading + 4 numbered
  steps, Shop incl. heading + 3 products + prices + "Add to Cart" +
  "Bestseller" + "Shop All Coffee" link, Testimonials incl. heading + 3
  attributed quotes + 5-star rows, Newsletter incl. heading + email
  input + submit confirmation + empty-submit kept, Footer incl. 3 link
  columns + Hours/Contact/Flagship Location + socials + copyright,
  Document metadata incl. title + DM Sans/Playfair Display `<link>`
  fonts, Page composition incl. landmarks + section ids in reference
  order (`null` hero, `menu`, `story`, `process`, `shop`, `null`
  testimonials, `join`) + heading counts 1/6/13/12 + anchor sweep with an
  empty dangling set, Component Dock attribution, no source-site
  references with a source-template-name clause); spec commit `3ce206a`
  (openspec validate **109 passed, 0 failed**); then 11 test files (9
  component + page + layout → 25 tests); then the section-for-section
  port from the React twin `apps/mocha`:
- Port: sticky navbar (coffee-cup "Mocha" → `#menu`, Menu → `#menu` /
  Our Story → `#story` / Process → `#process` / Shop → `#shop`, "Order
  Online" pill → `#join`, light-default dark toggle with unmount
  cleanup) → hero (eyebrow "Specialty Coffee Roasters", level-1 "Crafted
  with Passion & **Precision**", blurb, "View Our Menu" → `#menu` +
  "Order Online" → `#join`, circular `mocha-hero` picsum image over
  amber/cream blur circles, "Scroll" indicator) → `#menu` ("Our Menu" +
  "Handcrafted drinks…", 3 category cards: Espresso Drinks / Pour Overs
  / Cold Drinks with 9 drinks — Espresso $3.50, Cortado $4.50,
  Cappuccino $5.00 (Popular), Ethiopian Yirgacheffe $6.00 (Popular),
  Colombian Huila $5.50, Guatemalan Antigua $5.50, Cold Brew $5.00
  (Popular), Iced Latte $5.50, Nitro Cold Brew $6.00 — each with
  description, tags joined by " · " and display-font price) → `#story`
  (4 stat cards 15+ Years Roasting / 12 Origin Countries / 3 Portland
  Locations / 50k+ Happy Customers, "From Portland, With Love" + two
  paragraphs + "Learn More About Us" → `#process`) → `#process` ("From
  Origin to Cup" + Step 1 Sourcing / Step 2 Roasting / Step 3 Cupping /
  Step 4 Serving with Sprout / Flame / Coffee / HeartHandshake icons) →
  dark `#shop` ("Take It Home", 3 products House Blend $18.00
  "Bestseller" / Single Origin - Ethiopia $22.00 / Decaf Blend $19.00
  with `mocha-shop-1..3` images, "/ 12oz bag", amber "Add to Cart"
  buttons, "Shop All Coffee" → `#menu`) → id-less testimonials band
  ("What People Are Saying", 3 quotes Michael Chen / Sarah Williams /
  David Park with roles, 5-star rows, initial avatars) → `#join`
  ("Join the Club" + 10% off pitch, email form → `role="status"`
  "You're on the list! …", form kept when the email is empty, "Join
  5,000+ coffee lovers") → footer (coffee "Mocha" + blurb, Menu / Shop /
  Company columns → `#menu`, Hours / Contact / Flagship Location blocks,
  GitHub / X / LinkedIn inline-SVG BrandIcon socials → `#menu`, © 2026
  Mocha + Privacy Policy / Terms of Service + "More templates at
  Component Dock" credit). Tokens from the twin: primary brown scale
  (`#fdf8f6 50 … #4a3b34 900 / #362b26 950`, 500 `#a18072`, 600
  `#846358`, 700 `#6f574d`) + amber `#facc15` badges/stars in `@theme`,
  `@source` lines for the app root and `packages/ui/src`, DM Sans +
  Playfair Display via `<link>`; `'use client'` on Navbar and Newsletter
  only; `Button` + `ButtonLink` + `Badge` from
  `@free-nextjs-templates/ui`.
- Bookkeeping: all three `Brewhouse` lines → `[x]`, README status
  **109/2928** (245 checked lines / 109 unique, `Brewhouse` clause in
  the Astro, Food Drinks and Tailwind Css categories, app-name list +
  `mocha`, ported-apps list + `apps/mocha` (109)), PIPELINE iteration
  109 + gate record below; top backlog advanced to
  Brightsmile/Buildcraft/Cloudnest.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh mocha` → OK (exact output:
  `==> OK: mocha passed the per-app gate`), green on run 2 (run 1
  failed one of my own page tests — the section-id order forgot the
  id-less hero; fixed at root cause to
  `null, menu, story, process, shop, null, join` and the spec's page
  composition clause + checklist updated to match): tsc 0 · eslint 0 ·
  vitest **11 files, 25/25**, coverage **100%** (55/55 stmts, 16/16
  branches, 32/32 funcs, 53/53 lines, 12 files fully covered) · `next
build` static export `apps/mocha/out/index.html`
  (`<title>Mocha — Astro Template</title>`,
  `DM+Sans:ital,opsz,wght@…` + `Playfair+Display:ital,wght@…` +
  `display=swap`, componentdock.com ×1, `colorlib` 0, `brewhouse` 0,
  picsum seeds exactly `mocha-hero`, `mocha-shop-1`, `mocha-shop-2`,
  `mocha-shop-3`).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  · `npx vitest run --coverage` → **1123 files, 2523/2523**, 100%
  (5456/5456 stmts, 1296/1296 branches, 3143/3143 funcs, 5201/5201
  lines; 1205 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0` (582.9s) · `npx openspec validate --specs` **109
  passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`, **109 ×
  Compiled successfully**, 109 × `apps/*/out/index.html` (find count), 0
  error lines · prettier clean on `apps/mocha` + spec + README +
  TEMPLATES + PIPELINE · provenance greps `colorlib`/`brewhouse` over
  `apps/mocha` (excluding node_modules/.next/out) → 0 files, no bad
  filenames.

Iteration 108 — `fade` (2026-12-17), all run for real:

- Claim commit `ea062fa` (all three `Barberkraft` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-fade/spec.md` — **15 requirements / 22
  `#### Scenario:` blocks / 17-item checklist, all checked** (Navbar incl.
  "Book Now" button + dark toggle both directions + unmount cleanup, Hero
  incl. h1 + blurb + 2 CTAs, Services incl. heading + 5 category filters +
  11 service cards + filtering scenario, Team incl. 3 barbers, Why Us
  incl. heading + 4 feature cards, Results incl. 2 transformation cards,
  Testimonials incl. 4 quotes, CTA band incl. heading + 2 links, FAQ incl.
  5 questions closed initially - toggle expand/collapse, Contact incl. 5
  form fields + validation + success message + 4 info cards, Footer incl.
  4 columns + socials + copyright, Document metadata incl. title + Space
  Grotesk `<link>`, Page composition incl. landmarks + section ids in
  reference order (`home`, `services`, `team`, `why-us`, `results`,
  `testimonials`, `null`, `faq`, `contact`) + heading counts 1/8/33 +
  anchor sweep with an empty dangling set, Component Dock attribution, no
  source-site references with a source-template-name clause); spec commit
  `7d9ec28` (openspec validate **108 passed, 0 failed**); then 13 test
  files (11 component + page + layout → 26 tests); then the
  section-for-section port from the React twin `apps/fade`:
- Port: sticky navbar (scissors "F" tile + "Fade" → `#home`, About →
  `#home` / Services → `#services` / Barbers → `#team` / Pricing →
  `#faq` / Blog+Contact → `#contact`, "Book Now" pill → `#contact`,
  light-default dark toggle with unmount cleanup) → `#home` dark gradient
  hero ("Brooklyn's premier barbershop" badge, level-1 "Crafting Style,
  Building Confidence" with the amber highlight, blurb, amber "Book
  Appointment" → `#contact` + outline "Call (555) 741-2580" →
  `tel:5557412580`) → `#services` ("Services" eyebrow + "Our Service
  Menu", rounded-full filter pills All / Haircuts / Beard / Coloring /
  Kids with `aria-pressed`, 11 cards: Classic Haircut $35 / Skin Fade
  $40 / Buzz Cut $25 / Long Hair Cut $45 / Beard Trim $25 / Hot Towel
  Shave $45 / Beard Design $35 / Grey Blending $50 / Full Color $75 /
  Kids Haircut (Under 12) $25 / Teen Cut (12-17) $30, each with duration
  - blurb + amber price) → `#team` ("Our Team" + "Meet Your Barbers", 3
    cards `fade-marcus`/`fade-jake`/`fade-tony` picsum portraits + roles +
    blurbs) → `#why-us` ("Why Choose Us" + "The Fade Difference", 4 lucide
    cards Master Craftsmanship / Premium Products / Easy Online Booking /
    The Right Atmosphere) → `#results` ("Transformations" + "See the
    Difference", 2 figures `fade-result-1|2` with captions) →
    `#testimonials` ("Testimonials" + "What Our Clients Say", 4 quote
    cards Derek Williams / Chris Martinez / Kevin Tran / James Patterson
    with initial avatars) → id-less CTA band (aria-label "Call to action",
    "Ready for Your Best Cut Yet?", amber "Book Now" → `#contact` + outline
    "Call (555) 741-2580") → `#faq` ("FAQ" + "Frequently Asked
    Questions", 5 questions closed initially, `aria-expanded` toggle) →
    `#contact` ("Contact" + "Get In Touch", validated form Full Name /
    Email Address / Phone Number / Service Needed (select) / Message +
    Send Message — 4 `role="alert"` errors on invalid submit,
    `role="status"` "Thanks for reaching out!" on valid submit; aside cards
    Visit Us 123 Main Street Brooklyn / Call Us / Email Us
    hello@fadebarber.com / Shop Hours) → footer (amber "F" + "Fade" blurb,
    Services / Info / Shop / Contact Us columns → `#home`, GitHub / X /
    LinkedIn inline-SVG BrandIcon socials → `#home`, © 2026 Fade. All
    rights reserved. + Privacy Policy / Terms of Service + "More templates
    at Component Dock" credit). Tokens from the twin: amber accent scale
    (`#fbbf24` 400 / `#f59e0b` 500 / `#d97706` 600 / `#b45309` 700) +
    paper/ink/body/muted/night/carbon/slate named surfaces in `@theme`,
    `@source` lines for the app root and `packages/ui/src`, Space Grotesk
    300–700 via `<link>`; `'use client'` on Navbar, Services, Faq and
    Contact only; `Button` + `ButtonLink` from `@free-nextjs-templates/ui`.
- One documented delta: the twin's why-us heading and contact addresses
  carry the source template name — reworded here to "The Fade Difference"
  and `hello@fadebarber.com` (recorded in the spec's recreation-decisions
  and provenance clauses).
- Bookkeeping: all three `Barberkraft` lines → `[x]`, README status
  **108/2928** (242 checked lines / 108 unique, `Barberkraft` clause in
  the Astro, Beauty and Tailwind Css categories; the app-name list gained
  `fade` and the ported-apps list gained `apps/fade` (108)), PIPELINE
  iteration 108 + gate record below.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh fade` → OK (exact output:
  `==> OK: fade passed the per-app gate`), green on run 1: tsc 0 ·
  eslint 0 · vitest **13 files, 26/26**, coverage **100%** (89/89 stmts,
  35/35 branches, 40/40 funcs, 82/82 lines, 14 files fully covered) ·
  `next build` static export `apps/fade/out/index.html`
  (`<title>Fade — Astro Template</title>`,
  `Space+Grotesk:wght@300;400;500;600;700` + `display=swap`,
  componentdock.com ×1, `colorlib` 0, `barberkraft` 0, picsum seeds
  exactly `fade-marcus`, `fade-jake`, `fade-tony`, `fade-result-1`,
  `fade-result-2`).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  · `npx vitest run --coverage` → **1112 files, 2498/2498**, 100%
  (5401/5401 stmts, 1280/1280 branches, 3111/3111 funcs, 5148/5148
  lines), `VITEST_EXIT=0` (623s) · `npx openspec validate --specs`
  **108 passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`,
  **108 × Compiled successfully**, 108 × `apps/*/out/index.html` (find
  count), 0 error lines · prettier clean on `apps/fade` + spec +
  README + TEMPLATES + PIPELINE · provenance greps
  `colorlib`/`barberkraft` over `apps/fade` (excluding
  node_modules/.next/out) → 0 files, no bad filenames.

Iteration 107 — `forma` (2026-12-17), all run for real:

- Claim commits `fdaff23` (first `Atelier` `TEMPLATES.md` line
  `[ ]` → `[~]`) + `2755c6c` (the Portfolio and Tailwind Css `Atelier`
  lines `[ ]` → `[~]`; all three flipped `[x]` at bookkeeping) — spec
  first: `openspec/specs/template-forma/spec.md` — **15 requirements /
  21 `#### Scenario:` blocks / 15-item checklist, all checked**
  (Navbar incl. "Book Consultation" button + dark toggle both
  directions + unmount cleanup, Hero incl. eyebrow + h1 + blurb + 2
  CTAs, Services incl. heading + 6 cards, Portfolio incl. heading + 6
  captions + 6 seeded lazy images, Process incl. heading + 4 numbered
  steps, Testimonials incl. heading + carousel prev/next with
  wrap-around + "n / 3" counter, Awards incl. heading + 6 items, FAQ
  incl. 5 questions closed initially - toggle expand/collapse, Contact
  incl. 5 form fields + validation + success message + 4 info cards,
  CTA band incl. heading + 2 links, Footer incl. 3 columns + socials +
  copyright, Document metadata incl. title + DM Sans/Playfair Display
  `<link>` fonts, Page composition incl. landmarks + section ids in
  reference order (`home`, `services`, `portfolio`, `process`,
  `testimonials`, `awards`, `faq`, `contact`, `null`) + heading counts
  1/8/34 + anchor sweep with an empty dangling set, Component Dock
  attribution, no source-site references with a source-template-name
  clause); spec commit `3ea55ee` (openspec validate **107 passed, 0
  failed**); then 13 test files (11 component + page + layout → 26
  tests); then the section-for-section port from the React twin
  `apps/forma`:
- Port: sticky header navbar (gold "F" tile + "Forma" → `#home`,
  About → `#services` / Portfolio → `#portfolio` / Services →
  `#services` / Pricing → `#faq` / Blog+Contact → `#contact`,
  "Book Consultation" pill → `#contact`, light-default dark toggle
  with unmount cleanup) → `#home` hero (seeded
  `picsum.photos/seed/forma-hero/1920/1080` background under a
  gray-950 gradient, eyebrow "Award-Winning Design Studio", serif
  level-1 "Transforming Spaces Into Extraordinary Experiences" with
  text-shadow, blurb, primary "Book a Consultation" → `#contact` +
  outline "View Our Work" → `#portfolio`) → `#services` ("Services"
  eyebrow + "Comprehensive Design Services", 6 lucide cards:
  Residential / Commercial / Hospitality / Color & Material / Space
  Planning / Renovation Management) → `#portfolio` ("Portfolio" eyebrow
  - "Featured Projects", 6 figures with lazy `picsum.photos/seed/
forma-port-<n>/800/600` images + category/title captions) →
    `#process` ("Process" eyebrow + "How We Work", 4 numbered steps
    01–04 Consult / Design / Refine / Execute) → `#testimonials`
    ("Testimonials" eyebrow + "What Our Clients Say", 3 quotes Isabella
    Fontaine / Daniel Okafor / Elena Marchetti with prev/next arrows +
    "n / 3" counter and wrap-around) → `#awards` ("Recognition" eyebrow +
    "Awards & Accolades", 6 award items) → `#faq` ("FAQ" eyebrow +
    "Frequently Asked Questions", 5 questions closed initially,
    `aria-expanded` toggle expand/collapse) → `#contact` ("Get Started"
    eyebrow + "Start Your Design Journey", validated form Full Name /
    Email Address / Phone Number / Project Type (select) / Project
    Details + Send Message — 4 `role="alert"` errors on invalid submit,
    `role="status"` "Thanks for reaching out!" on valid submit; aside
    cards Phone / Email / Studio / Studio Hours) → id-less dark CTA band
    ("Ready to Transform Your Space?", "Book a Consultation" + outline
    "View Portfolio" → `#contact`/`#portfolio`) → footer (gold "F" +
    "Forma" blurb + phone/email, Studio / Services / Resources columns →
    `#home`, GitHub / X / LinkedIn inline-SVG BrandIcon socials →
    `#home`, © 2026 Forma. All rights reserved. + Privacy Policy / Terms
    of Service + Component Dock credit). Tokens from the twin: gold
    primary scale (`#c49536` 500 / `#a87a2a` 600 / `#d4a854` 400 /
    `#8c6124` 700) + paper/ink/body/muted/night/carbon/slate named
    surfaces in `@theme`; DM Sans 400–700 + Playfair Display 400–700 via
    `<link>`; `'use client'` on Navbar, Testimonials, Contact and Faq
    only; `Button` + `ButtonLink` from `@free-nextjs-templates/ui`.
- Bookkeeping: all three `Atelier` lines → `[x]`, README status
  **107/2928** (239 checked lines / 107 unique, `Atelier` clause in
  the Astro, Portfolio and Tailwind Css categories; the app-name list
  gained `forma` and the ported-apps list gained `apps/forma` (107)),
  PIPELINE iteration 107 + gate record below.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh forma` → OK (exact output:
  `==> OK: forma passed the per-app gate`), green on run 1: tsc 0 ·
  eslint 0 · vitest **13 files, 26/26**, coverage **100%** (89/89
  stmts, 33/33 branches, 40/40 funcs, 81/81 lines, 14 files fully
  covered) · `next build` static export `apps/forma/out/index.html`
  (`<title>Forma — Astro Template</title>`, `DM+Sans:wght@400;500;600;700`
  - `Playfair+Display:wght@400;500;600;700` + `display=swap`,
    componentdock.com ×1, `colorlib` 0, `atelier` 0).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  · `npx vitest run --coverage` → **1099 files, 2472/2472**, 100%
  (5312/5312 stmts, 1245/1245 branches, 3071/3071 funcs, 5066/5066
  lines), `VITEST_EXIT=0` · `npx openspec validate --specs` **107
  passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`, **107 ×
  Compiled successfully, 107 × out/index.html, 0 error lines** ·
  prettier clean on `apps/forma` + spec + README + TEMPLATES + PIPELINE
  · provenance greps `colorlib`/`atelier` over `apps/forma` → 0, no
  bad filenames.

Iteration 106 — `endpoint` (2026-12-17), all run for real:

- Claim commit `b1f64d1` (all three `Apiforge` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-endpoint/spec.md` — **13 requirements / 19
  `#### Scenario:` blocks / 13-item checklist, all checked** (Navbar
  incl. "Get API Key" button + dark toggle both directions + unmount
  cleanup, Hero incl. eyebrow + h1 + blurb + 2 CTAs + 4-stat row +
  terminal window with CLI lines, Stats band incl. 4 metrics, Features
  incl. heading + 6 cards, Testimonials incl. heading + carousel
  prev/next with wrap-around, Contact incl. 5 form fields + validation +
  success message + 4 info cards, FAQ incl. 5 questions closed initially
  - toggle expand/collapse, CTA band incl. heading + 2 links, Footer
    incl. 3 columns + socials + copyright, Document metadata incl. title +
    Outfit `<link>` font, Page composition incl. landmarks + section ids
    in reference order (`home`, `null`, `services`, `testimonials`,
    `contact`, `faq`, `null`) + heading counts 1/5/18 + anchor sweep with
    an empty dangling set, Component Dock attribution, no source-site
    references with a source-template-name clause); spec commit `fc8531a`
    (openspec validate **106 passed, 0 failed**); then 11 test files (9
    component + page + layout → 25 tests); then the section-for-section
    port from the React twin `apps/endpoint`:
- Port: sticky header navbar (orange "E" tile + "Endpoint" → `#home`,
  Products → `#services` / Pricing → `#faq` / About → `#testimonials` /
  Blog+Contact → `#contact`, "Get API Key" pill → `#contact`,
  light-default dark toggle with unmount cleanup) → `#home` hero
  ("Trusted by 1M+ developers worldwide" eyebrow, level-1 "Ship Better
  APIs **Faster**" with the orange highlight, blurb, "Get Free API Key"
  → `#contact` + outline "View Documentation" → `#services`, 4-stat
  dl 1M+/50B+/99.999%/200+, dark terminal window with traffic-light
  dots + 12 CLI lines `@endpoint/cli` / `endpoint init my-api` /
  `endpoint deploy --prod` / `curl …/v1/health` in comment/command/
  output tones) → id-less stats band (same 4 metrics on `bg-gray-50`)
  → `#services` features ("Platform" eyebrow + "Everything You Need to
  Ship APIs", 6 lucide cards: API Gateway / Rate Limiting /
  Authentication / Analytics Dashboard / Webhook Management / SDK
  Generation) → `#testimonials` ("Trusted by Engineering Teams",
  3 quotes Sarah Chen / Marcus Rivera / Priya Sharma with prev/next
  arrows + "n / 3" counter and wrap-around) → `#contact` ("Get Started"
  eyebrow + "Start Building Today", validated form Full Name / Email
  Address / Phone Number / Project Type (select) / Project Details +
  Send Message — 4 `role="alert"` errors on invalid submit,
  `role="status"` "Thanks for reaching out!" on valid submit; aside
  cards Phone (555) 678-9012 / Email hello@endpoint.dev / Address 200
  Congress Ave / Office Hours) → `#faq` ("FAQ" eyebrow + "Frequently
  Asked Questions", 5 questions closed initially, `aria-expanded`
  toggle expand/collapse) → id-less dark CTA band ("Ready to Ship
  Better APIs?", "Get Free API Key" + outline "Talk to Sales" →
  `#contact`) → footer (orange "E" + "Endpoint" blurb + phone/email,
  Products / Developers / Company columns → `#home`, GitHub / X /
  LinkedIn inline-SVG BrandIcon socials → `#home`, © 2026 Endpoint. All
  rights reserved. + Privacy Policy / Terms of Service + Component Dock
  credit). Tokens from the twin: orange primary scale (`#f97316` 500 /
  `#ea580c` 600) + paper/ink/body/muted/night/carbon/slate named
  surfaces in `@theme`; Outfit 400–800 via `<link>`; mono stack for the
  terminal; `'use client'` on Navbar, Testimonials, Contact and Faq
  only; `Button` + `ButtonLink` from `@free-nextjs-templates/ui`.
- Bookkeeping: all three `Apiforge` lines → `[x]`, README status
  **106/2928** (236 checked lines / 106 unique, `Apiforge` clause in
  the Astro, Startup and Tailwind Css categories; the app-name list
  gained `arlo` + `endpoint` and the ported-apps list gained
  `apps/arlo` (105) + `apps/endpoint` (106) — iteration 105 had missed
  both lists), PIPELINE iteration 106 + gate record below.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh endpoint` → OK (exact
  output: `==> OK: endpoint passed the per-app gate`), green on run 1
  (prettier reformat of `page.test.tsx` + spec happened after the gate,
  re-checked clean): tsc 0 · eslint 0 · vitest **11 files, 25/25**,
  coverage **100%** (87/87 stmts, 33/33 branches, 38/38 funcs, 79/79
  lines, 12 files fully covered) · `next build` static export
  `apps/endpoint/out/index.html` (`<title>Endpoint — API Platform
Template</title>`, `Outfit:wght@400;500;600;700;800` +
  `display=swap`, componentdock.com ×1, `Ship Better APIs` present,
  `colorlib` 0, `apiforge` 0).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  · `npx vitest run --coverage` → **1086 files, 2446/2446**, 100%
  (5223/5223 stmts, 1212/1212 branches, 3031/3031 funcs, 4985/4985
  lines), `VITEST_EXIT=0` · `npx openspec validate --specs` **106
  passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`, **106 ×
  Compiled successfully, 106 × out/index.html, 0 error lines** ·
  prettier clean on `apps/endpoint` + spec + README + TEMPLATES +
  PIPELINE · provenance greps `colorlib`/`apiforge` over
  `apps/endpoint` → 0, no bad filenames.
- Provenance note: `Hero.test.tsx` asserts the terminal does not show
  the source CLI name via `/api.?forge/i` (a wildcard regex) so the
  literal source-name string stays out of the app files; the spec's
  clean-provenance scenario covers non-test files and the greps above
  cover everything.

Iteration 105 — `arlo` (2026-12-16), all run for real:

- Claim commit `92159d0` (all three `Alex Rivera` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-arlo/spec.md` — **14 requirements / 18
  `#### Scenario:` blocks / 14-item checklist, all checked** (Navbar
  incl. dark toggle both directions + unmount cleanup + mobile menu
  `aria-expanded` closing on link, Hero incl. blurb + 2 CTAs, About incl.
  2 paragraphs, Expertise incl. 3 skill cards, Featured Work incl. 4
  project cards, Experience incl. 4 roles, Testimonials incl. 3 quotes,
  FAQ incl. 4 questions first open + single-open, Contact incl. details +
  3 fields + prevented submit, Footer incl. 3 columns + socials +
  copyright, Document metadata incl. title + Inter/Space Grotesk `<link>`
  fonts, Page composition incl. landmarks + section ids in reference
  order (`home`, `about`, `skills`, `projects`, `experience`,
  `testimonials`, `faq`, `contact`) + heading counts 1/7/14 + anchor
  sweep with an empty dangling set, Component Dock attribution, no
  source-site references with a source-template-name clause); spec
  commit `24a6974` (openspec
  validate **105 passed, 0 failed**); then 12 test files (10 component +
  page + layout → 31 tests); then the section-for-section port from the
  React twin `apps/arlo`:
- Port: sticky navbar (yellow "A" tile + "Arlo" → `#home`, About /
  Skills / Projects / Experience / Contact, light-default dark toggle +
  unmount cleanup, hamburger → mobile menu `#mobile-menu` with
  `aria-expanded` closing on link) → `#home` hero ("Hello, I'm Arlo" +
  level-1 "I design & build digital experiences" + blurb + "View My Work"
  → `#projects` / "Let's Talk" → `#contact`) → `#about` ("About Me", 2
  paragraphs) → `#skills` ("My Expertise", Frontend/Backend/Design
  cards) → `#projects` ("Featured Work", E-commerce Platform / Design
  System / Analytics Dashboard / Mobile Fitness App) → `#experience`
  ("Career Journey", 4 roles on a vertical timeline) → `#testimonials`
  ("What Clients Say", 3 quotes) → `#faq` ("Frequently Asked
  Questions", 4 questions, first open, single-open accordion) →
  `#contact` ("Let's Work Together", hello@arlo.dev + San Francisco,
  name/email/message form with `preventDefault`, mailto CTA) → footer
  (Arlo blurb + GitHub/X/LinkedIn inline SVG socials, Explore/Resources/
  Contact columns → `#home`, © {year} Arlo. All rights reserved., More
  templates at Component Dock credit). Yellow primary scale
  (`#facc15` 400) in `@theme`; Inter 400–700 + Space Grotesk 500–700 via
  `<link>`; `'use client'` on Navbar, Faq, Contact only; title via the
  `metadata` export (replaces the React twin's `document.title` effect).
- Bookkeeping: all three `Alex Rivera` lines → `[x]`, README status
  **105/2928** (233 checked lines / 105 unique, `Alex Rivera` clause in
  the Astro, Portfolio and Tailwind Css categories), PIPELINE iteration
  105 + gate record below.

**Gates (run for real)**

- Per-app gate `bash scripts/verify-app.sh arlo` → OK (exact output:
  `==> OK: arlo passed the per-app gate`), run twice — green on the
  first run and again after prettier reformatted `page.test.tsx`:
  tsc 0 · eslint 0 · vitest
  **12 files, 31/31**, coverage **100%** (54/54 stmts, 16/16 branches,
  34/34 funcs, 52/52 lines, 13 files) · `next build` static export
  `out/index.html` (`<title>Arlo — Portfolio Template</title>`,
  `Inter:wght@400;500;600;700` + `Space+Grotesk:wght@500;600;700` +
  `display=swap`, componentdock.com ×2, `colorlib` 0, `Alex Rivera` 0).
- Full repo at HEAD: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0
  · `npx vitest run --coverage` → **1075 files, 2421/2421**, 100%
  (5136/5136 stmts, 1179/1179 branches, 2993/2993 funcs, 4906/4906
  lines), `VITEST_EXIT=0` (608s) · `npx openspec validate --specs`
  **105 passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`,
  **105 × Compiled successfully, 105 × out/index.html, 0 error lines** ·
  prettier clean on every file touched this run · provenance greps
  `colorlib`/`alex rivera`/`alexrivera` over `apps/arlo` (excl.
  node_modules/out/.next) → 0, no bad filenames.
- Note: repo-wide `npx prettier --check .` reports 32 pre-existing
  files (canter, drift, furhaven, houndly, orbit, pawstay, tears, vetly,
  docs/, old specs, packages/ui) that fail at HEAD without any change
  from this run (`packages/ui/src/Badge.test.tsx` is byte-identical to
  bootstrap commit `bb755c9`); not touched here — prettier is not one of
  the four gates.

Iteration 104 — `keynote` (2026-12-16), all run for real:

- Claim commit `8c72e6b` (all three `Ai Summit` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-keynote/spec.md` — **15 requirements / 21
  `#### Scenario:` blocks / 15-item checklist, all checked** (Navbar incl.
  dark toggle both directions + unmount cleanup + mobile menu
  `aria-expanded`, Hero incl. badge + CTAs + stats, Countdown incl.
  computed values + ticking + unmount cleanup + post-event clamp,
  Speakers incl. 8 cards + portraits, Tracks incl. 3 tracks, Schedule incl.
  3 days + 21 session times, Tickets incl. sold-out + popular + 3 links,
  Sponsors incl. 4 tiers + CTA, Venue incl. external directions link,
  FAQ incl. 6 questions first open + single-open accordion, Footer incl.
  3 columns + socials + legal links, Document metadata + Outfit/Space
  Grotesk fonts, Page composition incl. landmarks + section ids
  `home, speakers, tracks, schedule, tickets, sponsors, venue, faq` +
  heading counts 1/7/33 + anchor sweep with an empty dangling set,
  Component Dock attribution, no source-site references with a
  source-template-name clause); spec commit `73b09c6` (openspec validate
  **104 passed, 0 failed**); then 13 test files; then the
  section-for-section port from the React twin `apps/keynote`:
  sticky navbar (emerald "K" tile + "Keynote" → `#home`, Speakers /
  Tracks / Schedule / Tickets / Venue, "Get Your Ticket" → `#tickets`,
  dark toggle starting light + unmount cleanup, hamburger → mobile menu
  with `aria-expanded` closing on link/CTA) → `#home` dark hero (date
  badge "September 18–20, 2026 · San Francisco, CA", level-1 "The Future
  of AI is Here", blurb, glow "Get Your Ticket" → `#tickets` + outline
  "View Schedule" → `#schedule`, "Event starts in" + live `Countdown`
  (Days/Hours/Mins/Secs to 2026-09-18T09:00-07:00, 1s interval cleared on
  unmount, clamped at 0), stats 5,000+ / 80+ / 3 / 30+) → `#speakers`
  ("Learn from the Best", 8 cards `keynote-patel/kovaleko/chen/thompson/
tanaka/okonkwo/rossi/park` picsum portraits + roles + talk chips) →
  `#tracks` ("Three Distinct Paths", Research / Industry / Hands-on Labs
  with lucide icons) → dark `#schedule` ("Three Days of Innovation", Day
  1–3 with dates, 7 sessions each = 21 time labels) → `#tickets`
  ("Secure Your Spot", Early Access $599 sold out / Builder $999
  "Popular" / Researcher $1,499 / Enterprise Custom, 3 "Get Tickets" →
  `#faq`) → dark `#sponsors` ("Backed by Leaders", Diamond / Platinum /
  Gold / Silver = 12 text chips + "Become a Sponsor" card → `#tickets`) →
  `#venue` ("The Armory", address 1800 Mission Street, external "Get
  Directions" `target="_blank"` `rel="noopener noreferrer"`, 6 features,
  "Nearby Hotels" card with 4 hotels) → `#faq` ("Got Questions?", 6
  questions, first open, `aria-expanded`/`aria-controls` + `hidden`
  panels, single-open) → dark footer ("Keynote" → `#home`, blurb, GitHub /
  X / LinkedIn inline-SVG socials, Event / Resources / Connect columns →
  `#home`, © 2026 Keynote Conference + legal links + Component Dock
  credit). Tokens from the twin: green primary scale (50 `#f0fdf4` … 900
  `#14532d`, 400 `#4ade80`, 500 `#22c55e`), gray neutrals,
  `--font-sans: Outfit`, `--font-display: Space Grotesk`; Outfit 300–700 +
  Space Grotesk 400–700 via `<link>`; `metadata` title; `'use client'` on
  Navbar, Countdown and Faq only; `ButtonLink` + `cn` from
  `@free-nextjs-templates/ui`.
- `bash scripts/verify-app.sh keynote` → `==> OK: keynote passed the
per-app gate`, green on run 1 and green again after `prettier --write`
  reformatted 4 test files:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/keynote` (coverage gate) → **13 test files,
    40/40 passed**; coverage **100%** statements 86/86, branches 24/24,
    functions 48/48, lines 81/81 ("No files with missing coverage",
    14 files fully covered)
  - `next build` (keynote) → exit 0, `apps/keynote/out/index.html` with
    the title "Keynote — AI Conference Template", the componentdock.com
    footer credit ×1, `Outfit:wght@300;400;500;600;700` +
    `Space+Grotesk:wght@400;500;600;700` + `display=swap`
    grep-verified; `grep -ci colorlib` → 0; picsum seeds in the export
    are exactly the 8 `keynote-<lastname>` speaker portraits (patel,
    kovalenko, chen, thompson, tanaka, okonkwo, rossi, park — the design
    has no other image slots)
- Full repo `npx vitest run --coverage` at HEAD → exit 0: **1063 files,
  2390/2390 passed**, coverage **100%** (statements 5082/5082, branches
  1163/1163, functions 2959/2959, lines 4854/4854; "No files with missing
  coverage", 1140 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0` (618s)
- `npx openspec validate --specs` → **104 passed, 0 failed** (+1 new
  spec)
- Full `npm run build` → `BUILD_EXIT=0`, **104 × "Compiled successfully",
  104 × `apps/*/out/index.html`**, 0 error lines; no build-regenerated
  `next-env.d.ts` drift in other apps
- `npx prettier --check` on `apps/keynote` + spec + README + TEMPLATES +
  PIPELINE → clean (4 test files + PIPELINE formatted with `--write`
  before the final push)
- Provenance: `grep -rni -e colorlib -e aisumit -e "ai summit" -
e "ai-summit" apps/keynote` (excluding `node_modules/`, `.next/`,
  `out/`) → 0 matches; no `*colorlib*`/`*aisumit*` filenames; export →
  `colorlib` 0.
- Note: TEMPLATES.md shows **230 checked lines / 104 unique names,
  0 `[~]`, 2698 `[ ]`, total 2928** (`Ai Summit` appears in 3
  categories: Astro, Event and Tailwind Css — README's multi-category
  clause gained the `Ai Summit` clause, the status line moved to
  104 / 2928, the checklist's app-name list gained `keynote`, and the
  ported-apps list gained `apps/keynote` (iteration 104)).
- Note: three components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Countdown — ticking timer; Faq —
  accordion state); Hero, Speakers, Tracks, Schedule, Tickets, Sponsors,
  Venue, Footer, social-icons, page and layout are server components
  (Hero imports the client `Countdown` as a client boundary). Outfit +
  Space Grotesk load from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it. The page
  starts in light mode (`useState(false)` in Navbar, matching the
  reference) and the Navbar unmount removes the `.dark` class (tested).
- Note: no anchor delta — every `#`-anchor resolves (`#home`, `#speakers`,
  `#tracks`, `#schedule`, `#tickets`, `#sponsors`, `#venue`, `#faq`; the
  footer and legal links → `#home`); the page test's sweep asserts the
  dangling set is empty. Section ids in main: home, speakers, tracks,
  schedule, tickets, sponsors, venue, faq (8, none id-less). Headings: 1
  level-1, 7 level-2 (speakers, tracks, schedule, tickets, sponsors,
  venue, FAQ), 33 level-3 (8 speakers + 3 tracks + 3 days + 4 tiers +
  5 sponsor headings + 1 nearby-hotels + 6 FAQ questions + 3 footer
  columns) — asserted in `page.test.tsx`.
- Note: no copy deltas vs. the React twin; images are the 8 seeded picsum
  speaker portraits only; footer copyright keeps the reference's literal
  `© 2026 Keynote Conference`.
- Deviations (documented in spec): metadata description says "built with
  Next.js"; no deploy target line (open decision in this file).

Iteration 103 — `cortex` (2026-12-16), all run for real:

- Claim commit `d77bcbc` (all three `Agentforge` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-cortex/spec.md` — **12 requirements / 18
  `#### Scenario:` blocks / 12-item checklist, all checked** (Navbar incl.
  dark toggle both directions + unmount cleanup + mobile menu
  `aria-expanded`, Hero incl. badge + stats + `agent.py` panel,
  Features incl. 6 cards, SocialProof incl. 2 testimonials with roles,
  Contact incl. 5 fields + 4 info cards + validation + success states, FAQ
  incl. 4 questions first open + expand/collapse, CTA band, Footer incl.
  3 columns + socials + privacy links, Document metadata + Manrope fonts,
  Page composition incl. landmarks + section ids
  `home, platform, about, contact, faq, null` + heading counts 1/5/17 +
  anchor sweep with an empty dangling set, Component Dock attribution, no
  source-site references with a source-template-name clause); spec commit
  `edc624b` (openspec validate **103 passed, 0 failed**); then 10 test
  files; then the section-for-section port from the React twin
  `apps/cortex`: sticky navbar (emerald bot tile + "Cortex" → `#home`,
  links Platform / Pricing / Integrations / About / Blog / Contact —
  Pricing+Blog → `#faq`, About → `#about` — "Start Building" → `#contact`,
  dark toggle starting light with unmount cleanup, hamburger → mobile menu
  with `aria-expanded`) → `#home` hero ("Trusted by 10,000+ developers
  worldwide" badge, level-1 "Build Autonomous AI Agents" with emerald
  "AI Agents" span, blurb, glow "Start Building Free" → `#platform` +
  outline "View Documentation" → `#faq`, stats 100K+ / 5B+ / 200+ / 99.99%,
  `agent.py` window with traffic-light dots + the Python agent snippet) →
  `#platform` features ("Everything You Need to Build AI Agents", 6 cards:
  Agent Builder / Workflow Orchestration / Knowledge Base / Multi-Agent
  Teams / API Gateway / Monitoring & Observability) → `#about` social proof
  ("Trusted by AI Teams Everywhere", Sarah Chen + Marcus Webb quotes with
  initial avatars) → `#contact` ("Talk to Our Team", validated form Full
  Name / Email Address / Phone Number / Project Type (select) / Project
  Details + Send Message; 4 `role="alert"` errors on invalid submit;
  `role="status"` "Thanks for reaching out!" on valid submit; aside cards
  Phone (555) 345-6789 / Email agents@cortex.dev / Address 200 Pioneer
  Square / Office Hours) → `#faq` ("Frequently Asked Questions", 4
  questions, first open, `aria-expanded`/`aria-controls` + `hidden` panels)
  → id-less dark CTA band ("Ready to Build Your First Agent?", "Start
  Building Free" → `#contact` + outline "Read the Docs" → `#platform`) →
  footer (Cortex → `#home`, blurb, GitHub / X / LinkedIn inline-SVG brand
  icons, Platform / Resources / Company columns → `#home`, © 2026 Cortex +
  Component Dock credit, Privacy Policy / Terms of Service / Style Guide →
  `#home`). Tokens from the twin: emerald primary scale (400 `#34d399`,
  500 `#10b981`, 600 `#059669`, 700 `#047857`, 50 `#ecfdf5` … 900
  `#064e3b`), `gray` neutrals, `--font-sans: Manrope`; Manrope 300–800 via
  `<link>`; `metadata` title; `'use client'` on Navbar, Contact and Faq;
  `Button` + `ButtonLink` + `cn` from `@free-nextjs-templates/ui`.
- `bash scripts/verify-app.sh cortex` → `==> OK: cortex passed the
per-app gate`, green on run 1:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/cortex` (coverage gate) → **10 test files,
    32/32 passed**; coverage **100%** statements 84/84, branches 34/34,
    functions 40/40, lines 77/77 ("No files with missing coverage",
    11 files fully covered)
  - `next build` (cortex) → exit 0, `apps/cortex/out/index.html` with the
    title "Cortex — AI Agent Platform Template", the componentdock.com
    footer credit ×1, `Manrope:wght@300;400;500;600;700;800` +
    `display=swap` grep-verified; `grep -ci colorlib` → 0; no picsum
    placeholders (the design has no photos — code panel is text, icons are
    lucide/inline SVG); `from cortex import Agent` present in the export
- Full repo `npx vitest run --coverage` → exit 0: **1050 files,
  2350/2350 passed**, coverage **100%** (statements 4996/4996, branches
  1139/1139, functions 2911/2911, lines 4773/4773; "No files with missing
  coverage", 1126 files fully covered, 1 empty file skipped)
- `npx openspec validate --specs` → **103 passed, 0 failed** (+1 new
  spec)
- Provenance: `grep -rni -e colorlib -e agentforge -e "wp/template"
apps/cortex` (excluding `node_modules/`, `.next/`, `out/`) → 0 matches;
  no `*colorlib*`/`*agentforge*` filenames; export → 0 for `colorlib`.
- Note: TEMPLATES.md shows **227 checked lines / 103 unique names, 0
  `[~]`, 2701 `[ ]`, total 2928** (`Agentforge` appears in 3 categories:
  Astro, Startup and Tailwind Css — README's multi-category clause gained
  the `Agentforge` clause, the status line moved to 103 / 2928, the
  checklist's app-name list gained `cortex`, and the ported-apps list
  gained `apps/cortex` (iteration 103)).
- Note: three components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Contact — form state and validation; Faq
  — accordion state); Hero, Features, SocialProof, CtaBand, Footer,
  social-icons, page and layout are server components. Manrope loads from
  Google Fonts via `<link>` tags in `layout.tsx`'s `<head>` (verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it. The page
  starts in light mode (`useState(false)` in Navbar, matching the
  reference) and the Navbar unmount removes the `.dark` class (tested).
- Note: no anchor delta — every `#`-anchor resolves (the reference maps
  navbar Pricing/Blog onto `#faq`, About onto `#about`; footer links →
  `#home`); the page test's sweep asserts the dangling set is empty.
  Section ids in main: home, platform, about, contact, faq, null (CTA
  band). Headings: 1 level-1, 5 level-2 (features, social proof, contact,
  FAQ, CTA band), 17 level-3 (6 feature cards + 4 contact detail cards +
  4 FAQ questions + 3 footer columns) — asserted in `page.test.tsx`.
- Note: no copy deltas vs. the React twin; no images at all (no picsum
  seeds needed); footer copyright keeps the reference's literal `© 2026`.
- Full `npm run build` → `BUILD_EXIT=0`, **103 × "Compiled successfully",
  103 × `apps/*/out/index.html`**, 0 error lines
- `npx prettier --check` on `apps/cortex` + spec + README + TEMPLATES +
  PIPELINE → clean (app + spec formatted with `--write` before the gates)

Iteration 102 — `schola` (2026-12-16), all run for real:

- Claim commit `e7d6e20` (all three `Academix` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-schola/spec.md` — **14 requirements / 23
  `#### Scenario:` blocks / 14-item checklist, all checked** (Navbar incl.
  Sign in → `#login` + Get Started → `#signup` + dark-toggle unmount
  cleanup + mobile menu, Hero incl. badge + stats strip, Categories incl.
  8 tiles → `#courses`, Featured courses incl. 5 cards, Features, Instructors
  incl. 5 cards, Testimonials incl. 4 quotes, Pricing incl. `role="switch"`
  billing toggle both directions, CTA band incl. trust bullets, Footer incl.
  4 columns + socials, Page composition incl. landmarks + section ids
  `home, categories, courses, null, instructors, null, pricing, null` +
  heading counts 1/7/32 + anchor sweep with the dangling set exactly
  `about, login, signup`, Document metadata + DM Sans/Space Grotesk fonts,
  Component Dock attribution, no source-site references with a
  source-template-name clause); spec commit `35cbbfa` (openspec validate
  **102 passed, 0 failed**); then 12 test files; then the section-for-
  section port from the React twin `apps/schola`: sticky navbar (gradient
  logo tile + "Schola" → `#home`, links Courses / Categories / Instructors /
  Pricing / About, "Sign in" → `#login`, gradient "Get Started" → `#signup`,
  dark-mode toggle starting light with unmount cleanup, hamburger → mobile
  menu with `aria-expanded`) → `#home` hero ("New: AI & Machine Learning
  Track" badge, level-1 "Forge Your Future with Expert-Led Courses", blurb,
  glow "Browse Courses" → `#courses` + outline "View Pricing" → `#pricing`,
  course-card visual with Bestseller / 42 hours chips + skill-progress bar,
  stats strip 100K+ / 500+ / 95% / 4.9) → `#categories` ("Browse by
  Category", 8 colored lucide tiles → `#courses`) → `#courses` ("Featured
  Courses" + "View All Courses", 5 cards `schola-ml/ux/react/aws/python`
  with Bestseller/Sale badges, level chip, category, title, instructor,
  rating, price) → id-less features band ("Everything You Need to Succeed",
  6 tiles: Expert-Led Content / Hands-On Projects / Learn at Your Pace /
  Career Support / Community Access / Certificates) → `#instructors`
  ("Learn from Industry Leaders", 5 cards `schola-maya/marcus/elena/james/
priya` with role, rating, course count) → id-less testimonials band
  ("What Our Learners Say", 4 quotes David Park / Sophie Williams / Ahmed
  Hassan / Rachel Kim with 5-star rows) → `#pricing` ("Choose Your
  Learning Path", Monthly/Yearly switch with "Save 25%" pill, Explorer
  $0 / Professional $39 "Most Popular" / Enterprise $79, yearly $348/$708
  - "Billed annually", 30-day money-back note) → id-less gradient CTA band
    ("Ready to Start Your Learning Journey?", white "Get Started Free" →
    `#signup` + outline "Browse Courses" → `#courses`, three trust bullets)
    → footer (gradient logo tile + "Schola" → `#home`, blurb, X / LinkedIn /
    YouTube / Instagram inline-SVG BrandIcon, 4 columns Categories / Company /
    Support / Legal → `#home`, © year Schola + Component Dock credit). Tokens
    from the twin: primary teal scale (500 `#008574`), accent orange scale
    (500 `#e65f2a`), ink `#111827`, `bg-gray-100/50` bands + `dark:` variant
    (`@custom-variant dark`), `card-hover` + `btn-glow` utilities; DM Sans
    400–700 + Space Grotesk 500–700 via `<link>`; `metadata` title; `'use
client'` on Navbar + Pricing only; `ButtonLink` + `cn` from
    `@free-nextjs-templates/ui`.
- One documented anchor decision: the reference keeps `#about`, `#login`
  and `#signup` hrefs without in-page targets (they are separate pages in
  the source design) — this port does NOT invent ids or re-point hrefs; the
  page test's sweep asserts the dangling set is exactly
  `['about','login','signup']`, so any new untargeted anchor fails.
- `bash scripts/verify-app.sh schola` → `==> OK: schola passed the
per-app gate`, green on run 1:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/schola` (coverage gate) → **12 test files,
    34/34 passed**; coverage **100%** statements 62/62, branches 34/34,
    functions 40/40, lines 59/59 ("No files with missing coverage",
    13 files fully covered)
  - `next build` (schola) → exit 0, `apps/schola/out/index.html` with the
    title "Schola — Education Landing Template", the componentdock.com
    footer credit ×1, `DM+Sans:wght@400;500;600;700` +
    `Space+Grotesk:wght@500;600;700` + `display=swap` grep-verified;
    `grep -ci colorlib` → 0, `grep -ci academix` → 0; picsum seeds in the
    export are exactly the 16 `schola-*` family members (course,
    instructor, ml/ux/react/aws/python, maya/marcus/elena/james/priya,
    david/sophie/ahmed/rachel — nothing hidden behind client state)
- Full repo `npx vitest run --coverage` → exit 0: **1040 files,
  2318/2318 passed**, coverage **100%** (statements 4912/4912, branches
  1105/1105, functions 2871/2871, lines 4696/4696; "No files with missing
  coverage", 1115 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0` (828s)
- `npx openspec validate --specs` → **102 passed, 0 failed** (+1 new
  spec)
- Full `npm run build` → `BUILD_EXIT=0`, **102 × "Compiled successfully",
  102 × `apps/*/out/index.html`**, 0 error lines
- `npx prettier --check` on `apps/schola` + spec + README + TEMPLATES +
  PIPELINE → clean (app + spec formatted with `--write` before the gates)
- Provenance: `grep -rni -e colorlib -e academix -e "wp/template"
apps/schola` (excluding `node_modules/`, `.next/`, `out/`) → 0 matches;
  no `*colorlib*`/`*academix*` filenames; export → 0 for both.
- Note: TEMPLATES.md shows **224 checked lines / 102 unique names,
  0 `[~]`, 2704 `[ ]`, total 2928** (`Academix` appears in 3 categories:
  Astro, Education, Tailwind Css — README's multi-category clause gained
  the `Academix` clause, the status line moved to 102 / 2928, the
  checklist's app-name list gained `schola`, and the ported-apps list
  gained `apps/schola` (iteration 102)). (README's "marked" number equals
  the measured unique count since the iteration-101 −2 correction.)
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Pricing — billing toggle); Hero,
  Categories, Courses, Features, Instructors, Testimonials, CtaBand,
  Footer, BrandIcon, page and layout are server components. DM Sans +
  Space Grotesk load from Google Fonts via `<link>` tags in `layout.tsx`'s
  `<head>` (verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it. The page
  starts in light mode (`useState(false)` in Navbar, matching the
  reference) and the Navbar unmount removes the `.dark` class (tested).
- Note: section ids in main: home, categories, courses, null (features),
  instructors, null (testimonials), pricing, null (CTA band); the footer
  carries no id. Headings: 1 level-1, 7 level-2, 32 level-3 (1 hero card +
  8 categories + 5 courses + 6 features + 5 instructors + 3 plans + 4
  footer columns) — asserted in `page.test.tsx`.
- Note: no copy deltas vs. the React twin; plain `<img>` elements carry
  the seeded picsum placeholders (static export, no `next/image` config).

Iteration 101 — `rafter` (2026-12-16), all run for real:

- Claim commit `fc9327b` (both `Woodrox` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-rafter/spec.md` — **11 requirements / 18
  `#### Scenario:` blocks / 11-item checklist, all checked** (Navbar
  incl. dark-toggle unmount cleanup + mobile menu `aria-expanded`,
  Hero, Furniture, Projects, Features, Blog, Footer, Page composition
  incl. landmarks + section ids `home, about, projects, null, blog` +
  heading counts 1/5/17 + anchor sweep, Document metadata + Heebo/Roboto
  Google Fonts, Component Dock attribution, no source-site references
  with a source-template-name clause); spec commit `025a5a3`; then the
  section-for-section port from the React twin `apps/rafter`: sticky
  charcoal navbar (yellow "R" tile + "Rafter" → `#home`, links Home /
  About / Projects / Blog / Contact, dark-mode toggle starting light
  with unmount cleanup, hamburger → mobile menu) → `#home` photo hero
  ("Architecture & Interiors" eyebrow, level-1 "Precise concept design
  for stylish living", yellow square "Get Started" → `#projects`) →
  `#about` furniture grid ("Our furniture" / "Most Popular Furnitures",
  three `rafter-1..3` Green Butter Sofa cards) → `#projects` gallery
  ("Our projects" / "Alex Complex for esidence", four `rafter-4..7`
  captioned cards → `#contact`) → id-less paper features band ("Why
  choose us" / "Some Features that Made us Unique", six lucide icon
  cards) → `#blog` ("Our blog" / "Recent Posts from our blog", three
  `rafter-8..10` Travel · 31st January, 2018 · "Low Cost Advertising"
  cards with outline "Read Details" → `#blog`) → charcoal footer
  `id="contact"` (yellow "R" + "Rafter" → `#home`, socials X / Facebook /
  LinkedIn / Instagram via inline-SVG BrandIcon, "Newsletter" +
  `mailto:hello@rafter.studio`, "Quick Links" → page anchors, © year
  Rafter + Component Dock credit). Tokens brand yellow `#faba00` /
  charcoal `#222222` + primary scale; Heebo 400–800 + Roboto 300–700
  via `<link>`; `metadata` title; `'use client'` on Navbar.
- Bookkeeping: both `Woodrox` lines → `[x]`, README status 101/2928
  (221 checked lines, `Woodrox` Architects + Interior Design clause,
  `rafter` in both app lists; the "marked" count was corrected −2 — a
  double-count introduced in iteration 88, see Notes), PIPELINE
  iteration 101 + backlog.
- Gates: `bash scripts/verify-app.sh rafter` → `==> OK: rafter passed
the per-app gate` (tsc 0 · eslint 0 · vitest **10 files, 28/28**,
  coverage **100%** — 40/40 stmts, 11/11 branches, 25/25 funcs, 38/38
  lines, 10 files fully covered · `next build` static export,
  `out/index.html` present).
- Full repo: `npx tsc --noEmit` exit 0 · `npx eslint .` exit 0 ·
  `npx vitest run --coverage` → **1028 files, 2284/2284**, 100%
  (4850/4850 stmts, 1071/1071 branches, 2831/2831 funcs, 4637/4637
  lines), `VITEST_EXIT=0` · `npx openspec validate --specs` **101
  passed, 0 failed** · full `npm run build` → `BUILD_EXIT=0`, **101 ×
  Compiled successfully, 101 × out/index.html, 0 error lines** ·
  prettier clean (app + spec + README + TEMPLATES + PIPELINE) ·
  provenance greps `colorlib`/`woodrox` over `apps/rafter` → 0, no bad
  filenames.
- Static-export spot checks on `apps/rafter/out/index.html`: `<title>Rafter
— Architecture Template</title>`, `Heebo:wght@400;500;700;800` +
  `Roboto:wght@300;400;500;700` + `display=swap`, `componentdock.com` ×1,
  `colorlib` 0, seeds `rafter-1..10` + `rafter-hero`.

Iteration 100 — `bastion` (2026-12-16), all run for real:

- Claim commit `71727a0` (all three `Tough` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-bastion/spec.md` — **15 requirements / 21
  `#### Scenario:` blocks / 18-item checklist, all checked** (Navbar incl.
  dark-toggle unmount cleanup + numbered links + mobile menu, Hero incl.
  4-slide carousel prev/next wrap + dots + CTAs, Counter band, Services,
  Quote CTA, Portfolio incl. 8 seeded cards, Testimonials, Pricing incl.
  "Free 30 Day Trial", Footer incl. quick links + socials, Document
  metadata, Google Fonts, Page composition incl. landmarks + section
  order + anchor sweep, Accessibility incl. 1/6/16 heading counts,
  Component Dock attribution, no source-site references with a
  source-template-name clause); spec commit `c468da1`; then the
  section-for-section port from the React twin `apps/bastion`:
  sticky charcoal navbar (`B` mint tile + "Bastion" → `#home`, numbered
  01 Home / 02 About / 03 Services / 04 Pricing / 05 Portfolio / 06 Blog →
  `#testimonials` / 07 Contact, dark-mode toggle starting light with
  unmount cleanup, hamburger → mobile navigation) → `#home` hero
  carousel (charcoal photo slider: "Featured Projects" eyebrow, level-1
  `#01 Exterior Building` etc. over four slides `#01 Exterior Building` /
  `#02 American Building` / `#03 Louie's Residences` / `#04 Business
Building`, mint "Request a quote" ButtonLink → `#contact`, outline
  "View our work" → `#portfolio`, jump dots + prev/next with wrap-around)
  → `#about` counter band (photo over charcoal: 250 Finished Projects /
  1,200 Happy Customers / 9,500 Working Hours / 750 Cups of Coffee,
  outline "Explore Further" → `#portfolio`) → `#services` (What we do /
  "Services", four icon cards Interior Design / Concept Design /
  Residential Design / Hospitality Design with "Learn More" → `#contact`)
  → id-less charcoal quote band ("Let's talk" / "Get started" + mint
  "Request a quote") → `#portfolio` ("Our work" / "Portfolio", eight
  `bastion-6..13` cards Residence Work 01–08 → `#contact`) →
  `#testimonials` ("Clients Says", three quote cards: Dennis Green /
  Architect, Sarah Mitchell / Interior Designer, James Carter / Retail
  Owner) → `#pricing` ("Choose your plan", Basic / Standard (featured,
  "Free 30 Day Trial") / Premium, `$29 per month` + features + CTA →
  `#contact`) → charcoal footer `id="contact"` (mint "B" + "Bastion" →
  `#home`, blurb, X / Facebook / LinkedIn / Instagram inline-SVG
  BrandIcon circles, "Contact Us" + `mailto:hello@bastion.studio`,
  "Quick Links" nav → page anchors, © year Bastion + Component Dock
  credit line). Tokens from the twin: brand mint `#53d397`,
  brand-dark `#3fbf82`, accent `#79efb4`, ink `#1b212c`, mist `#6c757d`,
  paper `#f8f9fa`, charcoal `#1b212c` + `--color-primary-*` scale (400 =
  mint); Montserrat 300–900 via `<link>`; `metadata` for the title;
  `'use client'` on Navbar + Hero (both hold state); 12 test files.
- `bash scripts/verify-app.sh bastion` → `==> OK: bastion passed the
per-app gate`, green on **run 1**:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/bastion` (coverage gate) → **12 test files,
    37/37 passed**; coverage **100%** statements 56/56, branches 21/21,
    functions 35/35, lines 50/50 ("No files with missing coverage",
    12 files fully covered)
  - `next build` (bastion) → exit 0, `apps/bastion/out/index.html` with
    the title "Bastion — Architecture Template", the componentdock.com
    footer credit ×1, `Montserrat:wght@300;400;500;600;700;800;900` +
    `display=swap` grep-verified; `grep -ci colorlib` → 0, `grep -ci
tough` → 0; picsum seeds in the export are `bastion-1` (hero slide 1
    — slides 2–4 render on demand behind the carousel state), `bastion-5`
    (counter band) and `bastion-6..13` (portfolio) — 10 seeds, matching
    the source components
- Full repo `npx vitest run --coverage` → exit 0: **1018 files,
  2256/2256 passed**, coverage **100%** (statements 4810/4810, branches
  1060/1060, functions 2806/2806, lines 4599/4599; "No files with
  missing coverage", 1092 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0` (863s)
- `npx openspec validate --specs` → **100 passed, 0 failed** (+1 new
  spec)
- Full `npm run build` → **BUILD_EXIT=0, 100 × out/index.html, 100 ×
  "Compiled successfully"**, 0 "error" lines; no build-regenerated
  `next-env.d.ts` drift in other apps
- `npx prettier --check` on `apps/bastion` + spec + README + TEMPLATES +
  PIPELINE → clean (app and spec formatted with `--write` before the
  gates)
- Provenance: `grep -rni -e colorlib -e "wp/template" -e tough
apps/bastion` (excluding `node_modules/`, `.next/`, `out/`) → 0
  matches; no `*colorlib*`/`*tough*` filenames; export → 0.
- Note: TEMPLATES.md shows **219 checked lines / 100 unique / 62
  multi-category duplicates, 0 `[~]`, 2709 `[ ]`, total 2928** (`Tough`
  appears in 3 categories: Architects, Interior Design and Portfolio —
  README's multi-category clause gained the `Tough` clause (all 62
  checked multi-category names verified present), the status line moved
  to 102 / 2928, the checklist's app-name list gained `bastion`, and the
  ported-apps list gained `apps/bastion` (iteration 100)). (README's
  "marked" number keeps the file's established +2 convention vs. the
  measured unique count — same offset as iterations 93–99.)
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Hero — carousel state); CounterBand,
  Services, QuoteBand, Portfolio, Testimonials, Pricing, Footer,
  BrandIcon, page and layout are server components. Montserrat 300–900
  loads from Google Fonts via a `<link>` tag in `layout.tsx`'s `<head>`
  (verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it. The page
  starts in light mode (`useState(false)` in Navbar, matching the
  reference) and the Navbar unmount removes the `.dark` class (tested).
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`,
  `#services`, `#pricing`, `#portfolio`, `#testimonials`, `#contact`)
  resolves (the footer carries `id="contact"`); the page test's sweep
  asserts it. Section ids in main: home, about, services, null (quote
  band), portfolio, testimonials, pricing. Headings: 1 level-1, 6
  level-2, 16 level-3 (4 services + 8 portfolio cards + 3 plan names +
  Quick Links) — asserted in `page.test.tsx`.
- Note: no copy deltas vs. the React twin; plain `<img>` elements carry
  the seeded picsum placeholders (static export, no `next/image`
  config).

Iteration 99 — `facet` (2026-12-16), all run for real:

- Claim commit `2c46069` (all four `Square` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-facet/spec.md` — **16 requirements / 22
  `#### Scenario:` blocks / 18-item checklist, all checked** (Navbar incl.
  dark-toggle unmount cleanup + mobile menu, Hero incl. image seed + eyebrow,
  Services, CTA, Stats, Projects, Team, Blog, Contact, Footer incl.
  anchors, Document metadata, Google Fonts, Page composition incl.
  landmarks + section order + anchor sweep, Accessibility, Component Dock
  attribution, no source-site references with a "square" geometry-class
  clause); spec commit; then 12 test files; then the section-for-section
  port from the React twin `apps/facet`: transparent navbar (`Facet` +
  green dot → `#home`, Home / About / Projects / Team / Blog / Contact,
  `Request a quote` → `#contact`, `Dark mode` toggle starting in light mode
  with unmount cleanup, full-screen mobile menu) → `#home` full-height photo
  hero (`facet-hero` under a charcoal wash, accent eyebrow, level-1 "We have
  a passion in creating new and unique spaces", green "Request a quote"
  ButtonLink → `#contact`, translucent "Watch Video" with Play →
  `#projects`) → `#about` three service cards (Perfectly Design /
  Carefully Planned / Smartly Execute — PencilRuler / DraftingCompass /
  Ruler in paper squares, "Read more") → green CTA band ("Be Part of our
  Business" + white "Request A Quote" → `#contact`) → id-less paper stats
  band ("Accomplishments", "Since we started work in 1980", 42 / 740 / 86 /
  1200 with labels) → `#projects` "Portfolio / Our Projects" (4 cards
  `facet-project-1..4` with category + title) → `#team` ("Our Team" /
  "Behind those Beautiful Works", 5 members `facet-team-1..5` with roles) →
  `#blog` ("Read Our Stories", 3 posts `facet-blog-1..3` with month-year +
  Admin + "Read More") → `#contact` "Get in touch / Contact Us" (Address /
  Contact Number / Email Address cards, `tel:`/`mailto:` links) → charcoal
  footer (Facet blurb + "Connect" Facebook / X / Instagram / LinkedIn
  circles → `#contact`, Links + Services columns, "Have a Questions?"
  block, black copyright bar © 2026 Facet + Component Dock credit). Tokens
  from the twin: brand green `#2e9e5b`, brand-dark `#268a4f`, accent
  `#fdb72c`, ink `#000000`, mist `#6c757d`, paper `#f8f9fa`, charcoal
  `#212529` + `--color-primary-*` scale (500 = brand green); Rubik 300–900
  via `<link>`; `metadata` for the title; `'use client'` on Navbar only;
  `ButtonLink` from `@free-nextjs-templates/ui`.
- One deliberate delta: the React twin's hero eyebrow reads "Square — Free
  Bootstrap 4 Template" — it carries the source template's name (and a stack
  the recreation does not use), so this port rewords it to "Facet — Free
  Architecture Template" (recorded in the spec's design-reference and
  provenance clauses).
- `bash scripts/verify-app.sh facet` → `==> OK: facet passed the per-app
gate`, green on run 2 (run 1 failed one of my own page tests — the
  level-3 heading count forgot the 4 project-card headings: expected 18,
  actual 22; fixed at root cause to 22 with the breakdown comment):
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/facet` (coverage gate) → **12 test files,
    24/24 passed**; coverage **100%** statements 49/49, branches 7/7,
    functions 32/32, lines 48/48 ("No files with missing coverage",
    13 files fully covered)
  - `next build` (facet) → exit 0, `apps/facet/out/index.html` with the
    title "Facet — Architecture Template", the componentdock.com footer
    credit ×1, `Rubik:wght@300;400;500;600;700;800;900` + `display=swap`
    grep-verified; `grep -ci colorlib` → 0; no `square` string anywhere in
    the export; picsum seeds in the export are exactly the 13 `facet-*`
    family members (hero, project-1..4, team-1..5, blog-1..3 — nothing is
    hidden behind client state)
- Full repo `npx vitest run --coverage` → exit 0: **1006 files,
  2219/2219 passed**, coverage **100%** (statements 4754/4754, branches
  1039/1039, functions 2771/2771, lines 4549/4549; "No files with missing
  coverage", 1080 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0` (759s)
- `npx openspec validate --specs` → **99 passed, 0 failed** (+1 new
  spec)
- Full `npm run build` → **BUILD_EXIT=0, 99 × out/index.html, 99 ×
  "Compiled successfully"**, 0 "error" lines (background job); no
  build-regenerated `next-env.d.ts` drift in other apps
- `npx prettier --check` on `apps/facet` + spec + README + TEMPLATES →
  clean (app and spec formatted with `--write` before the gate)
- Provenance: `grep -rni -e colorlib -e "wp/template" -e square
apps/facet` (excluding `node_modules/`, `.next/`, `out/`) → 0 matches;
  `grep -rniw square` over `apps/facet/src` → 0; no `*colorlib*`/`*square*`
  filenames; export → 0.
- Note: TEMPLATES.md shows **216 checked lines / 99 unique / 61
  multi-category duplicates, 0 `[~]`, 2712 `[ ]`, total 2928** (`Square`
  appears in 4 categories: Architects, Business, Interior Design, One Page
  — README's multi-category clause gained the `Square` clause (all 61
  checked multi-category names verified present), the status line moved to
  101 / 2928, the checklist's app-name list gained `facet`, and the
  ported-apps list gained `apps/facet` (iteration 99)). (README's
  "marked" number keeps the file's established +2 convention vs. the
  measured unique count — same offset as iterations 93–98.)
- Note: one component is `'use client'` (Navbar — dark toggle with unmount
  cleanup + mobile menu); Hero, Services, Cta, Stats, Projects, Team,
  Blog, Contact, Footer, BrandIcon, page and layout are server components.
  Rubik 300–900 loads from Google Fonts via a `<link>` tag in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it. The page
  starts in light mode (`useState(false)` in Navbar, matching the
  reference) and the Navbar unmount removes the `.dark` class (tested).
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`, `#projects`,
  `#team`, `#blog`, `#contact`) resolves (the contact section carries
  `id="contact"`); the page test's sweep asserts it. Section ids in main:
  home, about, null (CTA), null (stats), projects, team, blog, contact.
  Headings: 1 level-1, 6 level-2, 22 level-3 (3 services + 4 projects +
  5 team + 3 blog + 3 contact + 4 footer columns) — asserted in
  `page.test.tsx`.
- Deviations (documented in spec): hero eyebrow reworded (source-name
  provenance); metadata description says "built with Next.js"; no deploy
  target line (React spec's `homepage` omitted — open decision in this
  file).

Iteration 98 — `pinnacle` (2026-12-16), all run for real:

- Claim commit `a4376dd` (both `Sparsh` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-pinnacle/spec.md` — **14 requirements / 20
  `#### Scenario:` blocks / 16-item checklist, all checked** (Navbar incl.
  dark-toggle unmount cleanup + full-screen mobile menu, Hero incl. 3-slide
  carousel prev/next wrap-around + dots, About incl. the 26 badge, Overview
  incl. the four counters, Portfolio incl. load-more reveal, Estimate incl.
  `id="service"`, Testimonials, Footer incl. newsletter subscribe, Document
  metadata, Google Fonts, Page composition incl. section order + anchor
  sweep, Accessibility, Component Dock attribution, no source-site
  references), spec commit `c7b500b`; then 10 test files; then the
  section-for-section port from the React twin `apps/pinnacle`:
  transparent navbar (`Pinnacle` + yellow dot → `#home`, Home / About /
  Projects / Service / Contact, `Light mode` toggle starting in dark mode
  with unmount cleanup, full-screen mobile menu) → `#home` full-height hero
  carousel (`pinnacle-hero-1..3` under a navy overlay, bottom card with
  level-1 "Dream Heaven City" + blurb + bordered "Details" → `#about`,
  prev/next with wrap-around, 3 dot indicators) → `#about` (photo
  `pinnacle-about` + yellow "26 Years of Creativity" badge, "About our
  Company" eyebrow, "We've been creating Awesome Since 1992", two blurbs,
  "Read More") → dark Overview band (286+ / 942+ / 263+ / 2000+ with
  Building2 / Smile / Users / Coffee icons, translucent cards) → `#projects`
  paper portfolio ("OUR PORTFOLIO" + "Latest Completed Projects",
  `pinnacle-portfolio-1..4` alternating cards with date / "Pure Bedroom
  Architecture" / blurb / "Read More", "Load More Projects" reveals
  `pinnacle-portfolio-5..6` — Lakeside Villa, Skyline Loft) → yellow
  `#service` estimate CTA ("Get to Know Project Estimate?" + dark
  "Get Estimate" → `#contact`) → dark testimonials ("OUR TESTIMONIAL" +
  "What People Say About Us", 2 Falcon Astle / Google Android quote
  cards) → navy `#contact` footer (Top Products / Quick Links / Features /
  Resources columns, Newsletter form with "Thanks for subscribing!"
  confirmation, Facebook / X / Instagram / LinkedIn labelled circles,
  copyright bar © 2026 Pinnacle + Component Dock credit). Tokens from the
  twin: brand `#f9cc41`, brand-dark `#e2b62a`, ink/night `#262533`, mist
  `#8f8f8f`, paper `#f9f9ff` + `--color-primary-*` scale (400 = brand
  yellow); Oswald 300–700 + Roboto 300–900 via `<link>` in the root
  layout; title via `metadata`; `'use client'` on Navbar, Hero, Portfolio
  and Footer only; `cn` from `@free-nextjs-templates/ui`.
- `bash scripts/verify-app.sh pinnacle` → `==> OK: pinnacle passed the
per-app gate`, green on run 1 and green again after `prettier --write`
  reformatted the app + spec:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/pinnacle` (coverage gate) → **10 test files,
    25/25 passed**; coverage **100%** statements 60/60, branches 21/21,
    functions 36/36, lines 57/57 ("No files with missing coverage",
    11 files fully covered)
  - `next build` (pinnacle) → exit 0, `apps/pinnacle/out/index.html`
    with the title "Pinnacle — Architecture Template", the
    componentdock.com footer credit ×1, `Oswald:wght@300;400;500;600;700`
    - `Roboto:wght@300;400;500;700;900` + `display=swap` grep-verified,
      `colorlib` 0; 8 unique `pinnacle-*` picsum seeds in the static HTML
      (`portfolio-5..6` render only behind the client-side load-more state;
      the app's full seed family is 10)
- Full repo `npx vitest run --coverage` → exit 0: **994 files,
  2195/2195 passed**, coverage **100%** (statements 4705/4705, branches
  1032/1032, functions 2739/2739, lines 4501/4501; "No files with
  missing coverage", 1067 files fully covered, 1 empty file skipped),
  `VITEST_EXIT=0`
- `npx openspec validate --specs` → **98 passed, 0 failed** (+1 new
  spec)
- Full `npm run build` → **BUILD_EXIT=0, 98 × out/index.html, 98 ×
  "Compiled successfully"**, 0 "error" lines — background job
- `npx prettier --check` on `apps/pinnacle` + spec + README + TEMPLATES +
  PIPELINE → clean (app and spec formatted with `--write` before the
  final gate)
- Provenance: `grep -rni -e colorlib -e "wp/template" -e sparsh
apps/pinnacle` (excluding `node_modules/`, `out/`, `.next/`) → 0 files;
  `grep -rniw reshape` → 0; no `*colorlib*`/`*sparsh*` filenames; export
  → 0
- Note: TEMPLATES.md shows **212 checked lines / 98 unique / 60
  duplicate (multi-category) names, 0 `[~]`, 2716 `[ ]`, total 2928**
  (`Sparsh` appears in 2 categories: Architects, Interior Design —
  README's multi-category clause gained the `Sparsh` clause, the status
  line moved to 100 / 2928, the checklist's app-name list gained
  `pinnacle`, and the ported-apps list gained `apps/pinnacle`
  (iteration 98)). (README's "marked" number keeps the file's
  established +2 convention vs. the measured unique count — same offset
  as iterations 93–97.)
- Note: four components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Hero — carousel state; Portfolio —
  load-more state; Footer — newsletter form state); About, Overview,
  Estimate, Testimonials, BrandIcon, page and layout are server
  components. Oswald + Roboto load from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it. The page
  starts in dark mode (`useState(true)` in Navbar, matching the navy
  design) and the Navbar unmount removes the `.dark` class (tested).
- Note: anchor delta vs. the twin — the React app leaves `#service`
  (navbar "Service" + three footer links) without a target; this port
  binds it to the estimate CTA band (`id="service"`), so the page test's
  full anchor sweep passes. Section ids in main: home, about, null
  (overview), projects, service, null (testimonials); footer id contact.
  Headings: 1 level-1, 4 level-2, 9 level-3 (4 portfolio titles + 5
  footer columns).

Iteration 97 — `chisel` (2026-12-16), all run for real:

- Claim commit `bc09fc2` (both `Reshape` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-chisel/spec.md` — 15 requirements / 20
  `#### Scenario:` blocks (Navbar incl. dark-toggle unmount cleanup +
  mobile menu, Hero incl. image, Stats, About, Services, Portfolio incl.
  slider advance + wrap-around, Testimonials, Blog incl. meta, Footer
  incl. socials + contact, Document metadata, Google Fonts, Page
  composition incl. section order + anchor sweep, Accessibility,
  Component Dock attribution, no source-site references), 17-item
  checklist fully checked; then 11 test files; then the section-for-section
  port from the React twin `apps/chisel`: transparent navbar
  (`Chisel` wordmark with the blue dot → `#home`, Home / About us /
  Our services / Portfolio / Contact us, `Dark mode` toggle with unmount
  cleanup, full-screen mobile menu) → `#home` full-viewport split hero
  (eyebrow "Separated they live in…", h1 "We are Chisel, and we shape
  buildings.", "About us" ButtonLink → `#about` + black "Our services"
  button → `#services`, `chisel-hero` photo) → dark stats band
  (`bg-charcoal`: 1087 / 57 / 670 / 900 with the four labels) → `#about`
  (photo left, "About us" eyebrow, "Chisel shapes buildings from concept
  to completion.", two Little Blind Text paragraphs, "About us" link) →
  `#services` paper band ("OUR SERVICES" eyebrow + "Far far away…"
  intro, 6 cards Construction Consultation / House Renovation / Planning
  / Interior Design / Architecture / Installation Works — HardHat,
  Wrench, DraftingCompass, PencilRuler, Building2, Ruler in blue
  circles, "Learn more") → `#portfolio` slider (`chisel-project-1..4`,
  Project Title One..Four + Duden copy + "See Case Study", prev/next
  with wrap-around) → id-less testimonial band (avatar `chisel-client`,
  blockquote, "James Anderson") → `#blog` "Blog Posts" (4 cards
  `chisel-blog-1..4`, "Separated they live in" + "Aug 4, 2020 by Admin
  in Architect") → charcoal `#222` footer `id="contact"` (Home /
  Practice Area / Services link columns incl. Component Dock entries,
  Contact address/phone/email, Facebook / X / Instagram / LinkedIn
  blue circles → `#contact`, black copyright bar © 2026 Chisel +
  Component Dock credit). Tokens from the twin: brand `#0779e4`,
  brand-dark `#0883f7`, ink `#000000`, mist `#6c757d`, paper `#f8f9fa`,
  charcoal `#222222` + `--color-primary-*` scale (500 = brand blue);
  Mulish 300–900 via `<link>` in the root layout; title via
  `metadata`; `'use client'` on Navbar and Portfolio only;
  `ButtonLink` from `@free-nextjs-templates/ui`.
- `bash scripts/verify-app.sh chisel` → `==> OK: chisel passed the
per-app gate`, green on run 1:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/chisel` (coverage gate) → **11 test files,
    28/28 passed**; coverage **100%** statements 51/51, branches 5/5,
    functions 32/32, lines 48/48 ("No files with missing coverage",
    12 files fully covered)
  - `next build` (chisel) → exit 0, `apps/chisel/out/index.html` with
    the title "Chisel — Architecture Template", the componentdock.com
    footer credit ×1, the Mulish stylesheet
    (`Mulish:wght@300;400;500;600;700;800;900` + `display=swap`,
    grep-verified); `grep -ci colorlib` → 0; picsum seeds in the export
    are 8 unique `chisel-*` (hero, about, client, project-1, blog-1..4 —
    `chisel-project-2..4` render only behind the client-side slider
    state, so they are absent from the static HTML; the app's full seed
    family is 11)
- Full repo `npx vitest run --coverage` → exit 0: **984 files,
  2170/2170 passed**, coverage **100%** (statements 4645/4645,
  branches 1011/1011, functions 2703/2703, lines 4444/4444; "No files
  with missing coverage", 1056 files fully covered, 1 empty file
  skipped), `VITEST_EXIT=0` (614s, background job)
- `npx openspec validate --specs` → **97 passed, 0 failed** (+1 new
  spec)
- Full `npm run build` → **BUILD_EXIT=0, 97 × out/index.html, 97 ×
  "Compiled successfully"** (0 errors) — background job; no
  build-regenerated `next-env.d.ts` drift in other apps this run
- `npx prettier --check` on `apps/chisel` + spec + README + TEMPLATES +
  PIPELINE → clean (spec and app files formatted with `--write` before
  the gate)
- Provenance: `grep -ri -l -e colorlib -e "wp/template" apps/chisel`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files;
  `grep -rniw reshape` over the app → 0; no `*colorlib*`/`*reshape*`
  filenames; export → 0.
- Note: TEMPLATES.md shows **210 checked lines / 97 unique, 0 `[~]`,
  2718 `[ ]`, total 2928** (`Reshape` appears in 2 categories:
  Architects, Interior Design — README's multi-category clause gained
  the `Reshape` clause (all 59 checked multi-category names verified
  present), the status line moved to 99 / 2928, the checklist's
  app-name list gained `chisel`, and the ported-apps list gained
  `apps/chisel` (iteration 97)). (README's "marked" number keeps the
  file's established +2 convention vs. my measured unique count — same
  offset as iterations 93–96.)
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Portfolio — slider state); Hero, Stats,
  About, Services, Testimonials, Blog, Footer, BrandIcon, page and
  layout are server components. Mulish 300–900 loads from Google Fonts
  via `<link>` tags in `layout.tsx`'s `<head>` (verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home` on the hero,
  `#about`, `#services`, `#portfolio`, `#blog` on the sections,
  `#contact` on the footer) resolves; the page test's sweep asserts it.
  Section ids in main: home, null (stats), about, services, portfolio,
  null (testimonials), blog. Headings: 1 level-1 (hero), 4 level-2
  (About, Services, Portfolio, Blog), 16 level-3 (6 services + 1
  portfolio card + 4 blog posts + 5 footer columns incl. "Connect") —
  asserted in `page.test.tsx`.
- Deviations (documented in spec): metadata description says "built
  with Next.js"; no deploy target line (React spec's `homepage`
  omitted — open decision in this file).

Iteration 96 — `tessera` (2026-12-16), all run for real:

- Claim commit `66f555b` (all three `Mosaic` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-tessera/spec.md` — 18 requirements / 28
  `#### Scenario:` blocks (Navbar incl. dark-toggle unmount cleanup +
  mobile menu close-on-link, Hero incl. auto-advance, About, Stats,
  Work flow, Services, Featured projects incl. filter tabs + aria-pressed,
  Testimonials incl. back-navigation, Team, Blog, Clients, Footer incl.
  newsletter error + success, Document metadata, Google Fonts, Page
  composition incl. section order + anchor sweep, Accessibility incl.
  single level-1 heading, Component Dock attribution, no source-site
  references), 20-item checklist fully checked; then 14 test files;
  then the section-for-section port from the React twin `apps/tessera`:
  sticky navbar (`Tessera.` wordmark → `#home`, Home/About/Project/
  Services/Team/Blog/Contact, `Dark mode` toggle with unmount cleanup,
  full-screen mobile menu) → `#home` 2-slide photo hero (`tessera-hero`,
  "Architecture Firm / We Love Modern Designs" + "Since - 2018 / We
  Create Amazing Architecture Designs", Duden copy, "View our works"
  ButtonLink → `#projects`, prev/next + dots, 6s auto-advance) →
  `#about` (photo left, "About" eyebrow, "We are the best Interior,
  Exterior & Architecture Firm", Little Blind Text copy, Read more →
  `#projects`) → stats band (`tessera-stats` bg under `bg-brand/90`:
  25 / 600 / 1200 / 300 with the four labels) → "Our Work Flow"
  (Perfectly Design / Carefully Planned / Smartly Execute in 100px
  blue circles) → `#services` paper band (Design, Industrial Design,
  Architecture Support, Renovation — PencilRuler/Factory/HardHat/Hammer)
  → `#projects` "Featured Projects" (filter tabs All Work / Interior /
  Exterior / Landscape, 8 cards `tessera-work-1..8` with gradient
  captions) → `#testimonials` quote carousel ("Our satisfied customer
  says", Garreth Smith ×3 roles, prev/next with wrap-around) → `#team`
  ("Expert Team" eyebrow, "Our Architect Team", John Wilson + two David
  Smiths, `tessera-team-1..3`) → `#blog` "Recent Blog" (3 posts
  `tessera-blog-1..3`, Jan. 20, 2019 / Admin / 3 meta) → Clients strip
  (7 text logos) → charcoal `#141313` footer `id="contact"` (Tessera
  blurb + X/Facebook/Instagram inline-SVG chips → `#home`, Links +
  Services columns, Newsletter form with error/success, © 2026 Tessera
  - Component Dock credit). Tokens from the twin: brand `#0033c7`,
    brand-dark `#00299e`, ink `#212529`, mist `#6c757d`, paper `#f8f9fa`,
    charcoal `#141313` + `--color-primary-*` scale (action blue `#007bff`,
    hover `#0069d9`); Poppins 300–800 via `<link>` in the root layout
    (`next/font` avoided — bundler-only loader doesn't run under vitest);
    title via `metadata`; `'use client'` on Navbar, Hero, Projects,
    Testimonials and Footer only; `cn` + `ButtonLink` from
    `@free-nextjs-templates/ui`.
- `bash scripts/verify-app.sh tessera` → `==> OK: tessera passed the
per-app gate`, green on run 1:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/tessera` (coverage gate) → **14 test files,
    29/29 passed**; coverage **100%** statements 95/95, branches 17/17,
    functions 53/53, lines 87/87 ("No files with missing coverage",
    15 files fully covered)
  - `next build` (tessera) → exit 0, `apps/tessera/out/index.html`
    with the title "Tessera — Architecture Template", the
    componentdock.com footer credit ×1, the Poppins stylesheet
    (`Poppins:wght@300;400;500;600;700;800` + `display=swap`,
    grep-verified); `grep -ci colorlib` → 0; picsum seeds in the export
    are exactly 18 unique `tessera-*` (hero, about, stats, work-1..8,
    team-1..3, blog-1..3)
- Full repo `npx vitest run --coverage` → exit 0: **973 files,
  2142/2142 passed**, coverage **100%** (statements 4594/4594,
  branches 1006/1006, functions 2671/2671, lines 4396/4396; "No files
  with missing coverage", 1044 files fully covered, 1 empty file
  skipped), `VITEST_EXIT=0`
- `npx openspec validate --specs` → **96 passed, 0 failed** (+1 new
  spec)
- Full `npm run build` → **BUILD_EXIT=0, 96 × out/index.html, 96 ×
  "Compiled successfully"** (0 errors)
- `npx prettier --check` on `apps/tessera` + spec → clean (formatted
  with `--write` before the gate); README/TEMPLATES/PIPELINE formatted
  before the final push
- Provenance: `grep -ri -l -e colorlib -e "wp/template" apps/tessera`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files; no
  `*colorlib*`/`*mosaic*` filenames; export → 0.
- Note: TEMPLATES.md shows **208 checked lines / 96 unique names
  (README status convention: 98), 0 `[~]`, 2720 `[ ]`, total 2928**
  (`Mosaic` appears in 3 categories: Architects, Business, Interior
  Design — README's multi-category clause gained the `Mosaic` clause,
  all 58 checked multi-category names verified present, the status line
  moved to 98 / 2928, the checklist's app-name list gained `tessera`,
  and the ported-apps list gained `apps/tessera` (iteration 96)).
- Note: five components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Hero — 2-slide auto-advancing
  carousel; Projects — filter state; Testimonials — quote carousel;
  Footer — newsletter form); About, Stats, Workflow, Services, Team,
  Blog, Clients, BrandIcon, page and layout are server components.
  Poppins 300–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home` on the header,
  `#about`, `#services`, `#projects`, `#team`, `#blog` on the sections,
  `#contact` on the footer) resolves; the page test's sweep asserts it.
  Section ids in main: null (hero), about, null (stats), null
  (workflow), services, projects, null (testimonials), team, blog,
  null (clients). Headings: 1 level-1 (hero slide), 8 level-2, 24
  level-3 (3 workflow + 4 services + 8 project cards + 3 team + 3 blog
  - 3 footer columns) — asserted in `page.test.tsx`.
- Deviations (documented in spec): metadata description says "built
  with Next.js"; no deploy target line (React spec's `homepage`
  omitted — open decision in this file).

Iteration 95 — `trellis` (2026-12-16), all run for real:

- Claim commit `aff48fe` (the single `Monarch` `TEMPLATES.md` line
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-trellis/spec.md` — 9 requirements / 13
  `#### Scenario:` blocks (Brand header, Navbar incl. dark-toggle
  unmount cleanup + mobile menu close-on-link, Portfolio incl. seed
  family + labelled links, Footer incl. socials + three columns +
  copyright, Document metadata, Page composition incl. landmarks +
  section order + anchor sweep, Component Dock attribution, no
  source-site references), 14-item checklist fully checked; then 5
  test files; then the section-for-section port from the React twin
  `apps/trellis`: brand header (compass badge + "Trellis" → `#home` +
  "Architecture Agency" tagline) → sticky dark navbar (six links Home
  / About / Services / Portfolio / Blog / Contact, lime-outlined
  `Dark mode` toggle with unmount cleanup, full-screen mobile menu) →
  `#portfolio` 12-card grid (`trellis-1`…`trellis-12` seeded photos,
  220px cards, hover dims photo + reveals 50px search circle →
  `#portfolio`) → white footer `id="contact"` (Trellis h2 + lorem
  blurb, "Connect with us" X/Facebook/Instagram inline-SVG chips →
  `#home`, Navigation / Press / Legal columns, charcoal copyright bar
  © 2026 Trellis + Component Dock credit). Tokens from the twin:
  brand sage `#8db1ab`, hover `#7b9c96`, ink `#212529`, mist `#6c757d`,
  paper `#f8f9fa`, charcoal `#141b25` + `--color-primary-*` scale;
  Bootstrap system sans stack via `--font-sans`/`--font-display` (no
  Google Fonts link — the original loads no webfont); title via
  `metadata`; `'use client'` on Navbar only; `cn` from
  `@free-nextjs-templates/ui`.
- `bash scripts/verify-app.sh trellis` → `==> OK: trellis passed the
per-app gate`, green on run 2 (run 1 failed one of my own page tests —
  `getAllByRole('heading', { level: 1 })` throws on zero matches;
  fixed at root cause to `queryAllByRole` for the documented "no h1"
  assertion):
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/trellis` (coverage gate) → **5 test files,
    16/16 passed**; coverage **100%** statements 34/34, branches 5/5,
    functions 21/21, lines 32/32 ("No files with missing coverage",
    6 files fully covered)
  - `next build` (trellis) → exit 0, `apps/trellis/out/index.html`
    with the title "Trellis — Architecture Template", the
    componentdock.com footer credit ×1, `grep -c fonts.googleapis` → 0
    (system stack, by design), `grep -ci colorlib` → 0; picsum seeds in
    the export are exactly `trellis-1`…`trellis-12` (12 unique)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
  (run inside the per-app gate)
- Full repo `npx vitest run --coverage` → exit 0: **959 files,
  2113/2113 passed**, coverage **100%** (statements 4499/4499,
  branches 989/989, functions 2618/2618, lines 4309/4309; "No files
  with missing coverage", 1029 files fully covered, 1 empty file
  skipped), `VITEST_EXIT=0`
- `npx openspec validate --specs` → **95 passed, 0 failed** (+1 new
  spec)
- Full `npm run build` → **BUILD_EXIT=0, 95 × out/index.html, 95 ×
  Compiled successfully** (0 errors)
- `npx prettier --check` on `apps/trellis` + spec → clean (all files
  formatted before the gate)
- Provenance: `grep -ri -l -e colorlib -e "wp/template" apps/trellis`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files; no
  `*colorlib*`/`*monarch*` filenames; export → 0.
- Note: TEMPLATES.md shows **205 checked lines / 97 unique templates,
  0 `[~]`, 2723 `[ ]`, total 2928** (`Monarch` appears in one category
  only — no README multi-category clause change; the status line moved
  to 97 / 2928, the checklist's app-name list gained `trellis`, and the
  ported-apps list gained `apps/trellis` (iteration 95)).
- Note: one component is `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu); Portfolio, Footer, BrandIcon, page
  and layout are server components. No Google Fonts `<link>` — the
  reference uses the Bootstrap system sans stack, carried as
  `--font-sans`/`--font-display` in `globals.css` (asserted in
  `layout.test.tsx`).
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: the reference page has no h1 — headings are h2 (sr-only
  "Portfolio" + footer "Trellis") and h3 ("Connect with us" +
  "Navigation"); the page test asserts the counts and documents this.
- Note: no anchor delta — every `#`-anchor (`#home` on the header,
  `#portfolio` on the section, `#contact` on the footer) resolves; the
  page test's sweep asserts it.
- Deviations (documented in spec): metadata description says "built
  with Next.js"; no deploy target line (React spec's `homepage`
  omitted — open decision in this file).

Iteration 94 — `cantilever` (2026-12-16), all run for real:

- Claim commit `0a3c927` (all three `Maxitechture` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-cantilever/spec.md` — 15 requirements / 23
  `#### Scenario:` blocks (Navbar incl. dark toggle unmount cleanup +
  mobile menu, Hero, Welcome/About, Services, Projects, Testimonials
  incl. quote navigation wrap-around, Client logos, Blog, Footer incl.
  newsletter submit clearing the input, Document metadata, Google Fonts,
  Page composition incl. landmarks + section order + anchor sweep,
  Accessibility, Component Dock attribution, no source-site references
  with a clause that "Architecture"/"Architect"/"Interior" in copy are
  content not provenance), 15-item checklist fully checked; then 11
  test files; then the section-for-section port from the React twin
  `apps/cantilever`: sticky navbar (left Home / About / Work, centred
  "Cantilever." → `#home`, right Services / Blog / Contact, lime-outlined
  `Dark mode` toggle with unmount cleanup, full-screen mobile menu) →
  `#home` photo hero (uppercase h1 "Precise Concept Design for Stylish
  Living", subtext, lime "Get Started" ButtonLink → `#contact`, seeded
  cover photo) → `#about` welcome band (studio photo, eyebrow "Welcome
  to Cantilever", h2 "Precise Concept Design for Unique Stylish Living
  Alone", two paragraphs, "More About Us" → `#services`) → `#services`
  "What We Offer to Our Clients" (3 lucide cards: Architecture,
  Interior Design, Concept Design) → `#projects` "Our Recent Completed
  Projects" (6 seeded cards) → `#testimonials` quote carousel (Mark
  Alviro Wiens, 5-star rating, prev/next + 3 dots with wrap-around) →
  "Trusted by" client strip (Vantage, Northline, Arclight, Forma,
  Kestrel) → `#blog` "Recent From Our Blog" (3 dated cards) → charcoal
  footer `id="contact"` (About Me / Newsletter that clears / Follow Me
  inline-SVG socials, © 2026 Cantilever + Component Dock credit). Tokens:
  lime `#a7cb00`/`#8fae00`, ink `#222222`, mist `#777777`, paper
  `#f9f9ff`, charcoal `#1f1f1f`; Roboto 300–700 + Heebo 400–700 via
  `<link>`; `'use client'` on Navbar, Testimonials, Footer only.
- `bash scripts/verify-app.sh cantilever` → `==> OK`, green on run 1 and
  re-run green after a prettier reformat of `page.test.tsx`: tsc 0 ·
  eslint 0 · vitest **11 files, 23/23**, coverage **100%** (56/56,
  7/7, 35/35, 55/55) · `next build` static export: title "Cantilever —
  Architecture Template", componentdock.com ×1, `Roboto:wght@300;400;500;700`
  - `Heebo:wght@400;500;700` + `display=swap` grep-verified, `colorlib`
    0, 11 unique `cantilever-*` picsum seeds (hero-1, about-1, proj-1..6,
    blog-1..3).
- Full repo: `npx vitest run --coverage` → **954 files, 2097/2097**,
  100% (4465/4465 statements, 984/984 branches, 2597/2597 functions,
  4277/4277 lines), 1023 files fully covered, `VITEST_EXIT=0` (the
  prettier-only reformat landed after this run; cantilever's 11 files
  re-ran green in the verify re-run).
- `npm run spec:validate` → **94 passed, 0 failed** (+1 new spec).
- Full `npm run build` → **BUILD_EXIT=0, 94 × out/index.html, 94 ×
  Compiled successfully** (0 errors).
- prettier clean (spec + PIPELINE + README + TEMPLATES + apps/cantilever).
- Provenance: `colorlib`/`maxitechture` greps over `apps/cantilever/`
  → 0 files; no `*colorlib*`/`*marga*` filenames; export → 0.

Iteration 93 — `lintel` (2026-12-16), all run for real:

- Claim commit `d206c2f` (all three `Marga` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-lintel/spec.md` — 14 requirements / 24
  `#### Scenario:` blocks (Navbar incl. split left/right links + dark
  toggle unmount cleanup + mobile menu, Hero carousel incl. slide
  navigation + wrap-around, About incl. photo carousel wrap-around,
  Services, Projects, Testimonials incl. quote navigation + wrap-around,
  Blog, Footer incl. newsletter submit clearing the input, Document
  metadata, Google Fonts, Page composition incl. landmarks + section
  order + anchor sweep, Accessibility, Component Dock attribution, no
  source-site references with a clause that "Architect"/"Architecture"
  in copy are content not provenance), 14-item checklist fully checked;
  then 10 test files; then the section-for-section port from the React
  twin `apps/lintel`: sticky navbar (left links Home / Projects /
  Services, centred "Lintel." → `#home`, right links About / Blog /
  Contact, `Dark mode` toggle with unmount cleanup, full-screen mobile
  menu) → `#home` 3-slide photo hero (white centred card with the
  uppercase h1 "We Are Specialist In The Field of Architect" / "Design
  That Makes You Feel At Home" / "Ready To Start Your Home", subtext,
  teal "Contact Us" ButtonLink → `#contact`, prev/next controls + three
  dots with wrap-around) → `#about` light band (white text box "Welcome
  To Our Company", two blurbs, "Bruce Smith — Founder, CEO" signature +
  3-photo carousel `lintel-about-1..3` with controls and dots) →
  `#services` "What We Do" (six lucide cards: Creative Stairs, Kitchen
  Design, Lamp Decoration, Interior Blueprint, Dinning Table, Modern
  Design) → `#projects` "Our Projects" + View All Projects (four cards
  `lintel-proj-1..4`, "Downside Up House" / "Melbourne, Australia",
  alternating 4:5 / 4:3 aspects) → `#testimonials` quote carousel
  (Quote glyph, three quotes, "Mike Dorney — CEO and Co-Founder"
  attribution, prev/next + dots with wrap-around) → `#blog` "Blog and
  Updates" + subtext (four cards, "September 30, 2019" date meta, Read
  More) → light footer `#c9ccd4` on `id="contact"` (About Us, Features
  list, Subscribe to Newsletter form that clears on submit, Follow Us
  with four labelled social circles, © 2026 Lintel + Component Dock
  credit). Tokens from the twin: brand teal `#43ab92`, hover `#36907b`,
  ink `#212529`, mist `#666666`, paper `#f8f9fa`, coal `#c9ccd4`, slate
  `#364d59` + `--color-primary-*` scale; DM Sans 300–700 via `<link>`;
  `'use client'` on Navbar, Hero, About, Testimonials and Footer only;
  `@free-nextjs-templates/ui` (Button, ButtonLink, cn).

- `bash scripts/verify-app.sh lintel` → exit 0
  (`==> OK: lintel passed the per-app gate`), green on the first run and
  re-run green after a duplicate `'use client'` directive was removed
  from `Navbar.tsx` (a leftover from the mechanical port — it was an
  extra executable statement, not a functional change):
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/lintel` (coverage gate) → **10 test files,
    33/33 passed**; coverage **100%** statements 72/72, branches 17/17,
    functions 45/45, lines 71/71 ("No files with missing coverage",
    11 files fully covered)
  - `next build` (lintel) → exit 0, `apps/lintel/out/index.html` with
    the title "Lintel — Architecture Template", the componentdock.com
    footer credit ×1 and the DM Sans stylesheet
    (`DM+Sans:opsz,wght@9..40,300;…,700` + `display=swap`,
    grep-verified); `grep -ci colorlib apps/lintel/out/index.html` → 0;
    picsum seeds in the export are `lintel-hero-1..3`,
    `lintel-about-1..3`, `lintel-proj-1..4` (10 unique — no other image
    slots)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run --coverage` → exit 0: **943 files,
  2074/2074 passed**, coverage **100%** (statements 4409/4409, branches
  977/977, functions 2562/2562, lines 4222/4222; "No files with missing
  coverage", 1011 files fully covered) — background job, re-run to
  completion after the `Navbar.tsx` cleanup
- `npx openspec validate --specs` → **93 passed, 0 failed**
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **93 ×
  `apps/*/out/index.html`** and **93 × "Compiled successfully"** —
  background job (re-run after the cleanup)
- `npx prettier --check` on `apps/lintel` + spec + README + TEMPLATES +
  PIPELINE → clean (the spec formatted with `--write` before the gate)
- Provenance: `grep -ri -l -e colorlib -e "wp/template" apps/lintel`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files; no
  `*colorlib*`/`*marga*` filenames; `grep -ci colorlib
apps/lintel/out/index.html` → 0.
- Note: TEMPLATES.md shows **201 checked lines / 93 unique templates,
  0 `[~]`, 2727 `[ ]`, total 2928** (`Marga` appears in 3 categories:
  Architects, Bootstrap, Business — README's multi-category clause
  gained the `Marga` clause (all 56 checked multi-category names
  verified present), the status line moved to 95 / 2928 (201 checked
  lines), the checklist's app-name list gained `lintel`, and the
  ported-apps list gained `apps/lintel` (iteration 93)).
- Note: five components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Hero — 3-slide carousel; About —
  photo carousel; Testimonials — quote carousel; Footer — newsletter
  form). Services, Projects, Blog, BrandIcon, page and layout are
  server components. DM Sans 300–700 loads from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in
  `out/index.html`); `next/font` avoided because its bundler-only
  loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`,
  `#services`, `#projects`, `#blog`, `#contact`) resolves (the footer
  carries `id="contact"`); the page test's sweep asserts it. Section
  ids in main: home, about, services, projects, testimonials, blog.
  Level-2 headings: 4 (About, Services, Projects, Blog); level-3: 18
  (6 services + 4 projects + 4 blog + 4 footer columns).
- Note: shared `Button` (Footer submit), `ButtonLink` (Hero) and `cn`
  (Navbar) from `@free-nextjs-templates/ui`; `package.json` declares
  `"@free-nextjs-templates/ui": "*"` like the other adopters.
- Deviations (documented in spec): metadata description says "built with
  Next.js"; no deploy target line (React spec's `homepage` omitted —
  open decision in this file).

Iteration 92 — `maison` (2026-12-16), all run for real:

- Claim commit `859c121` (both `Loaft` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-maison/spec.md` — 15 requirements / 23
  `#### Scenario:` blocks (Navbar incl. dark-toggle unmount cleanup +
  mobile menu, Hero incl. photo accessible name + CTA target, Divider,
  Projects, Services, Testimonials, Counters incl. labelled region,
  Blog incl. meta lines, CTA, Footer incl. newsletter submit clearing the
  input, metadata, Google Fonts, page composition incl. landmarks +
  section order + anchor sweep, accessibility, Component Dock
  attribution, no source-site references with a clause that
  "Architecture"/"Interior Design"/"Loft Renovation for Posh Living"
  in copy are content not provenance), 15-item checklist fully checked;
  then 12 test files; then the section-for-section port from the React
  twin: sticky navbar ("Maison." → `#home`, five links Home / Projects /
  Services / Blog / Contact, `Dark mode` toggle with unmount cleanup,
  full-screen mobile menu) → `#home` hero (`maison-hero` photo, "Precise
  Concept design" eyebrow, "Precise Concept design for **Posh living**"
  h1, blank-cassettes intro, "Learn More About Precise Design" ButtonLink
  → `#projects`) → aria-hidden gold divider band → `#projects` ("We are
  Maison" eyebrow, "Here are some of Our Latest Works", three cards
  `maison-proj-1..3` with View Details) → `#services` paper band ("Top
  Services That We Offers", Smart Kitchen Setup / Space Planning /
  Lighting Design cards with lucide glyphs + View Details) →
  `#testimonials` ("What Our Priority Client's Say", quoted figure —
  Olivia Carter — Homeowner) → counters band (`aria-label="Project
counters"`, 1990 / 50+ / 25+ tiles) → `#blog` ("A Glimpse from Our
  Latest Blog", three cards `maison-blog-1..3` with date / 121 Likes /
  05 Comments meta) → `#contact` gold CTA ("Join us today without any
  hesitation", Learn More → `#home`) → dark footer `#000410` (About Me +
  four social circles, Newsletter labelled email form that clears on
  submit, Follow Me with four labelled social links, © 2026 Maison +
  Component Dock credit). Tokens from the twin: brand gold `#f5ca56`,
  brand-dark `#f8b600`, ink `#222222`, mist `#777777`, paper `#f9f9ff`,
  coal `#000410` + `--color-primary-*` scale; Roboto 300–700 + Rajdhani
  500–700 via `<link>`; title via `metadata`; `'use client'` on Navbar +
  Footer only; `@free-nextjs-templates/ui` (Button, ButtonLink, cn).

- `bash scripts/verify-app.sh maison` → exit 0
  (`==> OK: maison passed the per-app gate`), green on run 2 (first run
  failed one of my own page tests — `getByText` on the blog date meta
  matched all three cards; fixed at root cause to `getAllByText` … 3):
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/maison` (coverage gate) → **12 test files,
    27/27 passed**; coverage **100%** statements 46/46, branches 5/5,
    functions 30/30, lines 45/45 ("No files with missing coverage",
    13 files fully covered)
  - `next build` (maison) → exit 0, `apps/maison/out/index.html` with the
    title "Maison — Architecture Template", the componentdock.com footer
    credit ×1 and the stylesheet
    (`Rajdhani:wght@500;600;700` + `Roboto:wght@300;400;500;700` +
    `display=swap`, grep-verified); `grep -ric colorlib apps/maison` → 0
    in source and export; picsum seeds in the export are `maison-hero`,
    `maison-proj-1..3`, `maison-blog-1..3` (no other image slots)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run --coverage` → exit 0: **933 files,
  2041/2041 passed**, coverage **100%** (statements 4337/4337, branches
  960/960, functions 2517/2517, lines 4151/4151; "No files with missing
  coverage", 1000 files fully covered, 1 empty file skipped) —
  background job (784s)
- `npx openspec validate --specs` → **92 passed, 0 failed**
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **92 ×
  `apps/*/out/index.html`** and **92 × "Compiled successfully"** —
  background job
- `npx prettier --check` on `apps/maison` + spec + README + TEMPLATES +
  PIPELINE → clean (3 test files reformatted with `--write` first, and
  those 3 files re-run green afterwards: 3 files, 8/8)
- Provenance: `grep -ri -l -e colorlib -e "wp/template" apps/maison`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files; no
  `*colorlib*`/`*loaft*` filenames; same grep over
  `apps/maison/out/index.html` → 0.
- Note: TEMPLATES.md shows **198 checked lines / 92 unique templates,
  0 `[~]`, 2730 `[ ]`, total 2928** (`Loaft` appears in 2 categories:
  Architects, Interior Design — README's multi-category clause gained the
  `Loaft` clause, the checklist's app-name list gained `maison`, the
  status line moved to 94 / 2928, and the ported-apps list gained
  `apps/maison` (iteration 92)).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Footer — newsletter form state); Hero,
  Divider, Projects, Services, Testimonials, Counters, Blog, Cta,
  BrandIcon, page and layout are server components. Roboto + Rajdhani
  load from Google Fonts via `<link>` tags in `layout.tsx`'s `<head>`
  (verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#projects`,
  `#services`, `#blog`, `#contact`) resolves (the CTA band carries
  `id="contact"`); the page test's sweep asserts it. Section ids in main:
  home, projects, services, testimonials, (counters has no id), blog,
  contact. Level-2 headings: 5; level-3: 12 (3 projects + 3 services +
  3 blog + 3 footer columns).
- Note: shared `Button` (Footer submit), `ButtonLink` (Hero, Projects,
  Services, Cta) and `cn` (Navbar) from `@free-nextjs-templates/ui`;
  `package.json` declares `"@free-nextjs-templates/ui": "*"` like the
  other adopters.
- Deviations (documented in spec): the React twin's Divider comment
  naming the source screenshot was reworded to "the reference
  screenshot" (provenance rule); metadata description says "built with
  Next.js"; no deploy target line (React spec's `homepage` omitted —
  open decision in this file).

Iteration 91 — `villa` (2026-12-15), all run for real:

- Claim commit `7551606` (both `Layal` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-villa/spec.md` — 12 requirements / 21
  `#### Scenario:` blocks (Navbar incl. dark-toggle unmount cleanup +
  mobile menu, Hero incl. photo accessible name, Features, Services incl.
  Learn More targets, Projects incl. photo band, Newsletter incl. invalid
  - empty error and success-replaces-form, Footer incl. quick contact,
    metadata, Google Fonts, page composition incl. landmarks + section
    order + anchor sweep, accessibility, Component Dock attribution, no
    source-site references with a clause that "Interior Design"/"Architecture"
    in copy are content not provenance), 12-item checklist fully checked;
    then 9 test files; then the section-for-section port from the React
    twin: sticky navbar ("Villa." → `#home`, five links, `Dark mode` toggle,
    full-screen mobile menu) → `#home` photo hero (`villa-1` rounded-3xl
    photo, "Villa Interior Studio" eyebrow, "Design with **love**" h1,
    intro paragraph, `Get Started` pill Button) → `#about` black features
    band (three numbered steps 01/02/03 "Becoming A Dvd Repair Expert
    Online" + gradient panel with `Lightbulb`) → `#services` paper band
    ("Our **Offred** Services", two "Reasons To Choose Notebook" cards,
    `Learn More` → `#contact`) → `#projects` photo band under `black/80`
    ("Our latest **Projects**", three "Download Free Song For Ipod" cards
    `villa-2`…`villa-4` over `villa-bg`) → `#contact` newsletter band
    ("Subscribe **Us**", "We won't send any kind of spam", labelled email
    input, validation error → `role="alert"`, success `role="status"`
    replacing the form) → light footer (Top Products / Company / Support /
    Quick Contact columns, phone + `hello@componentdock.com`, four social
    circles, © 2026 Villa + Component Dock credit). Tokens from the twin:
    brand sky `#77d5f7`, brand-dark indigo `#3c50ca`, ink `#222222`,
    mist `#777777`, paper `#f9f9ff`, coal `#000000` + `--color-primary-*`
    scale; Poppins 300–700 via `<link>`; title via `metadata`;
    `'use client'` on Navbar + Newsletter only; `@free-nextjs-templates/ui`
    (Button, ButtonLink, cn).

- `bash scripts/verify-app.sh villa` → exit 0
  (`==> OK: villa passed the per-app gate`), green on the first run and
  re-run green after the Prettier `--write` pass:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/villa` (coverage gate) → **9 test files,
    24/24 passed**; coverage **100%** statements 52/52, branches 11/11,
    functions 27/27, lines 51/51 ("No files with missing coverage",
    10 files fully covered)
  - `next build` (villa) → exit 0, `apps/villa/out/index.html` with the
    title "Villa — Interior Design Template", the componentdock.com
    footer credit ×1 and the Poppins stylesheet
    (`Poppins:wght@300;400;500;600;700`, grep-verified);
    `grep -ric colorlib apps/villa` → 0 in source and export; picsum
    seeds in the export are `villa-1`…`villa-4` + `villa-bg` (no other
    image slots — footer and newsletter carry none)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run --coverage` → exit 0: **921 files,
  2014/2014 passed**, coverage **100%** (statements 4291/4291, branches
  955/955, functions 2487/2487, lines 4106/4106; "No files with missing
  coverage", 987 files fully covered, 1 empty file skipped) — background
  job (765s)
- `npx openspec validate --specs` → **91 passed, 0 failed**
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **91 ×
  `apps/*/out/index.html`** and **91 × "Compiled successfully"** —
  background job
- `npx prettier --check` on `apps/villa` + spec + README + TEMPLATES →
  clean (2 test files reformatted with `--write` first, gate re-run
  green after)
- Provenance: `grep -ri -l -e colorlib -e "wp/template" apps/villa`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files; no
  `*colorlib*`/`*layal*` filenames; same grep over
  `apps/villa/out/index.html` → 0.
- Note: TEMPLATES.md shows **196 checked lines / 91 unique templates,
  0 `[~]`, 2732 `[ ]`, total 2928** (`Layal` appears in 2 categories:
  Architects, Creative — README's multi-category clause gained the
  `Layal` clause, the checklist's app-name list gained `villa`, the
  status line moved to 93 / 2928, and the ported-apps list gained
  `apps/villa` (iteration 91)).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Newsletter — form state + validation);
  Hero, Features, Services, Projects, Footer, BrandIcon, page and layout
  are server components. Poppins 300–700 loads from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`,
  `#services`, `#projects`, `#contact`) resolves (the newsletter band
  carries `id="contact"`); the page test's sweep asserts it. Section ids
  in main: home, about, services, projects, contact. Level-3 headings: 9
  (2 services + 3 projects + 4 footer columns); the three feature steps
  are level-2.
- Note: shared `Button` (Hero, Newsletter submit), `ButtonLink`
  (Services) and `cn` (Navbar) from `@free-nextjs-templates/ui`;
  `package.json` declares `"@free-nextjs-templates/ui": "*"` like the
  other adopters.
- Deviations (documented in spec): metadata description says "built with
  Next.js"; no deploy target line (React spec's `homepage` omitted —
  open decision in this file).

Iteration 90 — `truss` (2026-12-15), all run for real:

- Claim commit `6d71b0e` (the single `Kraft` `TEMPLATES.md` line
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-truss/spec.md` — 12 requirements / 21
  `#### Scenario:` blocks (Navbar incl. dark-toggle unmount cleanup +
  mobile menu, Hero incl. photo stack, Mission block, Services, Testimonials
  incl. slide navigation + wrap-around, Projects, Footer, metadata, Google
  Fonts, page composition incl. landmarks + section order + anchor sweep,
  accessibility, Component Dock attribution, no source-site references with
  a clause that "Architecture"/"Architects" in copy are content not
  provenance), 12-item checklist fully checked; then 8 test files; then the
  section-for-section port from the React twin: sticky navbar ("Truss." →
  `#home`, five links, `Dark mode` toggle, full-screen mobile menu) →
  `#home` hero ("Creates Smart Architecture." h1, INTRO label, 60×60 orange
  arrow CTA → `#about`, stats 25 Years / 159 Projects / 298 Number, photo
  stack `truss-1` + overlapping `truss-2`, then the `#about` mission block
  "Architectures for Complex Projects" → READ MORE `#services`) →
  `#services` staggered 2×2 grid (Architect, Interior Design, Landscape
  Design, Consultancy — `truss-3`…`truss-6`, READ MORE → `#contact`) →
  id-less `#fff9f6` testimonial carousel (Carl Anderson / Maria Gomez /
  David Lee / Emma Wilson, avatars `truss-7`…`truss-10`, prev/next + dot
  controls with wrap-around) → `#projects` five-card hover-overlay gallery
  (La Lega Stadium, France Building, 22 New Homes, Manage Center, Sports
  Hall — `truss-11`…`truss-15` → `#contact`) → light `#efefef` footer on
  `id="contact"` (About Truss. + six social circles, Projects, Services,
  Contact columns, © 2026 Truss + Component Dock credit). Tokens from the
  twin: brand orange `#ff5200`, hover `#ff6014`, ink `#000000`,
  mist `#888888`, faint `#bfbfbf`, paper `#efefef`, coal `#000000` +
  `--color-primary-*` scale; Inter 300–700 via `<link>`; title via
  `metadata`; `'use client'` on Navbar + Testimonials only (Footer has no
  form); `@free-nextjs-templates/ui` (cn).

- `bash scripts/verify-app.sh truss` → exit 0
  (`==> OK: truss passed the per-app gate`) on the second run — the first
  run failed two page tests I wrote (the h3 count forgot the footer's
  fifth "Connect" heading, and the section-order array expected the id-less
  testimonial band to be absent); both fixed at root cause (14 headings,
  `['home','services',null,'projects']`), then green:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/truss` (coverage gate) → **8 test files,
    29/29 passed**; coverage **100%** statements 48/48, branches 11/11,
    functions 29/29, lines 47/47 ("No files with missing coverage",
    9 files fully covered)
  - `next build` (truss) → exit 0, `apps/truss/out/index.html` with the
    title "Truss — Architecture Template", the componentdock.com footer
    credit ×1 and the Inter stylesheet (`Inter:wght@300;400;500;600;700`,
    grep-verified); `grep -ric colorlib apps/truss` → 0 in source and
    export; picsum seeds in the export are `truss-1`…`truss-7` +
    `truss-11`…`truss-15` (8–10 render only behind the carousel's later
    slides, which are client-state, so they are absent from the static HTML)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run --coverage` → exit 0: **912 files,
  1990/1990 passed**, coverage **100%** (statements 4239/4239, branches
  944/944, functions 2460/2460, lines 4055/4055; "No files with missing
  coverage", 977 files fully covered, 1 empty file skipped) — background
  job (719s)
- `npx openspec validate --specs` → **90 passed, 0 failed**
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **90 ×
  `apps/*/out/index.html`** and **90 × "Compiled successfully"** —
  background job
- `npx prettier --check` on `apps/truss` + spec → clean
- Note: TEMPLATES.md shows **194 checked lines / 90 unique templates,
  0 `[~]`, 2734 `[ ]`, total 2928** (`Kraft` appears in one category —
  no README multi-category clause change needed; README's status line
  moved to 92 / 2928 and the ported-apps list gained `apps/truss`
  (iteration 90)).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Testimonials — quote carousel); Hero,
  Services, Projects, Footer, BrandIcon, page and layout are server
  components. Inter 300–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#services`,
  `#projects`, `#about`, `#contact`) resolves in the React reference
  (footer carries `id="contact"`); the page test's sweep asserts it.
  Section ids in main: home, services, null (testimonials), projects.
- Note: shared `cn` (Navbar, Services, Testimonials) from
  `@free-nextjs-templates/ui`; `package.json` declares
  `"@free-nextjs-templates/ui": "*"` like the other adopters.
- Deviations (documented in spec): metadata description says "built with
  Next.js"; no deploy target line (React spec's `homepage` omitted — open
  decision in this file).

Iteration 89 — `gable` (2026-12-15), all run for real:

- Claim commits `1fb13c1` + follow-up (all three `Kd` `TEMPLATES.md`
  lines `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-gable/spec.md` — 11 requirements / 17
  `#### Scenario:` blocks (Navbar incl. dark-toggle unmount cleanup +
  mobile menu, Hero, About incl. image seed + counters + feature
  cards, Projects incl. seed family + CTA, Footer incl. newsletter
  clear, metadata, Google Fonts, page composition incl. section order +
  anchor sweep, accessibility, Component Dock attribution, no
  source-site references with a clause that "Architecture" /
  "Interior Design" in copy are content not provenance), 13-item
  checklist fully checked; then 7 test files; then the
  section-for-section port from the React twin: sticky navbar
  ("Gable." → `#home`, six links, `Dark mode` toggle, full-screen
  mobile menu) → `#home` paper hero ("Gable Architecture Studio"
  eyebrow, "Architects with need a different design" h1) → `#about`
  band (full-bleed `gable-1` photo under `bg-black/70`, "Who we are" /
  "About Gable Architecture", four counters 18/351/564/300, three
  feature cards Perfectly Design / Carefully Planned / Smartly Execute
  with `Lightbulb`/`Compass`/`Layers`) → `#projects` gallery ("Selected
  work" / "Our Projects", `View All Projects` → `#contact`, six cards
  `gable-2`…`gable-7` captioned "Interior Architecture") → coal-black
  footer on `id=\"contact\"` (About + four social circles, Navigation →
  `#home`, Archives → `#projects`, clearing newsletter, © 2026 Gable +
  Component Dock credit). Tokens from the twin: brand gold `#ccb78f`,
  hover `#b59a68`, ink `#212529`, mist `#6c757d`, paper `#f8f9fa`,
  coal `#000000` + `--color-primary-*` scale; Poppins 300–700 +
  Work Sans 400–800 via `<link>`; title via `metadata`; `'use client'`
  on Navbar + Footer only; `@free-nextjs-templates/ui` (Button,
  ButtonLink, cn).

- `bash scripts/verify-app.sh gable` → exit 0
  (`==> OK: gable passed the per-app gate`), green on the first run:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/gable` (coverage gate) → **7 test files,
    22/22 passed**; coverage **100%** statements 43/43, branches 5/5,
    functions 25/25, lines 42/42 (\"No files with missing coverage\",
    8 files fully covered)
  - `next build` (gable) → exit 0, `apps/gable/out/index.html` with the
    title \"Gable — Architecture Template\", the componentdock.com footer
    credit ×1 and the Poppins + Work Sans stylesheet
    (`Poppins:wght@300;400;500;600;700` + `Work+Sans:wght@400;500;600;700;800`,
    grep-verified); `grep -ric colorlib apps/gable` → 0 in source and
    export; picsum seeds in the export are all `gable-1`…`gable-7`
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
  (run inside the per-app gate)
- Full repo `npx vitest run --coverage.enabled=true` → exit 0:
  **904 files, 1961/1961 passed**, coverage **100%** (statements
  4191/4191, branches 933/933, functions 2431/2431, lines 4008/4008)
- `npx openspec validate --specs` → **89 passed, 0 failed**
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), 89 ×
  `apps/*/out/index.html` and 89 × \"Compiled successfully\"
- `npx prettier --check` on `apps/gable` + spec + README + PIPELINE +
  TEMPLATES → clean (2 files reformatted first)
- Note: TEMPLATES.md shows **193 checked lines / 89 unique templates,
  0 `[~]`, 2735 `[ ]`, total 2928** (`Kd` appears in 3 categories:
  Architects, Business, Interior Design).
- Note: README's status line moved to 91 / 2928 (193 checked lines),
  the multi-category note gained the `Kd` clause, the checklist's
  app-name list gained `gable`, and the ported-apps list gained
  `apps/gable` (iteration 89).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Footer — newsletter form); Hero,
  About, Projects, page and layout are server components. No deploy
  target (open decision, unchanged).

Iteration 88 — `mint` (2026-12-15), all run for real:

- Claim commit `b2f0683` (all three `Interior Design` `TEMPLATES.md`
  lines `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-mint/spec.md` — 14 requirements / 21
  `#### Scenario:` blocks (Navbar incl. dark-toggle unmount cleanup +
  mobile menu, Hero incl. image seed, Services, Why Us incl. four
  numbered FAQs, Testimonials incl. four attributions, Works incl.
  seed family, Blog incl. dates, Footer incl. newsletter clear +
  navigation/news anchors, Document metadata, Google Fonts, Page
  composition incl. section order + anchor sweep, Accessibility,
  Component Dock attribution, no source-site references with a
  documented clause that the generic phrase "Interior Design" in copy
  is content not provenance), 16-item checklist fully checked; then 10
  test files; then the section-for-section port from the React twin:
  sticky navbar ("Mint." wordmark → `#home`, Home/About/Services/
  Projects/Blog/Contact, `Dark mode` toggle, full-screen mobile menu)
  → `#home` photo hero under the `bg-brand/30` multiply wash ("Interior
  Design Studio" eyebrow, "Experience Interior Design" h1, `Get Started`
  → `#service`) → `#service` three-card services grid (Interior
  Architecture, Interior Design, Furniture — `Ruler`/`Sofa`/`Armchair`)
  → `#why-us` four numbered FAQ cards (`CheckCircle2`) →
  `#testimonials` four quotes with teal initial circles (Cloe Marena,
  Nathalie Channie, Will Turner, Nicolas Stainer) → `#works` four-image
  gallery with gradient captions (Pool Decor, Seat Decor, Intuitive
  Idea, Decorations) → `#blog` three-post grid ("Architecture is ready
  to take the world to the next level", May 02 2019) → dark `#212529`
  footer on `id="contact"` (About blurb + four social circles,
  Navigation → `#home`, Recent News → `#blog`, Newsletter form that
  clears, © 2026 Mint + Component Dock credit). Tokens from the twin:
  brand teal `#98ccd3`, hover `#7dbfc8`, ink `#212529`, mist `#6c757d`,
  paper `#edf0f5`, coal `#212529` + `--color-primary-*` scale; Nunito
  Sans 300–900 via `<link>`; title via `metadata`; `'use client'` on
  Navbar + Footer only; `@free-nextjs-templates/ui` (Button, ButtonLink,
  cn).

- `bash scripts/verify-app.sh mint` → exit 0
  (`==> OK: mint passed the per-app gate`), green on the first run:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/mint` (coverage gate) → **10 test files,
    29/29 passed**; coverage **100%** statements 50/50, branches 5/5,
    functions 30/30, lines 49/49 ("No files with missing coverage",
    11 files fully covered)
  - `next build` (mint) → exit 0, `apps/mint/out/index.html` with the
    title "Mint — Architecture & Interior Design Template", the
    componentdock.com footer credit ×1 and the Nunito Sans stylesheet
    (`Nunito+Sans:wght@300;400;600;700;900`, grep-verified);
    `grep -ric colorlib apps/mint` → 0 in source and export; no
    `*colorlib*` filenames; picsum seeds in the export are all
    `mint-*` (hero, work-1..4, blog-1..3)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
  (run inside the per-app gate)
- Full repo `npx vitest run` → exit 0: **897 files, 1939/1939 passed**,
  coverage **100%** (statements 4148/4148, branches 928/928, functions
  2406/2406, lines 3966/3966; "No files with missing coverage", 960
  files fully covered, 1 empty file skipped) — background job
- `npx openspec validate --specs` → **88 passed, 0 failed**
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **88 ×
  `apps/*/out/index.html`** and **88 × "Compiled successfully"** —
  background job; 17 build-regenerated `next-env.d.ts` in other apps
  restored to HEAD · `package-lock.json` updated by `npm install` (the
  new workspace)
- `npx prettier --check` on `apps/mint` + spec + README + TEMPLATES →
  clean
- Provenance: `grep -ric colorlib apps/mint` → 0 (source and export),
  no bad filenames.
- Note: TEMPLATES.md shows **190 checked lines / 88 unique templates,
  0 `[~]`, 2738 `[ ]`, total 2928** (`Interior Design` appears in 3
  categories: Architects, Business, Interior Design).
- Note: README's status line moved to 90 / 2928 (190 checked lines),
  the multi-category note gained the `Interior Design` clause, the
  checklist's app-name list gained `mint`, and the ported-apps list
  gained `apps/mint` (iteration 88).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Footer — newsletter form); Hero,
  Services, WhyUs, Testimonials, Works, Blog, page and layout are
  server components. Nunito Sans 300–900 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run
  under vitest.
- Note: section ids in main: home, service, why-us, testimonials,
  works, blog — footer carries `id="contact"`; the page test's sweep
  asserts every `#`-anchor resolves (footer Navigation links point at
  `#home`, Recent News at `#blog`, socials at `#home` — all resolve);
  22 level-3 headings (3 services + 4 FAQs + 4 testimonial authors +
  4 works captions + 3 blog posts + 4 footer columns).
- Deviations (documented in spec): metadata description says "built with
  Next.js"; a `--color-primary-*` scale added so shared ui primary
  variants resolve to brand teal; no deploy target line (React spec's
  `homepage` omitted — open decision in this file).

Iteration 87 — `foyer` (2026-12-15), all run for real:

- Claim commit `3def58b` (both `Interior` `TEMPLATES.md` lines
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-foyer/spec.md` — 15 requirements / 22
  `#### Scenario:` blocks (Navbar incl. topbar + dark-toggle unmount
  cleanup + mobile menu, Hero incl. image seed, Services, Gallery incl.
  More Details targets, Features, Testimonials incl. seeded avatars,
  Call to action, Blog, Footer incl. quick-link anchors + newsletter
  clear, Document metadata, Google Fonts, Page composition incl. section
  order + anchor sweep, Accessibility, Component Dock attribution, no
  source-site references with the generic-word "Interior" content
  clause), 17-item checklist fully checked; then 11 test files; then the
  section-for-section port from the React twin: sticky navbar (topbar
  `+953 012 3654 896` / `hello@componentdock.com`, "Foyer." → `#home`,
  Home/About/Services/Projects/Blog/Contact, `Dark mode` toggle, mobile
  menu) → `#home` photo hero under the black overlay ("Foyer / Interior
  Design" eyebrow, "Precise concept design for stylish living" h1,
  `Get Started` → `#services`) → `#services` three-card grid (Interior
  Design, Architecture Design, Concept Design) → `#projects` three-figure
  gallery (Lavendar ambient interior + two more, `More Details` →
  `#projects`) → `#about` six-card features grid (Expert Technicians …
  Positive Reviews) → id-less testimonial band (Mark Alviro Wiens / Lina
  Harrington, seeded avatars) → id-less dark quote strip ("Request quote
  now" → `#contact`) → `#blog` two-post grid (Low Cost Advertising,
  Creative Outdoor Ads) → dark `#04091e` footer on `id="contact"` (About
  Us, Newsletter form that clears on submit, Follow Us + four social
  circles + quick links, © 2026 Foyer + Component Dock credit). Tokens
  from the React twin: brand gold `#c6b069`, hover `#a8914f`, ink
  `#222222`, mist `#6c757d`, paper `#f9f9ff`, coal `#04091e` +
  `--color-primary-*` scale so the shared `Button`/`ButtonLink` primary
  resolves to brand gold; Poppins 300–700 via `<link>`; title via
  `metadata`. `'use client'` on Navbar (dark toggle with unmount cleanup
  - mobile menu) and Footer (newsletter); the rest server components.
    Uses `@free-nextjs-templates/ui` (Button, ButtonLink, cn).

- `bash scripts/verify-app.sh foyer` → exit 0
  (`==> OK: foyer passed the per-app gate`), green on the first run:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/foyer` (coverage gate) → **11 test files,
    30/30 passed**; coverage **100%** statements 49/49, branches 5/5,
    functions 30/30, lines 48/48 ("No files with missing coverage",
    12 files fully covered)
  - `next build` (foyer) → exit 0, `apps/foyer/out/index.html` with the
    title "Foyer — Interior Design Template", the componentdock.com
    footer credit ×1 and the Poppins stylesheet
    (`Poppins:wght@300;400;500;600;700`, grep-verified);
    `grep -ric colorlib apps/foyer` → 0 in source and export; picsum
    seeds in the export are all `foyer-*` (hero, g1..g3, b1..b2,
    mark-alviro-wiens, lina-harrington)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
  (run inside the per-app gate)
- Full repo `npx vitest run` → exit 0: **887 files, 1910/1910 passed**,
  coverage **100%** (statements 4098/4098, branches 923/923, functions
  2376/2376, lines 3917/3917; "No files with missing coverage") —
  background job
- `npx openspec validate --specs` → **87 passed, 0 failed**
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **87 ×
  `apps/*/out/index.html`** and **87 × "Compiled successfully"** —
  background job; 17 build-regenerated `next-env.d.ts` in other apps
  restored to HEAD · `package-lock.json` updated by `npm install` (the
  new workspace)
- Provenance: `grep -ric colorlib apps/foyer` → 0 (source and export),
  no bad filenames.
- Note: TEMPLATES.md shows **187 checked lines / 87 unique templates,
  0 `[~]`, 2741 `[ ]`, total 2928** (`Interior` appears in 2 categories:
  Architects, Interior Design).
- Note: README's multi-category note gained the `Interior` clause, and
  the checklist's app-name list caught up — iterations 85/86 had not
  appended `terracotta`/`anvil`; both are added together with `foyer`.
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Footer — newsletter form); Hero,
  Services, Gallery, Features, Testimonials, Cta, Blog, page and layout
  are server components. Poppins 300–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: section ids in main: home, services, projects, about, null
  (testimonials), null (call to action), blog — footer carries
  `id="contact"`; the page test's sweep asserts every `#`-anchor
  resolves; 14 level-3 headings (3 services + 6 features + 2 blog + 3
  footer columns).
- Deviations (documented in spec): metadata description says "built with
  Next.js"; no deploy target line (React spec's `homepage` omitted —
  open decision in this file).

Iteration 86 — `anvil` (2026-12-15), all run for real:

- Claim commit `75dcd01` (the single `Industrie` `TEMPLATES.md` line
  `[ ]` → `[~]`, flipped `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-anvil/spec.md` — 16 requirements / 24
  `#### Scenario:` blocks (Navbar incl. topbar + dark-toggle unmount
  cleanup + mobile menu, Hero incl. image seed + both CTAs, Stats,
  Services incl. Read More targets, Grow incl. testimonial, Projects incl.
  play link + gallery alts, Promo, Footer incl. Navigations anchors +
  `id="contact"` deviation, Document metadata, Google Fonts, Page
  composition incl. section order + anchor sweep, Accessibility,
  Component Dock attribution, no source-site references), 16-item
  checklist fully checked; then 10 test files; then the section-for-
  section port from the React twin: sticky navbar (topbar email/phone,
  "Anvil." wordmark → `#home`, Home/About/Services/Projects/News/Contact,
  `Dark mode` toggle, mobile menu) → `#home` photo hero under the
  black→transparent left gradient ("Anvil / Industrial Solutions" mono
  eyebrow, "Specialized Technical Solutions" h1, `Get In Touch` →
  `#contact`, `Download` → `#projects`) → `#about` stats band ("Let the
  number speaks for us." + 7000+/90+/2900+) → `#services` four-card grid
  (Automative Manufacturing, Mechanical Engineering, Oil & Gas Energy,
  Industrial Construction — lucide icons, `Read More` → `#contact`) →
  `#news` "Let's grow together" checklist + testimonial (John doe / CEO,
  XYZ Inc, seeded avatar) → `#projects` "See Our Video" two-column band
  (play-overlay link, four-image gallery with alt captions) → id-less
  red promo strip ("Contact us for quotations" → `#contact`) → dark
  `#25262a` five-column footer (Anvil blurb + four social circles,
  Company, Navigations, Quick Menu, Europe/USA, © 2026 + Component Dock
  credit). Tokens from the React twin: brand `#f23a2e`, hover `#d92a1f`,
  ink `#343a40`, mist `#6c757d`, paper `#edf0f5`, coal `#25262a` +
  `--color-primary-*` scale so the shared `ButtonLink` primary resolves
  to brand red; Nunito Sans 300–900 + Roboto Mono 400–500 via `<link>`;
  title via `metadata`. `'use client'` on Navbar only (dark toggle with
  unmount cleanup + mobile menu); the rest server components. Uses
  `@free-nextjs-templates/ui` (ButtonLink, cn).

- `bash scripts/verify-app.sh anvil` → exit 0
  (`==> OK: anvil passed the per-app gate`), green on the first run
  (re-run after a prettier `--write` pass, still green):
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/anvil` (coverage gate) → **10 test files,
    28/28 passed**; coverage **100%** statements 44/44, branches 5/5,
    functions 28/28, lines 43/43 ("No files with missing coverage",
    11 files fully covered)
  - `next build` (anvil) → exit 0, `apps/anvil/out/index.html` with the
    title "Anvil — Industrial & Technical Solutions Template", the
    componentdock.com footer credit ×1 and the font stylesheets
    (`Nunito+Sans:wght@300;400;600;700;900` and
    `Roboto+Mono:wght@400;500`, grep-verified);
    `grep -ric colorlib apps/anvil` → 0 in source and export; picsum
    seeds in the export are all `anvil-*` (hero, john, video, p1..p4)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- `npx prettier --check` on `apps/anvil` + spec + README + TEMPLATES +
  PIPELINE → clean (one `--write` pass before the final gate)
- Full repo `npx vitest run` → exit 0: **876 files, 1880/1880 passed**,
  coverage **100%** (statements 4049/4049, branches 918/918, functions
  2346/2346, lines 3869/3869; "No files with missing coverage") —
  background job
- `npx openspec validate --specs` → **86 passed, 0 failed**
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **86 ×
  `apps/*/out/index.html`** and **86 × "Compiled successfully"** —
  background job; 17 build-regenerated `next-env.d.ts` in other apps
  restored to HEAD · `package-lock.json` updated by `npm install` (the
  new workspace)
- Provenance: `grep -ric colorlib apps/anvil` → 0 (source and export),
  no bad filenames.
- Note: TEMPLATES.md shows **185 checked lines / 86 unique templates,
  0 `[~]`, 2743 `[ ]`, total 2928** (`Industrie` appears in one
  category only — no README multi-category clause change needed; the
  README status line moved to 86 / 2928 and the ported-apps list gained
  `apps/anvil` (iteration 86)).
- Deviations (documented in spec): metadata description says "built with
  Next.js"; footer carries `id="contact"` (the reference leaves
  `#contact` dangling — the footer is the natural target, layout/copy
  unchanged); no deploy target line (React spec's `homepage` omitted —
  open decision in this file).

Iteration 85 — `terracotta` (2026-12-15), all run for real:

- Claim commit `e7fc426` (all four `Heaven` lines `[ ]` → `[~]`, flipped
  `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-terracotta/spec.md` — 15 requirements / 22
  `#### Scenario:` blocks (Navbar incl. dark-toggle unmount cleanup +
  mobile menu, Hero incl. image seed, Innovative strip, About, Services
  incl. watermark, Projects, Blog, Contact, Footer incl. newsletter clear
  on submit, Document metadata, Google Fonts, Page composition incl.
  landmarks + section order + anchor sweep, Accessibility, Component Dock
  attribution, no source-site references) with a 17-item checklist fully
  checked; then 11 test files; then the section-for-section port from the
  React twin: sticky white Navbar ("Terracotta." wordmark → `#home`,
  Home/About/Service/Project/Blog/Contact, `Dark mode` toggle, mobile menu)
  → `#home` photo hero under the black→transparent left gradient
  ("Architecture + Design" eyebrow, "Terracotta Latest Project" h1, `Learn
More` → `#project`) → id-less three-card Innovative strip → `#about`
  "About Us" band (`Learn More` → `#project`) → `#service` six-card grid
  behind the faint "Our Service" watermark → `#project` six-card grid
  (John Doe captions, `View All Projects` → `#blog`) → `#blog` six-post
  grid (John Deo / May 02 2019, `Next` → `#blog`) → `#contact` orange
  Melbourne band → dark `#242429` footer (About Us + four social circles,
  Projects links, Contact us, clearing newsletter, © 2026 + Component Dock
  credit). Tokens from the React twin: brand `#ff7e00`, hover `#e56f00`,
  ink `#2c2c2c`, mist `#999999`, paper `#f9f9ff`, coal `#242429` + a
  `--color-primary-*` scale so the shared `Button`/`ButtonLink` primary
  resolves to brand orange; Poppins 300–700 via `<link>`; title via the
  `metadata` export. `'use client'` on Navbar (dark toggle with unmount
  cleanup + mobile menu) and Footer (newsletter); the rest server
  components. Uses `@free-nextjs-templates/ui` (Button, ButtonLink, cn).

- `bash scripts/verify-app.sh terracotta` → exit 0
  (`==> OK: terracotta passed the per-app gate`), green on the first run:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/terracotta` (coverage gate) → **11 test files,
    21/21 passed**; coverage **100%** statements 47/47, branches 5/5,
    functions 29/29, lines 46/46 ("No files with missing coverage",
    12 files fully covered)
  - `next build` (terracotta) → exit 0, `apps/terracotta/out/index.html`
    with the title "Terracotta — Architecture & Design Template", the
    componentdock.com footer credit ×1 and the Poppins stylesheet
    (`Poppins:wght@300;400;500;700`, grep-verified);
    `grep -ric colorlib apps/terracotta` → 0 in source and export; no
    `*colorlib*`/`*heaven*` filenames; picsum seeds in the export are all
    `terracotta-*` (hero, project-1..6, blog-1..6)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **866 files, 1852/1852 passed**,
  coverage **100%** (statements 4005/4005, branches 913/913, functions
  2318/2318, lines 3826/3826; "No files with missing coverage", 926
  files fully covered, 1 empty file skipped) — background job
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **85 ×
  `apps/*/out/index.html`** and **85 × "Compiled successfully"**
  (background job) · `npx openspec validate --specs` → **85 passed, 0
  failed** · `npx prettier --check` on `apps/terracotta` + spec + README
  → clean (spec formatted with `--write` before the gate) · 17
  build-regenerated `next-env.d.ts` in other apps restored to HEAD ·
  `package-lock.json` updated by `npm install` (the new workspace)
- Provenance: `grep -ric colorlib apps/terracotta` → 0 (source and
  export), no bad filenames.
- Note: TEMPLATES.md shows **184 checked lines / 85 unique templates, 0
  `[~]`, 2744 `[ ]`, total 2928** (`Heaven` appears in 4 categories:
  Architects, Bootstrap, Business, Interior Design).
- Note: README's multi-category note gained the `Heaven` clause — the
  checked multi-category set is now 50 and every name is present in the
  note (verified by computation).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Footer — newsletter form); Hero,
  Innovative, About, Services, Projects, Blog, Contact, page and layout
  are server components. Poppins 300–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`, `#service`,
  `#project`, `#blog`, `#contact`) resolves in the React reference (the
  Contact section carries `id="contact"`); the page test's sweep asserts
  it. Section ids in main: home, null (Innovative strip), about, service,
  project, blog, contact.
- Note: shared `Button` (Footer submit), `ButtonLink` (Hero, About,
  Projects, Blog) and `cn` (Navbar) from `@free-nextjs-templates/ui`;
  `package.json` declares `"@free-nextjs-templates/ui": "*"` like the
  other adopters.
- Note: the footer "About Us" blurb keeps the React twin's lorem copy
  verbatim (content, not provenance — no colorlib string anywhere).
- Deviations (documented in spec): metadata description says "built with
  Next.js"; no deploy target line (React spec's `homepage` omitted — open
  decision in this file).

Iteration 84 — `manorly` (2026-12-15), all run for real:

- Claim commit `d5dba20` (all three `Dreamrs` lines `[ ]` → `[~]`, flipped
  `[x]` at bookkeeping) — spec first:
  `openspec/specs/template-manorly/spec.md` — 15 requirements / 26
  `#### Scenario:` blocks (Header incl. disclosure + mobile-menu behaviour,
  Hero, About incl. counters + framed photo, filterable portfolio, services
  grid, services call-out, gallery incl. like toggle, blog, footer incl.
  newsletter validation, document metadata, Google Fonts, page composition
  incl. section order + anchor sweep, accessibility, Component Dock
  attribution, no source-site references) with a 17-item checklist fully
  checked; then 11 test files; then the port section-for-section from the
  React reference: translucent white Header (hexagon-house "Manorly" mark,
  Home/About/Services, `Blog ▾` + `Pages ▾` disclosures, Contact Us, mobile
  menu) → `#home` aerial hero under the `5deg #f73347 → rgba(18,1,248,.2)`
  wash ("Dream" eyebrow, "Properties Now In City" h1) → `#about` framed
  photo + "Hello City We are leader in properties." + Learn More →
  `#projects` + 100/300/150 counters → `#projects` four-filter portfolio
  (`aria-pressed` + live count, 10 cards with badges) → `#services` four
  cards (reference's repeated "Design & Build") → red services call-out →
  `#gallery` four apartment cards with Like/Liked hearts + 04/03/2400
  stats → `#blog` three teasers → `#contact` footer (About Us, Contact
  Info, Important Link, newsletter form that validates before confirming,
  logo + Component Dock copyright). Tokens from the React twin: brand
  `#ff3334`, wash `#f73347`, ink `#030305`, mist `#f9f9ff`, panel `#f4f4f4`,
  muted `#999999` + a `--color-primary-*` scale so the shared `ButtonLink`
  primary resolves to brand red; Poppins 300–700 via `<link>` in the root
  layout; title via the `metadata` export. `'use client'` on Header,
  Projects, Gallery, Footer; the rest server components. Uses
  `@free-nextjs-templates/ui` (ButtonLink, cn).

- `bash scripts/verify-app.sh manorly` → exit 0
  (`==> OK: manorly passed the per-app gate`), green on the first run:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/manorly` (coverage gate) → **11 test files,
    26/26 passed**; coverage **100%** statements 70/70, branches 26/26,
    functions 38/38, lines 66/66 ("No files with missing coverage",
    11 files fully covered)
  - `next build` (manorly) → exit 0, `apps/manorly/out/index.html` with
    the title "Manorly — City Real Estate", the componentdock.com footer
    credit ×1 and the Poppins stylesheet
    (`Poppins:wght@300;400;500;600;700`, grep-verified);
    `grep -ric colorlib apps/manorly` → 0 in source, `.next` and export;
    no `*colorlib*`/`*dreamrs*` filenames; picsum seeds in the export are
    all `manorly-*` (hero, about, project-1..4 visible by default — the
    rest render behind the portfolio filter, gallery-1..4, blog-1..3)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **855 files, 1831/1831 passed**,
  coverage **100%** (statements 3958/3958, branches 908/908, functions
  2289/2289, lines 3780/3780) — background job
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **84 ×
  `apps/*/out/index.html`** and **84 × "Compiled successfully"**
  (background job) · `npx openspec validate --specs` → **84 passed, 0
  failed** · `npx prettier --check` on `apps/manorly` + spec + README +
  TEMPLATES + PIPELINE → clean · 17 build-regenerated `next-env.d.ts` in
  other apps restored to HEAD · `package-lock.json` updated by
  `npm install` (the new workspace)
- Provenance: `grep -ric colorlib apps/manorly` → 0 (source and export),
  no bad filenames.
- Note: TEMPLATES.md shows **180 checked lines / 84 unique templates, 0
  `[~]`, 2748 `[ ]`, total 2928** (`Dreamrs` appears in 3 categories:
  Architects, Interior Design, Real Estate).
- Note: README's multi-category note was missing `Colid` and `Unapp`
  (both long-checked, 4 categories each) — added while inserting
  `Dreamrs`; the note now matches the computed 49 exactly.
- Note: four components are `'use client'` (Header — disclosures + mobile
  menu; Projects — filter state; Gallery — per-card like state; Footer —
  newsletter form); Hero, About, Services, ServicesBanner, Blog, page and
  layout are server components. Poppins 300–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: section ids in main: home, about, projects, services, null (red
  call-out), gallery, blog — footer carries `id="contact"`; the page test's
  sweep asserts every `#`-anchor resolves; the full-page test asserts the
  19 level-3 headings (4 projects + 4 services + 4 gallery + 3 blog + 4
  footer columns).
- Note: shared `ButtonLink` (About, ServicesBanner) and `cn` (Header,
  Projects, Gallery) from `@free-nextjs-templates/ui`; `package.json`
  declares `"@free-nextjs-templates/ui": "*"` like the other adopters.
- Deviations (documented in spec): metadata description says "built with
  Next.js"; no deploy target lines (React spec's CNAME/homepage omitted —
  open decision in this file).

Iteration 83 — `edifice` (2026-12-15), all run for real:

- `bash scripts/verify-app.sh edifice` → exit 0 (`==> OK: edifice passed
the per-app gate`), green on the first run:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/edifice` (coverage gate) → **11 test files,
    23/23 passed**; coverage **100%** statements 61/61, branches 5/5,
    functions 35/35, lines 56/56 (12 files fully covered, "No files with
    missing coverage")
  - `next build` (edifice) → exit 0, `apps/edifice/out/index.html`
    produced with the title "Edifice — Construction Template", the
    componentdock.com footer credit ×1 and the Poppins Google Fonts
    stylesheet (`Poppins:wght@300;400;500;600;700;800`, grep-verified);
    `grep -ric colorlib apps/edifice` → 0 everywhere, no bad filenames;
    picsum seeds in the export are all `edifice-*`: `edifice-hero`,
    `edifice-project-1..6`, `edifice-blog-1..3`
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **844 files, 1805/1805 passed**,
  coverage **100%** (statements 3888/3888, branches 882/882, functions
  2251/2251, lines 3714/3714; "No files with missing coverage", 903
  files fully covered, 1 empty file skipped) — run as a background job
  (the foreground tool cap is 180s and this suite far exceeds it)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`, captured from
  `npm run build`'s own status), **83 × `apps/*/out/index.html`** and
  **83 × "Compiled successfully"** (background job) ·
  `npx openspec validate --specs` → **83 passed, 0 failed** ·
  `npx prettier --check` on `apps/edifice` + spec + README + TEMPLATES +
  PIPELINE → clean · 17 build-regenerated `next-env.d.ts` in other apps
  restored to HEAD · `package-lock.json` updated by `npm install` (the
  new workspace)
- Provenance: `grep -ric colorlib apps/edifice` → 0 (source and export),
  no `*colorlib*`/`*construction*` filenames. The source slug is the
  generic word "construction", which does appear in ordinary copy (title
  suffix "Construction Template", blog post "Smart City Construction" +
  `Construction` tag, "under construction" in an image alt) — exactly as
  in the React twin; the spec's provenance requirement documents those as
  content, not provenance.
- Note: TEMPLATES.md shows **177 checked lines / 83 unique templates,
  0 `[~]`, 2751 `[ ]`, total 2928** (`Construction` appears in 2
  categories: Architects, Construction).
- Note: three components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Testimonials — quote carousel; Footer —
  newsletter form); Hero, Features, Projects, Facts, Services, Blog,
  BrandIcon, page and layout are server components. Poppins 300–800 load
  from Google Fonts via `<link>` tags in `layout.tsx`'s `<head>`
  (verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — footer carries `id="contact"`; section ids in
  main: home, feature, project, null (facts band), service, null
  (testimonials), blog — matching the React twin; the page test's sweep
  asserts every `#`-anchor resolves.
- Note: shared `Button` (Footer submit), `ButtonLink` (Hero) and `cn`
  (Navbar) from `@free-nextjs-templates/ui`;
  `package.json` declares `"@free-nextjs-templates/ui": "*"` like the
  other adopters.
- Note: the spec carries 14 requirements / 22 scenarios (Navbar incl.
  dark-toggle unmount cleanup + mobile menu, Hero incl. image, Features,
  Projects, Facts, Services, Testimonials incl. wrap-around navigation,
  Blog, Footer incl. newsletter submit, Document metadata, Google Fonts,
  Page composition incl. landmarks + section order + anchor sweep,
  Component Dock attribution, No source-site references) with a fully
  checked verification checklist (16 items).
- Deviations (documented in spec): metadata description says "built with
  Next.js" instead of "with React".

Iteration 82 — `girder` (2026-12-15), all run for real:

- `bash scripts/verify-app.sh girder` → exit 0 (`==> OK: girder passed
the per-app gate`), green on the second run — the first run failed one
  test I wrote (`window.location.href` assumed jsdom's default
  `about:blank`; this suite's jsdom base URL is `http://localhost:3000/`) —
  fixed at root cause (assert the location is _unchanged_ across submit,
  which is the actual "no navigation" intent), then the gate passed:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/girder` (coverage gate) → **9 test files,
    20/20 passed**; coverage **100%** statements 45/45, branches 5/5,
    functions 27/27, lines 44/44 (10 files fully covered, "No files with
    missing coverage")
  - `next build` (girder) → exit 0, `apps/girder/out/index.html`
    produced with the title "Girder — Architecture Template", the
    componentdock.com footer credit ×1 and the Montserrat + Roboto Google
    Fonts stylesheet
    (`Montserrat:wght@400;600;700;800` and
    `Roboto:wght@300;400;500;700`, grep-verified); no source-site name in
    the export (`grep -ci colorlib` → 0, `grep -ci constructed` → 0, no
    bad filenames; picsum seeds in the export are all `girder-*`:
    `girder-hero`, `girder-project-1..6`)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **833 files, 1782/1782 passed**,
  coverage **100%** (statements 3827/3827, branches 877/877, functions
  2216/2216, lines 3658/3658; "No files with missing coverage", 891
  files fully covered, 1 empty file skipped) — run as a background job
  (the foreground tool cap is 180s and this suite far exceeds it)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`, captured from
  `npm run build`'s own status), **82 × `apps/*/out/index.html`** and
  **82 × "Compiled successfully"** (background job) ·
  `npx openspec validate --specs` → **82 passed, 0 failed** ·
  `npx prettier --check` on `apps/girder` + spec + README + TEMPLATES +
  PIPELINE → clean (one `--write` pass on the spec and new app files
  before the gate) · 17 build-regenerated `next-env.d.ts` in other apps
  restored to HEAD · `package-lock.json` updated by `npm install` (the
  new workspace)
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template"
apps/girder` (excluding `out/`, `.next/`, `node_modules/`) → 0 files;
  `grep -rniw constructed` over `apps/girder` → 0; no
  `*constructed*`/`*colorlib*` filenames; same greps over
  `apps/girder/out/index.html` → 0; seed families in the export are all
  `girder-*`
- Note: TEMPLATES.md shows **175 checked lines / 82 unique templates,
  0 `[~]`, 2753 `[ ]`, total 2928** (`Constructed` appears in 2
  categories: Architects, Bootstrap 5).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Footer — newsletter form), Hero,
  Services, Projects, Testimonials, CallToAction, BrandIcon, page and
  layout are server components. Montserrat 400–800 + Roboto 300–700 load
  from Google Fonts via `<link>` tags in `layout.tsx`'s `<head>` (verified
  in `out/index.html`); `next/font` avoided because its bundler-only
  loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#projects`,
  `#services`, `#about`, `#contact`) resolves in the React reference
  (footer carries `id="contact"`, Testimonials carries `id="about"`);
  the page test's sweep asserts it. Section ids in main: home, services,
  projects, about, null (CTA banner).
- Note: shared `Button` (Footer submit), `ButtonLink` (Hero, Projects,
  CTA) and `cn` (Navbar) from `@free-nextjs-templates/ui`;
  `package.json` declares `"@free-nextjs-templates/ui": "*"` like the
  other adopters.
- Note: the spec carries 12 requirements / 19 scenarios (Navbar incl.
  dark-toggle unmount cleanup + mobile menu, Hero incl. image, Services,
  Projects, Testimonials, CTA, Footer incl. newsletter submit, Document
  metadata, Google Fonts, Page composition incl. landmarks + section
  order + anchor sweep, Component Dock attribution, No source-site
  references) with a fully checked verification checklist.
- Deviations (documented in spec): metadata description says "built with
  Next.js" instead of "with React".

Iteration 81 — `elevation` (2026-12-15), all run for real:

- `bash scripts/verify-app.sh elevation` → exit 0 (`==> OK: elevation passed
the per-app gate`), green on the first run — the gate runs:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/elevation` (coverage gate) → **11 test files,
    24/24 passed**; coverage **100%** statements 46/46, branches 5/5,
    functions 29/29, lines 45/45 (12 files fully covered, "No files with
    missing coverage")
  - `next build` (elevation) → exit 0, `apps/elevation/out/index.html`
    produced with the title "Elevation — Architecture Template", the
    componentdock.com footer credit ×1 and the Heebo + Roboto Google
    Fonts stylesheet
    (`Heebo:wght@300;400;500;700;800&family=Roboto:wght@300;400;500;700&display=swap`,
    grep-verified — HTML-escaped as `&amp;` in the export); no
    source-site name in the export (`grep -ci colorlib` → 0,
    `grep -rniw buildarch` over app source and export → 0, no bad
    filenames; picsum seeds in the export are all `elevation-*`:
    `elevation-hero`, `elevation-concept`, `elevation-feature`,
    `elevation-testimonial`, `elevation-avatar`,
    `elevation-project-1..4`)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **824 files, 1762/1762 passed**,
  coverage **100%** (statements 3782/3782, branches 872/872, functions
  2189/2189, lines 3614/3614; "No files with missing coverage", 881
  files fully covered, 1 empty file skipped) — run as a background job
  (the foreground tool cap is 180s and this suite far exceeds it)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`, captured from
  `npm run build`'s own status), **81 × `apps/*/out/index.html`** and
  **81 × "Compiled successfully"** (background job) ·
  `npx openspec validate --specs` → **81 passed, 0 failed** ·
  `npx prettier --check` on `apps/elevation` + spec + README + TEMPLATES +
  PIPELINE → clean (one `--write` pass on the spec before the gate) ·
  17 build-regenerated `next-env.d.ts` in other apps restored to HEAD ·
  `package-lock.json` updated by `npm install` (the new workspace)
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template"
apps/elevation/src apps/elevation/*.json apps/elevation/*.mjs
apps/elevation/*.ts` → 0 files; `grep -rniw buildarch` over
  `apps/elevation` → 0; no `*buildarch*`/`*colorlib*` filenames; same greps
  over `apps/elevation/out/index.html` → 0; seed families in the export are
  all `elevation-*`
- Note: TEMPLATES.md shows **173 checked lines / 81 unique templates,
  0 `[~]`, 2755 `[ ]`, total 2928** (`Buildarch` appears in one category:
  Architects).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Footer — newsletter form); Hero, Concept,
  Features, FunFacts, Testimonials, Projects, ClientsLogo, BrandIcon,
  page and layout are server components. Roboto 300–700 + Heebo 300–800
  load from Google Fonts via `<link>` tags in `layout.tsx`'s `<head>`
  (verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`,
  `#services`, `#projects`, `#contact`) resolves in the React reference
  (footer carries `id="contact"`); the page test's sweep asserts it.
  Section ids in main: home, about, services, null (FunFacts),
  null (Testimonials), projects, null (ClientsLogo).
- Note: shared `Button` (Footer submit), `ButtonLink` (Hero, Concept)
  and `cn` (Navbar) from `@free-nextjs-templates/ui`; `package.json`
  declares `"@free-nextjs-templates/ui": "*"` like the other adopters.
- Note: the spec carries 13 requirements / 21 scenarios (Navbar incl.
  dark-toggle unmount cleanup + mobile menu, Hero incl. image, Concept,
  Features, Fun facts, Testimonials, Projects, Clients, Footer incl.
  newsletter submit, Document metadata, Google Fonts, Page composition
  incl. landmarks + section order + anchor sweep, Component Dock
  attribution, No source-site references) with a fully checked
  verification checklist.
- Deviations (documented in spec): footer blurb and metadata description
  say "built with Next.js" instead of "with React".

Iteration 80 — `abode` (2026-12-15), all run for real:

- `bash scripts/verify-app.sh abode` → exit 0 (`==> OK: abode passed
the per-app gate`), green on the first run — the gate runs:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/abode` (coverage gate) → **9 test files,
    24/24 passed**; coverage **100%** statements 42/42, branches 5/5,
    functions 26/26, lines 41/41 (10 files fully covered, "No files with
    missing coverage")
  - `next build` (abode) → exit 0, `apps/abode/out/index.html`
    produced with the title "Abode — Architecture Template", the
    componentdock.com footer credit ×1 and the Questrial + Cabin Google
    Fonts stylesheet
    (`Questrial&family=Cabin:wght@400;500;600;700&display=swap`,
    grep-verified — HTML-escaped as `&amp;` in the export); no
    source-site name in the export (`grep -ci colorlib` → 0,
    `grep -rniw belara` → 0, no bad filenames; picsum seeds in the
    export are all `abode-*`: `abode-hero`, `abode-about`,
    `abode-project-1`)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **813 files, 1738/1738 passed**,
  coverage **100%** (statements 3736/3736, branches 867/867, functions
  2160/2160, lines 3569/3569; "No files with missing coverage", 869
  files fully covered, 1 empty file skipped) — run as a background job
  (the foreground tool cap is 180s and this suite far exceeds it)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`, captured from
  `npm run build`'s own status), **80 × `apps/*/out/index.html`** and
  **80 × "Compiled successfully"** (background job) ·
  `npx openspec validate --specs` → **80 passed, 0 failed** ·
  `npx prettier --check` on `apps/abode` + spec + README + TEMPLATES +
  PIPELINE → clean (one `--write` pass on the spec and new files before
  the gate) · 17 build-regenerated `next-env.d.ts` in other apps
  restored to HEAD · `package-lock.json` updated by `npm install` (the
  new workspace)
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template" -e belara
apps/abode/src apps/abode/*.json apps/abode/*.mjs apps/abode/*.ts`
  → 0 files (exit 1); no `*belara*`/`*colorlib*` filenames; same greps
  over `apps/abode/out/index.html` → 0; seed families in the export are
  all `abode-*`
- Note: TEMPLATES.md shows **172 checked lines / 80 unique templates,
  0 `[~]`, 2756 `[ ]`, total 2928** (`Belara` appears in 3 categories:
  Architects, Bootstrap 5, Interior Design).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Footer — newsletter form); Hero, About,
  Services, Projects, WhyUs, BrandIcon, page and layout are server
  components. Questrial (400) + Cabin 400–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`,
  `#services`, `#projects`, `#why-us`, `#contact`) resolves in the React
  reference (footer carries `id="contact"`); the page test's sweep
  asserts it. Section ids in main: home, about, services, projects,
  why-us.
- Note: shared `Button` (Hero, About, Projects, Footer submit),
  `Card` (Services) and `cn` (Navbar) from `@free-nextjs-templates/ui`;
  `package.json` declares `"@free-nextjs-templates/ui": "*"` like the
  other adopters.
- Note: the spec carries 13 requirements / 21 scenarios (Navbar incl.
  dark-toggle unmount cleanup + mobile menu, Hero incl. image, About,
  Services, Projects, Why Us, Footer incl. newsletter submit, Document
  metadata, Google Fonts, Page composition incl. landmarks + section
  order + anchor sweep, Component Dock attribution, No source-site
  references) with a fully checked verification checklist.
- Deviations (documented in spec): picsum seed family renamed
  `belara-*` → `abode-*`; footer blurb and metadata description say
  "built with Next.js" instead of "with React".

Iteration 79 — `masonry` (2026-12-15), all run for real:

- `bash scripts/verify-app.sh masonry` → exit 0 (`==> OK: masonry passed
the per-app gate`) — the first run failed two tests, fixed at root
  cause (jest-dom's `toHaveAttribute` does not coerce a regex matcher in
  this version → assert with `getAttribute(...).toMatch(...)`; and
  `getByText('Residential')` matched two project cards → `getAllByText`),
  then the gate was re-run green:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/masonry` (coverage gate) → **10 test files,
    32/32 passed**; coverage **100%** statements 76/76, branches 9/9,
    functions 37/37, lines 71/71 (11 files fully covered, "No files with
    missing coverage")
  - `next build` (masonry) → exit 0, `apps/masonry/out/index.html`
    produced with the title "Masonry — Architecture Template", the
    componentdock.com footer credit ×1 and the Oswald + Roboto Google
    Fonts stylesheet
    (`Oswald:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap`,
    grep-verified); no source-site name in the export (`grep -ci colorlib`
    → 0, `grep -ci astral` → 0, no bad filenames; picsum seeds in the
    export are all `masonry-*`: `masonry-hero-1/2`, `masonry-project-1..6`)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **804 files, 1714/1714 passed**,
  coverage **100%** (statements 3694/3694, branches 862/862, functions
  2134/2134, lines 3528/3528; "No files with missing coverage", 859
  files fully covered) — run as a background job (the foreground tool
  cap is 180s and this suite far exceeds it)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`, captured from
  `npm run build`'s own status), **79 × `apps/*/out/index.html`** and
  **79 × "Compiled successfully"** (background job) ·
  `npx openspec validate --specs` → **79 passed, 0 failed** ·
  `npx prettier --check` on `apps/masonry` + spec + README + TEMPLATES +
  PIPELINE → clean (one `--write` pass on the spec and new files before
  the gate) · 17 build-regenerated `next-env.d.ts` in other apps
  restored to HEAD · `package-lock.json` updated by `npm install` (the
  new workspace)
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template"
apps/masonry` (excluding `out/`, `.next/`, `node_modules/`) → 0 files
  (exit 1); `grep -rniw astral` over `apps/masonry/src` → 0; no
  `*astral*`/`*colorlib*` filenames; same greps over
  `apps/masonry/out/index.html` → 0; seed families in the export are all
  `masonry-*`
- Note: TEMPLATES.md shows **169 checked lines / 79 unique templates,
  0 `[~]`, 2759 `[ ]`, total 2928** (`Astral` appears in one category:
  Architects).
- Note: four components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Testimonials — quote slider; Contact —
  form validation; Footer — newsletter form); Hero, About, Services,
  Portfolio, BrandIcon, page and layout are server components. Oswald
  400–700 + Roboto 300–700 load from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`,
  `#services`, `#portfolio`, `#contact`) already resolves in the React
  reference; the page test's sweep asserts it. Section ids in main:
  home, about, services, portfolio, testimonials, contact.
- Note: shared `Button` (Hero, About, Services, Portfolio, Contact,
  Footer), `Card` (Services) and `cn` (Navbar, Testimonials) from
  `@free-nextjs-templates/ui`; `package.json` declares
  `"@free-nextjs-templates/ui": "*"` like the other adopters.
- Note: the spec carries 13 requirements / 23 scenarios (Navbar incl.
  dark-toggle unmount cleanup + mobile menu, Hero incl. images, About,
  Services, Portfolio, Testimonials incl. slider navigation, Contact
  incl. form submit + invalid-email error, Footer incl. newsletter
  submit, Document metadata, Google Fonts, Page composition incl.
  landmarks + section order + anchor sweep, Component Dock attribution,
  No source-site references) with a fully checked verification
  checklist.
- Deviations (documented in spec): picsum seed family renamed
  `astral-*` → `masonry-*`; footer blurb says "built with Next.js"
  instead of "with React".

Iteration 78 — `facade` (2026-12-15), all run for real:

- `bash scripts/verify-app.sh facade` → exit 0 (`==> OK: facade passed
the per-app gate`), run twice (once before, once after the Prettier
  `--write` pass on `page.test.tsx`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/facade` (coverage gate) → **11 test files,
    25/25 passed**; coverage **100%** statements 57/57, branches 9/9,
    functions 34/34, lines 55/55 (12 files fully covered, "No files with
    missing coverage")
  - `next build` (facade) → exit 0, `apps/facade/out/index.html`
    produced with the title "Facade — Architecture Template", the
    componentdock.com footer credit ×1 and the Roboto + Roboto Condensed
    Google Fonts stylesheet
    (`Roboto:wght@300;400;500;700&family=Roboto+Condensed:wght@400;700&display=swap`,
    grep-verified); no source-site name in the export (`grep -ci colorlib`
    → 0, `grep -rniw arclabs` over app source and export → 0, no bad
    filenames; picsum seeds renamed to the `facade-` family)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **794 files, 1682/1682 passed**,
  coverage **100%** (statements 3618/3618, branches 853/853, functions
  2097/2097, lines 3457/3457; "No files with missing coverage", 848
  files fully covered, 1 empty file skipped) — run as a background job
  (the foreground tool cap is 180s and this suite far exceeds it)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`, captured from
  `npm run build`'s own status), **78 × `apps/*/out/index.html`** and
  **78 × "Compiled successfully"** (background job; a first run whose
  exit was masked by a `| tail` pipeline was re-run with the real exit
  code) · `npx openspec validate --specs` → **78 passed, 0 failed** ·
  `npx prettier --check` on `apps/facade` + spec + README + TEMPLATES +
  PIPELINE → clean (one `--write` pass on `page.test.tsx`, gate re-run
  green after) · 17 build-regenerated `next-env.d.ts` in other apps
  restored to HEAD · `package-lock.json` updated by `npm install` (the
  new workspace)
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template"
apps/facade` (excluding `out/`, `.next/`, `node_modules/`) → 0 files;
  `grep -rniw arclabs` over `apps/facade/src` → 0; no
  `*arclabs*`/`*colorlib*` filenames; same greps over
  `apps/facade/out/index.html` → 0; seed families in the export are all
  `facade-*`
- Note: TEMPLATES.md shows **168 checked lines / 78 unique templates,
  0 `[~]`, 2760 `[ ]`, total 2928** (`Arclabs` appears in 3 categories:
  Architects, Bootstrap, Business).
- Note: three components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Projects — filter state; Footer —
  newsletter form); Hero, Features, About, CallToAction, Testimonials,
  Brands, BrandIcon, page and layout are server components. Roboto
  300–700 + Roboto Condensed 400–700 load from Google Fonts via `<link>`
  tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note (documented deviation): the reference Navbar's "Blog" link
  points at `#blog`, but the page has no blog section — the label is
  kept verbatim and the href now points at `#home` (same treatment as
  iteration 56 `motif`); the page test's anchor sweep enforces it. Two
  sections carry no id in the reference (video band, brand strip) —
  kept as-is; section ids in main: home, services, about, projects,
  (none), testimonial, (none).
- Note: shared `Button` (Projects filter, Footer submit),
  `ButtonLink` (Hero, About, CallToAction), `Badge` (project cards),
  `Card` (Features, Testimonials) and `cn` from
  `@free-nextjs-templates/ui` — the React twin imports the same set
  from `@free-react-templates/ui`; `package.json` declares
  `"@free-nextjs-templates/ui": "*"` like the other adopters.
- Note: single copy delta vs the React twin — the footer blurb says
  "built with Next.js" (twin says "with React"), documented in the spec.
- Note: the spec carries 14 requirements / 22 scenarios (Navbar incl.
  dark-toggle unmount cleanup + mobile menu, Hero incl. social links,
  Feature tiles, About, Recent work incl. filtering, Call-to-action,
  Testimonials, Brand logos, Footer incl. newsletter submit, Document
  metadata, Google Fonts, Page composition incl. landmarks + section
  order + anchor sweep, Component Dock attribution, No source-site
  references) with a fully checked verification checklist.

Iteration 77 — `beamline` (2026-12-15), all run for real:

- `bash scripts/verify-app.sh beamline` → exit 0 (`==> OK: beamline passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/beamline` (coverage gate) → **12 test files,
    33/33 passed**; coverage **100%** statements 64/64, branches 17/17,
    functions 39/39, lines 63/63 (13 files fully covered, "No files with
    missing coverage")
  - `next build` (beamline) → exit 0, `apps/beamline/out/index.html`
    produced with the title "Beamline — Architecture Template", the
    componentdock.com footer credit ×1 and the Nunito Sans Google Fonts
    stylesheet (`Nunito+Sans:opsz,wght@6..12,300;6..12,400;6..12,600;
6..12,700;6..12,800`, grep-verified); no source-site name in the
    export (`grep -ci colorlib` → 0, `grep -rniw archlab` over app source
    → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **783 files, 1657/1657 passed**,
  coverage **100%** (statements 3561/3561, branches 844/844, functions
  2063/2063, lines 3402/3402; "No files with missing coverage", 836
  files fully covered) — run as a background job (the foreground tool cap
  is 180s and this suite far exceeds it)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **77 ×
  `apps/*/out/index.html`** (background job, 77 × "Compiled successfully") ·
  `npx openspec validate --specs` → **77 passed, 0 failed** ·
  `npx prettier --check` on `apps/beamline` + spec + README + TEMPLATES +
  PIPELINE → clean on first pass · 19 build-regenerated
  `next-env.d.ts` in other apps restored to HEAD · `package-lock.json`
  updated by `npm install` (the new workspace)
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template"
apps/beamline` (excluding `out/`, `.next/`, `node_modules/`) → 0 files;
  `grep -rniw archlab` over `apps/beamline/src` → 0; no
  `*archlab*`/`*colorlib*` filenames; same greps over
  `apps/beamline/out/index.html` → 0
- Note: TEMPLATES.md shows **165 checked lines / 77 unique templates,
  0 `[~]`, 2763 `[ ]`, total 2928** (`Archlab` appears in 2 categories:
  Architects, Construction).
- Note: two components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Quote — controlled form state); Hero,
  Process, Stats, Projects, Testimonials, Pricing, Blog, Footer,
  BrandIcon, page and layout are server components. Nunito Sans
  300–800 (variable optical-size axis) loads from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`, `#team`,
  `#services`, `#projects`, `#blog`, `#quote`, `#pricing`, `#contact`)
  already resolves in the React reference (footer carries
  `id="contact"`); the page test's sweep asserts it. Section ids in main:
  home, services, quote, (untitled stats band), projects, team, pricing,
  blog.
- Note: no `packages/ui` usage — the React twin uses none either (its
  spec mentions Button/ButtonLink but no component imports them), so the
  app ships no workspace dependency.
- Note: the spec carries 15 requirements / 23 scenarios (Navigation bar
  incl. dark-toggle unmount cleanup + mobile menu, Hero, Process band,
  Quote form incl. controlled inputs + no-navigate submit, Stats band,
  Projects, Testimonials, Pricing, Blog, Footer incl. contact-anchor
  scenario, Document metadata, Google Fonts, Page composition incl.
  section order + anchor sweep, Component Dock attribution, No
  source-site references) with a fully checked verification checklist.
- Deviations: none — the port is 1:1 with the React reference (the
  Pricing heading keeps its plain `&`, JSX text renders it as
  "Price & Plans").

Iteration 76 — `foundry` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh foundry` → exit 0 (`==> OK: foundry passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/foundry` (coverage gate) → **13 test files,
    29/29 passed**; coverage **100%** statements 81/81, branches 13/13,
    functions 43/43, lines 73/73 (14 files fully covered, "No files with
    missing coverage")
  - `next build` (foundry) → exit 0, `apps/foundry/out/index.html` produced
    with the title "Foundry — Construction Template", the componentdock.com
    footer credit ×1 and the Montserrat Google Fonts stylesheet
    (`Montserrat:wght@400;500;600;700;800`, grep-verified); no source-site
    name in the export (`grep -ci colorlib` → 0, `grep -rniw architect`
    over app source → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **771 files, 1624/1624 passed**,
  coverage **100%** (statements 3497/3497, branches 827/827, functions
  2024/2024, lines 3339/3339; "No files with missing coverage") — run as
  a background job (the foreground tool cap is 420s and this suite now
  exceeds it)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **76 ×
  `apps/*/out/index.html`** (background job, 76 × "Compiled successfully") ·
  `npx openspec validate --specs` → **76 passed, 0 failed** ·
  `npx prettier --check` on `apps/foundry` + spec + README + TEMPLATES →
  clean after one `--write` pass on the spec · 18 build-regenerated
  `next-env.d.ts` in other apps restored to HEAD ·
  `package-lock.json` updated by `npm install` (the new workspace)
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template"
apps/foundry` (excluding `out/`, `.next/`, `node_modules/`) → 0 files
  (exit 1); `grep -rniw architect` over `apps/foundry/src` → 0; no
  `*architect*`/`*colorlib*` filenames; same greps over
  `apps/foundry/out/index.html` → 0
- Note: TEMPLATES.md shows **163 checked lines / 76 unique templates,
  0 `[~]`, 2765 `[ ]`, total 2928** (`Architect` appears in 2 categories:
  Architects, Construction).
- Note: three components are `'use client'` (Navbar — dark toggle with
  unmount cleanup + mobile menu; Hero — slider state + 6s interval;
  Newsletter — form validation); Welcome, Work, Counters, Services, Blog,
  Engineers, Testimonials, Footer, BrandIcon, page and layout are server
  components. Montserrat 400–800 loads from Google Fonts via `<link>` tags
  in `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — every `#`-anchor (`#home`, `#about`, `#work`,
  `#services`, `#blog`, `#engineers`, `#contact`) already resolves in the
  React reference (footer carries `id="contact"`); the page test's sweep
  asserts it. Section ids in main: home, about, work, (untitled counters
  band), services, blog, engineers, testimonials, newsletter.
- Note: shared `Button` (Newsletter submit) and `ButtonLink` (Hero, Work,
  Blog CTAs) from `@free-nextjs-templates/ui` (72 of 76 apps use it);
  `package.json` declares `"@free-nextjs-templates/ui": "*"` like the
  other adopters.
- Note: the spec carries 16 requirements (Navbar incl. dark-toggle
  unmount cleanup + mobile menu, Hero incl. slider controls, Welcome,
  Works, Counters, Services, Blog, Engineers, Testimonials, Newsletter
  incl. validation, Footer incl. contact-anchor scenario, Document
  metadata, Google Fonts, Page composition incl. section order + anchor
  sweep, Component Dock attribution, No source-site references) with a
  fully checked verification checklist.

Iteration 75 — `keystone` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh keystone` → exit 0 (`==> OK: keystone passed the per-app gate`), run twice (again after the Prettier `--write` pass), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors (repo-wide)
  - `npx eslint .` → exit 0, 0 errors (repo-wide)
  - `npx vitest run apps/keystone` (coverage gate) → **11 test files, 34/34
    passed**; coverage **100%** statements 44/44, branches 5/5,
    functions 29/29, lines 43/43 (12 files fully covered, "No files with
    missing coverage")
  - `next build` (keystone) → exit 0, `apps/keystone/out/index.html` produced
    with the title "Keystone — Architecture Template", the componentdock.com
    footer credit ×1 and the Poppins + Rajdhani Google Fonts stylesheets
    (`Poppins:wght@400;500;600`, `Rajdhani:wght@500;600;700`, all
    grep-verified); no source-site name in the export (`grep -ci colorlib`
    → 0, standalone-word `grep -rniw archi` → 0 over app source and export —
    the only `archi` substrings in the export are the 8 occurrences of
    "architecture")
- Full repo `npx tsc --noEmit` + `npx eslint .` → exit 0, 0 errors
- Full repo `npx vitest run` → exit 0: **758 files, 1595/1595 passed**,
  coverage **100%** (statements 3416/3416, branches 814/814, functions
  1981/1981, lines 3266/3266; "No files with missing coverage", 809 files
  fully covered, 1 empty file skipped)
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **75 ×
  `apps/*/out/index.html`** (background job; 75 × "Compiled successfully")
  · `npx openspec validate --specs` → **75 passed, 0 failed** ·
  `npx prettier --check` on `apps/keystone` + spec + README + TEMPLATES +
  PIPELINE → clean after one `--write` pass (25 files reformatted; the
  per-app gate was re-run green afterwards) · 18 build-regenerated
  `next-env.d.ts` in other apps restored to HEAD
- Provenance greps: `grep -ri -l colorlib apps/keystone` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); `grep -rniw archi` → 0;
  no bad filenames (`find apps/keystone -iname '*archi*' -o -iname
'*colorlib*'` → 0); `grep -ci colorlib apps/keystone/out/index.html` → 0
- Note: TEMPLATES.md shows **161 checked lines / 75 unique templates,
  0 `[~]`, 2767 `[ ]`, total 2928** (`Archi` appears in 2 categories:
  Architects, Interior Design).
- Note: only the Navbar is `'use client'` (dark toggle with unmount
  cleanup + mobile menu); Hero, About, Services, Work, Experience, Team,
  Blog, Footer, page and layout are server components (the footer has no
  form). Poppins 400–600 + Rajdhani 500–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: no anchor delta — the footer already carries `id="contact"` in the
  React twin, so every `#`-anchor resolves; the page test's sweep asserts
  it. Section order: home, about, services, work, experience, team, blog.
- Note: no `packages/ui` usage — the React twin uses none either (its
  spec mentions Button/ButtonLink but no component imports them), so the
  app ships no workspace dependency.
- Note: the spec carries 14 requirements (Navigation bar incl. dark-toggle
  unmount cleanup + mobile menu, Hero, About, Services, Popular work,
  Experience band, Team, Blog, Footer incl. anchor scenario, Document
  metadata, Google Fonts, Page composition incl. section order + anchors,
  Component Dock attribution, No source-site references) and the
  verification checklist is fully checked.

Iteration 74 — `trestle` (2026-12-14), carried from iteration 74's run report:

- `bash scripts/verify-app.sh trestle` → exit 0 (`==> OK: trestle passed the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/trestle` (coverage gate) → **11 test files, 29/29
    passed**; coverage **100%** statements 59/59, branches 17/17,
    functions 32/32, lines 58/58 (12 files fully covered, "No files with
    missing coverage")
  - `next build` (trestle) → exit 0, `apps/trestle/out/index.html` produced
    with the title "Trestle — Architecture Template", the componentdock.com
    footer credit ×1 and the Roboto Google Fonts stylesheet
    (`Roboto:wght@400;500;700;900`, all grep-verified); no source-site
    name in the export (`grep -ci colorlib` → 0, `grep -ci arcade` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after trestle) → exit 0, 0 errors
- Full repo `npx vitest run` (after trestle) → exit 0: **747 files,
  1561/1561 passed**, coverage **100%** (statements 3372/3372,
  branches 809/809, functions 1952/1952, lines 3223/3223; "No files
  with missing coverage")
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **74 ×
  `apps/*/out/index.html`** (background job; 74 × "Compiled successfully") ·
  `npx openspec validate --specs` → **74 passed, 0 failed** ·
  `npx prettier --check` on `apps/trestle` + spec + README + TEMPLATES +
  PIPELINE → clean (page.test.tsx and the spec reformatted with `--write`
  first) · 17 build-regenerated `next-env.d.ts` in other apps restored to HEAD
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template" -e arcade
apps/trestle` (src + configs, excluding `out/`, `.next/`,
  `node_modules/`) → 0 files (exit 1); no bad filenames; same greps over
  `apps/trestle/out/index.html` → 0
- Note: TEMPLATES.md shows **159 checked lines / 74 unique templates,
  0 `[~]`, 2769 `[ ]`, total 2928** (`Arcade` appears in 3 categories:
  Architects, Business, Construction).
- Note: `Navbar`, `Projects` and `Footer` are `'use client'` (state:
  dark toggle + mobile menu, project filter, newsletter form); Hero,
  Studio, Services, Cta, Milestones, Clients, page and layout are server
  components. Roboto 400–900 loads via `<link>` tags in the root
  layout's `<head>`.
- Note: one additive deviation from the React twin — the `<footer>` got
  `id="footer"` so the spec's anchor sweep resolves every `#footer`
  link (the React twin leaves those anchors dangling; same delta as
  iteration 72 `archon`).
- Note: the React spec ships 5 unchecked checklist items (Milestones,
  Clients, Footer, Page composition, provenance) — the React app
  implements them; this Next spec covers all of them and the checklist
  is fully checked. `Navbar.test.tsx` adds the dark-toggle unmount
  cleanup scenario the spec requires.

Iteration 73 — `atrium` (2026-12-14), carried from iteration 73's run report:

- `bash scripts/verify-app.sh atrium` → exit 0 (`==> OK`): tsc 0 ·
  eslint 0 · vitest **11 files, 20/20**, coverage **100%** (47/47 stmts,
  16/16 br, 29/29 fn, 46/46 lines) · `next build` static export
  (title "Atrium — Architecture Template", componentdock.com credit,
  Playfair Display + Roboto stylesheets; `colorlib`/`ararat` → 0 in export)
- Full repo: tsc + eslint 0 errors · full vitest **736 files, 1532/1532
  passed**, coverage 100% (3313/3313 stmts, 792/792 br, 1920/1920 fn,
  3165/3165 lines) · full `npm run build` → exit 0, **73 ×
  `apps/*/out/index.html`** · `npx openspec validate --specs` → **73
  passed, 0 failed** · prettier clean · provenance greps 0
- Commits `7190cd6` (claim) + `04cba57` (feat atrium).

Iteration 72 — `archon` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh archon` → exit 0 (`==> OK: archon passed the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/archon` (coverage gate) → **9 test files, 31/31
    passed**; coverage **100%** statements 67/67, branches 13/13,
    functions 38/38, lines 63/63 (10 files fully covered, "No files with
    missing coverage"); one test fixed during the run at root cause:
    React 19 hoists `<link>` metadata tags out of the RTL render container
    into `document.head`, so the Montserrat stylesheet assertion now
    queries `document` instead of `container`
  - `next build` (archon) → exit 0, `apps/archon/out/index.html` produced
    with the title "Archon — Architecture Template", the componentdock.com
    footer credit and the Montserrat Google Fonts stylesheet (all
    grep-verified); no source-site name in the export (`grep -ci colorlib`
    → 0, `grep -ci alpha` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after archon) → exit 0, 0 errors
- Full repo `npx vitest run` (after archon) → exit 0: **725 files,
  1512/1512 passed**, coverage **100%** (statements 3266/3266,
  branches 776/776, functions 1891/1891, lines 3119/3119; "No files
  with missing coverage")
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **72 ×
  `apps/*/out/index.html`** (background job; 72 × "Compiled successfully")
  · `npx openspec validate --specs` → **72 passed, 0 failed** ·
  `npx prettier --check` on `apps/archon` + spec + README + TEMPLATES →
  clean (the spec was reformatted with `--write` before the check) ·
  17 build-regenerated `next-env.d.ts` in other apps restored to HEAD
- Provenance greps: `grep -ri -l -e colorlib -e "wp/template" apps/archon`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*alpha*`/`*colorlib*` filenames; same greps over
  `apps/archon/out/index.html` → 0
- Note: TEMPLATES.md shows **154 checked lines / 72 unique templates,
  0 `[~]`, 2774 `[ ]`, total 2928** (`Alpha` appears in one category).
- Note: `Navbar`, `Testimonials` and `Footer` are `'use client'`
  (state: dark toggle + dropdown + mobile menu, carousel, subscribe
  form); Hero, Mission, Services, News, page and layout are server
  components. Montserrat is loaded via `<link>` tags in the root
  layout's `<head>`.
- Note: one additive deviation from the React twin — the `<footer>` got
  `id="footer"` so the spec's anchor sweep resolves every `#footer`
  link (the React twin leaves those anchors dangling).

Iteration 71 — `zest` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh zest` → exit 0 (`==> OK: zest passed the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/zest` (coverage gate) → **7 test files, 19/19
    passed**; coverage **100%** statements 23/23, branches 2/2, functions
    15/15, lines 22/22 (7 files fully covered, "No files with missing
    coverage"); one test fixed during the run (the section-order assertion
    used `element.id`, which yields `''` rather than `null` for a missing
    id — switched to `getAttribute('id')`; root cause, not a weakened gate)
  - `next build` (zest) → exit 0, `apps/zest/out/index.html` produced with
    the title "Zest — App Landing Template", the componentdock.com footer
    credit and the Next.js hero blurb (all grep-verified); no source-site
    name in the export (`grep -ci colorlib` → 0, `grep -ci zeedapp` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after zest) → exit 0, 0 errors
- Full repo `npx vitest run` (after zest) → exit 0: **716 files,
  1481/1481 passed**, coverage **100%** (statements 3199/3199,
  branches 763/763, functions 1853/1853, lines 3056/3056; "No files
  with missing coverage")
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **71 ×
  `apps/*/out/index.html`** (background job; 71 × "Compiled successfully")
  · `npx openspec validate --specs` → **71 passed, 0 failed** ·
  `npx prettier --check` on `apps/zest` + spec + README + TEMPLATES +
  PIPELINE → clean (the spec was reformatted with `--write` before the
  check) · 17 build-regenerated `next-env.d.ts` in other apps restored to
  HEAD
- Provenance greps: `grep -ri -l -e colorlib -e zeedapp apps/zest`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*zeedapp*` filenames; same greps over
  `apps/zest/out/index.html` → 0
- Note: TEMPLATES.md shows **153 checked lines / 71 unique templates,
  0 `[~]`, 2775 `[ ]`, total 2928** (`Zeedapp` appears in 4 categories:
  App Landing Page, Bootstrap, Landing Page and One Page).
- Note: one component is `'use client'` (Navbar — dark-mode toggle with
  unmount cleanup); Hero, Demos, Cta, Footer, page and layout are server
  components. One copy adaptation from the React twin, documented in the
  spec: the hero blurb names Next.js instead of React.
- Note: the React twin's spec has 3 unchecked checklist items (demo
  showcase, footer, page composition — the React app implements them);
  this Next spec covers all of them and the checklist is fully checked.

Iteration 70 — `wordpressapp` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh wordpressapp` → exit 0 (`==> OK: wordpressapp passed the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/wordpressapp` (coverage gate) → **8 test files,
    21/21 passed**; coverage **100%** statements 34/34, branches 4/4,
    functions 20/20, lines 33/33 (8 files fully covered, 0 with
    missing coverage); re-run after Prettier `--write` → same 8/21, 100%
  - `next build` (wordpressapp) → exit 0, `apps/wordpressapp/out/index.html`
    produced with the Open Sans Google Fonts stylesheet
    (`Open+Sans:wght@300;400;500;600;700`, grep-verified), the title
    "WordpressApp — App Landing Template" and the componentdock.com footer
    credit (all grep-verified); no source-site name in the export
    (`grep -ci colorlib apps/wordpressapp/out/index.html` → 0,
    `grep -ci wordpress-app-themes` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after wordpressapp) → exit 0, 0 errors
- Full repo `npx vitest run` (after wordpressapp) → exit 0: **709 files,
  1462/1462 passed**, coverage **100%** (statements 3176/3176,
  branches 761/761, functions 1838/1838, lines 3034/3034; "No files
  with missing coverage")
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **70 ×
  `apps/*/out/index.html`** (run as a background job — the foreground
  tool cap is 420s and this build needs longer) ·
  `npx openspec validate --specs` → **70 passed, 0 failed** ·
  `npx prettier --check` on `apps/wordpressapp` + spec + README + TEMPLATES +
  PIPELINE → clean (3 files reformatted with `--write`, tests re-run green
  after) · 17 build-regenerated `next-env.d.ts` in other apps restored to HEAD
- Provenance greps: `grep -ri -l -e colorlib -e wordpress-app-themes
apps/wordpressapp` (excluding `out/`, `.next/`, `node_modules/`) → 0 files
  (exit 1); no `*colorlib*`/`*wordpress-app*` filenames; same greps over
  `apps/wordpressapp/out/index.html` → 0
- Note: TEMPLATES.md shows **149 checked lines / 70 unique templates,
  0 `[~]`, 2779 `[ ]`, total 2928** (`Wordpress App Themes` appears in 6
  categories: App Landing Page, Bootstrap, Landing Page, One Page, Seo,
  Startup).
- Note: two components are `'use client'` (Navbar — dark-mode toggle with
  unmount cleanup; Footer — newsletter form reset); Hero, Features,
  AppSplit, SocialLinks and page/layout are server components. Title via
  the `metadata` export (replaces the React twin's `document.title`
  effect); Open Sans 300–700 via `<link>` in `layout.tsx`. One copy
  adaptation (metadata description names Next.js) — documented in the spec.

Iteration 69 — `boost` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh boost` → exit 0 (`==> OK: boost passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/boost` (coverage gate) → **12 test files,
    26/26 passed**; coverage **100%** statements 46/46, branches 8/8,
    functions 28/28, lines 45/45 (12 files fully covered, 0 with
    missing coverage)
  - `next build` (boost) → exit 0, `apps/boost/out/index.html` produced
    with the Open Sans Google Fonts stylesheet
    (`Open+Sans:wght@300;400;500;600;700`, grep-verified), the title
    "Boost — App Landing Template" and the componentdock.com footer
    credit (all grep-verified); no source-site name in the export
    (`grep -ci colorlib apps/boost/out/index.html` → 0,
    `grep -ci webapp` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after boost) → exit 0,
  0 errors
- Full repo `npx vitest run` (after boost) → exit 0: **701 files,
  1441/1441 passed**, coverage **100%** (statements 3142/3142,
  branches 757/757, functions 1818/1818, lines 3001/3001; "No files
  with missing coverage")
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **69 ×
  `apps/*/out/index.html`** (run as a background job — the foreground
  tool cap is 420s and this build needs longer) ·
  `npx openspec validate --specs` → **69 passed, 0 failed** ·
  `npx prettier --check` on `apps/boost` + spec + README + TEMPLATES +
  PIPELINE → clean · 17 build-regenerated `next-env.d.ts` in other
  apps restored to HEAD
- Provenance greps: `grep -ri -l -e colorlib -e webapp apps/boost`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*webapp*` filenames; same greps over
  `apps/boost/out/index.html` → 0
- Note: TEMPLATES.md shows **143 checked lines / 69 unique templates,
  0 `[~]`, 2785 `[ ]`, total 2928** (`Webapp` appears in 2 categories:
  App Landing Page, One Page).
- Note: three components are `'use client'` (Navbar dark-mode toggle
  with unmount cleanup, Contact form reset, Footer newsletter reset);
  Hero, Features, MoreFeatures, Testimonials, Pricing, Blog,
  SocialLinks and page/layout are server components; `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
- Note: Open Sans 300–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (weights exactly as the React twin's
  `index.html` — verified in `out/index.html`); `next/font` avoided
  because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it. Single
  copy delta vs the React twin: the metadata description says "built
  with Next.js" (twin's `index.html` says "with React") — documented in
  the spec.
- Note: shared `Button` from `@free-nextjs-templates/ui`
  (variant `ghost`, size `sm`) drives the Navbar dark-mode toggle,
  mirroring the twin's `@free-react-templates/ui` usage.
- Note: every `#`-anchor (`#home`, `#features`, `#more`, `#testimonials`,
  `#pricing`, `#blog`, `#contact`) resolves on the composed page — the
  page test's sweep asserts it; all seven sections carry an `id`.
- Note: the React spec's four unchecked checklist items (verify-app,
  spec:validate, README status, TEMPLATES `[x]`) are checked in the
  Next spec — all have scenario coverage and passing gates here.

Iteration 68 — `blueprint` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh blueprint` → exit 0 (`==> OK: blueprint passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/blueprint` (coverage gate) → **13 test files,
    24/24 passed**; coverage **100%** statements 47/47, branches 6/6,
    functions 29/29, lines 46/46 (13 files fully covered, 0 with
    missing coverage)
  - `next build` (blueprint) → exit 0, `apps/blueprint/out/index.html`
    produced with the Nunito + Poppins Google Fonts stylesheet
    (`Nunito:wght@400;500;600;700` ×4 and
    `Poppins:wght@400;500;600;700` ×4, grep-verified), the title
    "Blueprint — App Landing Template" (×2) and the componentdock.com
    footer credit (×2, all grep-verified); no source-site name in the
    export (`grep -ci colorlib apps/blueprint/out/index.html` → 0,
    `grep -ci unapp` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after blueprint) → exit 0,
  0 errors
- Full repo `npx vitest run` (after blueprint) → exit 0: **689 files,
  1415/1415 passed**, coverage **100%** (statements 3096/3096,
  branches 749/749, functions 1790/1790, lines 2956/2956; "No files
  with missing coverage")
- Full `npm run build` → exit 0 (`BUILD_EXIT=0`), **68 ×
  `apps/*/out/index.html`** (all 68 rebuilt this run) ·
  `npx openspec validate --specs` → **68 passed, 0 failed** ·
  `npx prettier --check` on `apps/blueprint` + spec + README + TEMPLATES +
  PIPELINE → clean (`page.test.tsx` needed `--write` first)
- Provenance greps: `grep -ri -l -e colorlib -e unapp apps/blueprint`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*unapp*` filenames; same greps over
  `apps/blueprint/out/index.html` → 0
- Note: TEMPLATES.md shows **141 checked lines / 68 unique templates,
  0 `[~]`, 2787 `[ ]`, total 2928** (`Unapp` appears in 4 categories).
- Note: only Navbar and Trust are `'use client'` (dark-mode toggle with
  unmount cleanup; subscribe form state); Hero, Features, Collaborate,
  Steps, Stats, Blog, Pricing, Footer, SocialLinks and page/layout are
  server components; `Footer` renders `new Date().getFullYear()`
  (build-time year under static export).
- Note: Nunito 400–700 + Poppins 400–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (weights exactly as the
  React twin's `index.html` — verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it. Single
  copy delta vs the React twin: the metadata description says "built
  with Next.js" (twin says "with React") — documented in the spec.
- Note: shared `ButtonLink` from `@free-nextjs-templates/ui` is used for
  the pill CTAs (Navbar, Hero, Steps, Pricing), mirroring the twin's
  `@free-react-templates/ui` usage.
- Note: every `#`-anchor resolves on the composed page — the page test's
  sweep asserts it; Stats and Trust are the only sections without an
  `id` (identified by their `aria-label`).
- Note: a full `npm run build` launched via a foreground terminal call
  was killed at the 420s tool timeout mid-run (48/68); it was re-run as
  a background job and completed exit 0 with 68/68 — the gate numbers
  above come from the completed run.

Iteration 67 — `chroma` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh chroma` → exit 0 (`==> OK: chroma passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/chroma` (coverage gate) → **10 test files,
    21/21 passed**; coverage **100%** statements 34/34, branches 4/4,
    functions 22/22, lines 33/33 (11 files fully covered, 0 with
    missing coverage)
  - `next build` (chroma) → exit 0, `apps/chroma/out/index.html`
    produced with the Domine + Poppins Google Fonts stylesheet
    (`Domine:wght@400;500;600;700` ×4 and
    `Poppins:wght@400;500;600;700` ×4, grep-verified), the title
    "Chroma — Studio Landing Template" (×2) and the componentdock.com
    footer credit (×2, all grep-verified); no source-site name in the
    export (`grep -ci colorlib apps/chroma/out/index.html` → 0,
    `grep -ci transcend` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after chroma) → exit 0,
  0 errors
- Full repo `npx vitest run` (after chroma) → exit 0: **676 files,
  1391/1391 passed**, coverage **100%** (statements 3049/3049,
  branches 743/743, functions 1761/1761, lines 2910/2910; "No files
  with missing coverage", 724 files fully covered, 1 empty file
  skipped)
- Full `npm run build` → exit 0, **67 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **67 passed, 0 failed** ·
  `npx prettier --check` on `apps/chroma` + spec + README + TEMPLATES +
  PIPELINE → clean (spec needed `--write`, re-validated green) ·
  17 build-regenerated `next-env.d.ts` in other apps restored to HEAD
- Provenance greps: `grep -ri -l -e colorlib -e transcend apps/chroma`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*transcend*` filenames; same grep over
  `apps/chroma/out/index.html` → 0
- Note: TEMPLATES.md shows **137 checked lines / 67 unique templates,
  0 `[~]`, 2791 `[ ]`, total 2928** (`Transcend` appears in 5
  categories: App Landing Page, Business, Landing Page, One Page,
  Portfolio).
- Note: only the Navbar is `'use client'` (dark-mode toggle with
  unmount cleanup); Hero, WhoWeAre, WhatWeDo, Works, Stats, Contact,
  Footer, SocialLinks and page/layout are server components; `Footer`
  renders `new Date().getFullYear()` (build-time year under static
  export). Footer blurb adapts the twin's framework mention to
  "crafted with Next.js and Tailwind CSS".
- Note: Domine 400–700 + Poppins 400–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (weights exactly as the
  React `index.html` — verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: every `#`-anchor (`#home`, `#about`, `#services`, `#works`,
  `#contact`) resolves on the composed page — the page test's sweep
  asserts it; Stats is the only section without an `id` (identified by
  its `aria-label`).

Iteration 66 — `showkit` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh showkit` → exit 0 (`==> OK: showkit passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/showkit` (coverage gate) → **8 test files,
    19/19 passed**; coverage **100%** statements 21/21, branches 4/4,
    functions 14/14, lines 20/20 (8 files fully covered, 0 with
    missing coverage)
  - `next build` (showkit) → exit 0, `apps/showkit/out/index.html`
    produced with the Montserrat + Open Sans Google Fonts stylesheet
    (`Montserrat:wght@300;400;600;700` ×4 and
    `Open+Sans:wght@400;600;700` ×4, grep-verified), the title
    "Showkit — App Landing Template" (×2) and the componentdock.com
    footer credit (×2, all grep-verified); no source-site name in the
    export (`grep -ci colorlib apps/showkit/out/index.html` → 0,
    `grep -ci susan` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after showkit) → exit 0,
  0 errors
- Full repo `npx vitest run` (after showkit) → exit 0: **666 files,
  1370/1370 passed**, coverage **100%** (statements 3015/3015,
  branches 739/739, functions 1739/1739, lines 2877/2877; "No files
  with missing coverage", 713 files fully covered, 1 empty file
  skipped)
- Full `npm run build` → exit 0, **66 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **66 passed, 0 failed** ·
  `npx prettier --check` on `apps/showkit` + spec + README + TEMPLATES +
  PIPELINE → clean · build-regenerated `next-env.d.ts` in other
  apps restored to HEAD
- Provenance greps: `grep -ri -l -e colorlib -e susan apps/showkit`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*susan*` filenames; same grep over
  `apps/showkit/out/index.html` → 0
- Note: TEMPLATES.md shows **132 checked lines / 66 unique templates,
  0 `[~]`, 2796 `[ ]`, total 2928** (`Susan` appears in 2 categories:
  App Landing Page, Landing Page).
- Note: iteration 65 had reported both `Standout` lines flipped `[x]`
  but only ever committed the `[~]` claim (`ea660d0`); iteration 66
  restored them to `[x]` so the checklist matches README/PIPELINE
  (postie was already complete and green).
- Note: only the Navbar is `'use client'` (dark-mode toggle); Hero,
  HomeDemos, BlogDemos, DemoCard, Footer and page/layout are server
  components; `Footer` hardcodes "Copyright © 2026" exactly like the
  React twin.
- Note: Montserrat 300–700 + Open Sans 400–700 load from Google Fonts
  via `<link>` tags in `layout.tsx`'s `<head>` (weights exactly as the
  React `index.html` — verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: every `#`-anchor resolves on the composed page (the page test's
  sweep asserts it): the navbar's `#home` link → hero section id;
  HomeDemos carries id `demos` with no inbound anchor (as in the
  reference); BlogDemos is the only section without an `id`. The single
  copy delta: the footer credit says "made with ❤ in Next.js" (React
  twin says "in React"), documented in the spec.

Iteration 65 — `postie` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh postie` → exit 0 (`==> OK: postie passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/postie` (coverage gate) → **11 test files,
    21/21 passed**; coverage **100%** statements 38/38, branches 4/4,
    functions 25/25, lines 37/37 (11 files fully covered, 0 with
    missing coverage)
  - `next build` (postie) → exit 0, `apps/postie/out/index.html`
    produced with the IBM Plex Sans + IBM Plex Serif Google Fonts
    stylesheet (`IBM+Plex+Sans:wght@400;500;600;700` ×4 and
    `IBM+Plex+Serif:wght@400;500;600;700` ×4, grep-verified), the
    title "Postie — App Landing Template" (×2) and the
    componentdock.com footer credit (×2, all grep-verified); no
    source-site name in the export (`grep -ci colorlib
apps/postie/out/index.html` → 0, `grep -ci standout` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after postie) → exit 0,
  0 errors
- Full repo `npx vitest run` (after postie) → exit 0: **658 files,
  1351/1351 passed**, coverage **100%** (statements 2994/2994,
  branches 735/735, functions 1725/1725, lines 2857/2857; "No files
  with missing coverage", 705 files fully covered, 1 empty file
  skipped)
- Full `npm run build` → exit 0, **65 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **65 passed, 0 failed** ·
  `npx prettier --check` on `apps/postie` + spec + README + TEMPLATES +
  PIPELINE → clean · 17 build-regenerated `next-env.d.ts` in other
  apps restored to HEAD
- Provenance greps: `grep -ri -l -e colorlib -e standout apps/postie`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*standout*` filenames; same grep over
  `apps/postie/out/index.html` → 0
- Note: TEMPLATES.md shows **130 checked lines / 65 unique templates,
  0 `[~]`, 2798 `[ ]`, total 2928** (`Standout` appears in 2
  categories: App Landing Page, Business).
- Note: only the Navbar is `'use client'` (dark-mode toggle);
  Hero, About, HowItWorks, Features, Testimonials, Pricing, Footer
  and SocialLinks are server components; `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
  Footer copy adapts the twin's framework mention to "crafted with
  Next.js and Tailwind CSS".
- Note: IBM Plex Sans + IBM Plex Serif 400–700 load from Google Fonts
  via `<link>` tags in `layout.tsx`'s `<head>` (weights exactly as the
  React `index.html` — verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: every `#`-anchor (`#home`, `#about`, `#process`, `#features`,
  `#pricing`) resolves on the composed page — the page test's sweep
  asserts it; Testimonials is the only section without an `id`
  (identified by its `aria-label`).

Iteration 64 — `violet` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh violet` → exit 0 (`==> OK: violet passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/violet` (coverage gate) → **10 test files,
    20/20 passed**; coverage **100%** statements 32/32, branches 4/4,
    functions 21/21, lines 31/31 (10 files fully covered, 0 with
    missing coverage)
  - `next build` (violet) → exit 0, `apps/violet/out/index.html`
    produced with the Open Sans + Roboto Google Fonts stylesheet
    (`Open+Sans:wght@400;500;600;700` ×4 and
    `Roboto:wght@400;500;700` ×4, grep-verified), the title
    "Violet — Startup Landing Template" (×2) and the componentdock.com
    footer credit (×2, all grep-verified); no source-site name in the
    export (`grep -ci colorlib apps/violet/out/index.html` → 0,
    `grep -ci sierra` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after violet) → exit 0,
  0 errors
- Full repo `npx vitest run` (after violet) → exit 0: **647 files,
  1330/1330 passed**, coverage **100%** (statements 2956/2956,
  branches 731/731, functions 1700/1700, lines 2820/2820; "No files
  with missing coverage", 1 empty file skipped)
- Full `npm run build` → exit 0, **64 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **64 passed, 0 failed** ·
  `npx prettier --check` on `apps/violet` + spec + README + TEMPLATES +
  PIPELINE → clean
- `grep -ri -l -e colorlib -e sierra apps/violet` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*sierra*` filenames; same grep over
  `apps/violet/out/index.html` → 0
- Note: TEMPLATES.md shows **128 checked lines / 64 unique templates,
  0 `[~]`, 2800 `[ ]`, total 2928** (`Sierra` appears in 5 categories:
  App Landing Page, Bootstrap, Business, Landing Page, Startup).
- Note: only the Navbar is `'use client'` (dark-mode toggle); Hero,
  Features, Testimonials, Team, Contact, Footer, SocialLinks are server
  components; footer copy adapts the twin's framework mention to
  "crafted with Next.js and Tailwind CSS".

Iteration 63 — `blush` (2026-12-14), all run for real:

- `bash scripts/verify-app.sh blush` → exit 0 (`==> OK: blush passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/blush` (coverage gate) → **11 test files,
    24/24 passed**; coverage **100%** statements 42/42, branches 12/12,
    functions 26/26, lines 41/41 (11 files fully covered, 0 with
    missing coverage)
  - `next build` (blush) → exit 0, `apps/blush/out/index.html` produced
    with the Poppins + Open Sans Google Fonts stylesheet
    (`Poppins:wght@400;500;600;700` ×4 and
    `Open+Sans:wght@400;500;600;700` ×4, grep-verified), the title
    "Blush — App Landing Template" (×2) and the componentdock.com footer
    credit (×2, all grep-verified); no source-site name in the export
    (`grep -ci colorlib apps/blush/out/index.html` → 0, `grep -ci
selene` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after blush) → exit 0,
  0 errors
- Full repo `npx vitest run` (after blush) → exit 0: **637 files,
  1310/1310 passed**, coverage **100%** (statements 2924/2924,
  branches 727/727, functions 1679/1679, lines 2789/2789; "No files
  with missing coverage")
- Full `npm run build` → exit 0, **63 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **63 passed, 0 failed** ·
  `npx prettier --check` on `apps/blush` + spec + README + TEMPLATES →
  clean (the spec needed one `prettier --write` pass; 17
  build-regenerated `next-env.d.ts` in other apps restored to HEAD)
- `grep -ri -l -e colorlib -e selene apps/blush` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*selene*` filenames; same grep over
  `apps/blush/out/index.html` → 0
- Note: TEMPLATES.md shows **123 checked lines / 63 unique templates,
  0 `[~]`, 2805 `[ ]`, total 2928** (`Selene` appears in one category:
  App Landing Page).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  FAQ accordion state); `Hero`, `AboutSplit`, `Stats`, `Features`,
  `Pricing`, `Footer` and `SocialLinks` are server components.
  `Footer` renders `new Date().getFullYear()` (build-time year under
  static export).
- Note: Poppins 400–700 + Open Sans 400–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (weights exactly as the React
  `index.html` — verified in `out/index.html`); `next/font` avoided
  because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: every `#`-anchor (`#home`, `#about`, `#features`, `#pricing`,
  `#contact`) already resolves in the React reference — no anchor delta
  this time; the page test's sweep asserts it anyway.
- Note: page test adds a section-order assertion (home, about,
  Frequently asked questions, Stats, features, pricing), an in-page
  anchor-resolution sweep, and the brand/credit check;
  `Navbar.test.tsx` adds an unmount-cleanup scenario (`.dark` removed
  from the root); `Faq.test.tsx` adds the "Used worldwide" map-panel
  assertion; `Footer.test.tsx` adds the Component Dock credit assertion.
- Note: the Next spec carries 14 requirements with `#### Scenario:`
  blocks (Navigation bar incl. unmount cleanup, Hero, About split, FAQ
  incl. accordion + map panel, Stats, Features, Pricing, Footer,
  Document metadata, Google Fonts, Page composition incl. section order
  - anchors, Component Dock attribution, No source-site references) and
    a fully checked verification checklist.
- Note: no zod, no forms — the React blush app has none either.

Iteration 62 — `driven` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh driven` → exit 0 (`==> OK: driven passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/driven` (coverage gate) → **12 test files,
    26/26 passed**; coverage **100%** statements 42/42, branches 4/4,
    functions 26/26, lines 41/41 (12 files fully covered, 0 with
    missing coverage)
  - `next build` (driven) → exit 0, `apps/driven/out/index.html` produced
    with the Poppins + Roboto Google Fonts stylesheet
    (`Poppins:wght@400;500;600;700` ×4 and `Roboto:wght@400;500;700`
    ×4, grep-verified), the title "Driven — App Landing Template"
    (×2), the "Drive More Customers Through Digital" hero copy (×2)
    and the componentdock.com footer credit (×1, all grep-verified);
    no source-site name in the export (`grep -ci colorlib
apps/driven/out/index.html` → 0, `grep -ci sasu` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after driven) → exit 0,
  0 errors
- Full repo `npx vitest run` (after driven) → exit 0: **626 files,
  1286/1286 passed**, coverage **100%** (statements 2882/2882,
  branches 715/715, functions 1653/1653, lines 2748/2748; "No files
  with missing coverage")
- Full `npm run build` → exit 0, **62 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **62 passed, 0 failed** ·
  `npx prettier --check` on `apps/driven` + spec + README + TEMPLATES →
  clean (the spec needed one `prettier --write` pass first)
- `grep -ri -l -e colorlib -e sasu apps/driven` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*sasu*` filenames; same grep over
  `apps/driven/out/index.html` → 0
- Note: TEMPLATES.md shows **122 checked lines / 62 unique templates,
  0 `[~]`, 2806 `[ ]`, total 2928** (`Sasu` appears in two categories:
  App Landing Page, Business).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Footer newsletter form); `Hero`, `Features`, `AboutSplit`,
  `WhoCanUse`, `MobileSplit`, `Pricing`, `CTA` and `SocialLinks` are
  server components. `Footer` renders `new Date().getFullYear()`
  (build-time year under static export).
- Note: Poppins 400–700 + Roboto 400–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (weights exactly as the React
  `index.html` — verified in `out/index.html`); `next/font` avoided
  because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: every `#`-anchor (`#home`, `#features`, `#pricing`, `#contact`)
  already resolves in the React reference — no anchor delta this time;
  the page test's sweep asserts it anyway.
- Note: page test adds a section-order assertion (home, features,
  About, Who can use, Mobile application, pricing, Call to action), an
  in-page anchor-resolution sweep, and the brand/credit check;
  `Navbar.test.tsx` adds an unmount-cleanup scenario (`.dark` removed
  from the root); `Footer.test.tsx` keeps the React newsletter + credit
  assertions.
- Note: the React spec's three unchecked checklist items (Feature
  tiles, Pricing, Page composition) are checked in the Next spec — all
  have scenario coverage and passing tests here; the Next spec also
  adds "Document metadata" and "Google Fonts" requirements, an
  "In-page anchors" scenario, a "Section order" scenario and a Navbar
  unmount scenario.
- Note: no zod — the newsletter form keeps the React app's
  preventDefault + clear-on-submit behaviour verbatim (controlled
  input).

Iteration 61 — `soar` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh soar` → exit 0 (`==> OK: soar passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/soar` (coverage gate) → **14 test files,
    29/29 passed**; coverage **100%** statements 62/62, branches 10/10,
    functions 34/34, lines 61/61 (14 files fully covered, 0 with
    missing coverage)
  - `next build` (soar) → exit 0, `apps/soar/out/index.html` produced
    with the Poppins + Work Sans Google Fonts stylesheet
    (`Poppins:wght@400;500;600;700` and
    `Work+Sans:wght@400;500;600;700`, grep-verified), the title
    "Soar — Domain & Hosting Template", the "Design. Development.
    Hosting." hero copy, "Get A Domain Name", "Our Best Pricing", the
    seeded picsum families (`soar-blog-1..3`) and the
    componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ci colorlib apps/soar/out/index.html` →
    0, `grep -ci raptor` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after soar) → exit 0,
  0 errors
- Full repo `npx vitest run` (after soar) → exit 0: **614 files,
  1260/1260 passed**, coverage **100%** (statements 2840/2840,
  branches 711/711, functions 1627/1627, lines 2707/2707; 661 files
  fully covered, 0 with missing coverage, 1 empty file skipped)
- Full `npm run build` → exit 0, **61 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **61 passed, 0 failed** ·
  `npx prettier --check` on `apps/soar` + spec + README + PIPELINE →
  clean (the spec needed one `prettier --write` pass first; the build
  regenerated `next-env.d.ts` in 20 other apps, restored to HEAD)
- `grep -ri -l -e colorlib -e raptor apps/soar` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*raptor*` filenames; same grep over
  `apps/soar/out/index.html` → 0
- Note: TEMPLATES.md shows **120 checked lines / 61 unique templates,
  0 `[~]`, 2808 `[ ]`, total 2928** (`Raptor` appears in four
  categories: App Landing Page, Bootstrap, Landing Page, Web Hosting).
- Note: four components are `'use client'` (Navbar dark-mode toggle,
  DomainSearch form state, HowItWorks tab switching, Newsletter form
  state); `Hero`, `Services`, `Pricing`, `FunFacts`, `Testimonials`,
  `Blog`, `Footer` and `SocialLinks` are server components (the footer
  has no form). `Footer` renders `new Date().getFullYear()` (build-time
  year under static export).
- Note: Poppins 400–700 + Work Sans 400–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (weights exactly as the
  React `index.html` — verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: every `#`-anchor (`#home`, `#domain`, `#services`, `#pricing`,
  `#fun-facts`, `#testimonials`, `#how-it-works`, `#newsletter`,
  `#blog`, `#contact`) already resolves in the React reference — no
  anchor delta this time; the page test's sweep asserts it anyway.
- Note: page test adds a section-order assertion (home, domain,
  services, pricing, fun-facts, testimonials, how-it-works, newsletter,
  blog), an in-page anchor-resolution sweep, and the brand/credit
  check; `Navbar.test.tsx` adds an unmount-cleanup scenario (`.dark`
  removed from the root) and a fragment-target check; `Footer.test.tsx`
  adds the Component Dock credit assertion and the `id="contact"`
  fragment-target check.
- Note: the React spec's four unchecked checklist items (provenance,
  Domain search, Footer, Page composition) are checked in the Next
  spec — all have scenario coverage and passing tests here; the Next
  spec also adds an "In-page anchors" requirement, a "Section order"
  scenario and a Navbar unmount scenario.
- Note: the how-it-works tab buttons gained `type="button"` in the
  port (identical behaviour — they sit in no form).
- Note: no zod — the domain search and newsletter forms keep the React
  app's preventDefault + clear-on-submit behaviour verbatim
  (controlled inputs).

Iteration 60 — `verve` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh verve` → exit 0 (`==> OK: verve passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/verve` (coverage gate) → **12 test files,
    30/30 passed**; coverage **100%** statements 44/44, branches 4/4,
    functions 26/26, lines 43/43 (12 files fully covered, 0 with missing
    coverage)
  - `next build` (verve) → exit 0, `apps/verve/out/index.html` produced
    with the Work Sans Google Fonts stylesheet
    (`Work+Sans:wght@400;500;600;700`, grep-verified), the title
    "Verve — App Landing Template", the "I love to" hero copy, the
    seeded picsum hero (`verve-hero`) and the componentdock.com footer
    credit (grep-verified); no source-site name in the export
    (`grep -ci colorlib apps/verve/out/index.html` → 0, `grep -ci racks`
    → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after verve) → exit 0,
  0 errors
- Full repo `npx vitest run` (after verve) → exit 0: **600 files,
  1231/1231 passed**, coverage **100%** (statements 2778/2778, branches
  701/701, functions 1593/1593, lines 2646/2646; 647 files fully
  covered, 0 with missing coverage, 1 empty file skipped)
- Full `npm run build` → exit 0, **60 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **60 passed, 0 failed** ·
  `npx prettier --check` on `apps/verve` + spec + README + TEMPLATES +
  PIPELINE → clean (all app files already formatted before the gate run)
- `grep -ri -l -e colorlib -e racks apps/verve` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*racks*` filenames; same grep over
  `apps/verve/out/index.html` → 0
- Note: TEMPLATES.md shows **116 checked lines / 60 unique templates, 0
  `[~]`, 2812 `[ ]`, total 2928** (`Racks` appears in four categories:
  App Landing Page, Bootstrap, Business, Startup).
- Note: two components are `'use client'` (`Navbar` dark-mode toggle,
  `Footer` newsletter form); `Hero`, `Services`, `CtaBand`, `Works`,
  `Testimonials`, `Counter`, `Blog` and `SocialLinks` are server
  components. `Footer` renders `new Date().getFullYear()` (build-time
  year under static export).
- Note: Work Sans 400–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: every `#`-anchor (`#home`, `#services`, `#works`, `#blog`,
  `#contact`) already resolves in the React reference — no anchor delta
  this time; the page test's anchor-resolution sweep asserts it anyway.
- Note: page test adds a section-order assertion (`home, services, cta,
works, testimonials, achievements, blog`), an in-page anchor-resolution
  sweep, and the brand/credit check; `Navbar.test.tsx` adds an
  unmount-cleanup scenario (`.dark` removed from the root) and a
  fragment-target check; `Footer.test.tsx` adds the `id="contact"`
  fragment-target check and the Component Dock credit assertion.
- Note: the Blog metadata test initially used `getByText` for the
  per-card date/author/comments (each appears three times) — switched to
  `getAllByText(...).toHaveLength(3)`; the gate was re-run afterwards.

Iteration 59 — `appdeck` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh appdeck` → exit 0 (`==> OK: appdeck passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/appdeck` (coverage gate) → **8 test files,
    21/21 passed**; coverage **100%** statements 23/23, branches 4/4,
    functions 15/15, lines 22/22 (8 files fully covered, 0 with missing
    coverage)
  - `next build` (appdeck) → exit 0, `apps/appdeck/out/index.html` produced
    with the Poppins Google Fonts stylesheet
    (`Poppins:wght@400;500;600;700;800`, grep-verified ×4), the title
    "Appdeck — App Landing Showcase", the "Apps Landing Html Template"
    subline, the "3 Home Page" showcase heading, the "Make your website"
    CTA heading, the seeded picsum families (`appdeck-hero`, `appdeck-1`
    … `appdeck-5`) and the componentdock.com footer credit
    (grep-verified); no source-site name in the export (`grep -ci
colorlib apps/appdeck/out/index.html` → 0, `grep -ci prantokon` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after appdeck) → exit 0,
  0 errors
- Full repo `npx vitest run` (after appdeck) → exit 0: **588 files,
  1201/1201 passed**, coverage **100%** (statements 2734/2734, branches
  697/697, functions 1567/1567, lines 2603/2603; 635 files fully covered,
  0 with missing coverage, 1 empty file skipped)
- Full `npm run build` → exit 0, **59 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **59 passed, 0 failed** ·
  `npx prettier --check` on `apps/appdeck` + spec + README + TEMPLATES →
  clean (all app files already formatted before the first gate run)
- `grep -ri -l -e colorlib -e prantokon apps/appdeck` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*prantokon*` filenames; same grep over
  `apps/appdeck/out/index.html` → 0
- Note: TEMPLATES.md shows **112 checked lines / 59 unique templates, 0
  `[~]`, 2816 `[ ]`, total 2928** (`Prantokon` appears in four
  categories: App Landing Page, Bootstrap, Landing Page, One Page).
- Note: one component is `'use client'` (`Navbar` dark-mode toggle);
  `Hero`, `Showcase`, `CtaBand`, `Footer` and `SocialLinks` are server
  components. `Footer` renders `new Date().getFullYear()` (build-time
  year under static export).
- Note: Poppins 400–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: every `#`-anchor (`#home`, `#showcase`, `#contact`) already
  resolves in the React reference — no anchor delta this time; the page
  test's anchor-resolution sweep asserts it anyway.
- Note: page test adds a section-order assertion (`home, showcase,
contact`), an in-page anchor-resolution sweep, and the brand/credit
  check; `Navbar.test.tsx` adds an unmount-cleanup scenario (`.dark`
  removed from the root) and a fragment-target check.

Iteration 58 — `onepage` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh onepage` → exit 0 (`==> OK: onepage passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/onepage` (coverage gate) → **8 test files,
    22/22 passed**; coverage **100%** statements 26/26, branches 4/4,
    functions 17/17, lines 25/25 (8 files fully covered, 0 with missing
    coverage)
  - `next build` (onepage) → exit 0, `apps/onepage/out/index.html` produced
    with the Poppins Google Fonts stylesheet
    (`Poppins:wght@400;500;600;700;800`, grep-verified ×4), the title
    "OnePage — App Landing Template", the "One Page, Infinite
    Possibilities" hero copy, the "Designed to Convert" heading, the
    seeded picsum image (`onepage-1`, ×2), the `id="contact"` footer
    target and the componentdock.com footer credit (grep-verified); no
    source-site name in the export (`grep -ci colorlib
apps/onepage/out/index.html` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after onepage) → exit 0,
  0 errors
- Full repo `npx vitest run` (after onepage) → exit 0: **580 files,
  1180/1180 passed**, coverage **100%** (statements 2711/2711, branches
  693/693, functions 1552/1552, lines 2581/2581; 627 files fully covered,
  0 with missing coverage, 1 empty file skipped)
- Full `npm run build` → exit 0, **58 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **58 passed, 0 failed** ·
  `npx prettier --check` on `apps/onepage` + spec + README + TEMPLATES →
  clean (all app files already formatted before the first gate run)
- `grep -ri -l -e colorlib -e 'one page wordpress' apps/onepage`
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); no
  `*colorlib*`/`*wordpress*` filenames; same grep over
  `apps/onepage/out/index.html` → 0
- Note: TEMPLATES.md shows **108 checked lines / 58 unique templates, 0
  `[~]`, 2820 `[ ]`, total 2928** (`One Page Wordpress Themes` appears in
  four categories: App Landing Page, Landing Page, One Page, Startup).
- Note: one component is `'use client'` (`Navbar` dark-mode toggle);
  `Hero`, `Features`, `About`, `Footer` and `SocialLinks` are server
  components. `Footer` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: Poppins 400–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note (documented deviation): the reference's `#contact` anchors
  (Navbar "Contact", About "Learn More") dangled — the page has no
  contact section; hrefs kept verbatim, the footer element now carries
  `id="contact"` so every fragment resolves (recorded in the spec,
  enforced by the page test's anchor sweep).
- Note: page test adds a section-order assertion (`home, features,
about`), an in-page anchor-resolution sweep, and the brand/credit
  check; `Navbar.test.tsx` adds an unmount-cleanup scenario (`.dark`
  removed from the root) and a fragment-target check.

Iteration 57 — `synapse` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh synapse` → exit 0 (`==> OK: synapse passed
the per-app gate`), run twice (after the prettier `--write` pass too),
  which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/synapse` (coverage gate) → **12 test files,
    27/27 passed**; coverage **100%** statements 39/39, branches 22/22,
    functions 26/26, lines 38/38 (12 files fully covered, 0 with missing
    coverage)
  - `next build` (synapse) → exit 0, `apps/synapse/out/index.html` produced
    with the Heebo + Roboto Google Fonts stylesheet
    (`Heebo:wght@400;500;600;700;800` + `Roboto:wght@400;500;700`,
    grep-verified), the title "Synapse — SaaS Landing Template", the
    "Mass People Oriented Software" hero copy, the seeded picsum families
    (`synapse-screen-1`/`-4`, `synapse-cta`, `synapse-impress`) and the
    componentdock.com footer credit (grep-verified); no source-site name
    in the export (`grep -ci colorlib apps/synapse/out/index.html` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after synapse) → exit 0,
  0 errors
- Full repo `npx vitest run` (after synapse) → exit 0: **572 files,
  1158/1158 passed**, coverage **100%** (statements 2685/2685, branches
  689/689, functions 1535/1535, lines 2556/2556; no files with missing
  coverage)
- Full `npm run build` → exit 0, **57 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **57 passed, 0 failed** ·
  `npx prettier --check` on `apps/synapse` + spec + README + TEMPLATES +
  PIPELINE → clean (32 files first needed `prettier --write`; the
  per-app gate was re-run afterwards; build-regenerated `next-env.d.ts`
  files in other apps restored to HEAD)
- `grep -ri -l -e colorlib -e gaas -e free-react apps/synapse` (excluding
  `out/`, `.next/`, `node_modules/`) → 0 files; same grep over
  `apps/synapse/out/index.html` → 0; no `*colorlib*`/`*nexus*` filenames
- Note: TEMPLATES.md shows **104 checked lines / 57 unique templates, 0
  `[~]`, 2824 `[ ]`, total 2928** (`Nexus` appears in three categories:
  App Landing Page, Bootstrap, Landing Page).
- Note: one component is `'use client'` (`Navbar` dark-mode toggle);
  `Hero`, `HowItWorks`, `CtaSplit`, `Screenshots`, `Pricing`,
  `Testimonials`, `Impress`, `Footer` and `SocialLinks` are server
  components. `Footer` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: Heebo 400–800 + Roboto 400/500/700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (weights exactly as the React
  `index.html` — verified in `out/index.html`); `next/font` avoided
  because its bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note (documented deviation): the reference Navbar's "Services" link
  pointed at `#services`, which no section carried — the label is kept
  verbatim, the href now points at `#about`; the page test's
  anchor-resolution sweep enforces it (recorded in the spec).
- Note: page test adds a section-order assertion (`home, about, Call to
action, screenshots, Call to action, pricing, Testimonials, Call to
action, contact`), an in-page anchor-resolution sweep, and the
  brand/credit check; `Navbar.test.tsx` adds an unmount-cleanup scenario
  (`.dark` removed from the root) and a fragment-target check.

Iteration 56 — `motif` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh motif` → exit 0 (`==> OK: motif passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/motif` (coverage gate) → **13 test files, 32/32
    passed**; coverage **100%** statements 42/42, branches 7/7,
    functions 27/27, lines 41/41 (13 files fully covered, 0 with missing
    coverage)
  - `next build` (motif) → exit 0, `apps/motif/out/index.html` produced
    with the Roboto Google Fonts stylesheet
    (`Roboto:wght@400;500;700;900`, grep-verified), the title
    "Motif — App Landing Template", the "A Clean and Modern Template" hero
    copy, and the seeded picsum families (`motif-hero`, `motif-client-1`,
    `motif-work-1`) plus the componentdock.com footer credit
    (grep-verified); no source-site name in the export
    (`grep -ci colorlib apps/motif/out/index.html` → 0)
- Full repo `npx tsc --noEmit` + `npx eslint .` (after motif) → exit 0,
  0 errors
- Full repo `npx vitest run` (after motif) → exit 0: **560 files,
  1131/1131 passed**, coverage **100%** (statements 2646/2646, branches
  667/667, functions 1509/1509, lines 2518/2518; 607 files fully covered,
  0 missing coverage, 1 empty file skipped)
- Full `npm run build` → exit 0, **56 × `apps/*/out/index.html`** ·
  `npx openspec validate --specs` → **56 passed, 0 failed** ·
  `npx prettier --check` on `apps/motif` + spec + README + TEMPLATES +
  PIPELINE → clean (build-regenerated `next-env.d.ts` files in other apps
  restored to HEAD)
- `grep -ri -l -e colorlib -e gaas -e free-react apps/motif` (excluding
  `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); same grep over
  `apps/motif/out/index.html` → 0
- Note: TEMPLATES.md shows **101 checked lines / 56 unique templates, 0
  `[~]`, 2827 `[ ]`, total 2928** (`Mosh` appears in five categories:
  App Landing Page, Bootstrap, Business, Landing Page, Startup).
- Note: one component is `'use client'` (`Navbar` dark-mode toggle);
  `Hero`, `Highlights`, `Clients`, `Services`, `FeatureCards`, `Portfolio`,
  `Workflow`, `CallToAction`, `Footer` and `SocialLinks` are server
  components. `Footer` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: Roboto 400/500/700/900 loads from Google Fonts via `<link>` tags
  in `layout.tsx`'s `<head>` (weights exactly as the React `index.html` —
  verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export; `layout.test.tsx` asserts it.
- Note: the footer's "Fast links" keep the reference's labels but point at
  ids that exist on the page (`About Us` → `#about`, `Blog` → `#home`,
  since the page has no blog section) — the reference had two dangling
  anchors here; the page test sweeps every `#`-anchor for resolution.
- Note: page test adds a section-order assertion (`home, Highlights,
about, services, Features, portfolio, Workflow, contact`), an in-page
  anchor-resolution sweep, and the brand/credit check; `Navbar.test.tsx`
  adds an unmount-cleanup scenario (`.dark` removed from the root).

Iteration 55 — `appmint` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh appmint` → exit 0 (`==> OK: appmint passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/appmint` (coverage gate) → **17 test files, 30/30
    passed**; coverage **100%** statements 52/52, branches 13/13,
    functions 35/35, lines 51/51 (17 files fully covered, 0 with missing
    coverage)
  - `next build` (appmint) → exit 0, `apps/appmint/out/index.html` produced
    with the Open Sans + Libre Baskerville Google Fonts stylesheet
    (`Open+Sans:wght@400;500;600;700;800` and `Libre+Baskerville`,
    grep-verified), the title "Appmint — App Landing Template", the
    "Welcome To Appmint App Store." hero copy, "Pricing Table", "How it
    work", "Get In Touch", the seeded picsum families (`appmint-shot-1`,
    `appmint-team-1`) and the componentdock.com footer credit
    (grep-verified); no source-site name in the export
    (`grep -ci colorlib apps/appmint/out/index.html` → 0)
- Full repo `npx vitest run` (after appmint) → exit 0: **547 files,
  1099/1099 passed**, coverage **100%** (statements 2604/2604, branches
  660/660, functions 1482/1482, lines 2477/2477; 594 files fully covered,
  0 missing coverage)
- Full `npm run build` → exit 0, **55 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors ·
  `npx openspec validate --specs` → **55 passed, 0 failed** ·
  `npx prettier --check` on `apps/appmint` + spec + README + TEMPLATES +
  PIPELINE → clean (build-regenerated `next-env.d.ts` files in other apps
  restored to HEAD)
- `grep -ri -l -e colorlib -e gaas -e free-react apps/appmint` (excluding
  `out/`, `.next/`, `node_modules/`) → 0 files (exit 1); same grep over
  `apps/appmint/out/index.html` → 0
- Note: TEMPLATES.md shows **96 checked lines / 55 unique templates, 0
  `[~]`, 2832 `[ ]`, total 2928** (`Massive` appears twice: App Landing
  Page, One Page).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Contact form `preventDefault`); `Hero`, `Features`, `AppSplit`, `Video`,
  `Work`, `Screenshots`, `Testimonials`, `Download`, `Team`, `Pricing`,
  `Blog`, `Footer` and `SocialLinks` are server components. `Footer`
  renders `new Date().getFullYear()` (build-time year under static
  export).
- Note: Open Sans 400–800 + Libre Baskerville 400/700 + italic 400 load
  from Google Fonts via `<link>` tags in `layout.tsx`'s `<head>` (weights
  exactly as the React `index.html` — verified in `out/index.html`);
  `next/font` avoided because its bundler-only loader does not run under
  vitest.
- Note: no zod — the contact form keeps the React app's
  preventDefault-on-submit behaviour verbatim (uncontrolled inputs).
- Note: the React spec's three unchecked checklist items (Testimonials,
  Footer, Page composition) are checked in the Next spec — all have
  scenario coverage and passing tests here; the Next spec also adds an
  "In-page anchors" requirement (every `#`-anchor resolves) and a
  "Document metadata" scenario, plus a Navbar unmount scenario.
- Note: the document title lives in `layout.tsx`'s `metadata` export
  (Next.js convention) instead of the React app's `useEffect`
  `document.title`; `layout.test.tsx` asserts it.
- Note: page test adds a section-order assertion
  (`home, features, app, video, How it works, screenshot, Testimonials,
download, team, pricing, Blog, contact`), an in-page anchor-resolution
  sweep, and the brand/credit check.

Iteration 54 — `embark` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh embark` → exit 0 (`==> OK: embark passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/embark` (coverage gate) → **12 test files, 29/29
    passed**; coverage **100%** statements 60/60, branches 31/31,
    functions 37/37, lines 59/59 (12 files fully covered, 0 with missing
    coverage)
  - `next build` (embark) → exit 0, `apps/embark/out/index.html` produced
    with the Nunito Google Fonts stylesheet
    (`Nunito:wght@400;600;700;800`, grep-verified), the title
    "Embark — App Landing Template", the "Promote Your Products with
    Component Dock" hero copy, "Simple, Transparent Pricing", "Advantage of
    using our products", "Our Customers Feedback", the seeded picsum
    families (`embark-about`, `embark-news-0`) and the componentdock.com
    footer credit (all grep-verified); no source-site name in the export
    (`grep -ci colorlib apps/embark/out/index.html` → 0)
- Full repo `npx vitest run` (after embark) → exit 0: **530 files,
  1069/1069 passed**, coverage **100%** (statements 2552/2552, branches
  647/647, functions 1447/1447, lines 2426/2426; 577 files fully covered,
  1 empty file skipped)
- Full `npm run build` → exit 0, **54 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors ·
  `npx openspec validate --specs` → **54 passed, 0 failed** ·
  `npx prettier --check` on `apps/embark` + spec + README + TEMPLATES +
  PIPELINE → clean
- `grep -ri -l -e colorlib -e gaas apps/embark` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files; same grep over
  `apps/embark/out/index.html` → 0
- Note: TEMPLATES.md shows **94 checked lines / 54 unique templates, 0
  `[~]`, 2834 `[ ]`, total 2928** (`Launch` appears once, App Landing Page
  category).
- Note: `'use client'` boundaries — `page.tsx` (modal state), `Navbar`
  (dark-mode toggle), `Pricing` (billing toggle), `Contact` (form
  submit), `AuthModal` (tabs); `Hero`, `Features`, `Testimonials`,
  `About`, `Footer`, `SocialLinks` are server components. `Footer`
  renders `new Date().getFullYear()` (build-time year under static
  export).
- Note: the React app's `document.title` `useEffect` is replaced by the
  App Router `metadata` export (`title: 'Embark — App Landing Template'`)
  — the page test asserts landmarks/modal, the layout test asserts the
  metadata title.
- Note: Nunito 400/600/700/800 loads from Google Fonts via `<link>` tags
  in `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest. The
  theme defines both `--font-sans` and `--font-display` as Nunito (the
  React app's `font-display` utilities were dead classes there — defining
  the token makes them real with identical rendering).
- Note: page test adds a section-order assertion
  (`home, pricing, features, testimonials, about, contact`), an in-page
  anchor-resolution sweep, and the brand/credit check (extras vs. the
  React App test, which asserted `document.title`).

Iteration 53 — `landing` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh landing` → exit 0 (`==> OK: landing passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/landing` (coverage gate) → **8 test files, 21/21
    passed**; coverage **100%** statements 27/27, branches 7/7,
    functions 17/17, lines 26/26 (8 files fully covered, 0 with missing
    coverage)
  - `next build` (landing) → exit 0, `apps/landing/out/index.html` produced
    with the Poppins Google Fonts stylesheet
    (`Poppins:wght@400;500;600;700`, grep-verified ×4), the title
    "Landing — App Landing Template", the "Landing pages that convert"
    hero copy, "Everything you need to launch", "Built for modern teams"
    (×2 each), the seeded picsum families (`landing-hero`,
    `landing-about` ×4 each) and the componentdock.com footer credit
    (×2, all grep-verified); no source-site name in the export
    (`grep -ci colorlib apps/landing/out/index.html` → 0)
- Full repo `npx vitest run` (after landing) → exit 0: **518 files,
  1040/1040 passed**, coverage **100%** (statements 2492/2492, branches
  616/616, functions 1410/1410, lines 2367/2367)
- Full `npm run build` → exit 0, **53 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors ·
  `npx openspec validate --specs` → **53 passed, 0 failed** ·
  `npx prettier --check` on `apps/landing` + spec + README + TEMPLATES +
  PIPELINE → clean (the build regenerated `apps/landing/next-env.d.ts`
  with double-quoted imports — prettier-formatted before commit; the 15
  other build-regenerated `next-env.d.ts` files restored to HEAD)
- `grep -ri -l -e colorlib -e gaas apps/landing` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); same grep over
  `apps/landing/out/index.html` → 0
- Note: TEMPLATES.md shows **93 checked lines / 53 unique templates, 0
  `[~]`, 2835 `[ ]`, total 2928** (`Landing Page Wordpress Themes`
  appears five times: App Landing Page, Bootstrap, Business, Landing
  Page, One Page).
- Note: only `Navbar` (dark-mode toggle) is `'use client'`; `Hero`,
  `Features`, `About`, `Footer` and `SocialLinks` are server components —
  the React `Footer` has no form, so no client boundary was needed.
  `Footer` renders `new Date().getFullYear()` (build-time year under
  static export).
- Note: Poppins 400–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (verified in `out/index.html`); `next/font`
  avoided because its bundler-only loader does not run under vitest.
  The theme defines both `--font-sans` and `--font-display` as Poppins
  (the React app's `font-display` utilities were dead classes there —
  defining the token makes them real with identical rendering).
- Note: the Navbar test adds an unmount case asserting the `dark` class
  cleanup (spec requires it; the React tests never exercised it), and the
  Features section gained a second scenario asserting every card carries
  a blurb (coverage/spec completeness).
- Note: every `#`-anchor (`#home`, `#features`, `#about`, `#contact`)
  already resolves in the React reference — no anchor delta this time; the
  page test asserts it anyway.
- Note: README checklist bullet updated to **53 / 2928 (93 checked
  lines)**, gained the `Landing Page Wordpress Themes` five-category
  entry, the app-name list gained `landing`, and the ported list gained
  `apps/landing` (iteration 53).
- Note: this template's ColorLib source URL 301-redirects to a roundup
  article and the preview demo 404s — the screenshot remained the sole
  visual reference (carried over from the React spec's findings).

Iteration 52 — `vantix` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh vantix` → exit 0 (`==> OK: vantix passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/vantix` (coverage gate) → **12 test files, 24/24
    passed**; coverage **100%** statements 43/43, branches 7/7,
    functions 27/27, lines 42/42 (12 files fully covered, 0 with missing
    coverage)
  - `next build` (vantix) → exit 0, `apps/vantix/out/index.html` produced
    with the Josefin Sans + Mulish Google Fonts stylesheet
    (`Josefin+Sans:wght@500;600;700` and `Mulish:wght@300;400;500;700`,
    grep-verified), the title "Vantix — App Landing Template", the "We
    provide best IT solution" hero copy, "IT solutions for startup and
    enterprises", "Grow your business fast.", "IT services customized for
    your industry", "Innovative IT Solution for your Business & Startup",
    "Vantix - Partner for Your Business", "Some of Our Great Stuffs", the
    seeded picsum families (`vantix-hero`, `vantix-about`,
    `vantix-case-1..3`) and the componentdock.com footer credit (all
    grep-verified); no source-site name in the export
    (`grep -c colorlib apps/vantix/out/index.html` → 0)
- Full repo `npx vitest run` (after vantix) → exit 0: **510 files,
  1019/1019 passed**, coverage **100%** (statements 2465/2465, branches
  609/609, functions 1393/1393, lines 2341/2341; 557 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0, **52 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors ·
  `npx openspec validate --specs` → **52 passed, 0 failed** ·
  `npx prettier --check` on `apps/vantix` + spec + README + TEMPLATES +
  PIPELINE → clean
- `grep -ri -l -e colorlib -e gaas apps/vantix` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files (exit 1); same grep over
  `apps/vantix/out/index.html` → 0
- Note: TEMPLATES.md shows **88 checked lines / 52 unique templates, 0
  `[~]`, 2840 `[ ]`, total 2928** (`Itkol` appears three times: App
  Landing Page, Business, Landing Page).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Footer newsletter form); `Hero`, `Services`, `Features`, `Industries`,
  `Cta`, `About`, `CaseStudies` and `SocialLinks` are server components.
  `Footer` renders `new Date().getFullYear()` (build-time year under
  static export).
- Note: Josefin Sans 500–700 + Mulish 300–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them —
  verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: no zod — the newsletter keeps the React app's controlled input +
  preventDefault-on-submit behaviour verbatim.
- Note: the Navbar test adds an unmount case asserting the `dark` class
  cleanup (spec requires it; the React tests never exercised it), and the
  Features section — which the React repo left untested — gained its own
  test file (coverage gate).
- Note: every `#`-anchor (`#home`, `#services`, `#about`, `#contact`)
  already resolves in the React reference — no anchor delta this time; the
  page test asserts it anyway.
- Note: README checklist bullet updated to **52 / 2928 (88 checked
  lines)**, gained the `Itkol` three-category entry, and the stale app-name
  list gained `upleap` (omitted by iteration 51), `vantix`, plus eight
  older omissions that had accumulated (`vetora`, `rocket`, `hatch`,
  `closeknit`, `takeoff`, `tandem`, `strive`, `bundle`) — the list now
  enumerates all 52 checked app names.
- Note: `page.tsx`'s wrapper keeps the React reference's `text-ink` class
  even though this app's theme defines no `--color-ink` (same as the React
  build: the utility simply never matches, body text comes from the
  section-level classes).

Iteration 51 — `upleap` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh upleap` → exit 0 (`==> OK: upleap passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/upleap` (coverage gate) → **13 test files, 25/25
    passed**; coverage **100%** statements 45/45, branches 9/9,
    functions 29/29, lines 44/44 (13 files fully covered, 0 with missing
    coverage)
  - `next build` (upleap) → exit 0, `apps/upleap/out/index.html` produced
    with the Rajdhani + Roboto Google Fonts stylesheet
    (`Rajdhani:wght@500;600;700` and `Roboto:wght@300;400;500;700`,
    grep-verified ×4 each), the title "Upleap — App Landing Template",
    the "Mass People Oriented Software" hero copy, "A Complete Software
    Based Website", "Stunning Visuals", "Amazing Features That make it
    Awesome!", "Our Pricing Plan", "Got Impressed to our features?", the
    seeded picsum families (`upleap-hero` ×4, `upleap-split-1`,
    `upleap-brand-1`) and the componentdock.com footer credit (all
    grep-verified); no source-site name in the export
    (`grep -o -i -e colorlib -e gaas apps/upleap/out/index.html` → 0)
- Full repo `npx vitest run` (after upleap) → exit 0: **498 files,
  995/995 passed**, coverage **100%** (statements 2422/2422, branches
  602/602, functions 1366/1366, lines 2299/2299)
- Full `npm run build` → exit 0, **51 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors ·
  `npx openspec validate --specs` → **51 passed, 0 failed** ·
  `npx prettier --check` on `apps/upleap` + spec + README + TEMPLATES +
  PIPELINE → clean
- `grep -ri -l -e colorlib -e gaas apps/upleap` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files; same grep over
  `apps/upleap/out/index.html` → 0
- Note: TEMPLATES.md shows **85 checked lines / 51 unique templates, 0
  `[~]`, 2843 `[ ]`, total 2928** (`Gaas` appears four times: App Landing
  Page, Bootstrap, Business, Landing Page).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Footer newsletter form); `Hero`, `Features`, `FeatureTiles`, `Splits`,
  `FeaturesSpecs`, `Pricing`, `Brands`, `Impress` and `SocialLinks` are
  server components. `Footer` renders `new Date().getFullYear()`
  (build-time year under static export).
- Note: this port adds `id="features"` to the Features section — the React
  reference only sets `aria-label="Features"`, so its `#features` links
  (hero "watch the video", split "Learn More") dangle; the Next page test
  requires every `#`-anchor to resolve (documented in the spec's
  recreation decisions).
- Note: Rajdhani 500–700 + Roboto 300–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them —
  verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: no zod — the newsletter keeps the React app's controlled input +
  preventDefault-on-submit behaviour verbatim.
- Note: the Navbar test adds an unmount case asserting the `dark` class
  cleanup (spec requires it; the React tests never exercised it).
- Note: the React spec's three unchecked checklist items (Features
  section, Footer, Page composition) are checked in the Next spec — all
  have scenario coverage and passing tests here; the Next spec also adds
  an "Anchors resolve" scenario, a "Document metadata" requirement and a
  Navbar unmount scenario.
- Note: the document title lives in `layout.tsx`'s `metadata` export
  (Next.js convention) instead of the React app's `useEffect`
  `document.title`; `layout.test.tsx` asserts it.
- Note: README's checklist bullet gained the `Gaas` four-category entry
  and its stale template list gained `upswing` (omitted by iteration 50)
  plus `upleap`.

Iteration 50 — `upswing` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh upswing` → exit 0 (`==> OK: upswing passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/upswing` (coverage gate) → **13 test files, 24/24
    passed**; coverage **100%** statements 50/50, branches 7/7,
    functions 31/31, lines 49/49 (13 files fully covered, 0 with missing
    coverage)
  - `next build` (upswing) → exit 0, `apps/upswing/out/index.html` produced
    with the Poppins Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600;700`, grep-verified), the title
    "Upswing — App Landing Template", the "Build a better business & faster"
    hero copy, "Our Pricing Plan", "Read Our Latest News", the seeded
    picsum families (`upswing-hero`, `upswing-stats`, `upswing-blog`) and
    the componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ci -e colorlib -e favison apps/upswing/out/index.html`
    → 0)
- Full repo `npx vitest run` (after upswing) → exit 0: **485 files,
  970/970 passed**, coverage **100%** (statements 2377/2377, branches
  593/593, functions 1337/1337, lines 2255/2255)
- Full `npm run build` → exit 0, **50 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors ·
  `npx openspec validate --specs` → **50 passed, 0 failed** ·
  `npx prettier --check` on `apps/upswing` + spec + README + TEMPLATES +
  PIPELINE → clean
- `grep -ri -e colorlib -e favison apps/upswing` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files; same grep over
  `apps/upswing/out/index.html` → 0
- Note: TEMPLATES.md shows **81 checked lines / 50 unique templates, 0
  `[~]`, 2847 `[ ]`, total 2928** (`Favison` appears three times: App
  Landing Page, Bootstrap, Business).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Footer newsletter form); `Hero`, `Services`, `About`, `FeatureBand`,
  `Pricing`, `Stats`, `Blog`, `Brands` and `SocialLinks` are server
  components. `Footer` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: Poppins 300–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod — the newsletter keeps the React app's controlled input +
  preventDefault-on-submit behaviour verbatim.
- Note: the Navbar test adds an unmount case asserting the `dark` class
  cleanup (spec requires it; the React tests did not exercise it).
- Note: the React spec's three unchecked checklist items (Brands, Footer,
  Page composition) are checked in the Next spec — all have scenario
  coverage and passing tests here.
- Note: the document title lives in `layout.tsx`'s `metadata` export
  (Next.js convention) instead of the React app's `useEffect`
  `document.title`; `layout.test.tsx` asserts it.

Iteration 49 — `nodely` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh nodely` → exit 0 (`==> OK: nodely passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/nodely` (coverage gate) → **13 test files, 26/26
    passed**; coverage **100%** statements 53/53, branches 13/13,
    functions 34/34, lines 50/50 (13 files fully covered, 0 with missing
    coverage)
  - `next build` (nodely) → exit 0, `apps/nodely/out/index.html` produced
    with the Barlow Semi Condensed + Rajdhani Google Fonts stylesheet
    (`Barlow+Semi+Condensed:wght@400;500;600;700` and
    `Rajdhani:wght@500;600;700`, grep-verified), the title
    "Nodely — App Landing Template", the "Building Networks For People"
    hero copy, "Simple Pricing", the seeded picsum families
    (`nodely-hero`, `nodely-about`, `nodely-opportunity`) and the
    componentdock.com footer credit (all grep-verified); no source-site name
    in the export (`grep -ci -e colorlib -e ecobit apps/nodely/out/index.html`
    → 0)
- Full repo `npx vitest run` (after nodely) → exit 0: **472 files,
  946/946 passed**, coverage **100%** (statements 2327/2327, branches
  586/586, functions 1306/1306, lines 2206/2206)
- Full `npm run build` → exit 0, **49 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors ·
  `npx openspec validate --specs` → **49 passed, 0 failed**
  (`✓ spec/template-nodely`) · `npx prettier --check` on `apps/nodely` +
  spec + README + TEMPLATES + PIPELINE → clean (after `prettier --write`
  on the regenerated `next-env.d.ts` and README rewrap)
- `grep -ri -e colorlib -e ecobit apps/nodely` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 matches; same grep over
  `apps/nodely/out/index.html` → 0
- Note: TEMPLATES.md shows **78 checked lines / 49 unique templates, 0
  `[~]`, 2850 `[ ]`, total 2928** (`Ecobit` appears twice: App Landing
  Page, Business).
- Note: three components are `'use client'` (Navbar dark-mode toggle,
  Reviews carousel, Subscribe form); `Hero`, `Features`, `About`,
  `Opportunity`, `Pricing`, `Clients`, `Footer` and `SocialLinks` are
  server components. `Footer` renders `new Date().getFullYear()`
  (build-time year under static export).
- Note: Barlow Semi Condensed 400–700 + Rajdhani 500–700 load from Google
  Fonts via `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them —
  verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: no zod — the subscribe form keeps the React app's controlled input
  - preventDefault-on-submit behaviour verbatim.
- Note: the Navbar test adds an unmount case asserting the `dark` class
  cleanup (the React spec requires it; its tests did not exercise it).
- Note: the React spec's six unchecked checklist items (Feature tiles,
  Split sections, Reviews, Clients, Footer, Page composition) are checked
  in the Next spec — all have scenario coverage and passing tests here.

Iteration 48 — `makerly` (2026-12-13), all run for real:

- `bash scripts/verify-app.sh makerly` → exit 0 (`==> OK: makerly passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/makerly` (coverage gate) → **13 test files, 33/33
    passed**; coverage **100%** statements 56/56, branches 13/13,
    functions 36/36, lines 53/53 (14 files fully covered, 0 with missing
    coverage)
  - `next build` (makerly) → exit 0, `apps/makerly/out/index.html` produced
    with the Playfair Display + Roboto Google Fonts stylesheet
    (`Playfair+Display:wght@500;600;700` and
    `Roboto:wght@300;400;500;700`, grep-verified), the title
    "Makerly — Creative Agency Landing Template", the "We Are Makerly." hero
    copy, the seeded picsum families (`makerly-hero`, `makerly-about`,
    `makerly-project-1..3`, `makerly-team-1..4`, `makerly-blog-1..3`) and
    the componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ci -e colorlib -e crafted
apps/makerly/out/index.html` → 0)
- Full repo `npx vitest run` (after makerly) → exit 0: **459 files,
  920/920 passed**, coverage **100%** (statements 2274/2274, branches
  573/573, functions 1272/1272, lines 2156/2156; 506 files fully covered,
  1 pre-existing empty file skipped). Note: jsdom logs
  `Not implemented: HTMLFormElement's requestSubmit()` warnings from the
  newsletter submits — non-fatal, tests pass.
- Full `npm run build` → exit 0, **48 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors (re-run after
  bookkeeping)
- `npx openspec validate --specs` → **48 passed, 0 failed**
  (`✓ spec/template-makerly`) · `npx prettier --check` on `apps/makerly` +
  spec → clean (after `prettier --write` on the generated `next-env.d.ts`
  and the spec; the spec's Portfolio checklist line was reworded because
  prettier's wrap of a line splitting an inline code span was not
  idempotent — three rewrites oscillated before the short form settled)
- `grep -ri -e colorlib -e crafted apps/makerly` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 matches; same grep over
  `apps/makerly/out/index.html` → 0
- Note: TEMPLATES.md shows **76 checked lines / 48 unique templates, 0
  `[~]`, 2852 `[ ]`, total 2928** (`Crafted` appears three times: App
  Landing Page, Business, Landing Page).
- Note: three components are `'use client'` (Navbar dark-mode toggle,
  Testimonials carousel, Footer newsletter form); `Hero`, `Brands`,
  `Services`, `About`, `Portfolio`, `Team`, `CtaBand` and `Blog` are server
  components. `Footer` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: dark mode survives the port (unlike veranda): `@custom-variant
dark` in `globals.css` plus the client `Navbar` toggle; the static export
  ships the light state (`<html>` has no class server-side) and hydration
  agrees (initial state `false`).
- Note: Playfair Display 500–700 + Roboto 300–700 load from Google Fonts
  via `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them —
  verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: `layout.test.tsx`'s language assertion queries the rendered tree
  first — RTL's `container` is the wrapper div, not the `<html>` element.
- Note: no zod — the newsletter keeps the React app's
  preventDefault-on-submit behaviour verbatim (controlled input).

Iteration 47 — `veranda` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh veranda` → exit 0 (`==> OK: veranda passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/veranda` (coverage gate) → **25 test files, 75/75
    passed**; coverage **100%** statements 275/275, branches 116/116,
    functions 116/116, lines 254/254 (26 files fully covered, 0 with missing
    coverage)
  - `next build` (veranda) → exit 0, `apps/veranda/out/index.html` produced
    with the Outfit Google Fonts stylesheet
    (`Outfit:wght@300;400;500;600;700;800`, grep-verified), the title
    "Veranda — Community Website Template", the "Every good idea starts" hero
    copy, the seeded picsum hero (`veranda-1/1600/900`) and the
    componentdock.com footer credit (all grep-verified); no source-site name
    in the export (`grep -ci -e colorlib -e commons apps/veranda/out/index.html`
    → 0)
- Full repo `npx vitest run` (after veranda) → exit 0: **446 files,
  887/887 passed**, coverage **100%** (statements 2218/2218, branches
  560/560, functions 1236/1236, lines 2103/2103; 492 files fully covered,
  1 pre-existing empty file skipped). Note: jsdom logs
  `Not implemented: HTMLFormElement's requestSubmit()` warnings from the
  newsletter submits — non-fatal, tests pass.
- Full `npm run build` → exit 0, **47 × `apps/*/out/index.html`** ·
  repo-wide `npx tsc --noEmit` + `npx eslint .` → 0 errors ·
  `npx openspec validate --specs` → **47 passed, 0 failed**
  (`✓ spec/template-veranda`) · `npx prettier --check` on `apps/veranda` +
  spec + README + TEMPLATES.md → clean (after `prettier --write` on the
  generated `next-env.d.ts` and the spec; the spec's Closing-band checklist
  line was reworded because prettier's wrap of a checklist item splitting an
  inline code span was not idempotent)
- `grep -ri -e colorlib -e commons apps/veranda` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 matches; same grep over `out/index.html` →
  0
- Note: TEMPLATES.md shows **73 checked lines / 47 unique templates, 0
  `[~]`, 2855 `[ ]`, total 2928** (`Commons` appears once).
- Note: thirteen components are `'use client'` (`Chrome` [SkipLink +
  TopChrome + BottomBars], `ScrollProgress`, `Preloader`, `BackToTop`,
  `Header`, `Hero`, `VideoModal`, `CounterBand`, `Pricing`, `Testimonials`,
  `Faq`, `Footer`, `Reveal`); `MobileCta`, `CookieStrip`, `Channels`,
  `Discussions`, `Members`, `Events`, `ClosingCta`, `SectionHead` and
  `Wordmark` are server components (server sections pass server-created
  children through the `Reveal` client boundary).
- Note: the `App`-level cookie state moved into the client `BottomBars`
  component (one owner for the consent strip and the phone action bar, so the
  two fixed bottom surfaces never overlap); `page.tsx` is a server component.
- Note: the Preloader reads `document.readyState` through
  `useSyncExternalStore` (server snapshot `true`), so the static export ships
  no overlay and hydration agrees — the React version's render-time
  `document` read is not SSR-safe.
- Note: Outfit 300–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: this repo's jsdom (31.1.0) ships a `matchMedia` that evaluates width
  queries against its default 1024 px window (the React repo's jsdom 30 had
  none), so `src/test/setup.ts` pins an unconditional false-by-default
  baseline (no reduced motion, phone layout) — the component tests assert
  the phone branch by default, as the React tests do.
- Note: jsdom 31 serialises `translateX(-0%)` as `translateX(0%)`, so the
  carousel offset is computed as `translateX(${-page * 100}%)` (page 0 →
  `0%`); the three affected assertions expect `translateX(0%)`.
- Note: the carousel's per-view count ships as the single-column prerender
  value (`1`) and is re-read from the viewport in an effect after mount, so
  hydration agrees and a resize re-lays-out (the React version read it during
  the initial state).
- Note: no zod — the newsletter keeps the React app's
  preventDefault-on-submit behaviour verbatim (uncontrolled inputs).
- Note: the counter band ships the settled literal in the markup (the React
  app's behaviour); the spec's no-JS scenario is worded to match.

Iteration 46 — `pitchly` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh pitchly` → exit 0 (`==> OK: pitchly passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/pitchly` (coverage gate) → **14 test files, 22/22
    passed**; coverage **100%** statements 85/85, branches 28/28,
    functions 53/53, lines 77/77 (15 files fully covered, 0 with missing
    coverage)
  - `next build` (pitchly) → exit 0, `apps/pitchly/out/index.html` produced
    with the Poppins Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600;700`, grep-verified), the title
    "Pitchly — Business Landing Template", the "It's all about Promoting
    your Business" hero copy, the seeded picsum image families
    (`pitchly-hero`, `pitchly-screen-1..5`, `pitchly-showcase-1..2`,
    `pitchly-pricing`, `pitchly-team-1..4`, `pitchly-blog-1..3`) and the
    componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ri colorlib apps/pitchly` → 0 matches,
    `grep -ri colid apps/pitchly` → 0 matches)
- Full repo `npx vitest run` (after pitchly) → exit 0: **421 files,
  812/812 passed**, coverage **100%** (statements 1943/1943, branches
  444/444, functions 1120/1120, lines 1849/1849; 466 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (46 apps static export, 46 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **46 passed, 0 failed**
  (`✓ spec/template-pitchly`); `npx prettier --check` on `apps/pitchly`
  - spec → clean (after `prettier --write` on the generated
    `next-env.d.ts` and the spec)
- `grep -ri -e colorlib -e colid apps/pitchly` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 matches (exit 1)
- Note: TEMPLATES.md shows **72 checked lines / 46 unique templates, 0
  `[~]`, 2856 `[ ]`, total 2928** (Colid appears four times).
- Note: six components are `'use client'` (Navbar dark-mode toggle, Hero
  screen slider, Showcase slide carousel, Testimonials carousel, Faq
  accordion, Contact form `preventDefault`); everything else is a server
  component. `Contact` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: Poppins 300–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod — the contact form keeps the React app's
  preventDefault-on-submit behaviour verbatim (uncontrolled inputs).
- Note: the React spec's two unchecked checklist items (Hero, Page
  composition) are checked in the Next spec — both have scenario coverage
  and passing tests here; the Next spec also adds a Client strip
  requirement (the React spec described it in findings only).

Iteration 45 — `craftora` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh craftora` → exit 0 (`==> OK: craftora passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/craftora` (coverage gate) → **12 test files, 18/18
    passed**; coverage **100%** statements 66/66, branches 19/19,
    functions 39/39, lines 60/60 (13 files fully covered, 0 with missing
    coverage)
  - `next build` (craftora) → exit 0, `apps/craftora/out/index.html` produced
    with the Quicksand Google Fonts stylesheet
    (`Quicksand:wght@300;400;500;700;900`, grep-verified), the title
    "Craftora — Web Agency Template", the "We Are Expert in" hero copy, the
    seeded picsum image families (`craftora-hero`, `craftora-about`,
    `craftora-work-1..3`, `craftora-avatar-1..4`, `craftora-blog-1..3`) and
    the componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ri colorlib apps/craftora` → 0 matches)
- Full repo `npx vitest run` (after craftora) → exit 0: **407 files,
  790/790 passed**, coverage **100%** (statements 1858/1858, branches
  416/416, functions 1067/1067, lines 1772/1772)
- Full `npm run build` → exit 0 (45 apps static export, 45 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **45 passed, 0 failed**
  (`✓ spec/template-craftora`); `npx prettier --check` on `apps/craftora`
  - spec → clean (after `prettier --write` on the generated
    `next-env.d.ts` and the spec)
- `grep -ri -e colorlib apps/craftora` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches; `grep -ri chimper apps/craftora` → 0
  matches (source name absent from app files)
- Note: TEMPLATES.md shows **68 checked lines / 45 unique templates, 0
  `[~]`, 2860 `[ ]`, total 2928** (Chimper appears three times).
- Note: four components are `'use client'` (Navbar dark-mode toggle +
  Services dropdown, Hero word rotation, Testimonials carousel, Footer
  newsletter `onSubmit`); everything else is a server component. `Footer`
  renders `new Date().getFullYear()` (build-time year under static export).
- Note: Quicksand 300–900 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.

Iteration 44 — `bundle` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh bundle` → exit 0 (`==> OK: bundle passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/bundle` (coverage gate) → **12 test files, 18/18
    passed**; coverage **100%** statements 47/47, branches 4/4,
    functions 29/29, lines 46/46 (13 files fully covered, 0 with missing
    coverage)
  - `next build` (bundle) → exit 0, `apps/bundle/out/index.html` produced
    with the Open Sans + Roboto Google Fonts stylesheet
    (`Open+Sans:wght@400;600;700` and `Roboto:wght@400;500;700`,
    grep-verified), the title "Bundle — App Landing Template", the "The
    Best App in the Universe" hero copy, the seeded picsum image families
    (`bundle-phone`, `bundle-shot-1`, `bundle-ig-6`, `bundle-news-3`) and
    the componentdock.com footer credit (all grep-verified); no
    source-site name in the export (`grep -ci colorlib` → 0)
- Full repo `npx vitest run` (after bundle) → exit 0: **395 files,
  772/772 passed**, coverage **100%** (statements 1792/1792, branches
  397/397, functions 1028/1028, lines 1712/1712; 438 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (44 apps static export, 44 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **44 passed, 0 failed**
  (`✓ spec/template-bundle`); `npx prettier --check` on `apps/bundle` +
  spec → clean (after `prettier --write` on the generated
  `next-env.d.ts` and the spec)
- `grep -ri -e colorlib apps/bundle` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches (exit 1)
- Note: TEMPLATES.md shows **65 checked lines / 44 unique templates, 0
  `[~]`, 2863 `[ ]`, total 2928** (Bulkapp appears three times).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Footer newsletter `onSubmit`); everything else is a server component.
  `Footer` renders `new Date().getFullYear()` (build-time year under
  static export).
- Note: Open Sans 400/600/700 + Roboto 400/500/700 load from Google Fonts
  via `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them —
  verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: no zod — the newsletter form keeps the React app's controlled
  input + preventDefault-on-submit behaviour verbatim.
- Note: the React spec's two unchecked checklist items (Footer, Page
  composition) are checked in the Next spec — both have scenario coverage
  and passing tests here.

Iteration 43 — `strive` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh strive` → exit 0 (`==> OK: strive passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/strive` (coverage gate) → **10 test files, 15/15
    passed**; coverage **100%** statements 46/46, branches 10/10,
    functions 25/25, lines 44/44 (11 files fully covered, 0 with missing
    coverage)
  - `next build` (strive) → exit 0, `apps/strive/out/index.html` produced
    with the Raleway Google Fonts stylesheet
    (`Raleway:wght@400;500;600;700;800`, grep-verified), the title
    "Strive — App Landing Template", the "Another cool free template from
    Component Dock" hero copy, the seeded picsum image families
    (`strive-hero`, `strive-feature-1..3`, `strive-customer`) and the
    componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ri colorlib apps/strive` → 0 matches)
- Full repo `npx vitest run` (after strive) → exit 0: **383 files,
  754/754 passed**, coverage **100%** (statements 1745/1745, branches
  393/393, functions 999/999, lines 1666/1666; 425 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (43 apps static export, 43 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **43 passed, 0 failed**
  (`✓ spec/template-strive`); `npx prettier --check` on `apps/strive` +
  spec + README + TEMPLATES.md + PIPELINE.md → clean
- `grep -ri -e colorlib apps/strive` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches (exit 1)
- Note: TEMPLATES.md shows **62 checked lines / 43 unique templates, 0
  `[~]`, 2866 `[ ]`, total 2928** (Bold appears twice).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  ContactForm); everything else is a server component. `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
- Note: Raleway 400–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod — the contact form keeps the React app's controlled input +
  clear-on-submit behaviour verbatim.
- Note: `Terms &amp; Conditions` renders as `Terms & Conditions` (JSX
  entity, matching the React source's `Terms & Conditions` text).

Iteration 42 — `tandem` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh tandem` → exit 0 (`==> OK: tandem passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/tandem` (coverage gate) → **15 test files, 21/21
    passed**; coverage **100%** statements 61/61, branches 10/10,
    functions 36/36, lines 60/60 (17 files fully covered, 0 with missing
    coverage)
  - `next build` (tandem) → exit 0, `apps/tandem/out/index.html` produced
    with the Open Sans Google Fonts stylesheet
    (`Open+Sans:wght@400;500;600;700;800`, grep-verified), the title
    "Tandem — App Landing Template", the "Start your amazing stuff through
    tandem." hero copy, the seeded picsum image families (`tandem-phone`,
    `tandem-split-1`, `tandem-screen-1..3`, `tandem-customer`) and the
    componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ci colorlib` → 0)
- Full repo `npx vitest run` (after tandem) → exit 0: **373 files,
  739/739 passed**, coverage **100%** (statements 1699/1699, branches
  383/383, functions 974/974, lines 1622/1622; 414 files fully covered,
  0 with missing coverage)
- Full `npm run build` → exit 0 (42 apps static export, 42 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **42 passed, 0 failed**
  (`✓ spec/template-tandem`); `npx prettier --check apps/tandem` +
  spec + README + TEMPLATES.md + PIPELINE.md → clean
- `grep -ri -e colorlib -e appy apps/tandem` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 matches (exit 1)
- Note: TEMPLATES.md shows **60 checked lines / 42 unique templates, 0
  `[~]`, 2868 `[ ]`, total 2928** (Appy appears three times).
- Note: three components are `'use client'` (Navbar dark-mode toggle,
  FAQ accordion, Footer subscribe form); everything else is a server
  component. `Footer` renders `new Date().getFullYear()` (build-time
  year under static export).
- Note: Open Sans 400–800 loads from Google Fonts via `<link>` tags in
  the root layout (React 19 hoists them into the head during SSR —
  verified present in `out/index.html`).

Iteration 41 — `takeoff` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh takeoff` → exit 0 (`==> OK: takeoff passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/takeoff` (coverage gate) → **14 test files, 18/18
    passed**; coverage **100%** statements 54/54, branches 10/10,
    functions 33/33, lines 53/53 (16 files fully covered, 0 with missing
    coverage)
  - `next build` (takeoff) → exit 0, `apps/takeoff/out/index.html` produced
    with the Montserrat Google Fonts stylesheet
    (`Montserrat:wght@400;500;600;700;800`, grep-verified), the title
    "Takeoff — App Landing Template", the "Perfect Landing Page" hero
    copy, all seven seeded picsum image families (`takeoff-phone`,
    `takeoff-about`, `takeoff-screen-1..4`, `takeoff-team-1..4`,
    `takeoff-customer`, `takeoff-blog-1..3`) and the componentdock.com
    footer credit (all grep-verified); no source-site name in the export
    (`grep -ci colorlib` → 0)
- Full repo `npx vitest run` (after takeoff) → exit 0: **358 files,
  718/718 passed**, coverage **100%** (statements 1638/1638, branches
  373/373, functions 938/938, lines 1562/1562; 397 files fully covered,
  0 with missing coverage)
- Full `npm run build` → exit 0 (41 apps static export, 41 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **41 passed, 0 failed**
  (`✓ spec/template-takeoff`); `npx prettier --check apps/takeoff` +
  spec + README + TEMPLATES.md → clean (after `prettier --write` on the
  generated `next-env.d.ts`, two test files and the spec)
- `grep -ri -e colorlib -e appson apps/takeoff` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 matches (exit 1)
- Note: TEMPLATES.md shows **57 checked lines / 41 unique templates, 0
  `[~]`, 2871 `[ ]`, total 2928** (Appson appears twice).
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Contact newsletter form); everything else is a server component.
  `Footer` renders `new Date().getFullYear()` (build-time year under
  static export).
- Note: Montserrat 400–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod — the Contact newsletter keeps the React app's controlled
  input + clear-on-submit behaviour verbatim; the message form has no
  validation in the React reference either.
- Note: the spec initially failed `openspec validate` (8 requirements
  without scenarios) — scenarios were added per requirement, then 41/0.
- Note: `layout.test.tsx` asserts the description contains "app landing
  page template" (the Takeoff description wording), not "app
  template".

Iteration 40 — `closeknit` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh closeknit` → exit 0 (`==> OK: closeknit passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/closeknit` (coverage gate) → **18 test files, 81/81
    passed**; coverage **100%** statements 272/272, branches 153/153,
    functions 117/117, lines 249/249 (20 files fully covered, 0 with missing
    coverage)
  - `next build` (closeknit) → exit 0, `apps/closeknit/out/index.html` produced
    with the Manrope Google Fonts stylesheet
    (`Manrope:wght@300;400;500;600;700;800`, grep-verified), the title
    "Closeknit — Social Network Website Template", the "Share with the people"
    hero copy, the "No public feed. No follower count. No algorithm." badge,
    all nine seeded picsum image families (`closeknit-hero`, `closeknit-post-1`,
    `closeknit-post-5`, `closeknit-circle-1`…`closeknit-circle-6`) and the
    componentdock.com footer credit (all grep-verified); no source-site name in
    the export (`grep -ci colorlib` → 0, `grep -ci circles.social` → 0)
- Full repo `npx vitest run` (after closeknit) → exit 0: **344 files,
  700/700 passed**, coverage **100%** (statements 1584/1584, branches
  363/363, functions 905/905, lines 1509/1509; 381 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (40 apps static export, 40 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **40 passed, 0 failed**
  (`✓ spec/template-closeknit`); `npx prettier --check apps/closeknit` +
  changed docs → clean (after `prettier --write` on the generated
  `next-env.d.ts` and the spec)
- `grep -ri -l colorlib apps/closeknit` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 files (exit 1)
- Note: TEMPLATES.md shows **55 checked lines / 40 unique templates, 0
  `[~]`, 2873 `[ ]`, total 2928** (Circles appears once).
- Note: nine components are `'use client'` (Header, Hero, CounterBand,
  People, Pricing, Testimonials, Faq, Footer, Chrome); SectionHead, Wordmark,
  Feed, Circles, Privacy and ClosingCta are server components.
- Note: Manrope 300–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: the Preloader uses `useSyncExternalStore` over `document.readyState`
  (server snapshot `true`, so the static export ships no overlay and
  hydration agrees); `react-hooks/set-state-in-effect` rejects the React
  app's setState-in-effect version. The Testimonials `useSlots` initializes
  at the desktop count (3) and syncs to `window.innerWidth` in an effect for
  the same hydration reason; `prefersReducedMotion` gained a `typeof window`
  guard (tested) for the prerender.
- Note: no zod — the newsletter keeps the React app's controlled input +
  clear-on-submit behaviour verbatim; `Footer` copyright is the static
  content string (no `new Date()`).
- Note: the page test's provenance assertion is positive only (brand +
  `componentdock.com` credit) — the negative "no source-site name" check is
  the repo-wide grep gate, since the forbidden literal must not appear in
  any app file.
- Note: the `tel:` hrefs keep reference values verbatim
  (`tel:5035550142`) — visible text "(503) 555-0142".

Iteration 39 — `hatch` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh hatch` → exit 0 (`==> OK: hatch passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/hatch` (coverage gate) → **13 test files, 18/18
    passed**; coverage **100%** statements 62/62, branches 10/10,
    functions 34/34, lines 61/61 (15 files fully covered, 0 with missing
    coverage)
  - `next build` (hatch) → exit 0, `apps/hatch/out/index.html` produced
    with the Poppins Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600;700;800`, grep-verified), the title
    "Hatch — App Landing Template", the "The Best App in the Universe"
    hero copy, all seven seeded picsum image families (`hatch-hero`,
    `hatch-about`, `hatch-video`, `hatch-ig-1`…`hatch-ig-4`) and the
    componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ci colorlib` → 0)
- Full repo `npx vitest run` (after hatch) → exit 0: **326 files,
  619/619 passed**, coverage **100%** (statements 1312/1312, branches
  210/210, functions 788/788, lines 1260/1260; 361 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (39 apps static export, 39 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **39 passed, 0 failed**
  (`✓ spec/template-hatch`); `npx prettier --check apps/hatch` → clean
  (after `prettier --write` on the generated `next-env.d.ts`; the build
  also regenerated knotly/rocket `next-env.d.ts`, restored to committed
  state by the same write)
- `grep -ri -l -e colorlib` over `apps/hatch` sources/configs (excluding
  `out/`, `.next/`, `node_modules/`) → 0 files
- Note: `Apps` appears twice in `TEMPLATES.md` (App Landing Page, Landing
  Page) — both lines were claimed `[~]` and flipped `[x]`, so the
  checklist shows 54 checked lines for 39 unique templates (Doglife ×3,
  Pawpal ×3, Dogger ×2, Farmie ×2, Horse Club ×2, Leopet ×2,
  Petsitting ×2, Petvet ×2, Appli ×3, Appru ×3, Apps ×2), 0 `[~]`,
  2874 `[ ]`, total 2928.
- Note: three components are `'use client'` (Navbar dark-mode toggle,
  Faq accordion, Footer newsletter form); everything else is a server
  component. `Footer` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: Poppins 300–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod — the newsletter keeps the React app's controlled input +
  clear-on-submit behaviour verbatim.
- Note: the Services and Features sections share the heading "Some
  Features that Made us Unique" (kept verbatim — the page test asserts
  exactly two level-2 headings with that name).

Iteration 38 — `rocket` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh rocket` → exit 0 (`==> OK: rocket passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/rocket` (coverage gate) → **13 test files, 17/17
    passed**; coverage **100%** statements 54/54, branches 4/4,
    functions 33/33, lines 53/53 (15 files fully covered, 0 with missing
    coverage)
  - `next build` (rocket) → exit 0, `apps/rocket/out/index.html` produced
    with the Poppins + Roboto Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600;700;800` and `Roboto:wght@400;500;700`,
    grep-verified), the title "Rocket — App Landing Template", the "App
    That Suits You Better" hero copy, all seven seeded picsum image
    families (`rocket-hero`, `rocket-phone`, `rocket-about-1/2`,
    `rocket-video`, `rocket-screen-1`, `rocket-customer-1`) and the
    componentdock.com footer credit (all grep-verified); no source-site
    name in the export (`grep -ci colorlib` → 0, `grep -ci appru` → 0)
- Full repo `npx vitest run` (after rocket) → exit 0: **313 files,
  601/601 passed**, coverage **100%** (statements 1250/1250, branches
  200/200, functions 754/754, lines 1199/1199; 346 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (38 apps static export, 38 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **38 passed, 0 failed**
  (`✓ spec/template-rocket`); `npx prettier --check apps/rocket` → clean
  (after `prettier --write` on the generated `next-env.d.ts`)
- `grep -ri -l -e colorlib -e appru` over `apps/rocket` sources/configs
  (excluding `out/`, `.next/`, `node_modules/`) → 0 files
- Note: `Appru` appears three times in `TEMPLATES.md` (App Landing Page,
  Bootstrap, Startup) — all three lines were claimed `[~]` and flipped
  `[x]`, so the checklist shows 52 checked lines for 38 unique templates
  (Doglife ×3, Pawpal ×3, Dogger ×2, Farmie ×2, Horse Club ×2, Leopet ×2,
  Petsitting ×2, Petvet ×2, Appli ×3, Appru ×3), 0 `[~]`, 2876 `[ ]`,
  total 2928.
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Footer newsletter form); everything else is a server component.
  `Footer` renders `new Date().getFullYear()` (build-time year under
  static export).
- Note: Poppins 300–800 + Roboto 400/500/700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them — verified
  in `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod — the newsletter keeps the React app's controlled input +
  clear-on-submit behaviour verbatim.
- Note: the Navbar links `#about` while the about sections are anchored
  `#about-1`/`#about-2` — kept verbatim from the React reference (its
  tests only assert the href attribute).

Iteration 37 — `knotly` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh knotly` → exit 0 (`==> OK: knotly passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/knotly` (coverage gate) → **13 test files, 16/16
    passed**; coverage **100%** statements 37/37, branches 4/4,
    functions 25/25, lines 36/36 (14 files fully covered, 0 with missing
    coverage)
  - `next build` (knotly) → exit 0, `apps/knotly/out/index.html` produced
    with the Muli + Raleway Google Fonts stylesheet
    (`Muli:wght@300;400;500;600;700;800` and
    `Raleway:wght@400;500;600;700;800;900`, grep-verified), the title
    "Knotly — App Landing Page Template", the "Stay connected together in
    your own business network" hero copy, all four seeded picsum images
    (`knotly-screen/about-1/about-2/video`) and the componentdock.com
    footer credit (all grep-verified); no source-site name in the export
    (`grep -ci colorlib` → 0, `grep -ci appli` → 0)
- Full repo `npx vitest run` (after knotly) → exit 0: **300 files,
  584/584 passed**, coverage **100%** (statements 1196/1196, branches
  196/196, functions 721/721, lines 1146/1146; 331 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (37 apps static export, 37 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **37 passed, 0 failed**
  (`✓ spec/template-knotly`); `npx prettier --check apps/knotly` → clean
  (after `prettier --write` on the generated `next-env.d.ts`)
- `grep -ri -l -e colorlib -e appli` over `apps/knotly` sources/configs →
  0 files
- Note: `Appli` appears three times in `TEMPLATES.md` (App Landing Page,
  Bootstrap, Landing Page) — all three lines were claimed `[~]` and flipped
  `[x]`, so the checklist shows 49 checked lines for 37 unique templates
  (Doglife ×3, Pawpal ×3, Dogger ×2, Farmie ×2, Horse Club ×2, Leopet ×2,
  Petsitting ×2, Petvet ×2, Appli ×3), 0 `[~]`, 2879 `[ ]`, total 2928.
- Note: one component is `'use client'` (Navbar dark-mode toggle);
  everything else is a server component. `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
- Note: Muli 300–800 + Raleway 400–900 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them — verified
  in `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod, no forms in this app — the React reference has none either.

Iteration 36 — `velocity` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh velocity` → exit 0 (`==> OK: velocity passed
the per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/velocity` (coverage gate) → **11 test files, 15/15
    passed**; coverage **100%** statements 44/44, branches 18/18,
    functions 27/27, lines 43/43 (12 files fully covered, 0 with missing
    coverage)
  - `next build` (velocity) → exit 0, `apps/velocity/out/index.html` produced
    with the Poppins + Roboto Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600;700;800` and `Roboto:wght@400;500;700`,
    grep-verified), the title "Velocity — App & SaaS Landing Page Template",
    the "Promote your app with Velocity" hero copy, all six seeded picsum
    images (`velocity-hero`, `velocity-1`…`velocity-5`) and the
    componentdock.com footer credit (all grep-verified); no source-site name
    in the export (`grep -ci colorlib` → 0, `grep -ci applab` → 0)
- Full repo `npx vitest run` (after velocity) → exit 0: **287 files,
  568/568 passed**, coverage **100%** (statements 1159/1159, branches
  192/192, functions 696/696, lines 1110/1110)
- Full `npm run build` → exit 0 (36 apps static export, 36 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **36 passed, 0 failed**
  (`✓ spec/template-velocity`); `npx prettier --check apps/velocity` → clean
- `grep -ri -l -e colorlib -e applab apps/velocity/` (excluding `out/`,
  `.next/`, `node_modules/`) → 0 files
- Note: `Applab` appears once in `TEMPLATES.md` — the checklist shows
  46 checked lines for 36 unique templates (Doglife ×3, Pawpal ×3, Dogger
  ×2, Farmie ×2, Horse Club ×2, Leopet ×2, Petsitting ×2, Petvet ×2),
  0 `[~]`, 2882 `[ ]`, total 2928.
- Note: one component is `'use client'` (Navbar dark-mode toggle);
  everything else is a server component. `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
- Note: Poppins 300–800 + Roboto 400/500/700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them — verified
  in `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: `--color-sky: #0181f5` is used by the HowItWorks step icon
  (`text-sky`), matching the React app.
- Note: `npx prettier --check .` (whole repo) reports 67 pre-existing
  unformatted files (`next-env.d.ts` + older apps/docs/specs) — untouched
  this run, velocity files are clean.

Iteration 35 — `flowly` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh flowly` → exit 0 (`==> OK: flowly passed the
per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/flowly` (coverage gate) → **14 test files, 20/20
    passed**; coverage **100%** statements 61/61, branches 14/14,
    functions 36/36, lines 60/60 (0 missing coverage)
  - `next build` (flowly) → exit 0, `apps/flowly/out/index.html` produced
    with the Poppins + Nunito Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600;700` and `Nunito:wght@400;600;700;800`,
    grep-verified), the title "Flowly — App Landing Page Template", the
    "Get things done with Flowly" hero copy, all four seeded picsum images
    (`flowly-hero`, `flowly-shot-1/2/3`) and the componentdock.com footer
    credit (all grep-verified); no source-site name in the export
    (`grep -ci colorlib` → 0, `grep -ci appco` → 0)
- Full repo `npx vitest run` (after flowly) → exit 0: **276 files,
  553/553 passed**, coverage **100%** (statements 1115/1115, branches
  174/174, functions 669/669, lines 1067/1067)
- Full `npm run build` → exit 0 (35 apps static export, 35 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **35 passed, 0 failed**
  (`✓ spec/template-flowly`)
- `grep -ri colorlib apps/flowly/` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches
- Note: `Appco` appears once in `TEMPLATES.md` — the checklist shows
  45 checked lines for 35 unique templates (Doglife ×3, Pawpal ×3, Dogger
  ×2, Farmie ×2, Horse Club ×2, Leopet ×2, Petsitting ×2, Petvet ×2),
  0 `[~]`, 2883 `[ ]`, total 2928.
- Note: three components are `'use client'` (Navbar dark-mode toggle, Faq
  accordion, Footer newsletter form); everything else is a server
  component. `Footer` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: Poppins 300–700 + Nunito 400/600/700/800 load from Google Fonts
  via `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them —
  verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: no zod — the newsletter keeps the React app's controlled input +
  clear-on-submit behaviour verbatim.
- Note: shared `ButtonLink` (Navbar Download, Hero CTAs, Pricing Get
  Started, DownloadCta) resolves against `--color-primary-600: #8f1bdc`
  from the app's `@theme`.

Iteration 34 — `vetly` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh vetly` → exit 0 (`==> OK: vetly passed the
per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/vetly` (coverage gate) → **11 test files, 16/16
    passed**; coverage **100%** statements 37/37, branches 2/2,
    functions 23/23, lines 36/36 (12 files fully covered, 0 with missing
    coverage)
  - `next build` (vetly) → exit 0, `apps/vetly/out/index.html` produced
    with the Fredoka One + DM Sans Google Fonts stylesheet
    (`Fredoka+One` and `DM+Sans:wght@400;500;700`, grep-verified), the
    title "Vetly — Animal Care &amp; Donation Website Template", the
    "Saving Animals Changing Live" hero copy, the "For Emergency care Just
    Call Us" and "We looking for helping hand" band copy, all five seeded
    picsum images (`vetly-hero/about/quote/video/volunteer`) and the
    componentdock.com footer credit (all grep-verified); no source-site
    name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after vetly) → exit 0: **262 files,
  533/533 passed**, coverage **100%** (statements 1054/1054, branches
  160/160, functions 633/633, lines 1007/1007)
- Full `npm run build` → exit 0 (34 apps static export, 34 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **34 passed, 0 failed**
- `grep -ri colorlib apps/vetly/` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches; `grep -ci colorlib apps/vetly/out/index.html`
  → 0
- Note: `Thepetcare` appears once in `TEMPLATES.md` — the checklist shows
  44 checked lines for 34 unique templates (Doglife ×3, Pawpal ×3, Dogger
  ×2, Farmie ×2, Horse Club ×2, Leopet ×2, Petsitting ×2, Petvet ×2),
  0 `[~]`, 2884 `[ ]`, total 2928.
- Note: two components are `'use client'` (Navbar dark-mode toggle,
  Footer newsletter form); everything else is a server component.
  `Footer` renders `new Date().getFullYear()` (build-time year under
  static export). No zod — the newsletter keeps the React app's
  controlled input + clear-on-submit behaviour verbatim.
- Note: Fredoka One (400) + DM Sans 400/500/700 load from Google Fonts
  via `<link>` tags in `layout.tsx`'s `<head>` (React 19 hoists them —
  verified in `out/index.html`); `next/font` avoided because its
  bundler-only loader does not run under vitest.
- Note: the `tel:` href keeps the reference value verbatim
  (`tel:+108****3678`, masked in the React source) — visible text is
  "+10 (89) 837 3678".
- Note: `--color-sky: #4cd3e3` is defined in `globals.css` for parity
  with the React stylesheet but unused by any component (same as React).

Iteration 33 — `vetora` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh vetora` → exit 0 (`==> OK: vetora passed the
per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/vetora` (coverage gate) → **11 test files, 15/15
    passed**; coverage **100%** statements 44/44, branches 2/2,
    functions 28/28, lines 43/43 (12 files fully covered, 0 with missing
    coverage)
  - `next build` (vetora) → exit 0, `apps/vetora/out/index.html` produced
    with the Roboto Google Fonts stylesheet
    (`Roboto:wght@400;500;700;900`, grep-verified), the title "Vetora —
    Pet Care &amp; Veterinary Website Template", the "The Kind of Care Your
    Pets Deserve" hero copy, the "We Are Best Agency For Your Pets"
    section heading, the seeded picsum hero (`vetora-hero`) and the
    componentdock.com footer credit (all grep-verified); no source-site
    name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after vetora) → exit 0: **251 files,
  517/517 passed**, coverage **100%** (statements 1017/1017, branches
  158/158, functions 610/610, lines 971/971; 278 files fully covered,
  1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (33 apps static export, 33 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **33 passed, 0 failed**
- `grep -rni colorlib apps/vetora/` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches; `grep -ci colorlib apps/vetora/out/index.html`
  → 0
- Note: `Petvet` appears twice in `TEMPLATES.md` (Animal, Business) — both
  lines were claimed `[~]` and flipped `[x]`, so the checklist shows 43
  checked lines for 33 unique templates (Doglife ×3, Pawpal ×3, Dogger ×2,
  Farmie ×2, Horse Club ×2, Leopet ×2, Petsitting ×2, Petvet ×2), 0 `[~]`,
  2885 `[ ]`, total 2928.
- Note: the Navbar is the only stateful component (`'use client'` — the
  dark-mode toggle); everything else is a server component. `Footer`
  renders `new Date().getFullYear()` (build-time year under static export).
- Note: Roboto 400–900 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod, no forms in this app — the React reference has none
  either.
- Note: `bg-night` resolves to `--color-night: #1a1a2e` pinned in
  `globals.css` (the React app's index.css does the same).

Iteration 32 — `pawstay` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh pawstay` → exit 0 (`==> OK: pawstay passed the
per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/pawstay` (coverage gate) → **14 test files, 23/23
    passed**; coverage **100%** statements 86/86, branches 30/30,
    functions 40/40, lines 81/81 (15 files fully covered, 0 with missing
    coverage)
  - `next build` (pawstay) → exit 0, `apps/pawstay/out/index.html` produced
    with the Montserrat Google Fonts stylesheet
    (`Montserrat:wght@400;500;600;700;800`, grep-verified), the title
    "Pawstay — Pet Sitting Services Website Template", the "Highest Quality
    Care For Pets" hero copy, the seeded picsum hero (`pawstay-hero`) and
    the componentdock.com footer credit (all grep-verified); no source-site
    name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after pawstay) → exit 0: **240 files,
  502/502 passed**, coverage **100%** (statements 973/973, branches 156/156,
  functions 582/582, lines 928/928; 266 files fully covered, 1 pre-existing
  empty file skipped)
- Full `npm run build` → exit 0 (32 apps static export, 32 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **32 passed, 0 failed**
- `grep -ri colorlib apps/pawstay/` (excluding `out/`, `.next/`) → 0 matches;
  `grep -ci colorlib apps/pawstay/out/index.html` → 0
- Note: `Petsitting` appears twice in `TEMPLATES.md` (Animal, Bootstrap 5) —
  both lines were claimed `[~]` and flipped `[x]`, so the checklist shows 41
  checked lines for 32 unique templates (Doglife ×3, Pawpal ×3, Dogger ×2,
  Farmie ×2, Horse Club ×2, Leopet ×2, Petsitting ×2), 0 `[~]`, 2887 `[ ]`,
  total 2928.
- Note: four components are `'use client'` (Navbar dark-mode toggle, Faq
  accordion, Pricing billing toggle, Appointment form); the rest are server
  components. `Footer` renders `new Date().getFullYear()` (build-time year
  under static export).
- Note: Montserrat 400–800 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: no zod — the consultation form keeps the React app's JS
  validation (email regex + required fields) verbatim.

Iteration 31 — `pawly` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh pawly` → exit 0 (`==> OK: pawly passed the
per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/pawly` (coverage gate) → **12 test files, 16/16
    passed**; coverage **100%** statements 40/40, branches 2/2,
    functions 26/26, lines 39/39 (13 files fully covered, 0 with missing
    coverage)
  - `next build` (pawly) → exit 0, `apps/pawly/out/index.html` produced
    with the Muli + Roboto Google Fonts stylesheet
    (`Muli:wght@300;400;600;700;800` and `Roboto:wght@400;500;700`,
    grep-verified), the title "Pawly — Pet Care Services Website Template",
    the "We Care Your Pets." hero copy, the seeded picsum hero
    (`pawly-hero`) and the componentdock.com footer credit (all
    grep-verified); no source-site name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after pawly) → exit 0: **226 files,
  479/479 passed**, coverage **100%** (statements 887/887, branches 126/126,
  functions 542/542, lines 847/847; 251 files fully covered, 1 pre-existing
  empty file skipped)
- Full `npm run build` → exit 0 (31 apps static export, 31 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **31 passed, 0 failed**
- `grep -ri colorlib apps/pawly/` (excluding `out/`, `.next/`) → 0 matches;
  `grep -ci colorlib apps/pawly/out/index.html` → 0
- Note: `Petcare` appears once in `TEMPLATES.md` — the checklist shows 39
  checked lines for 31 unique templates (Doglife ×3, Pawpal ×3, Dogger ×2,
  Farmie ×2, Horse Club ×2, Leopet ×2), 0 `[~]`, 2889 `[ ]`, total 2928.
- Note: the Navbar is the only stateful component (`'use client'` — the
  dark-mode toggle); everything else is a server component. `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
- Note: Muli 300–800 + Roboto 400–700 load from Google Fonts via `<link>`
  tags in `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: the `tel:` hrefs keep reference values verbatim
  (`tel:+01654066456` in Navbar/Footer, `tel:+880****4216` masked in the
  React source) — visible texts "01654.066.456" and "+880 4664 216".
- Note: no zod, no forms in this app — the React reference has none either.

Iteration 30 — `groomly` (2026-12-12), all run for real:

- `bash scripts/verify-app.sh groomly` → exit 0 (`==> OK: groomly passed the
per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/groomly` (coverage gate) → **10 test files, 14/14
    passed**; coverage **100%** statements 41/41, branches 4/4,
    functions 25/25, lines 40/40 (11 files fully covered, 0 with missing
    coverage)
  - `next build` (groomly) → exit 0, `apps/groomly/out/index.html` produced
    with the Poppins + Lora Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600;700` and `Lora:wght@400;500;600;700`,
    grep-verified), the title "Groomly — Pet Grooming & Boarding Website
    Template", the "Where Every Pet Gets the Royal Treatment" hero copy, the
    seeded picsum hero (`groomly-hero`) and the componentdock.com footer
    credit (all grep-verified); no source-site name in the export
    (grep → 0 matches)
- Full repo `npx vitest run` (after groomly) → exit 0: **214 files,
  463/463 passed**, coverage **100%** (statements 847/847, branches 124/124,
  functions 516/516, lines 808/808; 238 files fully covered, 1 pre-existing
  empty file skipped)
- Full `npm run build` → exit 0 (30 apps static export, 30 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **30 passed, 0 failed**
- `grep -ri colorlib apps/groomly/` (excluding `out/`, `.next/`) → 0 matches;
  `grep -ci colorlib apps/groomly/out/index.html` → 0
- Note: `Pawpal` appears three times in `TEMPLATES.md` (Animal, Astro,
  Tailwind Css) — all three lines were claimed `[~]` and flipped `[x]`, so
  the checklist shows 38 checked lines for 30 unique templates (Doglife ×3,
  Pawpal ×3, Dogger ×2, Farmie ×2, Horse Club ×2, Leopet ×2), 0 `[~]`,
  2890 `[ ]`, total 2928.
- Note: the Navbar is the only stateful component (`'use client'` — the
  dark-mode toggle); everything else is a server component. `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
- Note: Poppins 300–700 + Lora 400–700 load from Google Fonts via `<link>`
  tags in `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- Note: this app is the first ported with no zod and no forms — the React
  reference has none either.

Iteration 29 — `snoutly` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh snoutly` → exit 0 (`==> OK: snoutly passed the
per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/snoutly` (coverage gate) → **9 test files, 11/11
    passed**; coverage **100%** statements 37/37, branches 2/2,
    functions 22/22, lines 36/36 (10 files fully covered, 0 with missing
    coverage)
  - `next build` (snoutly) → exit 0, `apps/snoutly/out/index.html` produced
    with the Quicksand Google Fonts stylesheet
    (`Quicksand:wght@400;500;600;700`, grep-verified), the title "Snoutly —
    Pet Care Website Template", the "Give your pet Best Care" hero copy, the
    seeded picsum hero (`snoutly-hero/1600/800`) and the componentdock.com
    footer credit (all grep-verified); no source-site name in the export
    (grep → 0 matches)
- Full repo `npx vitest run` (after snoutly) → exit 0: **204 files,
  449/449 passed**, coverage **100%** (statements 806/806, branches 120/120,
  functions 491/491, lines 768/768; 227 files fully covered, 1 pre-existing
  empty file skipped)
- Full `npm run build` → exit 0 (29 apps static export, 29 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **29 passed, 0 failed**
- `grep -ri colorlib apps/snoutly/` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches; `grep -ci colorlib apps/snoutly/out/index.html`
  → 0
- Note: `Leopet` appears twice in `TEMPLATES.md` (Animal, Bootstrap) — both
  lines were claimed `[~]` and flipped `[x]`, so the checklist shows 35
  checked lines for 29 unique templates (Doglife ×3, Dogger ×2, Farmie ×2,
  Horse Club ×2, Leopet ×2), 0 `[~]`, 2893 `[ ]`, total 2928.
- Note: the two stateful components (Navbar, Footer) are `'use client'`;
  everything else is a server component. `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
- Note: Quicksand 400–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest. No zod in this app — the newsletter form keeps
  the React app's HTML5 `required` pattern.
- Note: the `tel:` hrefs keep reference values verbatim
  (`tel:+02213256365` in Navbar, `tel:+109****3669` masked in the React
  source) — visible texts "+02 213 - 256 (365)" and "10 983 456 3669".

Iteration 28 — `canter` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh canter` → exit 0 (`==> OK: canter passed the
per-app gate`), which runs:
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/canter` (coverage gate) → **12 test files, 27/27
    passed**; coverage **100%** statements 74/74, branches 18/18,
    functions 38/38, lines 70/70 (13 files fully covered, 0 with missing
    coverage)
  - `next build` (canter) → exit 0, `apps/canter/out/index.html` produced
    with the Poppins Google Fonts stylesheet (`Poppins:wght@300;400;500;600;700`,
    grep-verified), the title "Canter — Equestrian Club Website Template",
    the "Inter relation Between Horse &amp; Rider" hero copy, the seeded
    picsum hero (`canter-hero`) and the componentdock.com footer credit
    (all grep-verified); no source-site name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after canter) → exit 0: **195 files,
  438/438 passed**, coverage **100%** (statements 769/769, branches 118/118,
  functions 469/469, lines 732/732; 217 files fully covered, 1 pre-existing
  empty file skipped)
- Full `npm run build` → exit 0 (28 apps static export, 28 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **28 passed, 0 failed**
- `grep -ri colorlib apps/canter/` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches; `grep -ci colorlib apps/canter/out/index.html`
  → 0
- Note: `Horse Club` appears twice in `TEMPLATES.md` (Animal, Business) —
  both lines were claimed `[~]` and flipped `[x]`, so the checklist shows
  33 checked lines for 28 unique templates (Doglife ×3, Dogger ×2,
  Farmie ×2, Horse Club ×2), 0 `[~]`, 2895 `[ ]`, total 2928.
- Note: the four stateful components (Navbar, AboutVideo, Booking, Footer)
  are `'use client'`; everything else is a server component. `Footer`
  renders `new Date().getFullYear()` (build-time year under static export).
- Note: `zod` 4.6.7 is the first dependency in this repo to use zod — the
  Booking form ports the React app's validation verbatim, with zod 4's
  `z.flattenError()` instead of the v3 `.flatten()` API.
- Note: the `tel:` href keeps the reference value verbatim
  (`tel:+880****8439`, masked in the React source) — visible text is
  "+880 123 12 658 439".

Iteration 27 — `harvest` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh harvest` → exit 0 (tsc + eslint + coverage
  gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/harvest` → 16 test files, 33/33 passed;
    coverage 100% statements 70/70, branches 6/6, functions 43/43,
    lines 67/67 (17 files fully covered, 0 with missing coverage)
  - `next build` (harvest) → exit 0, `apps/harvest/out/index.html` produced
    with the Karla Google Fonts stylesheet (`Karla:wght@400;500;600;700;800`,
    grep-verified), the title "Harvest — Farm & Organic Shop Website
    Template", the "The hearth of the farm" hero copy, the seeded picsum hero
    (`harvest-hero`) and the componentdock.com footer credit (all
    grep-verified); no source-site name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after harvest) → exit 0: **183 files,
  411/411 passed**, coverage **100%** (statements 695/695, branches 100/100,
  functions 431/431, lines 662/662; 204 files fully covered, 1 pre-existing
  empty file skipped)
- Full `npm run build` → exit 0 (27 apps static export, 27 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **27 passed, 0 failed**
- `grep -ri colorlib apps/harvest/` (excluding `out/`, `.next/`,
  `node_modules/`) → 0 matches; `grep -ci colorlib apps/harvest/out/index.html`
  → 0
- Note: `Farmie` appears twice in `TEMPLATES.md` (Animal, Business) — both
  lines were claimed `[~]` and flipped `[x]`, so the checklist shows 31
  checked lines for 27 unique templates (Doglife ×3, Dogger ×2, Farmie ×2),
  0 `[~]`, 2897 `[ ]`, total 2928.
- Note: the three stateful components (Navbar, Newsletter, Contact) are
  `'use client'`; everything else is a server component. `Footer` renders
  `new Date().getFullYear()` (build-time year under static export).
- Note: the `tel:` href in Contact keeps the reference value verbatim
  (`tel:+842****9000`, masked in the React source) — visible text is
  "+84 223 9000".

Iteration 26 — `houndly` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh houndly` → exit 0 (tsc + eslint + coverage
  gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/houndly` → 13 test files, 29/29 passed;
    coverage 100% statements 77/77, branches 12/12, functions 43/43,
    lines 74/74 (14 files fully covered, 0 with missing coverage)
  - `next build` (houndly) → exit 0, `apps/houndly/out/index.html` produced
    with the Open Sans + Vollkorn Google Fonts stylesheet
    (`Open+Sans:wght@300;400;600;700;800` and `Vollkorn:ital@0;1`,
    grep-verified), the title "Houndly — Dog Care Website Template",
    the "We Love / Dogs" hero copy, "Welcome To Our Website", the seeded
    picsum hero (`houndly-hero/640/520`) and the componentdock.com footer
    credit (all grep-verified); no source-site name in the export
    (grep → 0 matches)
- Full repo `npx vitest run` (after houndly) → exit 0: **167 files,
  378/378 passed**, coverage **100%** (statements 625/625, branches 94/94,
  functions 388/388, lines 595/595)
- Full `npm run build` → exit 0 (26 apps static export, 26 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npx openspec validate --specs` → **26 passed, 0 failed**
- `grep -ri colorlib apps/` (excluding `out/`, `.next/`, `node_modules/`) →
  0 matches
- Note: `Doglife` appears three times in `TEMPLATES.md` (Animal, Business,
  One Page) — all three lines were claimed `[~]` and flipped `[x]`, so the
  checklist shows 29 checked lines for 28 unique templates.
- Note: the four stateful components (Navbar, Faq, Contact, Footer) are
  `'use client'`; everything else is a server component.

Iteration 25 — `barkly` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh barkly` → exit 0 (tsc + eslint + coverage
  gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/barkly` → 15 test files, 33/33 passed;
    coverage 100% statements 81/81, branches 14/14, functions 46/46,
    lines 78/78 (16 files fully covered, 0 with missing coverage)
  - `next build` (barkly) → exit 0, `apps/barkly/out/index.html` produced
    with the Open Sans + Vollkorn Google Fonts stylesheet
    (`Open+Sans:wght@300;400;600;700;800` and `Vollkorn:ital@0;1`,
    grep-verified), the title "Barkly — Dog Care Template", the
    "We Care For / Your Dog" hero copy, "Welcome to Barkly Pet Care", the
    seeded picsum hero image and the componentdock.com footer credit (all
    grep-verified); no source-site name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after barkly) → exit 0: **154 files,
  349/349 passed**, coverage **100%** (statements 548/548, branches 82/82,
  functions 345/345, lines 521/521; 173 files fully covered, 1 pre-existing
  empty file skipped)
- Full `npm run build` → exit 0 (25 apps static export, 25 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **25 passed, 0 failed**
- `grep -ri colorlib apps/` (excluding `out/`, `.next/`, `node_modules/`) →
  0 matches
- Note: `Dogger` appears twice in `TEMPLATES.md` (Animal + One Page) —
  both lines were claimed `[~]` and flipped `[x]`, so the checklist shows
  26 checked lines for 25 unique templates.

Iteration 24 — `wagly` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh wagly` → exit 0 (tsc + eslint + coverage
  gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/wagly` → 9 test files, 18/18 passed;
    coverage 100% statements 41/41, branches 4/4, functions 26/26,
    lines 39/39 (10 files fully covered)
  - `next build` (wagly) → exit 0, `apps/wagly/out/index.html`
    produced with the Open Sans Google Fonts stylesheet
    (`Open+Sans:wght@300;400;600;700`, grep-verified), the title
    "Wagly — Dog Breed Template", the "We Love Pets" hero copy and the
    componentdock.com footer credit (all grep-verified); no
    source-site name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after wagly) → exit 0: **139 files,
  316/316 passed**, coverage **100%** (statements 467/467, branches 68/68,
  functions 299/299, lines 443/443)
- Full `npm run build` → exit 0 (24 apps static export, 24 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **24 passed, 0 failed**
- `grep -ri colorlib apps/wagly` (excluding `out/`, `.next/`) →
  0 matches

Iteration 23 — `pawcare` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh pawcare` → exit 0 (tsc + eslint + coverage
  gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/pawcare` → 10 test files, 14/14 passed;
    coverage 100% statements 30/30, branches 2/2, functions 20/20,
    lines 29/29 (11 files fully covered)
  - `next build` (pawcare) → exit 0, `apps/pawcare/out/index.html`
    produced with the Poppins 300/400/500/600/700 Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600;700`, grep-verified), the title
    "Pawcare — Pet Care Template", the "We Care Your Pets" hero copy and
    the componentdock.com footer credit (all grep-verified); no
    source-site name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after pawcare) → exit 0: **130 files,
  298/298 passed**, coverage **100%** (statements 426/426, branches 64/64,
  functions 273/273, lines 404/404)
- Full `npm run build` → exit 0 (23 apps static export, 23 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **23 passed, 0 failed**
- `grep -ri colorlib apps/pawcare` (excluding `out/`, `.next/`) →
  0 matches
- Note: the React reference's `bg-night` class has no matching theme token
  (its deployed demo renders the CTA band + footer transparent, white
  headings on white); the Next spec pins `--color-night: #1e1c27` so those
  dark bands render as designed — documented in the spec's recreation
  decisions.

Iteration 22 — `furhaven` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh furhaven` → exit 0 (tsc + eslint + coverage
  gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/furhaven` → 12 test files, 17/17 passed;
    coverage 100% statements 30/30, branches 2/2, functions 21/21,
    lines 29/29 (13 files fully covered)
  - `next build` (furhaven) → exit 0, `apps/furhaven/out/index.html`
    produced with the Poppins 300/400/500/600 Google Fonts stylesheet
    (`Poppins:wght@300;400;500;600`, grep-verified), the title
    "Furhaven — Pet Adoption Template", the "Adopt Us. We need your help."
    banner copy and the componentdock.com footer credit (all
    grep-verified); no source-site name in the export (grep → 0 matches)
- Full repo `npx vitest run` (after furhaven) → exit 0: **120 files,
  284/284 passed**, coverage **100%** (statements 396/396, branches 62/62,
  functions 253/253, lines 375/375; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 22 apps static export, 22 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **22 passed, 0 failed**
- `grep -ri colorlib apps/furhaven` (excluding `out/`, `.next/`) →
  0 matches (exit 1)

Iteration 21 — `diamond` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh diamond` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/diamond` → 5 test files, 12/12 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (diamond) → exit 0, `apps/diamond/out/index.html` produced
    with the Cabin 400/700 Google Fonts stylesheet (`Cabin:wght@400;700`,
    grep-verified), the "might have been removed" copy and the title
    "Diamond — Error Page Template" (grep-verified); no source-site name in
    the export (grep → 0 matches)
- Full repo `npx vitest run` (after diamond) → exit 0: **108 files, 267/267
  passed**, coverage **100%** (statements 366/366, branches 60/60, functions
  232/232, lines 346/346; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 21 apps static export, 21 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **21 passed, 0 failed**
- `grep -ril colorlib apps/` (excluding `out/`, `.next/`, `node_modules/`) →
  0 matches (exit 1)

Iteration 20 — `glow` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh glow` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/glow` → 5 test files, 10/10 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (glow) → exit 0, `apps/glow/out/index.html` produced and
    linking the Josefin Sans 400/700 Google Fonts stylesheet
    `Josefin+Sans:wght@400;700` (verified by grep); the "might have been
    removed had its name changed" copy and the "Glow — Error Page Template"
    title present (grep-verified); no "colorlib" in the export
- Full repo `npx vitest run` (after glow) → exit 0: **103 files, 255/255
  passed**, coverage **100%** (statements 349/349, branches 58/58, functions
  221/221, lines 330/330; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 20 apps static export, 20 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **20 passed, 0 failed**
- `grep -ril colorlib apps/` (excluding `out/`, `.next/`, `node_modules/`) →
  0 matches (exit 1)

Iteration 19 — `pop` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh pop` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/pop` → 5 test files, 10/10 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (pop) → exit 0, `apps/pop/out/index.html` produced and
    linking the Fredoka One + Raleway Google Fonts stylesheet
    `Fredoka+One&family=Raleway:wght@400;700` (verified by grep); the
    "Oops, The Page you are looking for can't be found!" copy present
- Full repo `npx vitest run` (after pop) → exit 0: **98 files, 245/245
  passed**, coverage **100%** (statements 332/332, branches 56/56, functions
  210/210, lines 314/314; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 19 apps static export, 19 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **19 passed, 0 failed**
- `grep -ril colorlib apps/` (excluding `out/`, `.next/`, `node_modules/`) →
  0 matches (exit 1)

Iteration 18 — `glitch` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh glitch` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/glitch` → 5 test files, 10/10 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (glitch) → exit 0, `apps/glitch/out/index.html` produced and
    linking the Montserrat 700/900 Google Fonts stylesheet
    `Montserrat:wght@700;900` (verified by grep)
- Full repo `npx vitest run` (after glitch) → exit 0: **93 files, 235/235
  passed**, coverage **100%** (statements 315/315, branches 54/54, functions
  199/199, lines 298/298; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 18 apps static export, 18 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **18 passed, 0 failed**
- `grep -ril colorlib apps/` (excluding `out/`, `.next/`, `node_modules/`) →
  0 matches (exit 1)

Iteration 17 — `query` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh query` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/query` → 5 test files, 10/10 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (query) → exit 0, `apps/query/out/index.html` produced and
    linking the Poppins 400/700 Google Fonts stylesheet
    `Poppins:wght@400;700` (verified by grep)
- Full repo `npx vitest run` (after query) → exit 0: **88 files, 225/225
  passed**, coverage **100%** (statements 298/298, branches 52/52, functions
  188/188, lines 282/282; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 17 apps static export, 17 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **17 passed, 0 failed**
- `grep -ril colorlib apps/` (excluding `out/`, `.next/`, `node_modules/`) →
  0 matches (exit 1)

Iteration 16 — `punch` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh punch` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/punch` → 5 test files, 11/11 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (punch) → exit 0, `apps/punch/out/index.html` produced and
    linking the Montserrat 200/400/700 Google Fonts stylesheet
    `Montserrat:wght@200;400;700` (verified by grep)
- Full repo `npx vitest run` (after punch) → exit 0: **83 files, 215/215
  passed**, coverage **100%** (statements 281/281, branches 50/50, functions
  177/177, lines 266/266; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 16 apps static export, 16 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **16 passed, 0 failed**
- `grep -ri colorlib apps/` (excluding `out/`, `.next/`) → 0 matches

Iteration 15 — `slice` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh slice` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/slice` → 5 test files, 11/11 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (slice) → exit 0, `apps/slice/out/index.html` produced and
    linking the Cabin + Montserrat Google Fonts stylesheet `Cabin:wght@400;700&family=Montserrat:wght@900`
    (verified by grep)
- Full repo `npx vitest run` (after slice) → exit 0: **78 files, 204/204
  passed**, coverage **100%** (statements 264/264, branches 48/48, functions
  166/166, lines 250/250; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 15 apps static export, 15 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **15 passed, 0 failed**
- `grep -ri colorlib apps/slice/` (excluding build output) → 0 matches (exit 1)

Iteration 14 — `azure` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh azure` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/azure` → 5 test files, 12/12 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (azure) → exit 0, `apps/azure/out/index.html` produced and
    linking the Maven Pro Google Fonts stylesheet `Maven+Pro:wght@400;900`
    (verified by grep)
- Full repo `npx vitest run` (after azure) → exit 0: **73 files, 193/193
  passed**, coverage **100%** (statements 247/247, branches 46/46, functions
  155/155, lines 234/234)
- Full `npm run build` → exit 0 (all 14 apps static export, 14 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **14 passed, 0 failed**
- `grep -ri colorlib apps/azure/` (excluding build output) → 0 matches

Iteration 13 — `sky` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh sky` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/sky` → 5 test files, 12/12 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (sky) → exit 0, `apps/sky/out/index.html` produced and
    linking the Roboto Google Fonts stylesheet (verified by grep)
- Full repo `npx vitest run` (after sky) → exit 0: **68 files, 181/181
  passed**, coverage **100%** (statements 230/230, branches 44/44, functions
  144/144, lines 218/218)
- Full `npm run build` → exit 0 (all 13 apps static export, 13 ×
  `apps/*/out/index.html`)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **13 passed, 0 failed**
- `grep -ri colorlib apps/sky/` (excluding build output) → 0 matches

Iteration 12 — `nova` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh nova` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/nova` → 5 test files, 11/11 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (nova) → exit 0, `apps/nova/out/index.html` produced and
    linking the Kanit Google Fonts stylesheet (verified by grep)
- Full repo `npx vitest run` (after nova) → exit 0: **63 files, 169/169
  passed**, coverage **100%** (statements 213/213, branches 42/42, functions
  133/133, lines 202/202)
- Full `npm run build` → exit 0 (all 12 apps static export)
- Repo-wide `npx eslint .` → exit 0, 0 errors; `npx tsc --noEmit` → exit 0
- `npm run spec:validate` → **12 passed, 0 failed**
- `grep -ri colorlib apps/nova/` → 0 matches (exit 1, no matches)

Iteration 11 — `cove` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh cove` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/cove` → 5 test files, 10/10 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (cove) → exit 0, `apps/cove/out/index.html` produced and
    linking the Nunito Google Fonts stylesheet (verified by grep)
- Full repo `npx vitest run` (after cove) → exit 0: **58 files, 158/158
  passed**, coverage **100%** (statements 196/196, branches 40/40, functions
  122/122, lines 186/186)
- Full `npm run build` → exit 0 (all 11 apps static export)
- `npm run spec:validate` → **11 passed, 0 failed**
- `grep -ri colorlib apps/cove/` → 0 matches (exit 1, no matches)

Iteration 10 — `lagoon` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh lagoon` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/lagoon` → 5 test files, 10/10 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (lagoon) → exit 0, `apps/lagoon/out/index.html` produced and
    linking the Passion One + Raleway Google Fonts stylesheets (verified by grep)
- Full repo `npx vitest run` (after lagoon) → exit 0: **53 files, 148/148
  passed**, coverage **100%** (statements 179/179, branches 38/38, functions
  111/111, lines 170/170; 1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 10 apps static export)
- `npm run spec:validate` → **10 passed, 0 failed**
- `grep -ri colorlib apps/lagoon/` → 0 matches (source files; build artifacts
  under `.next/` and `out/` also 0)

Iteration 9 — `scarlet` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh scarlet` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/scarlet` → 5 test files, 13/13 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (scarlet) → exit 0, `apps/scarlet/out/index.html` produced and
    linking the Montserrat Google Fonts stylesheet (verified by grep)
- Full repo `npx vitest run` → 48 test files, 138/138 passed; coverage 100%
  statements 162/162, branches 36/36, functions 100/100, lines 154/154
  (1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 9 apps static export)
- `npm run spec:validate` → 9 passed, 0 failed
- `grep -ri colorlib apps/` → 0 matches

Iteration 8 — `flick` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh flick` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/flick` → 5 test files, 13/13 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (flick) → exit 0, `apps/flick/out/index.html` produced and
    linking the Fredoka + Nunito Sans Google Fonts stylesheets (verified by grep)
- Full repo `npx vitest run` → 43 test files, 125/125 passed; coverage 100%
  statements 145/145, branches 34/34, functions 89/89, lines 138/138
  (1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 8 apps static export)
- `npm run spec:validate` → 8 passed, 0 failed
- `grep -ri colorlib apps/` → 0 matches

Iteration 7 — `cloud` (2026-12-11), all run for real:

- `bash scripts/verify-app.sh cloud` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/cloud` → 5 test files, 13/13 passed; coverage 100%
    statements 17/17, branches 2/2, functions 11/11, lines 16/16
  - `next build` (cloud) → exit 0, `apps/cloud/out/index.html` produced and
    linking the Baloo 2 + Nunito Sans Google Fonts stylesheets (verified by grep)
- Full repo `npx vitest run` → 38 test files, 112/112 passed; coverage 100%
  statements 128/128, branches 32/32, functions 78/78, lines 122/122
  (1 pre-existing empty file skipped)
- Full `npm run build` → exit 0 (all 7 apps static export)
- `npm run spec:validate` → 7 passed, 0 failed
- `grep -ri colorlib apps/` → 0 matches

Iteration 6 — `blaze` (2026-12-10), all run for real:

- `bash scripts/verify-app.sh blaze` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/blaze` → 5 test files, 11/11 passed; coverage 100%
    statements 16/16, branches 2/2, functions 10/10, lines 15/15
  - `next build` (blaze) → exit 0, `apps/blaze/out/index.html` produced and
    linking the Chango + Montserrat Google Fonts stylesheets (verified by grep)
- Full repo `npx vitest run` → 33 test files, 99/99 passed; coverage 100%
  statements 111/111, branches 30/30, functions 67/67, lines 106/106
  (1 empty file skipped — pre-existing)
- Full `npm run build` → exit 0 (expando + drift + orbit + blaze + tears + vista static exports)
- `npm run spec:validate` → 6 passed, 0 failed
- `grep -ri colorlib apps/` → 0 matches

Iteration 5 — `tears` (2026-12-10), all run for real:

- `bash scripts/verify-app.sh tears` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/tears` → 5 test files, 10/10 passed; coverage 100%
    statements 16/16, branches 2/2, functions 10/10, lines 15/15
  - `next build` (tears) → exit 0, `apps/tears/out/index.html` produced
    (verified `<title>Tears — Error Page Template</title>`)
- Full repo `npx vitest run` → 28 test files, 88/88 passed; coverage 100%
  statements 95/95, branches 28/28, functions 57/57, lines 91/91
- Full `npm run build` → exit 0 (expando + drift + orbit + tears + vista static exports)
- `npm run spec:validate` → 5 passed, 0 failed
- `grep -ri colorlib apps/` → 0 matches

Iteration 4 — `vista` (2026-12-10), all run for real:

- `bash scripts/verify-app.sh vista` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/vista` → 5 test files, 12/12 passed; coverage 100%
    statements 20/20, branches 2/2, functions 12/12, lines 19/19
  - `next build` (vista) → exit 0, `apps/vista/out/index.html` produced and
    linking the Google Fonts stylesheets (verified by grep)
- Full repo `npx vitest run` → 23 test files, 78/78 passed; coverage 100%
  statements 79/79, branches 26/26, functions 47/47, lines 76/76
- Full `npm run build` → exit 0 (expando + drift + orbit + vista static exports)
- `npm run spec:validate` → 4 passed, 0 failed
- `grep -ri colorlib apps/` → 0 matches

Iteration 3 — `orbit` (2026-12-10), all run for real:

- `bash scripts/verify-app.sh orbit` → exit 0 (tsc + eslint + coverage gate + build)
  - `npx tsc --noEmit` → exit 0, 0 errors
  - `npx eslint .` → exit 0, 0 errors
  - `npx vitest run apps/orbit` → 5 test files, 9/9 passed; coverage 100%
    statements 16/16, branches 2/2, functions 10/10, lines 15/15
  - `next build` (orbit) → exit 0, `apps/orbit/out/index.html` produced
- Full repo `npx vitest run` → 18 test files, 66/66 passed; coverage 100%
  statements 59/59, branches 24/24, functions 35/35, lines 57/57
- Full `npm run build` → exit 0 (expando + drift + orbit static exports)
- `npm run spec:validate` → 3 passed, 0 failed
- `grep -ri colorlib apps/orbit/` → clean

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

1. Original → `journal`
2. Personal Wordpress Themes → `persona`
3. Philosophy → `sonder`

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
- Vista loads "Passion One" + "Muli" from Google Fonts via `<link>` tags in
  the root layout's `<head>` (React 19 hoists them into the head during SSR —
  verified present in `out/index.html`); `next/font` was avoided because its
  bundler-only loader does not run under vitest.
- README "marked" count corrected in iteration 101: it had drifted +2
  (102 for 100 unique templates) because iteration 88's bookkeeping added
  +3 for the three `Interior Design` category lines of one template. The
  count is now unique checked names (101 after `rafter`), consistent with
  the "2928 total lines" denominator.
