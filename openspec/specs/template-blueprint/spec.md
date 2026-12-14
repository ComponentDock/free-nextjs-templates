# Template: Blueprint (App & Template-Builder Landing Page)

## Purpose

Blueprint is a single-page app-landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free **"Unapp"** website
template design (https://colorlib.com/wp/template/unapp/), built under a
DIFFERENT name ("Blueprint" — the mandatory naming rule forbids reusing the
ColorLib source name) with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Unapp" — app / template-builder landing page
  (source: https://colorlib.com/wp/template/unapp/).
- **Primary reference:** the React recreation's finished source at
  `/root/free-react-templates/apps/blueprint` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). Secondary reference:
  the TEMPLATES.md screenshot (`unapp-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar (banner): "Blueprint" logo + Home, Works, Services, Blog,
     Pricing, Contact links + "Get premium" pill button + dark-mode toggle.
  2. Hero (`#home`): "Take on your biggest projects and goals" +
     "with Blueprint's high quality features" + Get premium CTA + dashboard
     preview image (seeded picsum).
  3. Features (`#works`): 3 tiles — Automatic Backup Data, Page Builder,
     Create your own template (lucide icons + shared blurb).
  4. Collaborate (`#works-band`): "Collaborate with your design team in a
     new way" + blurb + circular play link to a Vimeo staff-pick video.
  5. Steps (`#services`): two alternating rows — "Real template creation"
     and "Finish template creation", each with a phone-screenshot image,
     three icon+blurb feature items, and a "Start collaborating" CTA.
  6. Stats: 3 counters — 1500 satisfied customers, 500 preset options,
     1200 average response time (gradient band, lucide icons).
  7. Blog (`#blog`): "News from our Blog" + 3 post cards (title, date
     "May 12, 2018", seeded image, blurb, "by Dave Miller" link).
  8. Trust: "Already trusted by over 10,000 users" + subscribe form
     (e-mail input + Subscribe Now) that clears the input on submit.
  9. Pricing (`#pricing`): "Pricing" + 4 plans — Starter $9, Basic $27,
     Pro $74, Unlimited $140 — each with blurb and Select Plan CTA.
  10. Footer (`#contact`): brand "Blueprint", About Blueprint blurb +
      SocialLinks (GitHub / X / LinkedIn), Information links, Recent Blog,
      Contact Info (address, phone, e-mail), copyright line, and the
      Component Dock credit.
- **Design tokens (from the React twin's stylesheet):** primary blue
  `#499bea` (scale 50–900), indigo `#798eea` hero-gradient end, mint green
  `#4aca85` accents/CTAs (hover `#5ed092`), dark copy `#303133` (ink),
  muted copy `#7f7f7f` (smoke). Hero and Stats/Trust bands use a
  `-45deg` primary→accent gradient.
- **Fonts:** **Nunito** (body) + **Poppins** (headings), weights 400–700,
  via Google Fonts `<link>` in `layout.tsx` (matching the React twin's
  `index.html` exactly; `next/font` avoided because its bundler-only loader
  does not run under vitest).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/blueprint-<n>/<w>/<h>`); icons → lucide-react;
  brand glyphs → inline SVG; no assets copied.
- **Next.js conversion:** the React app's `document.title` `useEffect`
  becomes the `metadata` export in `src/app/layout.tsx`; the Google Fonts
  `<link>`/preconnects move into the layout `<head>`; `main.tsx`/`App.tsx`
  become `src/app/page.tsx`; Navbar ('use client' — dark-mode toggle with
  unmount cleanup) and Trust ('use client' — subscribe form state) are
  client components; every other component and the page/layout are server
  components.
- **Copy adaptation:** the metadata description says "built with Next.js,
  Tailwind CSS, and TypeScript" (the React twin's `index.html` says "with
  React") — the single intentional copy delta.
- **Shared UI:** `ButtonLink` from `@free-nextjs-templates/ui` is used for
  the pill CTAs (Navbar/Get premium, Hero/Get premium, Steps/Start
  collaborating, Pricing/Select Plan), exactly like the React twin uses
  `ButtonLink` from `@free-react-templates/ui`.

Blueprint lives in `apps/blueprint`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Blueprint",
anchor links to the page's sections, a "Get premium" CTA, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Blueprint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Blueprint" and links to Home, Works, Services, Blog, Pricing, and Contact
- **AND** the navbar SHALL show a "Get premium" link to `#pricing`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Dark mode cleanup on unmount

- **GIVEN** the dark mode is active
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

### Requirement: Hero section

The system SHALL render a gradient hero with a headline, a sub-headline, a
"Get premium" CTA, and an app dashboard preview image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Take on your biggest projects and goals"
- **AND** it SHALL show the sub-headline "with Blueprint's high quality features"
- **AND** it SHALL show a "Get premium" link to `#pricing`
- **AND** it SHALL show an image with alt text "Blueprint app dashboard preview"

### Requirement: Features section

The system SHALL render a features section with three tiles, each with a
title, a blurb, and an icon.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show tiles titled "Automatic Backup Data", "Page Builder", and "Create your own template"
- **AND** each tile SHALL show the shared "Far far away, behind the word mountains" blurb

### Requirement: Collaborate section

The system SHALL render a collaborate band with a heading, a blurb, and a
play-demo link that opens in a new tab.

#### Scenario: Collaborate content

- **GIVEN** the page is rendered
- **WHEN** the collaborate band is displayed
- **THEN** it SHALL contain a heading "Collaborate with your design team in a new way"
- **AND** it SHALL show a "Play demo video" link with `target="_blank"` to the Vimeo staff-picks video

### Requirement: Steps section

The system SHALL render a steps section with two alternating rows, each with
a heading, a phone-screenshot image, three icon+blurb feature items, and a
"Start collaborating" CTA.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the steps section is displayed
- **THEN** it SHALL contain headings "Real template creation" and "Finish template creation"
- **AND** each row SHALL show a seeded placeholder image and three feature blurbs
- **AND** each row SHALL show a "Start collaborating" link to `#works-band`

### Requirement: Stats section

The system SHALL render a stats band with three metrics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show "1500", "500", and "1200" with their labels

### Requirement: Blog section

The system SHALL render a blog section with a heading, an intro blurb, and
three post cards, each with a date, a title, a blurb, an image, and an
author link.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "News from our Blog"
- **AND** it SHALL show three cards titled "Building the Mention Sales Application on Blueprint" dated "May 12, 2018"
- **AND** each card SHALL show a "by Dave Miller" link and an image

### Requirement: Trust section

The system SHALL render a subscribe band with a heading, supporting copy,
and an e-mail form that clears the input after submission.

#### Scenario: Trust content

- **GIVEN** the page is rendered
- **WHEN** the trust band is displayed
- **THEN** it SHALL contain a heading "Already trusted by over 10,000 users"
- **AND** it SHALL show a required e-mail input labelled "Email address" and a "Subscribe Now" submit button

#### Scenario: Subscribe clears the input

- **GIVEN** the trust band is rendered and the user typed an address
- **WHEN** the user submits the form
- **THEN** the e-mail input SHALL be cleared

### Requirement: Pricing section

The system SHALL render a pricing section with four plans, each with a name,
a price, a blurb, and a "Select Plan" CTA.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing"
- **AND** it SHALL show plans "Starter" ($9), "Basic" ($27), "Pro" ($74), and "Unlimited" ($140) each with "per month"
- **AND** each plan SHALL show a "Select Plan" link to `#contact`

### Requirement: Footer

The system SHALL render a footer with the brand, four link/info columns, a
copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand "Blueprint", an "About Blueprint" blurb, "Information" links, "Recent Blog" entries, and "Contact Info" with address, phone, and e-mail
- **AND** it SHALL show a copyright line "© <year> Blueprint. All rights reserved."

### Requirement: Document metadata

The system SHALL export page metadata with the document title "Blueprint —
App Landing Template" and a description naming the template and the Next.js
stack.

#### Scenario: Metadata export

- **GIVEN** the app's root layout is inspected
- **WHEN** the `metadata` export is read
- **THEN** `title` SHALL be "Blueprint — App Landing Template"
- **AND** `description` SHALL mention the app landing template and "Next.js"

### Requirement: Google Fonts

The system SHALL load the Nunito and Poppins families from Google Fonts via
`<link>` stylesheets in the layout `<head>`, with preconnects to both font
hosts.

#### Scenario: Font stylesheets

- **GIVEN** the root layout renders
- **WHEN** the document head is inspected
- **THEN** a stylesheet link SHALL request `Nunito:wght@400;500;600;700` and `Poppins:wght@400;500;600;700`
- **AND** preconnects SHALL point at `fonts.googleapis.com` and `fonts.gstatic.com` (the latter with `crossorigin`)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
one level-1 heading, and every in-page anchor resolving to a real element.

#### Scenario: Full page render

- **GIVEN** the Blueprint page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** exactly one level-1 heading SHALL be rendered
- **AND** the sections SHALL appear in the reference order (home, works, works-band, services, stats, blog, trust, pricing)

#### Scenario: Anchor sweep

- **GIVEN** the composed page is rendered
- **WHEN** every `href^="#"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on the page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/blueprint/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/blueprint/` (excluding `out/`, `.next/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** no filename under `apps/blueprint/` SHALL carry those tokens
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Blueprint" + Home, Works, Services, Blog, Pricing, Contact links + Get premium CTA
- [x] Dark mode toggle — toggles `.dark` on the document root and reflects the current mode
- [x] Dark mode cleanup — the `.dark` class is removed on unmount
- [x] Hero section — level-1 heading "Take on your biggest projects and goals" + sub-headline + Get premium CTA + dashboard preview
- [x] Features section — tiles Automatic Backup Data / Page Builder / Create your own template with blurbs
- [x] Collaborate section — heading + blurb + Play demo video link (new tab)
- [x] Steps section — Real template creation / Finish template creation rows with images, feature items, Start collaborating CTAs
- [x] Stats section — 1500 / 500 / 1200 with their labels
- [x] Blog section — "News from our Blog" + three dated post cards with author links
- [x] Trust section — heading + e-mail form; submitting clears the input
- [x] Pricing section — Starter $9 / Basic $27 / Pro $74 / Unlimited $140 with Select Plan CTAs
- [x] Footer — brand, Information / Recent Blog / Contact Info columns, copyright line
- [x] Document metadata — title "Blueprint — App Landing Template" via the `metadata` export
- [x] Google Fonts — Nunito + Poppins stylesheet with both preconnects
- [x] Page composition — banner/main/contentinfo landmarks, one h1, reference section order, anchor sweep
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
