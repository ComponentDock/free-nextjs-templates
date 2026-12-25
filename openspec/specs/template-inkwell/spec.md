# Template: Inkwell (Contact Form)

## Purpose

Inkwell is a minimalist two-column contact form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free contact-form design catalogued in `TEMPLATES.md` under four rows —
**Axole** (Blog-category line 247, line 554, line 2464) and **Contact Form
V11** (Contact-Form-category line 1505), all pointing at the same React
recreation (source links live only here, in TEMPLATES.md and in the commit
text) — built under a different name with the monorepo stack: Next.js
(App Router + static export) + React 19 + Tailwind CSS 4 + TypeScript.

The design is a clean, professional **contact page**: an intro text column
("Get in Touch" heading, a short sales paragraph, a 24-hour response note)
beside a white rounded card holding a four-field contact form (First Name,
Last Name, Email, Message) with a full-width blue submit button, over a
light-gray page, closed by a one-line Component Dock credit footer. Signature
look: page `#f5f7fa`, white card `#ffffff`, brand blue `#4a90d9`
(`#3a7bc8` hover), heading `#2d3748`, body `#4a5568`, placeholder `#a0aec0`,
input border `#e2e8f0`.

The React twin (`/root/free-react-templates/apps/inkwell`) is the PRIMARY
reference: this spec ports that implementation section-for-section, changing
only what the Next.js App Router + static export requires (documented in the
"Next.js port deltas" section at the end).

## Design reference (replication findings)

- **Source:** the design catalogued as "Contact Form v11" —
  https://colorlib.com/wp/template/contact-form-v11/ (also catalogued as
  "Axole": https://colorlib.com/wp/template/axole/). Both slugs map to the
  same React recreation `apps/inkwell`; the `TEMPLATES.md` rows carry the
  links.
- **Source slug:** `contact-form-v11`
- **Preview URL analyzed:** https://colorlib.com/etc/cf/ContactFrom_v11/index.html
  — **HTTP 200**, 1,999 B, fetched 2026-10-23 (page `<title>`: "Contact
  V11"). The slug-only path `https://preview.colorlib.com/theme/contact-form-v11/`
  answers **404**; the live demo is the catalog alias above, recorded so the
  next prep does not repeat the probe.
- **Design tokens read from the live stylesheet**
  (`https://colorlib.com/etc/cf/ContactFrom_v11/css/style.css?v=f3a489e6`,
  fetched 2026-10-23): brand `#2f91ff`, `#00c513`, `#c80000`, `#df2351`;
  dominant neutrals `#adadad`, `#212529`, `#333333`; type Raleway-SemiBold,
  Raleway-Black, Raleway-Bold. Frequencies are the sheet's own literals, not a
  design guess.
- **Screenshot (visual reference):**
  https://colorlib.com/wp/wp-content/uploads/sites/2/ContactFrom_v11.jpg
- **Design-of-record:** the React twin has shipped, so its tokens (blue
  `#4a90d9`, page `#f5f7fa`, card `#ffffff`, Inter/Poppins body) are the
  values this recreation replicates section-for-section; the sheet literals
  above are provenance evidence, not values to re-derive.

## Requirements

### Requirement: Two-column layout

The template SHALL display a two-column layout on desktop (≥768px) with an
introductory text column on the left and a contact form card on the right.
On mobile (<768px), the columns SHALL stack vertically.

#### Scenario: Desktop layout shows two columns

- **WHEN** the viewport width is ≥768px
- **THEN** the intro text and form card are displayed side by side

#### Scenario: Mobile layout stacks columns

- **WHEN** the viewport width is <768px
- **THEN** the intro text and form card are stacked vertically

### Requirement: Intro text column

The left column SHALL contain a heading "Get in Touch", descriptive text
about the service, and a note about response time.

#### Scenario: Heading and text are visible

- **WHEN** the page loads
- **THEN** a heading "Get in Touch" is visible
- **AND** descriptive text about hearing from the user is visible
- **AND** a note about 24-hour response time is visible

### Requirement: Contact form with four fields

The form SHALL contain four controlled fields: First Name (text), Last Name
(text), Email (email), and Message (textarea). Each field SHALL have a
visible placeholder and an sr-only label for accessibility.

#### Scenario: User fills first name

- **WHEN** the user types "Jane" in the First Name field
- **THEN** the First Name field value is "Jane"

#### Scenario: User fills last name

- **WHEN** the user types "Doe" in the Last Name field
- **THEN** the Last Name field value is "Doe"

#### Scenario: User fills email

- **WHEN** the user types "jane@example.com" in the Email field
- **THEN** the Email field value is "jane@example.com"

#### Scenario: User fills message

- **WHEN** the user types "Hello there!" in the Message field
- **THEN** the Message field value is "Hello there!"

### Requirement: Form submission

The form SHALL prevent default submission (no page reload) when the submit
button is clicked.

#### Scenario: Submit does not reload page

- **WHEN** the user fills all fields and clicks "Send Message"
- **THEN** the form submission is handled without page reload

### Requirement: Accessible form

The form SHALL have an aria-label "Contact form" and each field SHALL have a
sr-only label for screen readers.

#### Scenario: Form has accessible landmark

- **WHEN** the page loads
- **THEN** a form with aria-label "Contact form" is present

#### Scenario: Fields have sr-only labels

- **WHEN** the page loads
- **THEN** each of First Name, Last Name, Email Address and Message has an
  associated sr-only label resolvable via `getByLabelText`

### Requirement: Footer with Component Dock link

The template SHALL display a footer with a link to
https://www.componentdock.com/ branded "Component Dock".

#### Scenario: Footer link opens in new tab

- **WHEN** the user views the footer
- **THEN** a link to "Component Dock" pointing to https://www.componentdock.com/ is visible
- **AND** the link opens in a new tab with `rel="noopener noreferrer"`

#### Scenario: Footer credit line present

- **WHEN** the page loads
- **THEN** the footer shows the "More templates at" credit line

### Requirement: Design tokens

The template SHALL use a blue brand color (#4a90d9) with a darker hover
shade (#3a7bc8), a light gray page background (#f5f7fa), white card
backgrounds, and the Inter font family on `body`.

#### Scenario: Brand color is applied

- **WHEN** the page loads
- **THEN** the submit button has a blue background color

#### Scenario: Page has light background

- **WHEN** the page loads
- **THEN** the page background is a light gray

### Requirement: Page metadata

The exported page SHALL carry the title "Inkwell — Personal Blog" and the
descriptive meta description via the Next.js `metadata` export, and SHALL
link the twin's exact Google Fonts stylesheet (Poppins) from the layout.

#### Scenario: Metadata is exported

- **WHEN** the layout module is loaded
- **THEN** `metadata.title` is "Inkwell — Personal Blog"
- **AND** `metadata.description` matches the twin's index.html description

#### Scenario: Font stylesheet is linked

- **WHEN** the layout renders
- **THEN** a `fonts.googleapis.com` stylesheet link containing `Poppins` is
  present in the document head

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/inkwell/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/inkwell/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `bash scripts/verify-app.sh inkwell` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [ ] Two-column layout — side by side at ≥768px, stacked below (flex
      `md:flex-row md:items-center`, `w-full md:w-1/2` columns)
- [ ] Intro text column — "Get in Touch" heading + service paragraph +
      24-hour response note
- [ ] Contact form with four controlled fields (First Name, Last Name,
      Email, Message) with placeholders and sr-only labels
- [ ] Form submission — preventDefault, no page reload; values persist
      after submit
- [ ] Accessible form — `aria-label="Contact form"` landmark + four
      resolvable sr-only labels
- [ ] Footer — "More templates at" + Component Dock link to
      https://www.componentdock.com/ (target `_blank`, `rel="noopener
      noreferrer"`)
- [ ] Design tokens wired through `@theme`: brand `#4a90d9`, brand-dark
      `#3a7bc8`, bg-page `#f5f7fa`, text-heading `#2d3748`, text-body
      `#4a5568`, text-placeholder `#a0aec0`, input-border `#e2e8f0`,
      card `#ffffff`, `@custom-variant dark`, `body` font Inter
- [ ] `metadata` title/description + twin's exact Poppins Google Fonts
      `<link>` in `layout.tsx`
- [ ] `'use client'` on exactly 1 file (`ContactForm` — `useState`);
      `page`, `Footer`, `layout` are server components
- [ ] No references to ColorLib (name, domain, URL, source template name) in
      any app file or filename — provenance stays in this spec,
      TEMPLATES.md and the commit text

## Next.js port deltas (vs. the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `<title>` and `<meta name="description">`
   become the `metadata` export verbatim ("Inkwell — Personal Blog" + the
   twin's index.html description string).
2. Poppins is loaded with the twin's exact Google Fonts `<link>` URL in the
   layout `<head>` (preconnect pair included). `next/font` is not used: its
   loader does not run under vitest. Quirk preserved verbatim: the twin
   links Poppins while its CSS sets `body { font-family: 'Inter', sans-serif }`
   (Inter is never loaded) — both kept as shipped.
3. No routing on the page (a single static contact page), so no
   `next/navigation` / `next/link` — the footer credit is a plain `<a>`,
   exactly as in the twin.
4. `'use client'` on exactly 1 file: `ContactForm` (controlled `useState`
   fields). `page.tsx`, `Footer.tsx` and `layout.tsx` stay server
   components; `handleSubmit`'s `preventDefault` runs in the browser only.
5. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (app root + `packages/ui/src`), the twin's `@theme` tokens, its
   `@custom-variant dark` and `@layer base` rules (smooth scroll, Inter
   body) unchanged.
6. Tests: `App.test.tsx` → `src/app/page.test.tsx`, `ContactForm.test.tsx`
   and `Footer.test.tsx` kept 1:1 (assertions unchanged), plus a new
   `layout.test.tsx` for `metadata` + the font link; `vitest.config.ts`
   forces the automatic JSX runtime (the tsconfig `jsx: preserve` quirk) and
   `src/test/setup.ts` imports `@testing-library/jest-dom/vitest`.
7. `package.json`: `@free-nextjs-templates/inkwell`, `next build` with
   `output: 'export'` static export. Unused twin dependencies dropped
   (`@free-react-templates/ui`, `lucide-react`, `zod` — the twin imports
   none of them); `package-lock.json` is committed (npm workspaces rule,
   unlike the React repo's bun.lock rule).
