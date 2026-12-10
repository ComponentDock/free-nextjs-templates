# Template: Expanda (Dashboard & FAQ Accordion)

## Purpose

- Recreation of ColorLib Accordion 05 (`https://colorlib.com/wp/template/accordion-05/`, preview URL: `https://preview.colorlib.com/theme/accordion-05/`)
- Stack: Next.js App Router (static export), React 19, Tailwind CSS 4, TypeScript (strict), Lucide icons.
- Category: Dashboard / Interactive Accordion & Settings
- **Source design:** ColorLib "Accordion 05" — https://colorlib.com/wp/template/accordion-05/
- **React reference:** `/root/free-react-templates/apps/expando` (same assigned name, ported section-for-section).

## Design Tokens

- Brand Primary: `#6366f1` (Indigo 500), Accent: `#a855f7` (Purple 500)
- Background: `#f8fafc` (Slate 50), Card background: `#ffffff` (White)
- Text Primary: `#0f172a` (Slate 900), Text Muted: `#64748b` (Slate 500)
- Font Family: Inter, sans-serif (loaded via Google Fonts `<link>` in `src/app/layout.tsx`)
- Border Radius: `rounded-xl` (12px) for cards, `rounded-lg` for interactive items

## Requirements

### Requirement: Accordion Section Navigation

The application SHALL provide expandable/collapsible accordion sections for viewing management settings, location details, and hobbies.

#### Scenario: Expand Manage Section

- **WHEN** the Expanda application is loaded
- **THEN** the Manage section is expanded by default showing items: 01 Account, 02 Settings, 03 Profile

#### Scenario: Toggle Manage Section Off

- **WHEN** the user clicks on the "Manage" accordion header while it is open
- **THEN** the Manage section collapses and hides its sub-items

#### Scenario: Expand Location Section

- **WHEN** the user clicks on the "Location" accordion header
- **THEN** the Location section expands to show Regional Headquarters details

#### Scenario: Toggle Location Section Off

- **WHEN** the user clicks on the "Location" accordion header while it is open
- **THEN** the Location section collapses

#### Scenario: Expand Hobbies Section

- **WHEN** the user clicks on the "Hobbies" accordion header
- **THEN** the Hobbies section expands to show Photography & Hiking interests

#### Scenario: Toggle Hobbies Section Off

- **WHEN** the user clicks on the "Hobbies" accordion header while it is open
- **THEN** the Hobbies section collapses

#### Scenario: Footer Component Dock Link

- **WHEN** the Expanda application is loaded
- **THEN** the footer contains a link to https://www.componentdock.com/ branded as "Component Dock"

### Requirement: Static export

The application SHALL build as a static export (`output: 'export'` in
`next.config.mjs`), producing `apps/expando/out/` with no server-only APIs,
route handlers, or dynamic routes.

#### Scenario: Static build succeeds

- **GIVEN** the template is implemented from this spec
- **WHEN** `npm run build` runs
- **THEN** `apps/expando/out/index.html` is produced and the build exits 0

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/expando/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/expando/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Static export build produces `out/`
- [x] Expand Manage Section — the Manage section is expanded by default showing items: 01 Account, 02 Settings, 03 Profile
- [x] Toggle Manage Section Off — the Manage section collapses and hides its sub-items
- [x] Expand Location Section — the Location section expands to show Regional Headquarters details
- [x] Toggle Location Section Off — the Location section collapses
- [x] Expand Hobbies Section — the Hobbies section expands to show Photography & Hiking interests
- [x] Toggle Hobbies Section Off — the Hobbies section collapses
- [x] Footer Component Dock Link — footer links to https://www.componentdock.com/ branded "Component Dock"
