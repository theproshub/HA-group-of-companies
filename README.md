# H & A Group of Companies — Website

Static marketing site for H & A Group of Companies, a Liberian sourcing and
supply business.

**Live:** not yet deployed
**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4

## Getting started

```bash
npm install
npm run dev
```

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server on http://localhost:3000 |
| `npm run build` | Production build; all routes prerender to static |
| `npm run build:check` | Same build, into `.next-verify` — safe to run while `npm run dev` is live |
| `npm run lint` | ESLint |
| `npm test` | Vitest — content-layer and link-construction tests |
| `npx tsc --noEmit` | Type check |

> Use `build:check`, not `build`, while a dev server is running. Both write to
> `.next` by default and will clobber each other, which shows up as routes
> mysteriously 404ing in dev.

## Editing the site content

**All copy lives in `src/content/`.** You do not need to touch a page component
to change text.

| To change | Edit |
|---|---|
| Phone numbers, email, address, social links, domain | `src/content/site.ts` |
| The 11 sourcing steps and 13 services | `src/content/sourcing.ts` |
| Industries and their product lists | `src/content/industries.ts` |
| Business divisions | `src/content/divisions.ts` |
| Core values | `src/content/values.ts` |
| Company story and vision | `src/content/about.ts` |
| Mission and customer commitments | `src/content/commitments.ts` |
| "Why choose us" points | `src/content/why.ts` |
| Founder bios | `src/content/leadership.ts` |
| Partners | `src/content/partnerships.ts` |
| Projects | `src/content/projects.ts` |

### Adding a project

Append an object to `PROJECTS` in `src/content/projects.ts`. The projects page
renders whatever is in the array — no layout changes needed. Update the
"exactly one project" assertion in `src/tests/content.test.ts` when you do.

## Brand assets

The official mark is `public/halogo.png` (1637x961, transparent). It is imported
statically in `src/components/Wordmark.tsx` so Next reads its intrinsic size at
build time and reserves the box, avoiding layout shift. The 1.28 MB source is
never served — `next/image` delivers a ~7 KB WebP at the needed density.

To replace it, drop a new file at the same path and keep the aspect ratio close
to 1.7:1, or adjust the height class in `Wordmark.tsx`.

`src/app/icon.png` (favicon), `src/app/apple-icon.png` and `src/app/og-logo.png`
are generated from that source. Regenerate them if the mark changes.

### Accent colour

`--stamp` is sampled from the mark itself. The paper scheme uses `#B70101`
unmodified; the ink scheme uses the same hue lifted 8% in lightness, because the
mark's own `#F80705` reaches only 4.48:1 on `#0D1317` and AA requires 4.5.
Every element that carries the accent — buttons, pictograms, section markers,
the stamp impression, the trade-lane sea leg — reads from that one token.

## Content rules

Site copy derives from `docs/source/company-profile.md`. **Do not add claims
that document does not support** — no invented statistics, client names, or
founding dates.

The company is young and its own profile is carefully hedged ("developing",
"exploring", "potential solutions"); the site preserves that deliberately.
Three tests enforce it:

- `DIVISIONS` must have exactly one `core` division and four `developing`
- `PROJECTS` must have exactly one entry
- The partnerships heading stays "Current and Future Partnerships" verbatim

Overstating a young company's track record is the fastest way to lose the trust
of the institutional buyers this site is built to reach.

## Architecture notes

- **Fully static.** Every route prerenders at build time. No database, no API
  routes, no server actions, no environment variables.
- **One client component.** `src/components/MobileNav.tsx` is the only
  `'use client'` file. Keep it that way.
- **Dark mode** follows `prefers-color-scheme`. There is no toggle.
- **Colour tokens** are defined in `src/app/globals.css` as CSS custom
  properties on `:root`, then mapped to Tailwind via `@theme inline`. Defining
  them directly inside `@theme` would freeze them and break dark mode.
- Every foreground/background pairing clears WCAG AA in both themes. If you
  change a token, re-check it — `ink-3` originally shipped at 2.8:1.

## Design system

The visual language is drawn from the documentary world of international
freight — bills of lading, packing lists, consignment schedules, stencilled
carton marks. This is deliberate and load-bearing; please don't drift it back
toward generic marketing-site patterns.

| Element | Rule |
|---|---|
| `--copy` | Ground. The pale blue of an NCR duplicate form. |
| `--stamp` | The only accent. Customs/ministry stamp ink. Marks and status, never decoration. |
| `Archivo` | Display and body. Set large and tight for headings. |
| `DM Mono` (`.data`) | Codes, references, numbers, labels, particulars. **Never** body copy or statement lines. |
| `DocMarker` | Section reference (`02 / THE CHALLENGE`). Replaces the eyebrow-plus-rule pattern. Codes are sequential per page. |
| `ShippingMark` | The signature element — the consignee block. Hero and footer only; don't scatter it. |
| `ConsignmentSchedule` | The eleven sourcing stages as a schedule of works. |
| `Block` | Square-cornered ruled block. Reads as a field on a form, not a UI card. |

Deliberately absent, and to stay absent: letterspaced eyebrow labels paired
with a decorative hairline, rounded cards in three-column grids, a single
centred max-width column for every section, and one uniform vertical rhythm
throughout. `Section` exposes `rhythm="tight" | "normal" | "open"` because
even spacing everywhere is a tell.

## Before launch

- [ ] Register a domain and update `SITE_URL` in `src/content/site.ts`
- [ ] Confirm the Facebook, Instagram and LinkedIn URLs in `src/content/site.ts`
      — the profile named the accounts but gave no links, so these are guesses
- [ ] Replace the Gmail address with a domain email once available
- [ ] Drop in the real logo

## Deploying

Push to GitHub and import the repository at [vercel.com/new](https://vercel.com/new).
No environment variables are required.
