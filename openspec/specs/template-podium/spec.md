# Template: Podium (Tech Conference Template)

## Purpose

Podium is a single-page tech conference landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Eventor" website template design (see TEMPLATES.md — THREE copies:
Astro, Event and Tailwind Css category lines), built under a different name
with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/podium` — ported section-for-section
  (layout, copy, colours, fonts, responsive behaviour), converting the
  Vite entry to the App Router (`layout.tsx` + `page.tsx`, `metadata` export
  instead of the twin's `document.title` effect).
- **Original:** ColorLib "Eventor" — tech conference/event template
  (source: https://colorlib.com/wp/template/eventor/). TEMPLATES.md has
  **THREE copies** of this item — all three are marked `[x]` when done.
- **Secondary references:** the TEMPLATES.md screenshot
  (`eventor-template-1770211156837.jpg`) and the twin's own prep notes; this
  port follows the twin 1:1.
- **Visual design (from the twin):** dark-themed tech conference landing
  page. Hero = near-black (`bg-gray-950`) with an "aurora" mesh:
  `bg-gradient-to-br from-primary-950 via-gray-950 to-accent-950` plus
  three huge blurred glow orbs (`bg-primary-500/30 blur-[120px]` top-left,
  `bg-accent-500/30 blur-[120px]` bottom-right, centered
  `bg-primary-600/20 blur-[100px]`) plus a faint 1px white grid overlay.
  Signature look: **violet `#8b5cf6` (primary) → rose `#f43f5e` (accent)
  gradient** on all CTAs ("Get Tickets" pills, "Technology" accent in the
  H1, "Get Tickets Now"), Space Grotesk sans throughout, glassy
  backdrop-blur countdown boxes, pill buttons (`rounded-full`), rounded-2xl
  speaker cards with gradient photo overlays. Sections: hero (badge,
  headline, countdown, 2 CTAs, stats row, SCROLL indicator) → Speakers →
  Schedule (3-day tabs + timeline) → Tickets (4 pricing tiers + trust
  strip) → Sponsors (4 tiers) → Venue (map card, features, hotels) → CTA
  banner → footer. Full dark mode (`dark:` variants) with a navbar toggle.
- **Section order (1:1, from the twin):**
  1. Navbar (fixed, `bg-transparent` over the dark hero): Presentation-tile
     - "Podium" wordmark → `#home`; links Speakers (`#speakers`), Schedule
       (`#schedule`), Tickets (`#tickets`), Sponsors (`#sponsors`), Venue
       (`#venue`); "Get Tickets" gradient pill → `#tickets`; dark-mode
       toggle (moon/sun, `aria-label` swaps); hamburger → `#mobile-menu`
       with the same links + CTA, closing on any link/CTA click.
  2. Hero (id-less, `min-h-screen`, dark aurora): date badge "March 15-17,
     2032 • San Francisco, CA"; H1 "The Premier **Technology** Conference"
     with the gradient span; sub "Join 3,000+ tech leaders, engineers, and
     visionaries…"; `Countdown` (4 glass boxes Days / Hours / Minutes /
     Seconds ticking every second toward 2032-03-15 09:00 PT, interval
     cleared on unmount); CTAs "Get Your Tickets" (gradient pill + ArrowRight
     → `#tickets`) and "View Speakers" (white/20 outline → `#speakers`);
     stats row 3,000+ Attendees / 50+ Speakers / 3 Days / 20+ Workshops;
     SCROLL indicator with bouncing ChevronDown.
  3. Speakers (`#speakers`): eyebrow "World-Class Speakers", H2 "Learn From
     the **Best**"; 6 cards (Dr. Sarah Chen, Marcus Johnson, Elena
     Rodriguez, David Kim, Aisha Patel, James Wright) — seeded picsum
     `podium-1..6` 400×500 under a `bg-gradient-to-t` overlay, talk title
     in `text-primary-400`, name, role, X/LinkedIn inline-SVG links →
     `#speakers`.
  4. Schedule (`#schedule`, `bg-gray-50`): eyebrow "3-Day Event", H2
     "Event **Schedule**"; day tabs (`role="tab"`, aria-selected) March 15
     Day 1 / March 16 Day 2 / March 17 Day 3 switching the timeline
     client-side; each row = time column + type badge (Break / Keynote /
     Talk / Workshop / Networking) + title + speaker + location + "Add to
     Calendar" link; Day 1 has 9 events ("Opening Keynote: The Future of
     AI" — Dr. Sarah Chen first); legend chips + "Download Full Schedule
     (PDF)" link.
  5. Tickets (`#tickets`): eyebrow "Limited Availability", H2 "Get Your
     **Tickets**"; 4 tiers — Early Bird ($299, strikethrough $499, "Sold
     Out" badge, disabled button), Regular ($499, "Most Popular" gradient
     badge, `border-primary-500 bg-primary-50` card), VIP ($899), Team
     ($1899) — each with feature list and CTA; trust strip (Secure
     checkout / 30-day refund policy / Instant confirmation) with icon
     chips.
  6. Sponsors (`#sponsors`, `bg-gray-50`): eyebrow "Our Partners", H2
     "Proudly **Sponsored By**"; tiers Platinum (TechCorp, CloudScale),
     Gold (DataFlow, SecureNet, DevTools Inc), Silver (StartupHub,
     CodeCraft, InnovateLab), Community Partners (TechMedia, DevCommunity —
     small text links); "Become a Sponsor" callout with "Download
     Sponsorship Kit" (gradient) + "Contact Sponsorship Team" (outline).
  7. Venue (`#venue`): eyebrow "The Location", H2 "Event **Venue**";
     address card (MapPin chip, "Moscone Center", 747 Howard Street, San
     Francisco CA 94103, "Directions" link); "Venue Features" list (6
     CheckCircle2 items); "Recommended Hotels" (The St. Regis San Francisco
     0.2 miles / San Francisco Marriott Marquis 0.1 miles / Hotel Vitale
     0.5 miles) with "Use code TECHSUMMIT32 for exclusive rates." + "Get
     Directions" gradient button.
  8. CTA banner (id-less, dark aurora reuse): eyebrow "Limited tickets
     remaining", H2 "Don't Miss **Out**", sub; date line "March 15-17,
     2032" + venue line "Moscone Center, San Francisco, CA"; "Get Tickets
     Now" gradient pill → `#tickets`; trust row (Secure checkout / 30-day
     refund policy / Instant confirmation).
  9. Footer (`bg-gray-900`): brand tile + "Podium" → `#home`, blurb, 4
     inline-SVG socials (X / LinkedIn / GitHub / YouTube → external URLs);
     **Event** column (Speakers, Schedule, Tickets, Sponsors, Venue →
     section anchors); **Resources** column (Code of Conduct, Press Kit,
     Become a Sponsor, Call for Speakers, FAQ → `#home`); **Contact**
     (Moscone Center / 747 Howard Street / San Francisco, CA 94103 /
     info@podium.example); bottom bar "© 2026 Podium. All rights reserved."
     - Privacy Policy / Terms of Service → `#home`; Component Dock credit
       line.
- **Design tokens (from the twin's `index.css`, Tailwind v4 `@theme`):**
  - primary (violet scale): 50 `#f5f3ff`, 100 `#ede9fe`, 200 `#ddd6fe`,
    300 `#c4b5fd`, 400 `#a78bfa`, 500 `#8b5cf6`, 600 `#7c3aed`, 700
    `#6d28d9`, 800 `#5b21b6`, 900 `#4c1d95`, 950 `#2e1065`.
  - accent (rose scale): 50 `#fff1f2`, 100 `#ffe4e6`, 200 `#fecdd3`, 300
    `#fda4af`, 400 `#fb7185`, 500 `#f43f5e`, 600 `#e11d48`, 700
    `#be123c`, 800 `#9f1239`, 900 `#881337`, 950 `#4c0519`.
  - Font: **Space Grotesk** (400/500/600/700), loaded via one Google Fonts
    `<link>` in `layout.tsx`
    (`family=Space+Grotesk:wght@400;500;600;700&display=swap`), mapped to
    `--font-sans`.
  - Class-based dark variant `@custom-variant dark (&:where(.dark, .dark *))`;
    sections alternate `bg-white` / `bg-gray-50` (dark: `bg-gray-950` /
    `bg-gray-900`); hero + CTA banner always `bg-gray-950` with the aurora.
- **Recreation decisions:** brand wordmark "Podium" (Presentation icon)
  kept from the twin; photos → seeded picsum
  (`https://picsum.photos/seed/podium-<n>/400/500`, speakers only — the
  aurora hero needs no photo); icons → lucide-react + inline SVG brand
  socials; no assets copied. The twin keeps `#home` hrefs (navbar brand,
  footer brand, Resources, legal links) while the hero carries no id —
  ported 1:1, so the page's dangling-anchor set is exactly `{"#home"}`.
- **Next.js deltas vs the twin:** title/description come from the
  `metadata` export in `layout.tsx` (no `document.title` effect);
  interactive components (`Navbar`, `Hero`, `Countdown`, `Schedule`) carry
  `'use client'`; the page is statically exported (`output: 'export'`);
  `<html lang="en">` matches the twin's `index.html` (no added classes);
  dark mode keeps the twin's behaviour exactly (toggle + unmount cleanup,
  no persistence — the twin does not persist).

Podium lives in `apps/podium` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site wordmark,
section links, a primary CTA and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Podium page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Podium" next to a
  gradient Presentation tile linking to `#home`
- **AND** SHALL show links for Speakers, Schedule, Tickets, Sponsors and
  Venue
- **AND** SHALL show a "Get Tickets" gradient button linking to `#tickets`
- **AND** SHALL show a dark-mode toggle button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user activates the hamburger toggle
- **THEN** a collapsible menu (`#mobile-menu`) SHALL show the same nav
  links and the "Get Tickets" CTA
- **AND** the toggle SHALL expose the menu state via `aria-expanded`
- **AND** activating a menu link or the CTA SHALL close the menu

### Requirement: Hero section

The system SHALL render a full-screen dark aurora hero with a date badge,
a headline with a gradient accent, a live countdown, two CTAs, a stats row
and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "March 15-17, 2032 • San Francisco, CA"
- **AND** SHALL show the headline "The Premier Technology Conference" with
  "Technology" in the primary→accent gradient span
- **AND** SHALL show the sub-paragraph about joining 3,000+ tech leaders
- **AND** the background SHALL be the aurora mesh (gradient base + three
  blurred glow orbs + 1px grid overlay) over `bg-gray-950`

#### Scenario: Hero countdown

- **GIVEN** the hero is displayed
- **WHEN** the countdown row is rendered
- **THEN** it SHALL show four glass boxes labelled Days, Hours, Minutes
  and Seconds with zero-padded numeric values
- **AND** it SHALL tick down every second toward the fixed event date
- **AND** the interval SHALL be cleared when the countdown unmounts

#### Scenario: Hero CTAs and stats

- **GIVEN** the hero is displayed
- **WHEN** the CTA row and stats row are rendered
- **THEN** it SHALL show a "Get Your Tickets" gradient link to `#tickets`
  and a "View Speakers" outline link to `#speakers`
- **AND** SHALL show four statistics: 3,000+ Attendees, 50+ Speakers, 3
  Days and 20+ Workshops
- **AND** the section SHALL end with the "SCROLL" indicator and a bouncing
  chevron

### Requirement: Speakers section

The system SHALL render a "Learn From the Best" section with six speaker
cards, each with a photo, a talk title, a name, a role and social links.

#### Scenario: Speakers content

- **GIVEN** the page is rendered
- **WHEN** the speakers section (`#speakers`) is displayed
- **THEN** it SHALL show the heading "Learn From the Best"
- **AND** SHALL show six speakers: Dr. Sarah Chen, Marcus Johnson, Elena
  Rodriguez, David Kim, Aisha Patel and James Wright
- **AND** each card SHALL show a seeded picsum photo
  (`seed/podium-1..6`, 400×500) under a gradient overlay, the talk title,
  the name, the role and the X / LinkedIn icon links

### Requirement: Schedule section

The system SHALL render a three-day event schedule with day tabs and a
timeline of events per day, each with a time, type badge, title, speaker,
location and an Add to Calendar action.

#### Scenario: Schedule content

- **GIVEN** the page is rendered
- **WHEN** the schedule section (`#schedule`) is displayed
- **THEN** it SHALL show the heading "Event Schedule"
- **AND** SHALL show tabs for March 15 (Day 1), March 16 (Day 2) and
  March 17 (Day 3) as `role="tab"` buttons with `aria-selected`
- **AND** Day 1 SHALL be active by default and render its nine events with
  time, type badge (Break / Keynote / Talk / Workshop / Networking), title,
  speaker and location
- **AND** the section SHALL end with the legend chips and the "Download
  Full Schedule (PDF)" link

#### Scenario: Switching schedule days

- **GIVEN** the schedule section is displayed
- **WHEN** the user activates a different day tab
- **THEN** the timeline SHALL switch to that day's events
- **AND** the active tab SHALL be highlighted via `aria-selected`

### Requirement: Tickets section

The system SHALL render a "Get Your Tickets" section with four pricing
tiers, each with a name, description, price, feature list and a call to
action, plus a trust strip.

#### Scenario: Tickets content

- **GIVEN** the page is rendered
- **WHEN** the tickets section (`#tickets`) is displayed
- **THEN** it SHALL show the heading "Get Your Tickets"
- **AND** SHALL show four tiers: Early Bird ($299 with struck-through
  $499, "Sold Out" badge, disabled button), Regular ($499, "Most Popular"
  badge, brand border/background), VIP ($899) and Team ($1899)
- **AND** each tier SHALL show its feature list and a call-to-action link

#### Scenario: Trust strip

- **GIVEN** the tickets section is displayed
- **WHEN** the strip below the pricing grid is rendered
- **THEN** it SHALL show Secure checkout, 30-day refund policy and Instant
  confirmation items with icon chips

### Requirement: Sponsors section

The system SHALL render a "Proudly Sponsored By" section with four sponsor
tiers and a "Become a Sponsor" callout with two CTAs.

#### Scenario: Sponsors content

- **GIVEN** the page is rendered
- **WHEN** the sponsors section (`#sponsors`) is displayed
- **THEN** it SHALL show the heading "Proudly Sponsored By"
- **AND** SHALL show Platinum (TechCorp, CloudScale), Gold (DataFlow,
  SecureNet, DevTools Inc), Silver (StartupHub, CodeCraft, InnovateLab)
  and Community Partners (TechMedia, DevCommunity) tiers
- **AND** SHALL show a "Become a Sponsor" callout with a "Download
  Sponsorship Kit" link and a "Contact Sponsorship Team" link

### Requirement: Venue section

The system SHALL render an "Event Venue" section with venue details, a
features list, recommended hotels and a directions action.

#### Scenario: Venue content

- **GIVEN** the page is rendered
- **WHEN** the venue section (`#venue`) is displayed
- **THEN** it SHALL show the heading "Event Venue"
- **AND** SHALL show the venue name "Moscone Center", the address (747
  Howard Street, San Francisco, CA 94103) and a "Directions" link
- **AND** SHALL show six venue features
- **AND** SHALL show three recommended hotels with distances, the promo
  code note TECHSUMMIT32 and a "Get Directions" button

### Requirement: CTA banner

The system SHALL render a dark "Don't Miss Out" banner with an eyebrow,
headline, date and venue lines, a gradient CTA and a trust row.

#### Scenario: CTA banner content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL show the eyebrow "Limited tickets remaining" and the
  headline "Don't Miss Out" with the gradient accent span
- **AND** SHALL show the date line "March 15-17, 2032" and the venue line
  "Moscone Center, San Francisco, CA"
- **AND** SHALL show a "Get Tickets Now" gradient link to `#tickets`
- **AND** SHALL show the trust items (Secure checkout, 30-day refund
  policy, Instant confirmation)

### Requirement: Footer

The system SHALL render a footer with brand info, event links, resource
links, contact details and legal links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Podium brand with a blurb and four social
  icon links (X, LinkedIn, GitHub, YouTube)
- **AND** SHALL show Event links (Speakers, Schedule, Tickets, Sponsors,
  Venue) and Resources links (Code of Conduct, Press Kit, Become a
  Sponsor, Call for Speakers, FAQ)
- **AND** SHALL show the contact email `info@podium.example` and the
  Moscone Center address
- **AND** SHALL show the copyright line "© 2026 Podium. All rights
  reserved." with Privacy Policy / Terms of Service links

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark` on
the document root and cleans up on unmount.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered in light mode
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the button's `aria-label` SHALL swap between "Toggle dark mode"
  and "Switch to light mode"
- **AND** pressing it again SHALL remove the class

#### Scenario: Unmount cleanup

- **GIVEN** the navbar is mounted with the `.dark` class applied
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Podium app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** SHALL include a "Skip to main content" link targeting `#main`
- **AND** the document title SHALL be "Podium — Tech Conference Template"
  (via the `metadata` export in `layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside `main` are listed in order
- **THEN** their ids SHALL be null, `speakers`, `schedule`, `tickets`,
  `sponsors`, `venue`, null (hero, speakers, schedule, tickets, sponsors,
  venue, CTA banner)

#### Scenario: Heading structure and anchors

- **GIVEN** the page is rendered
- **WHEN** headings and anchors are counted
- **THEN** there SHALL be exactly one level-1, six level-2, twenty-three
  level-3 and six level-4 headings (day 1 active)
- **AND** every `#`-anchor SHALL resolve to an in-page target except the
  twin's decorative `#home` hrefs, so the dangling set SHALL be exactly
  `{"#home"}`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/podium/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/podium/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx tsc --noEmit` passes for `apps/podium`
- [x] `npx eslint .` passes (0 errors)
- [x] `bash scripts/verify-app.sh podium` passes (typecheck + lint + 100%
      coverage tests + build)
- [x] Navbar: wordmark, 5 links, "Get Tickets" gradient button, dark-mode
      toggle (both directions + unmount cleanup), mobile menu with
      `aria-expanded` close-on-click
- [x] Hero: aurora background (gradient + 3 orbs + grid overlay), date
      badge, H1 with gradient "Technology", countdown (Days/Hours/Minutes/
      Seconds, ticking, interval cleared), 2 CTAs, 4 stats, SCROLL
      indicator
- [x] Speakers: 6 cards with seeded photos `podium-1..6`, gradient
      overlay, talk title, name, role, X/LinkedIn links
- [x] Schedule: 3 day tabs switching timelines, rows with time, type
      badge, title, speaker, location, Add to Calendar; legend + Download
      Full Schedule (PDF)
- [x] Tickets: 4 tiers (Early Bird sold out + struck-through $499,
      Regular highlighted "Most Popular", VIP, Team) + trust strip
- [x] Sponsors: 4 tiers with text-wordmark cards + "Become a Sponsor"
      callout with 2 CTAs
- [x] Venue: address card with Directions, 6 features, 3 hotels with
      distances, TECHSUMMIT32 promo note, Get Directions button
- [x] CTA banner: dark aurora, "Don't Miss Out", date + venue lines, Get
      Tickets Now, trust row
- [x] Footer: 4 columns (brand + socials, Event, Resources, Contact),
      copyright + legal links
- [x] Dark mode toggles `.dark` (both directions) and cleans up on
      unmount
- [x] Page composition: skip link, banner/main/contentinfo, title via
      `metadata`, section ids null, speakers, schedule, tickets, sponsors,
      venue, null; heading counts 1/6/23/6; dangling anchor set `{"#home"}`
- [x] Placeholder images via seeded picsum (`seed/podium-<n>/400/500`);
      sponsor logos as styled text wordmarks
- [x] Violet `#8b5cf6` → rose `#f43f5e` scales in `@theme`; Space Grotesk
      via one Google Fonts `<link>`
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
