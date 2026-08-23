# H & A Group of Companies — Website Design Spec

**Date:** 2026-08-23
**Status:** Approved for implementation
**Project root:** `/Users/julian/Documents/GitHub/ha_group_of_companies`

---

## 1. Purpose

H & A Group of Companies is a Liberian diversified business group whose primary
operation is international sourcing and supply, connecting Liberian buyers with
manufacturers abroad — particularly in China. The company currently has no
website; its profile lists `Website: N/A`.

This project builds that website: a static marketing site that establishes H & A
as a credible, professional procurement partner and converts visitors into direct
WhatsApp and email inquiries.

### Who it is for

Procurement decision-makers in Liberia who are evaluating whether to trust H & A
with money: school administrators, NGO and development-organisation programme
staff, corporate office managers, construction buyers, retailers and wholesalers,
and event organisers. Secondary audience: prospective international suppliers and
logistics partners assessing H & A's legitimacy.

### Success criteria

1. Every section of the company profile is represented on the site, accurately.
2. A visitor can reach a WhatsApp conversation from any page in one click.
3. The 11-step sourcing process is presented as the site's most compelling
   asset, not buried as a bullet list.
4. The site reads as established and trustworthy — not as a template.
5. `npm run build` and `npm run lint` both pass clean.
6. Usable on a 360px-wide phone over a slow connection.

### Explicit non-goals

The client chose a marketing-only site. The following are **out of scope** and
must not be built:

- Contact forms, RFQ or quote-request forms
- Any database, backend, API route, or server action
- Admin dashboard, client portal, authentication
- CMS integration
- Analytics or tracking scripts
- E-commerce or payment handling

These are a clean phase 2 if the client later wants them. Adding any of them now
is scope creep, not helpfulness.

---

## 2. Content source of truth

All copy derives from `docs/source/company-profile.md`. That document is
authoritative. **Do not invent facts, statistics, client names, dates, testimonials,
certifications, or capabilities that do not appear in it.**

This constraint matters more than usual here. H & A is a young company that
describes much of its portfolio in developmental terms — "we are developing
opportunities", "we explore", "potential solutions include". The site must
preserve that hedging rather than upgrading it into claims of established
operation. Overstating a young company's track record is the fastest way to
destroy the trust the design is trying to build, and it exposes the client to
real reputational risk with institutional buyers who verify.

Concretely:

- Agriculture, apparel, and rentals are **emerging divisions**. Describe them as
  developing, not as running operations.
- There is exactly **one** project (Monrovia International Company, ongoing).
  Do not imply more. No "trusted by 50+ clients" style claims.
- The partnership list mixes current and future partners and the source does not
  say which is which. Label the section "Current and Future Partnerships",
  matching the source exactly, and do not present the four named organisations
  as existing clients.
- No fabricated founding year. The source does not give one.

---

## 3. Architecture

### Stack

| Concern | Choice | Reason |
|---|---|---|
| Framework | Next.js 15, App Router | Matches ESA-Platform and Potens-Transport |
| Language | TypeScript, strict | Consistency with sibling projects |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss` | Same as sibling projects |
| Icons | `lucide-react` | Already the house icon set |
| Utilities | `clsx` + `tailwind-merge` | Standard `cn()` helper |
| Fonts | `next/font/google`, self-hosted at build | No external requests, no layout shift |
| Rendering | Fully static (all pages prerendered) | Fast on Liberian mobile networks |
| Hosting | Vercel | Free tier is sufficient |

No shadcn/ui and no `@base-ui/react`. A brochure site has no interactive
component that justifies the dependency weight, and their absence keeps the
bundle small — which is the point on a slow connection.

### Rendering model

Every route is a static Server Component. There are no client components except
the mobile navigation toggle, which is the only piece of genuine interactivity on
the site. No route uses `dynamic`, `revalidate`, or runtime data fetching.

---

## 4. Information architecture

Seven routes. Sourcing gets top-level billing because the source document states
plainly that it is the primary area of operation; nesting it under "What We Do"
would undersell the company's strongest story.

| Route | Nav label | Contents |
|---|---|---|
| `/` | Home | Hero; five divisions at a glance; sourcing teaser linking to `/sourcing`; industries strip; four selected "Why H & A" points linking through to the full nine on `/what-we-do`; Project 01 highlight; contact CTA |
| `/about` | About | Company story; Vision; Mission with its nine commitments; eight Core Values; Leadership (both founders, joint leadership philosophy); Strategic Partnerships |
| `/what-we-do` | What We Do | The five divisions in full, each with description and status framing (core vs. developing); all nine "Why Choose H & A" points as a closing section |
| `/sourcing` | Sourcing | Why international sourcing is hard; the thirteen sourcing services; **the 11-step process as a vertical timeline**; closing statement |
| `/industries` | Industries | All eight sectors as cards with their product lists |
| `/projects` | Projects | Project 01 as a case-study layout; "Our Commitment to Customers" |
| `/contact` | Contact | Primary WhatsApp CTA; other three lines; email; Head Office address; sourcing footprint; social links |

### Navigation

- **Header:** logo (left), seven nav links (desktop), WhatsApp button (right).
  Below `md`, links collapse into a toggle-driven mobile panel.
- **Footer:** four columns — brand and tagline, page links, contact block,
  social links. Closes with the values line
  `Integrity | Reliability | Quality | Partnership | Innovation | Impact`
  and a copyright row.

---

## 5. Visual design

> **Superseded 2026-08-23.** The direction below ("corporate trust" — navy
> `#0B1F3A`, gold `#C08A2E`, Fraunces + Inter) shipped and was then replaced at
> the client's request. It relied on the default marketing grammar — eyebrow,
> decorative rule, rounded cards, uniform rhythm — and its palette landed on a
> known generative-design default. The current system is drawn from trade
> documentation; see the "Design system" section of `README.md`. Sections 1–4
> and 6–11 of this spec remain accurate.


Direction: **corporate trust**. The site must read as bankable to someone
deciding whether to send money abroad through this company.

### Colour

Defined as CSS custom properties in `globals.css`, exposed to Tailwind v4 via
`@theme`. Full light and dark support.

| Token | Light | Role |
|---|---|---|
| `--color-ink` | `#0B1F3A` | Deep navy — headings, header, footer |
| `--color-accent` | `#C08A2E` | Warm gold — used sparingly |
| `--color-ground` | `#FAF9F6` | Warm off-white page background |
| `--color-surface` | `#FFFFFF` | Cards and raised panels |
| `--color-body` | `#3F4A5A` | Slate body text |
| `--color-muted` | `#6B7688` | Secondary text, captions |
| `--color-line` | `#E3E1DA` | Hairline borders and rules |

Gold is an accent, not a theme. It appears on step numbers, section rules, active
nav state, and link underlines — nowhere else. Overusing it cheapens the effect.

Dark mode follows the operating system via `prefers-color-scheme` only. There is
no in-page theme toggle — a brochure site does not need one, and a toggle would
add the site's second client component for no user benefit. Dark mode inverts
ground and ink, lifts body text to a light slate, and slightly brightens gold to
hold contrast on dark surfaces. Every foreground/background
pairing in both themes must clear WCAG AA (4.5:1 body, 3:1 large text).

### Typography

- **Display:** `Fraunces` (variable) — headings, the wordmark fallback, and
  pull quotes. A serif with genuine character; reads established rather than
  generic, which is exactly the gap a template-looking site would leave.
- **Body:** `Inter` — body copy, navigation, labels, buttons.

Both loaded through `next/font/google` with `display: 'swap'` and bound to CSS
variables `--font-display` and `--font-body`.

Scale: a fluid `clamp()`-based ramp so headings shrink gracefully at 360px
without a cascade of breakpoint overrides.

### Layout

- One shared container: `max-width: 1200px` with responsive gutters.
- Generous vertical rhythm between sections; the site should feel unhurried.
- Hairline gold rules mark major section transitions.
- **No photography.** The client has a logo but no photos. Composition instead
  relies on typographic and geometric devices: oversized numerals, bordered
  cards, numbered timeline markers, and letter-based avatars for the two
  founders. Nothing on the site should look like a missing image.

### Logo

The client has a logo file but has not yet supplied it. Implementation must:

1. Render `public/logo.svg` in header, footer, and as favicon **if present**.
2. Fall back to a CSS/SVG wordmark built from "H & A" set in Fraunces when it is
   absent, so the site never renders broken.
3. Document the drop-in step in `README.md`.

This is a real dependency, not a nice-to-have: the site ships looking
intentional either way, and swapping the real logo in is a file copy with no
layout changes.

---

## 6. Code organisation

### Content layer

All copy lives as typed data in `src/content/`, separate from presentation. Pages
import and map over it.

```
src/content/
  site.ts             SITE_NAME, tagline, contact details, nav items, socials
  values.ts           8 core values
  divisions.ts        5 business divisions
  sourcing.ts         13 services + 11 process steps
  industries.ts       8 sectors with product lists
  why.ts              9 "Why Choose H&A" points
  leadership.ts       2 founders + joint leadership
  partnerships.ts     partner categories + named organisations
  projects.ts         Project 01
  commitments.ts      mission commitments + customer commitments
```

Every file exports `as const` arrays with an explicit exported type. The payoff:
changing a phone number or adding a second project is a one-line edit in one
known file, never a hunt through JSX — which matters because the client, not a
developer, will eventually want these updated.

### Components

```
src/components/
  Header.tsx          logo, nav, WhatsApp CTA, mobile toggle
  MobileNav.tsx       the site's only client component
  Footer.tsx          four-column footer
  Container.tsx       shared max-width wrapper
  Section.tsx         vertical rhythm + optional eyebrow/heading/rule
  PageHero.tsx        per-page hero band
  Wordmark.tsx        logo with CSS-wordmark fallback
  WhatsAppLink.tsx    click-to-chat link, single source for the number
  Card.tsx            bordered surface used by values/divisions/industries
  ProcessTimeline.tsx the 11-step vertical timeline
  CTABand.tsx         reusable closing call-to-action
```

`src/lib/cn.ts` holds the `clsx` + `tailwind-merge` helper.

Each component does one thing and is understandable without reading its
consumers. If any single file grows past roughly 200 lines, that is the signal to
split it.

### The sourcing timeline

This component carries the most weight on the site, so it gets specified rather
than left to improvisation.

An ordered list rendered as a vertical timeline: a continuous hairline rule down
the left with gold-ringed numbered markers at each step. Step title in Fraunces,
description in Inter. Steps that carry sub-lists in the source (Steps 1 and 4)
render those as inline chip lists rather than nested bullets, keeping the rhythm
even. On mobile the rule and markers shift to a tighter left gutter; the timeline
never becomes horizontal at any breakpoint, because eleven steps cannot read
horizontally on a phone.

Semantics: `<ol>` with `<li>` per step. The visual numbering must not be the only
numbering — screen readers get the list structure.

---

## 7. SEO and metadata

- Root `metadata` in `layout.tsx`: title template `%s | H & A Group of Companies`,
  description drawn from the About section, `metadataBase`.
- Per-page `metadata` export on every route with a distinct title and description.
- Open Graph and Twitter card tags. A generated OG image via `opengraph-image.tsx`
  using the brand palette and wordmark — no photography needed.
- `src/app/sitemap.ts` and `src/app/robots.ts` covering all seven routes.
- `JSON-LD` `Organization` schema in the root layout, populated from
  `src/content/site.ts`: legal name, address (Central New Matadi, Sinkor,
  Monrovia), telephone, email, and `sameAs` social links.
- Language: `<html lang="en">`.

Local relevance matters commercially here — "sourcing agent Liberia" and
"procurement Monrovia" are the searches worth ranking for — so Monrovia and
Liberia must appear naturally in page titles and descriptions, not only in the
footer address.

---

## 8. Accessibility

- One `<h1>` per page; heading levels descend without skipping.
- Landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`.
- Skip-to-content link, visible on focus.
- Visible focus rings on every interactive element; never `outline: none`
  without a replacement.
- Mobile nav toggle carries `aria-expanded` and `aria-controls`; the panel is
  dismissable with `Escape`.
- Icons are decorative and `aria-hidden`; meaning always carried by adjacent text.
- All colour pairings verified against WCAG AA in both themes.
- Telephone and WhatsApp links have descriptive accessible names, not bare
  digits.

---

## 9. Contact handling

The primary WhatsApp number is **+231 77 616 1950**, confirmed by the client as
the number that fills the `[Insert WhatsApp Number]` placeholder in the source
profile.

- Header CTA and every `CTABand` link to
  `https://wa.me/231776161950` with a prefilled message.
- The Contact page lists, in this order: primary WhatsApp, secondary WhatsApp
  (+231 88 646 5673), then the two remaining lines (+231 77 875 2879,
  +231 88 154 1605) under an "Other lines" heading.
- Email `horkuamuchien@gmail.com` renders as a `mailto:` link.
- The number appears in exactly one place in code — `src/content/site.ts` — and
  every consumer reads it from there.

**Flagged to client:** a Gmail address on a corporate site undercuts the
credibility the design works to build, particularly with the institutional buyers
this site targets. Recommend a domain address (e.g. `info@hagroupliberia.com`)
once a domain is registered. Because the address lives in one constant, that is a
one-line change later. The Gmail address ships for now.

---

## 10. Verification

Implementation is not complete until all of the following have been run and their
output observed:

1. `npm run build` — completes with no errors; build output confirms all seven
   routes prerendered as static.
2. `npm run lint` — passes with no errors or warnings.
3. `npx tsc --noEmit` — no type errors.
4. `npm run dev` — every one of the seven routes loads and renders correctly.
5. Responsive check at 360px, 768px, and 1440px — no horizontal overflow at any
   width.
6. Dark mode check — every page legible, no unstyled or invisible text.
7. Content audit — every numbered section of `docs/source/company-profile.md`
   traced to its location on the site, with nothing dropped and nothing invented.

Claims of completion must cite this output, not assert it.

---

## 11. Risks and open items

| Item | Status | Handling |
|---|---|---|
| Logo file not yet supplied | Open | Ship the wordmark fallback; document the drop-in |
| Gmail address on corporate site | Flagged to client | Ships as-is; isolated to one constant |
| No photography available | Accepted | Design is typographic by intent, not by compromise |
| Domain not registered | Open | `metadataBase` uses a placeholder constant, changed in one place |
| Only one project to show | Accepted | `/projects` is designed to read well with one entry and to scale as more are added |
| Social profile URLs not given | Open | The source names the accounts but gives no URLs. Link Facebook/Instagram/LinkedIn to the handles in `site.ts`; the client confirms exact URLs before launch |
