# Template: Aegis (Security Template)

## Purpose

Aegis is a single-page cybersecurity threat-protection platform landing
template in the free-nextjs-templates monorepo. It is a Next.js App Router
recreation of the ColorLib free "Shieldnet" website template design
(source: https://colorlib.com/wp/template/shieldnet/), built under a
DIFFERENT name (Aegis — the shield, defense) per the monorepo naming
mandate, with the monorepo stack: Next.js App Router + static export
(`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-aegis/spec.md`,
implementation at `/root/free-react-templates/apps/aegis`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Shieldnet" — cybersecurity / threat protection
  platform landing template (source: https://colorlib.com/wp/template/shieldnet/).
- **Screenshot (visual reference):** `shieldnet-template-1771944037639.jpg`
  in `TEMPLATES.md` — stark white page, vibrant rose/red (#e11d48)
  primary for CTAs/logo/stats, dark-mode dashboard mockup graphic in the
  hero, pill buttons, Inter typography, dark gray footer.
- **Section order (1:1, from the live demo DOM):**
  1. Navbar (sticky, white/80 blur): "Aegis" shield-check logo + links
     Solutions, Pricing, About, Blog, Contact + "Get Protected" pill CTA;
     dark-mode toggle + mobile hamburger drawer.
  2. Hero (light gradient `from-gray-50 via-primary-50/… to-white`, split
     layout): pill badge "Trusted by 2,000+ Security Teams Worldwide" (with
     dot), H1 "Stop Threats Before They Strike" — the tail word is a
     `text-primary-600` span with a typewriter effect cycling
     ["Strike", "Spread", "Escalate", "Damage"] (static fallback "Strike"),
     blurb "Aegis delivers AI-powered threat detection, automated response,
     and continuous monitoring to protect your endpoints, cloud workloads,
     and identities — all from a single unified platform.", CTAs "Start
     Free Trial" (solid primary pill) + "Watch Demo" (white/border pill),
     stats row (10M+ Endpoints Protected, 500B+ Events Analyzed, 0.001%
     False Positive Rate, 24/7 SOC Coverage); right column: dark "Threat
     Dashboard" mockup card (`rounded-2xl border bg-gray-900 shadow-2xl
shadow-primary-900/10`) with header (shield icon + "Threat
     Dashboard", green dot "All Systems Protected"), 3 stat tiles (Threats
     Blocked 2,847 ↑12% today · Active Endpoints 14,329 All healthy · Risk
     Score Low 12/100), and a "Recent Detections" feed (Ransomware attempt
     blocked — endpoint-ws042 · 2 min ago — Critical; Suspicious login from
     new location — user: j.smith · 8 min ago — Medium; Vulnerability
     patched automatically — CVE-2026-1847 · 23 min ago — Resolved).
  3. Stats band (`border-y border-gray-200 bg-gray-50`): 4 JS-animated
     counters — Endpoints Protected, Events Analyzed Daily, False Positive
     Rate, SOC Coverage (static DOM renders "0", counters animate on scroll
     into view; the screenshot shows the large rose numbers).
  4. Defense (id="solutions"): kicker pill "Solutions", h2 "Complete Cyber
     Defense", blurb "From endpoint to cloud, our integrated security
     platform protects every layer of your digital infrastructure against
     advanced threats.", 6 icon cards — Endpoint Detection & Response,
     Cloud Security, Identity Protection, Threat Intelligence,
     Vulnerability Management, Incident Response.
  5. Testimonials (id="testimonials"): kicker "Testimonials", h2 "Trusted
     by Security Leaders", blurb "See why CISOs and security teams across
     industries choose Aegis to protect their organizations.", CAROUSEL
     (prev/next arrow buttons + 4 slide dots) of 6 quote cards — Marcus
     Chen (CISO, Meridian Financial Group), Sarah Blackwell (VP of
     Security, HealthCore Systems), James Okafor (Head of InfoSec, NovaTech
     Industries), Elena Petrova (SOC Manager, Global Logistics Corp),
     David Kim (CISO, Pacific Retail Holdings), Rachel Torres (Director of
     IT Security, Apex Manufacturing) — each with 5-star row, quote,
     avatar initial, name, role. Pages of 3, `pageCount = 6 - 3 + 1 = 4`.
  6. Contact (id="contact"): kicker "Get In Touch", h2 "Talk to a Security
     Expert", blurb "Ready to strengthen your security posture? Our team of
     cybersecurity experts is available 24/7 to assess your needs and
     recommend the right protection.", lead form (Full Name*, Email
     Address*, Phone Number, Project Type select, Project Details*,
     "Send Message" button) + info column (Phone (555) 567-8901, Email
     security@aegis.io, Address 1200 Cyber Defense Blvd, Washington, DC
     20001, Office Hours Mon–Fri 7:00 AM–6:00 PM / Sat 8:00 AM–2:00 PM /
     Sun Closed) + OpenStreetMap iframe embed.
  7. FAQ (id="faq"): h2 "Frequently Asked Questions", blurb "Common
     questions about our cybersecurity platform and security services.", 5
     accordion items — "How quickly can Aegis be deployed?", "Does Aegis
     replace our existing SIEM?", "What is your false positive rate?", "Do
     you offer 24/7 managed detection and response?", "How does Aegis
     protect against zero-day attacks?".
  8. CTA (`bg-gradient-to-br from-primary-600 to-primary-800`): h2 "Ready
     to Secure Your Organization?", blurb "Join thousands of security teams
     who trust Aegis to protect their most critical assets. Start your free
     trial today.", buttons "Start Free Trial" (white on gradient) + "Talk
     to Expert" (outline).
  9. Footer (`bg-gray-900`): brand blurb "Advanced threat protection
     platform for modern teams. Detect, prevent, and respond to cyber
     threats in real time.", phone/email/address, socials (Twitter,
     LinkedIn, GitHub), 3 link columns — Solutions, Resources, Company —
     Privacy Policy / Terms of Service / Style Guide links, copyright.
     Plus the cookie-consent dialog (Decline / Accept All) and the
     back-to-top button rendered after the footer.

### Design tokens

- **Brand colors — rose/red scale (primary):** #e11d48 (rose-600, primary
  buttons/logo/stats), darker #be123c, #9f1239, #881337 (CTA gradient
  stops, hover), lighter #f43f5e, #fb7185, #fda4af, #fecdd3, #ffe4e6,
  #fff1f2 (badge bg, hero gradient tint).
- **Neutrals — gray scale:** #f9fafb (50), #f3f4f6 (100), #e5e7eb (200),
  #d1d5db (300), #9ca3af (400), #6b7280 (500), #4b5563 (600), #374151
  (700), #1f2937 (800), #111827 (900, footer bg), #030712 (950).
- **Font:** "Inter" weights 300–800 (`--font-sans`), via one Google Fonts
  `<link>` in the layout head.
- **Shapes:** pill buttons (`rounded-full`), `rounded-2xl` cards, sections
  alternate `bg-gray-50` / white with `py-20 lg:py-28` rhythm; dark mode
  via `dark:bg-gray-900` / `dark:bg-gray-950` (class-based `@custom-variant`).
- **Gradients:** hero `bg-gradient-to-b from-gray-50 via-primary-50/40
to-white`; CTA `bg-gradient-to-br from-primary-600 to-primary-800`;
  dashboard mockup shadow `shadow-2xl shadow-primary-900/10`.

### Recreation decisions

- Photos/graphics → seeded picsum placeholders
  (`https://picsum.photos/seed/aegis-<n>/<w>/<h>`); the hero "Threat
  Dashboard" mockup is built from real DOM (cards + feed), not an image.
  (This design happens to use no photography at all — the dashboard,
  icons and avatars are DOM/icon-driven; no picsum seeds render.)
- Icons → lucide-react (ShieldCheck, Cloud, Fingerprint, Radar, Bug,
  Siren, Phone, Mail, MapPin, Clock, Star, ChevronDown, ChevronLeft,
  ChevronRight, Send, PlayCircle, Sun, Moon, Menu, X, ArrowUp,
  ArrowUpRight, CheckCircle2) + one inline-SVG `BrandIcon` for the
  Twitter / LinkedIn / GitHub footer glyphs.
- Copy paraphrased; keep the same kind of content.
- The source's Project Type select options are construction-themed (a
  copy-paste artifact from another template) — replaced with
  cybersecurity-appropriate options: EDR Deployment, Cloud Security,
  Incident Response, Compliance, Other.
- H1 typewriter tail cycles ["Strike", "Spread", "Escalate", "Damage"]
  character-by-character; the stats band uses scroll-into-view animated
  counters starting at 0 with an instant-final-value fallback when
  `IntersectionObserver` is unavailable (jsdom).
- Shared chrome from `packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Aegis",
anchor links to the page's sections, a "Get Protected" button, a
dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Aegis page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Aegis" with a shield icon
- **AND** the navbar SHALL show links for Solutions, Pricing, About, Blog,
  and Contact
- **AND** the navbar SHALL show a "Get Protected" button and a dark-mode
  toggle button

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrow (mobile)
- **WHEN** the user opens the menu
- **THEN** the navigation links SHALL be revealed in a menu
- **AND** the menu SHALL be dismissible

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the preference SHALL persist across reloads via
  `localStorage['aegis-theme']`

### Requirement: Hero section

The system SHALL render a split hero with an eyebrow badge, a headline, a
blurb, two call-to-action buttons, a stats row, and a threat-dashboard
mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the badge "Trusted by 2,000+ Security Teams
  Worldwide"
- **AND** it SHALL contain a level-1 heading "Stop Threats Before They
  Strike"
- **AND** it SHALL show a "Start Free Trial" button and a "Watch Demo"
  button

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the user reviews the hero stats row
- **THEN** it SHALL show the four stats 10M+ Endpoints Protected, 500B+
  Events Analyzed, 0.001% False Positive Rate, and 24/7 SOC Coverage

#### Scenario: Dashboard mockup

- **GIVEN** the hero is displayed
- **WHEN** the user reviews the right column
- **THEN** it SHALL show a "Threat Dashboard" mockup with a threat count,
  an active-endpoints count, a risk score, and a recent-detections feed

### Requirement: Stats band

The system SHALL render an animated stats band with four counters.

#### Scenario: Stats band content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the four labels Endpoints Protected, Events
  Analyzed Daily, False Positive Rate, and SOC Coverage

#### Scenario: Counters animate

- **GIVEN** the stats band is visible in the viewport
- **WHEN** the counters animate
- **THEN** each counter SHALL display a non-zero value that increases
  toward its target
- **AND** when `IntersectionObserver` is unavailable the counter SHALL
  show the final value immediately

### Requirement: Defense section

The system SHALL render a cyber defense section with six capability cards.

#### Scenario: Defense content

- **GIVEN** the page is rendered
- **WHEN** the defense section is displayed
- **THEN** it SHALL contain the kicker "Solutions" and a heading
  "Complete Cyber Defense"
- **AND** it SHALL show cards for Endpoint Detection & Response, Cloud
  Security, Identity Protection, Threat Intelligence, Vulnerability
  Management, and Incident Response

### Requirement: Testimonials carousel

The system SHALL render a testimonials section as a carousel with quotes,
author details, navigation arrows, and slide indicators.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by Security Leaders"
- **AND** it SHALL show at least one testimonial quote with a five-star
  row and an author name and role

#### Scenario: Navigate testimonials

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses the previous or next arrow
- **THEN** the visible testimonial SHALL change
- **AND** the slide indicator SHALL reflect the current position
- **AND** navigation SHALL wrap in both directions across the four
  three-quote pages

### Requirement: Contact section

The system SHALL render a contact section with a lead form, contact
details, and a map embed.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Talk to a Security Expert"
- **AND** it SHALL show a form with Full Name, Email Address, Phone
  Number, Project Type, and Project Details fields and a "Send Message"
  button

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with required fields empty or invalid
- **THEN** the form SHALL show per-field errors and SHALL NOT submit

#### Scenario: Form success

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with valid values
- **THEN** the form SHALL be replaced by a "Message sent!" confirmation
  greeting the sender by name

#### Scenario: Contact details

- **GIVEN** the contact section is displayed
- **WHEN** the user reviews the contact information
- **THEN** it SHALL show a phone number, an email address, an address,
  and office hours (Mon–Fri, Sat, Sun Closed)

### Requirement: FAQ section

The system SHALL render an FAQ section with accordion items that expand on
activation.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least five question items about deployment,
  SIEM integration, false positive rate, 24/7 response, and zero-day
  protection

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** the item's answer SHALL be revealed
- **AND** activating another item SHALL collapse the previous one

### Requirement: Call to action

The system SHALL render a closing gradient CTA with a headline and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Secure Your Organization?"
- **AND** it SHALL show "Start Free Trial" and "Talk to Expert" buttons

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact details,
legal links, a cookie-consent dialog, and a back-to-top control.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a brand blurb, the phone number, the email
  address, and the street address
- **AND** it SHALL show link columns Solutions, Resources, and Company
- **AND** it SHALL show Privacy Policy, Terms of Service, and Style Guide
  links and a copyright line

#### Scenario: Cookie consent

- **GIVEN** the page is rendered
- **WHEN** the cookie-consent dialog is shown
- **THEN** the user SHALL be able to accept or decline the consent
- **AND** the choice SHALL persist in `localStorage['aegis-cookie-consent']`
- **AND** the dialog SHALL disappear after a choice is made

#### Scenario: Back to top

- **GIVEN** the page is scrolled down past 400px
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top smoothly

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Aegis page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark (`<main id="main">`, preceded by the skip
  link), and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Aegis — Security Template" via the
  `metadata` export of `src/app/layout.tsx`

#### Scenario: Section order

- **GIVEN** the main landmark is rendered
- **WHEN** its sections are listed in order
- **THEN** they SHALL be `home`, `null` (stats band), `solutions`,
  `testimonials`, `contact`, `faq`, `null` (CTA)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/aegis/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata,
static export and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/aegis/` (source, configs and `out/`) is
  inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

The React twin at `/root/free-react-templates/apps/aegis` is the primary
reference; the following conversions are the only permitted deviations:

1. `document.title` effect in `App.tsx` → the `metadata` export in
   `src/app/layout.tsx` (static export has no runtime document-title
   effect; the title is asserted via `metadata` in `layout.test.tsx`).
2. The twin's unguarded `window.localStorage` `useState` initializers
   (Navbar `aegis-theme`, CookieBanner `aegis-cookie-consent`) → guarded
   with `typeof window !== 'undefined' && …` — the static-export
   prerender runs in Node where `window` does not exist. Browser
   behaviour (restore the persisted preference) is unchanged.
3. `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` +
   `src/app/layout.tsx`; the skip link + `<main id="main">` move into
   `page.tsx`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`).
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. `'use client'` on exactly the eight hook/state components: Navbar,
   Typewriter, StatsBand, Testimonials, Contact, Faq, CookieBanner,
   BackToTop. Hero, Defense, Cta, Footer and BrandIcon stay server
   components.
7. No `next/navigation` / `next/link` needed — every link is a plain
   anchor (`#home`, `#solutions`, …, external tel/mailto/map URLs).
8. `App.test.tsx` → `src/app/page.test.tsx` (landmarks, section order,
   skip link, `metadata`-based title asserted in `layout.test.tsx`,
   Component Dock credit) + `src/app/layout.test.tsx` (children, title,
   description, font link, `lang="en"`).
9. The Navbar and CookieBanner tests keep the twin's `localStorage`
   `beforeEach` clears; `page.test.tsx` additionally clears
   `localStorage` and the root `.dark` class per render for determinism.
10. `src/test/setup.ts` is jest-dom plus the twin's in-memory Storage
    polyfill (jsdom 30 removed `localStorage`, which the persistence and
    cookie tests exercise).

## Verification checklist

- [ ] `bash scripts/verify-app.sh aegis` (typecheck + lint + vitest 100%
      coverage + static-export build) passes
- [ ] Sections render in the exact order: Navbar → Hero → Stats band →
      Defense → Testimonials → Contact → FAQ → CTA → Footer (then
      CookieBanner + BackToTop)
- [ ] Design tokens match the reference: rose #e11d48 primary, gray scale,
      Inter 300–800 via one Google Fonts link, pill buttons, rounded-2xl
      cards, hero + CTA gradients
- [ ] All copy paraphrased from the source demo (same kind of content);
      no source-site assets copied
- [ ] `apps/aegis` package registered in `package-lock.json`
      (`grep -c "free-nextjs-templates/aegis" package-lock.json`)
- [ ] README Templates status section regenerated after the change
- [ ] TEMPLATES.md Shieldnet items (Astro, Business, Tailwind Css) flipped
      to `[x]`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit message
