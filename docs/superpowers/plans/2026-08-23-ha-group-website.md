# H & A Group of Companies Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static, seven-page marketing website for H & A Group of Companies, a Liberian sourcing and supply business, that converts visitors into WhatsApp inquiries.

**Architecture:** A fully static Next.js 15 App Router site. All copy lives in a typed content layer under `src/content/` and is rendered by thin presentational components, so the client can later change a phone number or add a project by editing one line in one known file. There is no backend, no database, and exactly one client component (the mobile nav toggle).

**Tech Stack:** Next.js 15 (App Router), TypeScript (strict), Tailwind CSS v4, `lucide-react`, `clsx` + `tailwind-merge`, `next/font` (Fraunces + Inter), Vitest for the content layer. Deploys to Vercel.

**Spec:** `docs/superpowers/specs/2026-08-23-ha-group-website-design.md`

**Content source of truth:** `docs/source/company-profile.md`

---

## Global Constraints

Every task's requirements implicitly include this section.

- **Never invent facts.** All copy derives from `docs/source/company-profile.md`. No statistics, client names, founding years, testimonials, certifications, or capabilities that do not appear there.
- **Preserve the client's hedging.** Agriculture, apparel and rentals are *emerging* divisions — "we are developing opportunities", "we explore", "potential solutions include". Do not upgrade these into claims of established operation.
- **One project exists** (Monrovia International Company, ongoing). Never imply more.
- **Partnerships section is titled "Current and Future Partnerships"** verbatim. The four named organisations (Monrovia International Company, STC Logistics, City Lion Cargo, AutoMeds Garage) must not be presented as existing clients.
- **Out of scope, do not build:** contact forms, RFQ/quote forms, database, API routes, server actions, admin dashboard, client portal, authentication, CMS, analytics, e-commerce.
- **No photography.** The client has no photos. Use typographic and geometric composition. Nothing may look like a missing image.
- **Dependencies stay thin.** Runtime deps limited to: `next`, `react`, `react-dom`, `lucide-react`, `clsx`, `tailwind-merge`. Do not add shadcn/ui, `@base-ui/react`, or any animation library.
- **Contact details appear in code exactly once**, in `src/content/site.ts`. Every consumer reads from there.
- **Primary WhatsApp:** `+231776161950` → `https://wa.me/231776161950`
- **Dark mode follows `prefers-color-scheme` only.** No theme toggle.
- **Accessibility:** WCAG AA contrast in both themes, one `<h1>` per page, visible focus rings, semantic landmarks.
- **Company name is written `H & A Group of Companies`** — spaces around the ampersand — everywhere except URLs and code identifiers.

## Testing Strategy — read before Task 1

This is a static brochure site. Asserting that a heading renders is test theater and must not be written. Tests go where logic can actually break:

1. **Content layer** (Tasks 3–5) — typed data with real invariants: the sourcing process has exactly 11 steps numbered 1–11 with no gaps; every industry has at least one product; no content string is empty; slugs are unique and URL-safe.
2. **Link construction** (Task 6) — the `wa.me` URL derived from a display phone number is a pure function and is easy to get wrong.
3. **Route integrity** (Task 7) — every nav href resolves to a real `page.tsx` on disk. This catches the single most common breakage on a multi-page site.

Pages and layout are gated instead by `npm run build`, `npm run lint`, `npx tsc --noEmit`, and the manual content audit in Task 14. That is the honest gate for presentational markup.

## File Structure

```
ha_group_of_companies/
├── docs/
│   ├── source/company-profile.md          content source of truth (exists)
│   ├── superpowers/specs/…design.md       the spec (exists)
│   └── superpowers/plans/…website.md      this plan
├── public/
│   └── logo.svg                           client drop-in, may be absent
├── src/
│   ├── app/
│   │   ├── layout.tsx                     fonts, root metadata, JSON-LD, Header/Footer
│   │   ├── globals.css                    tokens, base styles, @theme
│   │   ├── page.tsx                       /
│   │   ├── about/page.tsx                 /about
│   │   ├── what-we-do/page.tsx            /what-we-do
│   │   ├── sourcing/page.tsx              /sourcing
│   │   ├── industries/page.tsx            /industries
│   │   ├── projects/page.tsx              /projects
│   │   ├── contact/page.tsx               /contact
│   │   ├── opengraph-image.tsx            generated OG card
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── Container.tsx                  shared max-width wrapper
│   │   ├── Section.tsx                    vertical rhythm + eyebrow/heading/rule
│   │   ├── Card.tsx                       bordered surface
│   │   ├── PageHero.tsx                   per-page hero band
│   │   ├── Wordmark.tsx                   logo with CSS fallback
│   │   ├── WhatsAppLink.tsx               click-to-chat link
│   │   ├── CTABand.tsx                    reusable closing CTA
│   │   ├── ProcessTimeline.tsx            the 11-step timeline
│   │   ├── Header.tsx
│   │   ├── MobileNav.tsx                  the only client component
│   │   └── Footer.tsx
│   ├── content/
│   │   ├── site.ts                        name, tagline, contact, nav, socials
│   │   ├── values.ts                      8 core values
│   │   ├── divisions.ts                   5 business divisions
│   │   ├── sourcing.ts                    13 services + 11 process steps
│   │   ├── industries.ts                  8 sectors
│   │   ├── why.ts                         9 reasons
│   │   ├── leadership.ts                  2 founders + joint leadership
│   │   ├── partnerships.ts                categories + named organisations
│   │   ├── projects.ts                    Project 01
│   │   └── commitments.ts                 mission + customer commitments
│   ├── lib/
│   │   ├── cn.ts                          clsx + tailwind-merge helper
│   │   └── phone.ts                       phone formatting + wa.me links
│   └── tests/
│       ├── content.test.ts
│       ├── phone.test.ts
│       └── routes.test.ts
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── eslint.config.mjs
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

Each content file owns one section of the profile. Each component does one thing. If any file passes ~200 lines, that is the signal to split it.

---

## Task 1: Project scaffold and toolchain

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`, `vitest.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Test: `src/tests/smoke.test.ts`

**Interfaces:**
- Consumes: nothing — this is the first task.
- Produces: a working Next.js + Vitest project. Scripts `npm run dev`, `npm run build`, `npm run lint`, `npm test`. Path alias `@/*` → `src/*`.

- [ ] **Step 1: Scaffold the Next.js app**

Run from the repo root. The directory already contains `docs/` and a git history, so scaffold in place with `.`:

```bash
cd /Users/julian/Documents/GitHub/ha_group_of_companies
npx create-next-app@latest . \
  --typescript --tailwind --eslint --app --src-dir \
  --import-alias "@/*" --no-turbopack --use-npm --yes
```

If it refuses because the directory is non-empty, answer yes to proceed — it
preserves `docs/` and `.git/`. If it rejects `--no-turbopack` as an unknown flag,
drop that flag and rerun; the bundler choice does not affect anything else in
this plan.

- [ ] **Step 2: Install the test harness and runtime dependencies**

```bash
npm install clsx tailwind-merge lucide-react
npm install -D vitest
```

Do not install anything else. The dependency list in Global Constraints is a limit, not a starting point.

- [ ] **Step 3: Add the Vitest config**

Create `vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/tests/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
```

- [ ] **Step 4: Add the test script**

In `package.json`, add to `"scripts"`:

```json
"test": "vitest run"
```

Leave `dev`, `build`, `start`, and `lint` as create-next-app generated them.

- [ ] **Step 5: Write the failing smoke test**

Create `src/tests/smoke.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { SITE_NAME } from '@/content/site'

describe('toolchain', () => {
  it('resolves the @ alias into src/', () => {
    expect(SITE_NAME).toBe('H & A Group of Companies')
  })
})
```

- [ ] **Step 6: Run the test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot resolve `@/content/site`. This confirms the alias is wired and the module genuinely does not exist yet.

- [ ] **Step 7: Create the minimal content module**

Create `src/content/site.ts`:

```ts
export const SITE_NAME = 'H & A Group of Companies'
```

Task 3 fills this file out properly.

- [ ] **Step 8: Run the test to verify it passes**

Run: `npm test`
Expected: PASS, 1 test.

- [ ] **Step 9: Verify the build works**

Run: `npm run build && npm run lint`
Expected: both succeed with no errors.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with Tailwind v4 and Vitest"
```

---

## Task 2: Design tokens, fonts, and the cn() helper

**Files:**
- Create: `src/lib/cn.ts`
- Modify: `src/app/globals.css`, `src/app/layout.tsx`
- Test: `src/tests/cn.test.ts`

**Interfaces:**
- Consumes: the scaffold from Task 1.
- Produces:
  - `cn(...inputs: ClassValue[]): string` from `@/lib/cn`
  - Tailwind colour utilities: `ink`, `accent`, `ground`, `surface`, `body`, `muted`, `line` (usable as `bg-ground`, `text-ink`, `border-line`, etc.)
  - Font CSS variables `--font-display` (Fraunces) and `--font-body` (Inter), exposed as Tailwind `font-display` and `font-body`

- [ ] **Step 1: Write the failing test for cn()**

Create `src/tests/cn.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { cn } from '@/lib/cn'

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('a', 'b')).toBe('a b')
  })

  it('drops falsy values', () => {
    expect(cn('a', false, undefined, null, 'b')).toBe('a b')
  })

  it('lets a later tailwind class win over an earlier conflicting one', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4')
  })

  it('does not merge classes that are not in conflict', () => {
    expect(cn('px-2', 'py-4')).toBe('px-2 py-4')
  })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot resolve `@/lib/cn`.

- [ ] **Step 3: Implement cn()**

Create `src/lib/cn.ts`:

```ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test`
Expected: PASS, 4 tests in `cn.test.ts`.

- [ ] **Step 5: Write the design tokens**

Replace the entire contents of `src/app/globals.css`:

```css
@import "tailwindcss";

:root {
  --ground: #FAF9F6;
  --surface: #FFFFFF;
  --ink: #0B1F3A;
  --body: #3F4A5A;
  --muted: #6B7688;
  --line: #E3E1DA;
  --accent: #C08A2E;
  --accent-contrast: #FFFFFF;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0A1526;
    --surface: #10203A;
    --ink: #F2F5F9;
    --body: #C3CCDA;
    --muted: #8D9AAD;
    --line: #22354F;
    --accent: #DCA94A;
    --accent-contrast: #0A1526;
  }
}

@theme inline {
  --color-ground: var(--ground);
  --color-surface: var(--surface);
  --color-ink: var(--ink);
  --color-body: var(--body);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-accent: var(--accent);
  --color-accent-contrast: var(--accent-contrast);

  --font-display: var(--font-fraunces);
  --font-body: var(--font-inter);
}

@layer base {
  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--ground);
    color: var(--body);
    font-family: var(--font-body), ui-sans-serif, system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, h4 {
    color: var(--ink);
    font-family: var(--font-display), ui-serif, Georgia, serif;
    font-weight: 600;
    letter-spacing: -0.015em;
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
}
```

Note the two-layer approach: semantic variables on `:root` flip with `prefers-color-scheme`, and `@theme inline` maps them to Tailwind utilities. Defining colours directly inside `@theme` would freeze them and break dark mode.

- [ ] **Step 6: Wire the fonts into the root layout**

Replace `src/app/layout.tsx`:

```tsx
import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'H & A Group of Companies',
  description:
    'A Liberian business group connecting local markets with global opportunities through international sourcing, supply, agriculture, apparel and rental services.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 7: Verify tokens and fonts render**

Replace `src/app/page.tsx` with a temporary token proof:

```tsx
export default function Home() {
  return (
    <main className="bg-ground min-h-screen p-12">
      <h1 className="font-display text-ink text-5xl">H &amp; A Group of Companies</h1>
      <p className="text-body mt-4 max-w-prose">
        Connecting Global Markets with Local Opportunities.
      </p>
      <p className="text-accent mt-4 font-body">Accent colour check.</p>
      <div className="border-line mt-8 border-t pt-4">
        <span className="text-muted">Muted text on a hairline rule.</span>
      </div>
    </main>
  )
}
```

Run: `npm run dev`, open `http://localhost:3000`.
Expected: serif heading in deep navy, sans body copy, gold accent line, warm off-white background. Toggle your OS to dark mode and confirm the palette inverts and all text stays legible.

Task 8 replaces this page with the real homepage.

- [ ] **Step 8: Verify the build**

Run: `npm run build && npm run lint && npx tsc --noEmit`
Expected: all three succeed.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: add design tokens, Fraunces/Inter fonts, and cn() helper"
```

---
## Task 3: Site constants and phone-link construction

**Files:**
- Create: `src/lib/phone.ts`
- Modify: `src/content/site.ts` (currently holds only `SITE_NAME`)
- Test: `src/tests/phone.test.ts`, `src/tests/site.test.ts`
- Delete: `src/tests/smoke.test.ts` (superseded by `site.test.ts`)

**Interfaces:**
- Consumes: nothing beyond Task 1.
- Produces:
  - `toWhatsAppUrl(displayNumber: string, message?: string): string` from `@/lib/phone`
  - `toTelHref(displayNumber: string): string` from `@/lib/phone`
  - From `@/content/site`: `SITE_NAME`, `SITE_SHORT_NAME`, `SITE_URL`, `TAGLINE`, `SECTORS_LINE`, `VALUES_LINE`, `SITE_DESCRIPTION`, `NAV_ITEMS`, `CONTACT`, `SOCIALS`
  - Types: `NavItem`, `PhoneNumber`, `SocialLink`

- [ ] **Step 1: Write the failing test for phone helpers**

Create `src/tests/phone.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { toWhatsAppUrl, toTelHref } from '@/lib/phone'

describe('toWhatsAppUrl', () => {
  it('strips spaces and the plus sign', () => {
    expect(toWhatsAppUrl('+231 77 616 1950')).toBe('https://wa.me/231776161950')
  })

  it('handles an already-bare number', () => {
    expect(toWhatsAppUrl('231776161950')).toBe('https://wa.me/231776161950')
  })

  it('strips dashes and parentheses', () => {
    expect(toWhatsAppUrl('+231 (77) 616-1950')).toBe('https://wa.me/231776161950')
  })

  it('url-encodes an optional prefilled message', () => {
    expect(toWhatsAppUrl('+231 77 616 1950', 'Hello H & A')).toBe(
      'https://wa.me/231776161950?text=Hello%20H%20%26%20A',
    )
  })

  it('omits the query string when no message is given', () => {
    expect(toWhatsAppUrl('+231 77 616 1950')).not.toContain('?')
  })

  it('throws on a number with no digits', () => {
    expect(() => toWhatsAppUrl('not a number')).toThrow()
  })
})

describe('toTelHref', () => {
  it('keeps the leading plus and strips separators', () => {
    expect(toTelHref('+231 77 616 1950')).toBe('tel:+231776161950')
  })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot resolve `@/lib/phone`.

- [ ] **Step 3: Implement the phone helpers**

Create `src/lib/phone.ts`:

```ts
/**
 * Turns a human-readable phone number into a wa.me click-to-chat URL.
 * wa.me requires digits only — no plus sign, spaces, dashes or parentheses.
 */
export function toWhatsAppUrl(displayNumber: string, message?: string): string {
  const digits = displayNumber.replace(/\D/g, '')
  if (digits.length === 0) {
    throw new Error(`Cannot build a WhatsApp URL from "${displayNumber}": no digits found.`)
  }
  const base = `https://wa.me/${digits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** Turns a human-readable phone number into a tel: href, preserving the country prefix. */
export function toTelHref(displayNumber: string): string {
  const digits = displayNumber.replace(/\D/g, '')
  if (digits.length === 0) {
    throw new Error(`Cannot build a tel: href from "${displayNumber}": no digits found.`)
  }
  return `tel:+${digits}`
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test`
Expected: PASS, 7 tests in `phone.test.ts`.

- [ ] **Step 5: Write the failing test for site constants**

Delete the now-superseded smoke test and create `src/tests/site.test.ts`:

```bash
rm src/tests/smoke.test.ts
```

```ts
import { describe, it, expect } from 'vitest'
import { NAV_ITEMS, CONTACT, SOCIALS, SITE_NAME, TAGLINE } from '@/content/site'
import { toWhatsAppUrl } from '@/lib/phone'

describe('site constants', () => {
  it('spells the company name with spaces around the ampersand', () => {
    expect(SITE_NAME).toBe('H & A Group of Companies')
  })

  it('carries the client tagline verbatim', () => {
    expect(TAGLINE).toBe('Connecting Global Markets with Local Opportunities')
  })
})

describe('NAV_ITEMS', () => {
  it('covers all seven routes', () => {
    expect(NAV_ITEMS).toHaveLength(7)
  })

  it('starts at the homepage', () => {
    expect(NAV_ITEMS[0].href).toBe('/')
  })

  it('uses unique hrefs', () => {
    const hrefs = NAV_ITEMS.map((item) => item.href)
    expect(new Set(hrefs).size).toBe(hrefs.length)
  })

  it('uses root-relative, lowercase, hyphenated hrefs', () => {
    for (const item of NAV_ITEMS) {
      expect(item.href).toMatch(/^\/([a-z]+(-[a-z]+)*)?$/)
    }
  })

  it('gives every item a non-empty label', () => {
    for (const item of NAV_ITEMS) {
      expect(item.label.trim().length).toBeGreaterThan(0)
    }
  })
})

describe('CONTACT', () => {
  it('names the primary WhatsApp number the client confirmed', () => {
    expect(CONTACT.primaryPhone.display).toBe('+231 77 616 1950')
    expect(CONTACT.primaryPhone.whatsapp).toBe(true)
  })

  it('resolves the primary number to the expected wa.me link', () => {
    expect(toWhatsAppUrl(CONTACT.primaryPhone.display)).toBe('https://wa.me/231776161950')
  })

  it('lists all four numbers from the company profile', () => {
    const all = [CONTACT.primaryPhone, ...CONTACT.otherPhones]
    expect(all).toHaveLength(4)
  })

  it('marks exactly two numbers as WhatsApp-capable', () => {
    const all = [CONTACT.primaryPhone, ...CONTACT.otherPhones]
    expect(all.filter((p) => p.whatsapp)).toHaveLength(2)
  })

  it('does not repeat a number', () => {
    const all = [CONTACT.primaryPhone, ...CONTACT.otherPhones].map((p) =>
      p.display.replace(/\D/g, ''),
    )
    expect(new Set(all).size).toBe(4)
  })

  it('has a valid-looking email and a Liberian head office', () => {
    expect(CONTACT.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)
    expect(CONTACT.headOffice).toContain('Monrovia')
    expect(CONTACT.headOffice).toContain('Liberia')
  })
})

describe('SOCIALS', () => {
  it('covers Facebook, Instagram and LinkedIn', () => {
    expect(SOCIALS.map((s) => s.platform).sort()).toEqual([
      'Facebook',
      'Instagram',
      'LinkedIn',
    ])
  })

  it('points every social link at an absolute https URL', () => {
    for (const social of SOCIALS) {
      expect(social.href).toMatch(/^https:\/\//)
    }
  })
})
```

- [ ] **Step 6: Run the test to verify it fails**

Run: `npm test`
Expected: FAIL — `NAV_ITEMS`, `CONTACT`, `SOCIALS` and `TAGLINE` are not exported from `@/content/site`.

- [ ] **Step 7: Implement the site constants**

Replace `src/content/site.ts` in full:

```ts
export type NavItem = {
  href: string
  label: string
}

export type PhoneNumber = {
  display: string
  whatsapp: boolean
}

export type SocialLink = {
  platform: 'Facebook' | 'Instagram' | 'LinkedIn'
  handle: string
  href: string
}

export const SITE_NAME = 'H & A Group of Companies'
export const SITE_SHORT_NAME = 'H & A'

/**
 * No domain is registered yet. When one is, change this single constant —
 * metadataBase, sitemap.ts and the JSON-LD block all read from here.
 */
export const SITE_URL = 'https://hagroupliberia.com'

export const TAGLINE = 'Connecting Global Markets with Local Opportunities'

export const SECTORS_LINE =
  'Sourcing • Supply • Agriculture • Apparel • Rentals • Business Solutions'

export const VALUES_LINE =
  'Integrity | Reliability | Quality | Partnership | Innovation | Impact'

export const SITE_DESCRIPTION =
  'H & A Group of Companies is a Liberian business group connecting local markets with global opportunities through international sourcing and supply, agriculture, apparel, rentals and business solutions.'

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/what-we-do', label: 'What We Do' },
  { href: '/sourcing', label: 'Sourcing' },
  { href: '/industries', label: 'Industries' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
] as const

export const CONTACT = {
  headOffice: 'Central New Matadi, Sinkor, Monrovia, Liberia',
  sourcingOperations: 'Liberia | China | International Markets',
  email: 'horkuamuchien@gmail.com',
  primaryPhone: { display: '+231 77 616 1950', whatsapp: true },
  otherPhones: [
    { display: '+231 88 646 5673', whatsapp: true },
    { display: '+231 77 875 2879', whatsapp: false },
    { display: '+231 88 154 1605', whatsapp: false },
  ],
  whatsappMessage: 'Hello H & A Group of Companies, I would like to make an inquiry.',
} as const satisfies {
  headOffice: string
  sourcingOperations: string
  email: string
  primaryPhone: PhoneNumber
  otherPhones: readonly PhoneNumber[]
  whatsappMessage: string
}

/**
 * The company profile names these accounts but gives no URLs. These are the
 * best-guess handles and MUST be confirmed by the client before launch.
 * Tracked as an open item in the spec.
 */
export const SOCIALS: readonly SocialLink[] = [
  {
    platform: 'Facebook',
    handle: 'H&A Group of Companies',
    href: 'https://www.facebook.com/HAGroupofCompanies',
  },
  {
    platform: 'Instagram',
    handle: 'H&A Group of Companies',
    href: 'https://www.instagram.com/hagroupofcompanies',
  },
  {
    platform: 'LinkedIn',
    handle: '@HAGC',
    href: 'https://www.linkedin.com/company/hagc',
  },
] as const
```

- [ ] **Step 8: Run the test to verify it passes**

Run: `npm test`
Expected: PASS — all tests in `phone.test.ts`, `site.test.ts` and `cn.test.ts` green.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: add site constants and WhatsApp/tel link helpers"
```

---

## Task 4: Sourcing and industries content

**Files:**
- Create: `src/content/sourcing.ts`, `src/content/industries.ts`
- Test: `src/tests/content.test.ts`

**Interfaces:**
- Consumes: nothing beyond Task 1.
- Produces:
  - From `@/content/sourcing`: `SOURCING_INTRO`, `SOURCING_CHALLENGES`, `SOURCING_SERVICES`, `SOURCING_STEPS`, `SOURCING_GOAL`; type `SourcingStep = { number: number; title: string; description: string; details?: readonly string[] }`
  - From `@/content/industries`: `INDUSTRIES`; type `Industry = { slug: string; name: string; blurb: string; products: readonly string[] }`

- [ ] **Step 1: Write the failing content tests**

Create `src/tests/content.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { SOURCING_SERVICES, SOURCING_STEPS, SOURCING_CHALLENGES } from '@/content/sourcing'
import { INDUSTRIES } from '@/content/industries'

describe('SOURCING_STEPS', () => {
  it('has exactly the eleven steps from the company profile', () => {
    expect(SOURCING_STEPS).toHaveLength(11)
  })

  it('numbers the steps 1 to 11 in order with no gaps', () => {
    expect(SOURCING_STEPS.map((s) => s.number)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
    ])
  })

  it('starts with the customer request and ends with follow-up', () => {
    expect(SOURCING_STEPS[0].title).toBe('Customer Request')
    expect(SOURCING_STEPS[10].title).toBe('Customer Follow-Up')
  })

  it('gives every step a non-empty title and description', () => {
    for (const step of SOURCING_STEPS) {
      expect(step.title.trim().length).toBeGreaterThan(0)
      expect(step.description.trim().length).toBeGreaterThan(0)
    }
  })

  it('attaches detail lists only to the two steps that have them in the profile', () => {
    const withDetails = SOURCING_STEPS.filter((s) => s.details && s.details.length > 0)
    expect(withDetails.map((s) => s.number)).toEqual([1, 4])
  })

  it('never leaves an empty string inside a detail list', () => {
    for (const step of SOURCING_STEPS) {
      for (const detail of step.details ?? []) {
        expect(detail.trim().length).toBeGreaterThan(0)
      }
    }
  })
})

describe('SOURCING_SERVICES', () => {
  it('has the thirteen services listed in the profile', () => {
    expect(SOURCING_SERVICES).toHaveLength(13)
  })

  it('does not repeat a service', () => {
    expect(new Set(SOURCING_SERVICES).size).toBe(SOURCING_SERVICES.length)
  })
})

describe('SOURCING_CHALLENGES', () => {
  it('names the difficulties the profile calls out', () => {
    expect(SOURCING_CHALLENGES.length).toBeGreaterThan(0)
    for (const challenge of SOURCING_CHALLENGES) {
      expect(challenge.trim().length).toBeGreaterThan(0)
    }
  })
})

describe('INDUSTRIES', () => {
  it('covers the eight sectors from the profile', () => {
    expect(INDUSTRIES).toHaveLength(8)
  })

  it('uses unique, url-safe slugs', () => {
    const slugs = INDUSTRIES.map((i) => i.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z]+(-[a-z]+)*$/)
    }
  })

  it('gives every sector a name and a blurb', () => {
    for (const industry of INDUSTRIES) {
      expect(industry.name.trim().length).toBeGreaterThan(0)
      expect(industry.blurb.trim().length).toBeGreaterThan(0)
    }
  })

  it('gives every sector at least one product', () => {
    for (const industry of INDUSTRIES) {
      expect(industry.products.length).toBeGreaterThan(0)
    }
  })

  it('never leaves an empty product string', () => {
    for (const industry of INDUSTRIES) {
      for (const product of industry.products) {
        expect(product.trim().length).toBeGreaterThan(0)
      }
    }
  })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot resolve `@/content/sourcing` or `@/content/industries`.

- [ ] **Step 3: Implement the sourcing content**

Create `src/content/sourcing.ts`. Copy is drawn from sections 6 and 7 of `docs/source/company-profile.md`:

```ts
export type SourcingStep = {
  number: number
  title: string
  description: string
  details?: readonly string[]
}

export const SOURCING_INTRO =
  'International sourcing is currently one of H & A Group of Companies’ primary areas of operation. We work to connect customers with suitable international suppliers and coordinate the sourcing process according to the customer’s requirements.'

export const SOURCING_CHALLENGES: readonly string[] = [
  'Supplier reliability',
  'Product quality',
  'Pricing',
  'Communication',
  'Minimum order quantities',
  'Shipping and logistics',
] as const

export const SOURCING_SERVICES: readonly string[] = [
  'Product identification',
  'Supplier research',
  'Supplier comparison',
  'Price negotiation',
  'Product specification confirmation',
  'Sample coordination',
  'Procurement coordination',
  'Quality-control coordination',
  'Packaging coordination',
  'Shipping coordination',
  'Delivery coordination',
  'Supplier communication',
  'Order tracking',
] as const

export const SOURCING_STEPS: readonly SourcingStep[] = [
  {
    number: 1,
    title: 'Customer Request',
    description: 'The customer tells us what they need.',
    details: [
      'Product name',
      'Quantity',
      'Specifications',
      'Quality requirements',
      'Budget',
      'Delivery destination',
      'Required delivery timeline',
    ],
  },
  {
    number: 2,
    title: 'Product & Market Research',
    description:
      'Our team researches suitable suppliers and available options based on the customer’s requirements.',
  },
  {
    number: 3,
    title: 'Supplier Identification',
    description:
      'We identify potential manufacturers or suppliers and compare available options.',
  },
  {
    number: 4,
    title: 'Price & Specification Review',
    description: 'We evaluate the full cost and feasibility picture before quoting.',
    details: [
      'Product price',
      'Specifications',
      'Minimum order quantity',
      'Production requirements',
      'Packaging',
      'Shipping considerations',
      'Other relevant costs',
    ],
  },
  {
    number: 5,
    title: 'Customer Quotation',
    description:
      'We prepare a quotation based on the customer’s requirements and the applicable sourcing and logistics costs.',
  },
  {
    number: 6,
    title: 'Customer Confirmation',
    description:
      'Once the customer approves the quotation and agreed terms, the order moves to procurement.',
  },
  {
    number: 7,
    title: 'Procurement',
    description: 'We coordinate the purchase with the selected supplier.',
  },
  {
    number: 8,
    title: 'Quality Control',
    description:
      'Where applicable, we coordinate product verification, inspection, samples, photographs, videos or other quality-control measures.',
  },
  {
    number: 9,
    title: 'Shipping & Logistics',
    description:
      'We coordinate the movement of the goods through the agreed shipping arrangements.',
  },
  {
    number: 10,
    title: 'Delivery',
    description: 'The goods are delivered to the agreed destination.',
  },
  {
    number: 11,
    title: 'Customer Follow-Up',
    description:
      'We follow up with the customer to confirm satisfaction and identify opportunities for continued business.',
  },
] as const

export const SOURCING_GOAL =
  'Source professionally. Deliver reliably. Build relationships that last.'
```

- [ ] **Step 4: Implement the industries content**

Create `src/content/industries.ts`. Copy is drawn from section 8 of the profile. Note that Retail & Wholesale has no product list in the source — its products are derived from its one-line description rather than invented, and the blurb carries the original sentence:

```ts
export type Industry = {
  slug: string
  name: string
  blurb: string
  products: readonly string[]
}

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: 'education',
    name: 'Education',
    blurb: 'Supporting schools and educational institutions with learning materials and facilities.',
    products: [
      'School bags',
      'Books',
      'Teaching materials',
      'Educational supplies',
      'School furniture',
      'Uniforms',
      'Other educational products',
    ],
  },
  {
    slug: 'agriculture',
    name: 'Agriculture',
    blurb: 'Equipping farms and agribusinesses for production, processing and value addition.',
    products: [
      'Agricultural equipment',
      'Farm supplies',
      'Packaging materials',
      'Agricultural technology',
      'Processing equipment',
      'Value-addition solutions',
    ],
  },
  {
    slug: 'retail-and-wholesale',
    name: 'Retail & Wholesale',
    blurb: 'We support businesses seeking products for resale and distribution.',
    products: ['Products for resale', 'Products for distribution'],
  },
  {
    slug: 'corporate-and-office',
    name: 'Corporate & Office',
    blurb: 'Outfitting offices and supporting corporate identity and operations.',
    products: [
      'Office supplies',
      'Furniture',
      'Promotional materials',
      'Corporate merchandise',
      'Equipment',
    ],
  },
  {
    slug: 'construction',
    name: 'Construction',
    blurb: 'Exploring sourcing opportunities for building projects and site operations.',
    products: [
      'Construction materials',
      'Tools',
      'Equipment',
      'Safety materials',
      'Related supplies',
    ],
  },
  {
    slug: 'events-and-hospitality',
    name: 'Events & Hospitality',
    blurb: 'Supplying the furniture, equipment and materials that events and venues run on.',
    products: [
      'Chairs',
      'Event equipment',
      'Furniture',
      'Promotional materials',
      'Hospitality supplies',
    ],
  },
  {
    slug: 'clothing-and-sports',
    name: 'Clothing & Sports',
    blurb: 'Sourcing and developing apparel, sportswear and branded clothing.',
    products: [
      'Clothing',
      'Sportswear',
      'Uniforms',
      'Branded apparel',
      'Promotional clothing',
    ],
  },
  {
    slug: 'ngos-and-development',
    name: 'Non-Governmental & Development Organizations',
    blurb: 'Supporting programme delivery with reliable procurement and project supplies.',
    products: [
      'Project supplies',
      'Educational materials',
      'Equipment',
      'Promotional materials',
      'General procurement solutions',
    ],
  },
] as const
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `npm test`
Expected: PASS — 14 new tests across `content.test.ts`.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add sourcing process and industries content"
```

---

## Task 5: Remaining content modules

**Files:**
- Create: `src/content/values.ts`, `src/content/divisions.ts`, `src/content/why.ts`, `src/content/about.ts`, `src/content/leadership.ts`, `src/content/partnerships.ts`, `src/content/projects.ts`, `src/content/commitments.ts`
- Modify: `src/tests/content.test.ts` (append)

**Interfaces:**
- Consumes: nothing beyond Task 1.
- Produces:
  - `VALUES: readonly Value[]` where `Value = { name: string; description: string }`
  - `DIVISIONS: readonly Division[]` where `Division = { slug: string; name: string; description: string; status: 'core' | 'developing' }`
  - `DIVISIONS_NOTE: string`
  - `WHY_POINTS: readonly WhyPoint[]` where `WhyPoint = { number: number; title: string; description: string }`
  - `FOUNDERS: readonly Founder[]` where `Founder = { name: string; credentials: string; role: string; initials: string; bio: string; responsibilities: readonly string[] }`
  - `JOINT_LEADERSHIP: { intro: string; areas: readonly string[]; philosophy: string }`
  - `PARTNERSHIP_INTRO: string`, `PARTNER_CATEGORIES: readonly string[]`, `PARTNERSHIP_BASIS: string`, `NAMED_PARTNERS: readonly string[]`, `PARTNERSHIP_INVITATION: string`
  - `PROJECTS: readonly Project[]` where `Project = { id: string; title: string; client: string; location: string; scope: string; deliverables: readonly string[]; status: string; role: string }`
  - `MISSION_STATEMENT: string`, `MISSION_COMMITMENTS: readonly string[]`, `CUSTOMER_COMMITMENTS: readonly string[]`, `COMMITMENT_INTRO: string`, `COMMITMENT_CLOSING: string`
  - From `@/content/about` (created in Step 4 of this task): `ABOUT_PARAGRAPHS: readonly string[]`, `VISION_STATEMENT: string`, `VISION_DETAIL: readonly string[]`

- [ ] **Step 1: Write the failing tests**

Append to `src/tests/content.test.ts`:

```ts
import { VALUES } from '@/content/values'
import { DIVISIONS } from '@/content/divisions'
import { WHY_POINTS } from '@/content/why'
import { FOUNDERS, JOINT_LEADERSHIP } from '@/content/leadership'
import { NAMED_PARTNERS, PARTNER_CATEGORIES } from '@/content/partnerships'
import { PROJECTS } from '@/content/projects'
import { MISSION_COMMITMENTS, CUSTOMER_COMMITMENTS } from '@/content/commitments'
import { ABOUT_PARAGRAPHS, VISION_STATEMENT } from '@/content/about'

describe('VALUES', () => {
  it('has the eight core values from the profile', () => {
    expect(VALUES).toHaveLength(8)
  })

  it('leads with Integrity', () => {
    expect(VALUES[0].name).toBe('Integrity')
  })

  it('gives every value a description', () => {
    for (const value of VALUES) {
      expect(value.description.trim().length).toBeGreaterThan(0)
    }
  })
})

describe('DIVISIONS', () => {
  it('has the five divisions from the profile', () => {
    expect(DIVISIONS).toHaveLength(5)
  })

  it('marks sourcing as the only core division', () => {
    const core = DIVISIONS.filter((d) => d.status === 'core')
    expect(core).toHaveLength(1)
    expect(core[0].slug).toBe('sourcing-and-supply')
  })

  it('marks every other division as developing, matching the profile hedging', () => {
    const developing = DIVISIONS.filter((d) => d.status === 'developing')
    expect(developing).toHaveLength(4)
  })

  it('uses unique, url-safe slugs', () => {
    const slugs = DIVISIONS.map((d) => d.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z]+(-[a-z]+)*$/)
    }
  })
})

describe('WHY_POINTS', () => {
  it('has the nine reasons from the profile', () => {
    expect(WHY_POINTS).toHaveLength(9)
  })

  it('numbers them 1 to 9 in order', () => {
    expect(WHY_POINTS.map((p) => p.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
  })
})

describe('FOUNDERS', () => {
  it('has both co-founders', () => {
    expect(FOUNDERS).toHaveLength(2)
  })

  it('names the CAO first and the COO second, matching the profile order', () => {
    expect(FOUNDERS[0].role).toContain('Chief Administrative Officer')
    expect(FOUNDERS[1].role).toContain('Chief Operations Officer')
  })

  it('derives two-letter initials for the avatar fallback', () => {
    for (const founder of FOUNDERS) {
      expect(founder.initials).toMatch(/^[A-Z]{2}$/)
    }
  })

  it('gives every founder at least one responsibility', () => {
    for (const founder of FOUNDERS) {
      expect(founder.responsibilities.length).toBeGreaterThan(0)
    }
  })

  it('carries the joint leadership philosophy verbatim', () => {
    expect(JOINT_LEADERSHIP.philosophy).toBe(
      'Lead together. Execute with clarity. Grow with purpose.',
    )
  })
})

describe('partnerships', () => {
  it('names the four organisations from the profile', () => {
    expect(NAMED_PARTNERS).toHaveLength(4)
    expect(NAMED_PARTNERS).toContain('Monrovia International Company')
  })

  it('lists the partner categories the company is seeking', () => {
    expect(PARTNER_CATEGORIES.length).toBeGreaterThan(0)
  })
})

describe('PROJECTS', () => {
  it('has exactly one project, because the profile documents one', () => {
    expect(PROJECTS).toHaveLength(1)
  })

  it('records the Monrovia International school supplies project accurately', () => {
    const project = PROJECTS[0]
    expect(project.client).toBe('Monrovia International Company')
    expect(project.status).toBe('Ongoing')
    expect(project.scope).toContain('Rivercess')
    expect(project.scope).toContain('Rivergee')
    expect(project.deliverables.length).toBeGreaterThan(0)
  })
})

describe('commitments', () => {
  it('has the nine mission commitments', () => {
    expect(MISSION_COMMITMENTS).toHaveLength(9)
  })

  it('has the nine customer commitments', () => {
    expect(CUSTOMER_COMMITMENTS).toHaveLength(9)
  })
})

describe('about copy', () => {
  it('has the company story as multiple paragraphs', () => {
    expect(ABOUT_PARAGRAPHS.length).toBeGreaterThanOrEqual(3)
    for (const paragraph of ABOUT_PARAGRAPHS) {
      expect(paragraph.trim().length).toBeGreaterThan(0)
    }
  })

  it('states the vision', () => {
    expect(VISION_STATEMENT).toContain('African business group')
  })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test`
Expected: FAIL — the seven new content modules do not resolve.

- [ ] **Step 3: Implement values, divisions and why**

Create `src/content/values.ts`:

```ts
export type Value = { name: string; description: string }

export const VALUES: readonly Value[] = [
  {
    name: 'Integrity',
    description:
      'We conduct our business with honesty, transparency and accountability. We believe that trust is the foundation of every successful business relationship.',
  },
  {
    name: 'Reliability',
    description:
      'We take our commitments seriously and strive to deliver what we promise, when we promise it.',
  },
  {
    name: 'Quality',
    description:
      'We prioritize quality in our products, services, suppliers and business processes.',
  },
  {
    name: 'Customer Focus',
    description:
      'Our customers are at the center of our business. We seek to understand their needs and provide solutions that create genuine value.',
  },
  {
    name: 'Professionalism',
    description:
      'We approach every engagement with discipline, respect, efficiency and professionalism.',
  },
  {
    name: 'Innovation',
    description:
      'We continuously explore new ideas, technologies, markets and business models.',
  },
  {
    name: 'Partnership',
    description:
      'We believe sustainable growth comes from building strong relationships with customers, suppliers, institutions and strategic partners.',
  },
  {
    name: 'Impact',
    description:
      'We seek to build businesses that do more than generate profit. We aim to create economic opportunities and contribute positively to the communities and markets we serve.',
  },
] as const
```

Create `src/content/divisions.ts`. The `status` field is what keeps the site honest about which divisions actually operate today:

```ts
export type Division = {
  slug: string
  name: string
  description: string
  status: 'core' | 'developing'
}

export const DIVISIONS: readonly Division[] = [
  {
    slug: 'sourcing-and-supply',
    name: 'International Sourcing & Supply',
    description:
      'We assist businesses, organizations and individuals in sourcing products from international manufacturers and suppliers, with a particular focus on connecting customers in Liberia with suppliers in China.',
    status: 'core',
  },
  {
    slug: 'agriculture',
    name: 'Agricultural Produce Packaging & Value Addition',
    description:
      'We are developing opportunities to support the packaging, processing, presentation and value addition of agricultural products.',
    status: 'developing',
  },
  {
    slug: 'apparel',
    name: 'Clothing & Sportswear',
    description:
      'Through our apparel activities, we explore the production and supply of clothing, sportswear, uniforms and related products.',
    status: 'developing',
  },
  {
    slug: 'rentals',
    name: 'Chair & Event Rental Services',
    description:
      'We provide rental solutions for events, meetings, ceremonies and other occasions.',
    status: 'developing',
  },
  {
    slug: 'trade-and-ventures',
    name: 'Trade & Commercial Ventures',
    description:
      'We identify and develop commercially viable opportunities that respond to market demand and create value.',
    status: 'developing',
  },
] as const

export const DIVISIONS_NOTE =
  'As H & A grows, additional business divisions may be introduced based on market conditions, partnerships and strategic opportunities.'
```

Create `src/content/why.ts`:

```ts
export type WhyPoint = { number: number; title: string; description: string }

export const WHY_POINTS: readonly WhyPoint[] = [
  {
    number: 1,
    title: 'Local Understanding, Global Connections',
    description:
      'We understand the Liberian market while building connections with international suppliers and manufacturers.',
  },
  {
    number: 2,
    title: 'Customer-Centered Approach',
    description:
      'We begin with the customer’s requirements and work toward identifying the most appropriate solution.',
  },
  {
    number: 3,
    title: 'Procurement Support',
    description:
      'We help customers navigate the complexities of international sourcing and procurement.',
  },
  {
    number: 4,
    title: 'Supplier Comparison',
    description:
      'Where appropriate, we compare available suppliers and options rather than relying on a single source.',
  },
  {
    number: 5,
    title: 'Quality Consideration',
    description:
      'We take product specifications and quality requirements seriously throughout the sourcing process.',
  },
  {
    number: 6,
    title: 'Transparency',
    description:
      'We seek to communicate clearly about product costs, requirements, timelines and logistics.',
  },
  {
    number: 7,
    title: 'End-to-End Support',
    description:
      'Our objective is to support the customer from the initial sourcing request through procurement, logistics and delivery.',
  },
  {
    number: 8,
    title: 'Relationship-Driven Business',
    description:
      'We are interested in long-term partnerships rather than one-time transactions.',
  },
  {
    number: 9,
    title: 'Diversified Business Vision',
    description:
      'Our business model allows us to operate across multiple sectors and identify new opportunities for our customers and partners.',
  },
] as const
```

- [ ] **Step 4: Implement about, leadership, partnerships, projects and commitments**

Create `src/content/about.ts`:

```ts
export const ABOUT_PARAGRAPHS: readonly string[] = [
  'H & A Group of Companies is a growing Liberian company established with a vision to create practical business solutions, connect local markets with international opportunities, and contribute to economic growth through trade, entrepreneurship, agriculture, and innovative business ventures.',
  'The company was founded on the belief that businesses and organizations in Liberia should have access to reliable products, competitive sourcing opportunities, quality services, and dependable business partners.',
  'H & A currently places a strong emphasis on international sourcing and supply, connecting customers in Liberia with manufacturers and suppliers, particularly in China. Through this service, the company helps clients identify products, compare suppliers, coordinate procurement, manage quality requirements, and facilitate the movement of goods to Liberia.',
  'Beyond sourcing and supply, H & A is developing opportunities in agricultural produce packaging and value addition, clothing and sportswear, chair and event rental services, and other commercially viable ventures.',
  'Our goal is not simply to sell products. We seek to build long-term relationships, solve real problems, create value, and develop sustainable businesses.',
] as const

export const VISION_STATEMENT =
  'To become a trusted and innovative African business group connecting local markets with global opportunities while creating sustainable economic value.'

export const VISION_DETAIL: readonly string[] = [
  'H & A envisions a future where Liberian businesses and organizations can access global markets, quality products, modern solutions, and reliable supply networks through a trusted local partner.',
  'We aspire to build a diversified business group with operations and partnerships extending beyond Liberia into regional and international markets.',
] as const
```

Create `src/content/leadership.ts`:

```ts
export type Founder = {
  name: string
  credentials: string
  role: string
  initials: string
  bio: string
  responsibilities: readonly string[]
}

export const FOUNDERS: readonly Founder[] = [
  {
    name: 'Amuchien Deng Neeply',
    credentials: 'BSc, MSc Candidate',
    role: 'Founder & Chief Administrative Officer (CAO)',
    initials: 'AN',
    bio: 'Amuchien Deng Neeply is a co-founder of H & A Group of Companies and serves as the company’s Chief Administrative Officer. As a founder, he contributes to the company’s long-term strategic direction and development.',
    responsibilities: [
      'Administration',
      'Financial coordination',
      'Corporate documentation',
      'Strategic planning',
      'Business development',
      'Organizational management',
      'Partnerships and growth initiatives',
    ],
  },
  {
    name: 'Horku P. Yansine',
    credentials: 'BSc, MSc Candidate',
    role: 'Founder & Chief Operations Officer (COO)',
    initials: 'HY',
    bio: 'Horku P. Yansine is a co-founder of H & A Group of Companies and serves as the company’s Chief Operations Officer. As a founder, he works closely with the CAO to ensure that H & A’s strategic objectives are translated into effective business operations.',
    responsibilities: [
      'Procurement',
      'Sourcing',
      'Supplier coordination',
      'Logistics',
      'Quality-control coordination',
      'Project execution',
      'Operational management',
    ],
  },
] as const

export const JOINT_LEADERSHIP = {
  intro:
    'H & A is jointly led by its two founders. The CAO and COO maintain distinct areas of responsibility while working together on:',
  areas: [
    'Corporate strategy',
    'Major contracts',
    'Strategic partnerships',
    'Business expansion',
    'Major investments',
    'New business opportunities',
    'Organizational development',
  ],
  philosophy: 'Lead together. Execute with clarity. Grow with purpose.',
} as const
```

Create `src/content/partnerships.ts`:

```ts
export const PARTNERSHIP_INTRO =
  'H & A recognizes that sustainable business growth depends on strong and mutually beneficial partnerships.'

export const PARTNER_CATEGORIES: readonly string[] = [
  'International manufacturers',
  'Chinese suppliers',
  'Shipping and logistics companies',
  'Agricultural enterprises',
  'Retailers and distributors',
  'Educational institutions',
  'NGOs and development organizations',
  'Corporate organizations',
  'Financial institutions',
  'Technology companies',
  'Other strategic business partners',
] as const

export const PARTNERSHIP_BASIS = 'Trust | Transparency | Mutual Value | Long-Term Growth'

/**
 * The profile lists these under "Current and Future Partnerships" without
 * separating the two. The site must use that exact heading and must not
 * present these as existing clients.
 */
export const NAMED_PARTNERS: readonly string[] = [
  'Monrovia International Company',
  'STC Logistics',
  'City Lion Cargo',
  'AutoMeds Garage',
] as const

export const PARTNERSHIP_INVITATION =
  'We welcome partnerships with organizations that share our commitment to quality, reliability, innovation and sustainable business development.'
```

Create `src/content/projects.ts`:

```ts
export type Project = {
  id: string
  title: string
  client: string
  location: string
  scope: string
  deliverables: readonly string[]
  status: string
  role: string
}

export const PROJECTS: readonly Project[] = [
  {
    id: '01',
    title: 'School Supplies Sourcing & Supply',
    client: 'Monrovia International Company',
    location: 'Liberia',
    scope:
      'Supply of stationery and school supplies to Rivercess and Rivergee Counties.',
    deliverables: [
      'School bags',
      'Books',
      'Teaching materials',
      'Other educational supplies',
    ],
    status: 'Ongoing',
    role: 'H & A is responsible for coordinating sourcing, procurement, supplier engagement, quality considerations and delivery of the required materials.',
  },
] as const

export const PROJECTS_INTRO =
  'H & A Group of Companies is building a portfolio of projects that demonstrate our capacity to provide sourcing, procurement and supply solutions.'
```

Create `src/content/commitments.ts`:

```ts
export const MISSION_STATEMENT =
  'To provide reliable, quality-driven and customer-focused business solutions through sourcing, supply, agriculture, manufacturing partnerships, and innovative commercial ventures.'

export const MISSION_COMMITMENTS: readonly string[] = [
  'Connecting customers with reliable suppliers.',
  'Providing quality products at competitive value.',
  'Making international sourcing easier and more accessible.',
  'Developing long-term partnerships.',
  'Supporting local businesses and institutions.',
  'Creating employment and entrepreneurial opportunities.',
  'Adding value to agricultural products.',
  'Developing brands and services that respond to market needs.',
  'Continuously identifying new opportunities for sustainable business growth.',
] as const

export const COMMITMENT_INTRO =
  'At H & A, we understand that every procurement decision represents an investment. Our commitment is therefore to:'

export const CUSTOMER_COMMITMENTS: readonly string[] = [
  'Listen carefully to customer requirements.',
  'Communicate clearly.',
  'Provide practical sourcing options.',
  'Work with reliable suppliers.',
  'Pay attention to quality requirements.',
  'Monitor orders carefully.',
  'Keep customers informed.',
  'Deliver according to agreed terms.',
  'Learn from every project.',
] as const

export const COMMITMENT_CLOSING =
  'We believe successful business is not simply about completing a transaction. It is about creating enough value that the customer wants to work with us again.'
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `npm test`
Expected: PASS — all content tests green.

- [ ] **Step 6: Verify types**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add values, divisions, leadership, partnerships and project content"
```

---
## Task 6: Layout primitives and shared components

**Files:**
- Create: `src/components/Container.tsx`, `src/components/Section.tsx`, `src/components/Card.tsx`, `src/components/PageHero.tsx`, `src/components/Wordmark.tsx`, `src/components/WhatsAppLink.tsx`, `src/components/CTABand.tsx`
- Create: `public/logo.svg` — placeholder only, see Step 6

**Interfaces:**
- Consumes: `cn` from `@/lib/cn`; `toWhatsAppUrl` from `@/lib/phone`; `CONTACT`, `SITE_NAME`, `SITE_SHORT_NAME` from `@/content/site`.
- Produces (all default exports unless noted):
  - `Container({ children, className })`
  - `Section({ children, eyebrow?, title?, intro?, id?, rule?, className })` — `rule` defaults to `true`
  - `Card({ children, className })`
  - `PageHero({ eyebrow, title, intro? })`
  - `Wordmark({ className })`
  - `WhatsAppLink({ children?, variant?, className, message? })` — `variant` is `'solid' | 'outline' | 'inline'`, defaults to `'solid'`
  - `CTABand({ heading?, body? })`

All are Server Components. None may use `'use client'`.

- [ ] **Step 1: Create Container**

`src/components/Container.tsx`:

```tsx
import { cn } from '@/lib/cn'

export default function Container({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[1200px] px-5 sm:px-8', className)}>
      {children}
    </div>
  )
}
```

- [ ] **Step 2: Create Section**

`src/components/Section.tsx`. The eyebrow plus gold rule is the repeating device that gives the site its rhythm — every major content block on every page uses it, which is what makes seven separate pages read as one site:

```tsx
import { cn } from '@/lib/cn'
import Container from './Container'

export default function Section({
  children,
  eyebrow,
  title,
  intro,
  id,
  rule = true,
  className,
}: {
  children?: React.ReactNode
  eyebrow?: string
  title?: string
  intro?: string
  id?: string
  rule?: boolean
  className?: string
}) {
  return (
    <section id={id} className={cn('py-16 sm:py-24', id && 'scroll-mt-20', className)}>
      <Container>
        {(eyebrow || title || intro) && (
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl leading-tight sm:text-4xl">{title}</h2>
            )}
            {rule && <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />}
            {intro && <p className="text-body mt-6 text-lg leading-relaxed">{intro}</p>}
          </div>
        )}
        {children && <div className={cn(title && 'mt-12')}>{children}</div>}
      </Container>
    </section>
  )
}
```

- [ ] **Step 3: Create Card**

`src/components/Card.tsx`:

```tsx
import { cn } from '@/lib/cn'

export default function Card({
  children,
  className,
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <div
      id={id}
      className={cn(
        'border-line bg-surface h-full rounded-lg border p-6 transition-colors sm:p-8',
        'hover:border-accent/60',
        className,
      )}
    >
      {children}
    </div>
  )
}
```

- [ ] **Step 4: Create PageHero**

`src/components/PageHero.tsx`:

```tsx
import Container from './Container'

export default function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string
  title: string
  intro?: string
}) {
  return (
    <header className="border-line border-b pt-16 pb-14 sm:pt-24 sm:pb-20">
      <Container>
        <p className="font-body text-accent mb-4 text-xs font-semibold tracking-[0.18em] uppercase">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="text-body mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>
        )}
      </Container>
    </header>
  )
}
```

- [ ] **Step 5: Create WhatsAppLink**

`src/components/WhatsAppLink.tsx`. This is the site's primary conversion path, so it centralises both the number and the prefilled message:

```tsx
import { cn } from '@/lib/cn'
import { CONTACT } from '@/content/site'
import { toWhatsAppUrl } from '@/lib/phone'

const VARIANTS = {
  solid:
    'bg-accent text-accent-contrast hover:opacity-90 rounded-md px-5 py-2.5 text-sm font-semibold',
  outline:
    'border-accent text-accent hover:bg-accent hover:text-accent-contrast rounded-md border px-5 py-2.5 text-sm font-semibold',
  inline: 'text-accent underline underline-offset-4 hover:opacity-80',
} as const

export default function WhatsAppLink({
  children = 'Message us on WhatsApp',
  variant = 'solid',
  className,
  message = CONTACT.whatsappMessage,
}: {
  children?: React.ReactNode
  variant?: keyof typeof VARIANTS
  className?: string
  message?: string
}) {
  return (
    <a
      href={toWhatsAppUrl(CONTACT.primaryPhone.display, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'font-body inline-flex items-center gap-2 transition-colors',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  )
}
```

- [ ] **Step 6: Create Wordmark with a logo fallback**

The client has a logo but has not supplied the file. The site must ship looking intentional either way.

First create a placeholder `public/logo.svg` so the build has something to reference. This is a typographic stand-in the client will overwrite with their real file:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 48" width="220" height="48" role="img" aria-label="H &amp; A Group of Companies">
  <rect width="220" height="48" fill="none"/>
  <text x="0" y="34" font-family="Georgia, 'Times New Roman', serif" font-size="32" font-weight="600" fill="#0B1F3A">H</text>
  <text x="26" y="34" font-family="Georgia, 'Times New Roman', serif" font-size="32" font-style="italic" fill="#C08A2E">&amp;</text>
  <text x="52" y="34" font-family="Georgia, 'Times New Roman', serif" font-size="32" font-weight="600" fill="#0B1F3A">A</text>
  <text x="84" y="22" font-family="Helvetica, Arial, sans-serif" font-size="10" letter-spacing="1.6" fill="#0B1F3A">GROUP OF</text>
  <text x="84" y="36" font-family="Helvetica, Arial, sans-serif" font-size="10" letter-spacing="1.6" fill="#0B1F3A">COMPANIES</text>
</svg>
```

The SVG hardcodes light-mode navy, so it would vanish against a dark header. `Wordmark` therefore renders live text rather than the image — the SVG file exists for the favicon and OG image, where a fixed palette is correct.

`src/components/Wordmark.tsx`:

```tsx
import { cn } from '@/lib/cn'
import { SITE_NAME } from '@/content/site'

export default function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-baseline gap-2', className)} aria-label={SITE_NAME}>
      <span className="font-display text-ink text-2xl leading-none font-semibold tracking-tight">
        H<span className="text-accent px-0.5 italic">&amp;</span>A
      </span>
      <span className="font-body text-muted hidden text-[10px] leading-tight tracking-[0.16em] uppercase sm:inline-block">
        Group of
        <br />
        Companies
      </span>
    </span>
  )
}
```

> **Client drop-in note for the README (Task 14):** replacing `public/logo.svg` updates the favicon and OG image. To use a real logo in the header and footer as well, swap the contents of `Wordmark.tsx` for a `next/image` pointing at the file — the component is the single place both consumers read from.

- [ ] **Step 7: Create CTABand**

`src/components/CTABand.tsx`:

```tsx
import Link from 'next/link'
import Container from './Container'
import WhatsAppLink from './WhatsAppLink'
import { CONTACT } from '@/content/site'

export default function CTABand({
  heading = 'Tell us what you need. We help you source the solution.',
  body = 'For sourcing, procurement, supply, partnerships or other business inquiries, reach us directly on WhatsApp or by email.',
}: {
  heading?: string
  body?: string
}) {
  return (
    <section className="bg-[#0B1F3A] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-3xl leading-tight text-white sm:text-4xl">{heading}</h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <p className="mt-6 text-lg leading-relaxed text-white/75">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppLink />
            <Link
              href="/contact"
              className="font-body rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              All contact details
            </Link>
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-body text-sm text-white/75 underline underline-offset-4 transition-colors hover:text-white"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
```

The background is the hardcoded hex `#0B1F3A`, not the `bg-ink` token. This is deliberate: `ink` inverts to near-white in dark mode, which would leave white text on a white band. A permanently dark CTA band is a design choice, so it opts out of theming. `Footer` does the same for the same reason.

- [ ] **Step 8: Verify the build and types**

Run: `npm run build && npm run lint && npx tsc --noEmit && npm test`
Expected: all pass. Components are not yet imported anywhere, so the build output will be unchanged — that is expected.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: add layout primitives, wordmark and WhatsApp CTA components"
```

---

## Task 7: Header, mobile navigation, footer, and route integrity

**Files:**
- Create: `src/components/Header.tsx`, `src/components/MobileNav.tsx`, `src/components/Footer.tsx`
- Create: `src/app/about/page.tsx`, `src/app/what-we-do/page.tsx`, `src/app/sourcing/page.tsx`, `src/app/industries/page.tsx`, `src/app/projects/page.tsx`, `src/app/contact/page.tsx` — stubs only, filled in Tasks 9–13
- Modify: `src/app/layout.tsx`
- Test: `src/tests/routes.test.ts`

**Interfaces:**
- Consumes: `NAV_ITEMS`, `CONTACT`, `SOCIALS`, `SITE_NAME`, `SECTORS_LINE`, `VALUES_LINE`, `TAGLINE` from `@/content/site`; `Container`, `Wordmark`, `WhatsAppLink` from Task 6.
- Produces: `Header`, `Footer` (Server Components) and `MobileNav` (the site's only `'use client'` component). Root layout renders skip link → Header → `<main>` → Footer.

- [ ] **Step 1: Write the failing route-integrity test**

This catches the most common breakage on a multi-page site: a nav link pointing at a route that does not exist.

Create `src/tests/routes.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { NAV_ITEMS } from '@/content/site'

const APP_DIR = join(process.cwd(), 'src', 'app')

function pageFileFor(href: string): string {
  const segment = href === '/' ? '' : href.replace(/^\//, '')
  return join(APP_DIR, segment, 'page.tsx')
}

describe('route integrity', () => {
  it.each(NAV_ITEMS.map((item) => [item.href, item.label]))(
    'has a page file backing the %s nav link (%s)',
    (href) => {
      expect(existsSync(pageFileFor(href))).toBe(true)
    },
  )

  it('backs every nav href with a distinct page file', () => {
    const files = NAV_ITEMS.map((item) => pageFileFor(item.href))
    expect(new Set(files).size).toBe(files.length)
  })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test`
Expected: FAIL — six of the seven page files do not exist yet. Only `/` passes.

- [ ] **Step 3: Create the six page stubs**

Each stub is replaced with real content in Tasks 9–13. Create each of the six files with this shape, substituting the route name:

`src/app/about/page.tsx`:

```tsx
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return <main id="main">About — placeholder, filled in Task 10.</main>
}
```

Repeat for the remaining five, changing the export name, title and placeholder text:

| File | Export name | Metadata title | Filled in |
|---|---|---|---|
| `src/app/what-we-do/page.tsx` | `WhatWeDoPage` | `What We Do` | Task 11 |
| `src/app/sourcing/page.tsx` | `SourcingPage` | `Sourcing` | Task 11 |
| `src/app/industries/page.tsx` | `IndustriesPage` | `Industries` | Task 12 |
| `src/app/projects/page.tsx` | `ProjectsPage` | `Projects` | Task 12 |
| `src/app/contact/page.tsx` | `ContactPage` | `Contact` | Task 13 |

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test`
Expected: PASS — all seven route assertions green.

- [ ] **Step 5: Create MobileNav**

`src/components/MobileNav.tsx`. This is the only client component on the site; keep it that way:

```tsx
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { NAV_ITEMS } from '@/content/site'

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="text-ink inline-flex h-10 w-10 items-center justify-center rounded-md"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="border-line bg-surface absolute inset-x-0 top-full border-b shadow-lg"
        >
          <nav aria-label="Mobile" className="flex flex-col px-5 py-4">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'font-body border-line border-b py-3 text-base last:border-b-0',
                    active ? 'text-accent font-semibold' : 'text-ink',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 6: Create Header**

`src/components/Header.tsx`:

```tsx
import Link from 'next/link'
import Container from './Container'
import Wordmark from './Wordmark'
import WhatsAppLink from './WhatsAppLink'
import MobileNav from './MobileNav'
import { NAV_ITEMS, SITE_NAME } from '@/content/site'

export default function Header() {
  return (
    <header className="border-line bg-ground/95 sticky top-0 z-50 border-b backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label={`${SITE_NAME} — home`} className="shrink-0">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV_ITEMS.filter((item) => item.href !== '/').map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body hover:text-accent text-sm font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <WhatsAppLink className="hidden sm:inline-flex">WhatsApp</WhatsAppLink>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  )
}
```

The desktop nav drops the Home link because the wordmark already links home; the mobile panel keeps it because the wordmark is less obviously tappable on a phone.

- [ ] **Step 7: Create Footer**

`src/components/Footer.tsx`:

```tsx
import Link from 'next/link'
import Container from './Container'
import {
  NAV_ITEMS,
  CONTACT,
  SOCIALS,
  SITE_NAME,
  SECTORS_LINE,
  VALUES_LINE,
  TAGLINE,
} from '@/content/site'
import { toTelHref } from '@/lib/phone'

export default function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-white/70">
      <Container>
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-2xl leading-none font-semibold text-white">
              H<span className="text-accent px-0.5 italic">&amp;</span>A
            </p>
            <p className="font-body mt-4 text-sm leading-relaxed">{TAGLINE}</p>
            <p className="font-body mt-4 text-xs leading-relaxed text-white/50">
              {SECTORS_LINE}
            </p>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-sm transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Contact
            </h2>
            <address className="font-body mt-4 space-y-2.5 text-sm not-italic">
              <p>{CONTACT.headOffice}</p>
              <p>
                <a
                  href={toTelHref(CONTACT.primaryPhone.display)}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT.primaryPhone.display}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Follow
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SOCIALS.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm transition-colors hover:text-white"
                  >
                    {social.platform}
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-body mt-6 text-xs leading-relaxed text-white/50">
              Sourcing operations
              <br />
              {CONTACT.sourcingOperations}
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <p className="font-body text-accent text-xs tracking-wide">{VALUES_LINE}</p>
          <p className="font-body mt-3 text-xs text-white/50">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
```

The footer uses a fixed dark background rather than `bg-ink` for the same reason as `CTABand`: it must stay dark in both themes.

- [ ] **Step 8: Wire Header, Footer and the skip link into the root layout**

Modify `src/app/layout.tsx`. Keep the existing font setup and metadata; replace only the `<body>` contents:

```tsx
      <body>
        <a
          href="#main"
          className="bg-accent text-accent-contrast font-body sr-only rounded-md px-4 py-2 text-sm font-semibold focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60]"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
```

Add the imports at the top:

```tsx
import Header from '@/components/Header'
import Footer from '@/components/Footer'
```

Every page component must render `<main id="main">` as its wrapper so the skip link has a target. The stubs from Step 3 already do.

- [ ] **Step 9: Verify in the browser**

Run: `npm run dev`
Expected:
- Header sticks to the top with the wordmark, seven-item nav (six visible on desktop), and a gold WhatsApp button.
- Below 1024px the nav collapses to a hamburger; opening it shows all seven links; `Escape` closes it; navigating closes it.
- Footer shows four columns, collapsing to two then one on narrow screens.
- Tab from the top of the page reveals the skip link.
- The WhatsApp button opens `wa.me/231776161950` with the prefilled message.

- [ ] **Step 10: Verify the build**

Run: `npm run build && npm run lint && npx tsc --noEmit && npm test`
Expected: all pass; build reports seven static routes.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: add header, mobile nav, footer and route stubs"
```

---

## Task 8: The sourcing process timeline

**Files:**
- Create: `src/components/ProcessTimeline.tsx`

**Interfaces:**
- Consumes: `SOURCING_STEPS` and type `SourcingStep` from `@/content/sourcing`; `cn` from `@/lib/cn`.
- Produces: `ProcessTimeline({ steps })` where `steps: readonly SourcingStep[]`. Default export, Server Component.

This component carries more weight than anything else on the site. Most sourcing competitors simply claim "we source"; an eleven-step process shown as an actual sequence is the client's strongest differentiator, so it gets its own task and its own review gate.

- [ ] **Step 1: Build the timeline**

`src/components/ProcessTimeline.tsx`:

```tsx
import type { SourcingStep } from '@/content/sourcing'

export default function ProcessTimeline({
  steps,
}: {
  steps: readonly SourcingStep[]
}) {
  return (
    <ol className="relative">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        return (
          <li key={step.number} className="relative pb-12 pl-14 last:pb-0 sm:pl-20">
            {!isLast && (
              <span
                className="bg-line absolute top-11 bottom-0 left-[19px] w-px sm:left-[27px]"
                aria-hidden="true"
              />
            )}

            <span
              className="border-accent bg-surface text-accent font-display absolute top-0 left-0 flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold sm:h-14 sm:w-14 sm:text-lg"
              aria-hidden="true"
            >
              {step.number}
            </span>

            <div className="pt-1 sm:pt-3">
              <h3 className="text-xl sm:text-2xl">
                <span className="sr-only">Step {step.number}: </span>
                {step.title}
              </h3>
              <p className="text-body mt-3 leading-relaxed">{step.description}</p>

              {step.details && step.details.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {step.details.map((detail) => (
                    <li
                      key={detail}
                      className="border-line bg-surface text-muted font-body rounded-full border px-3 py-1.5 text-xs"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
```

Three decisions worth preserving through review:

1. **It is an `<ol>`.** The visual numbers are `aria-hidden`; screen readers get real list semantics plus the `sr-only` "Step N:" prefix. The numbering must never exist only as decoration.
2. **The connecting rule stops at the last item.** A line trailing past step 11 into whitespace reads as a rendering bug.
3. **It never goes horizontal.** Eleven steps cannot read side-by-side on a 360px phone, so there is no horizontal variant at any breakpoint.

- [ ] **Step 2: Preview the timeline**

Temporarily render it in `src/app/sourcing/page.tsx` to check it visually:

```tsx
import type { Metadata } from 'next'
import ProcessTimeline from '@/components/ProcessTimeline'
import { SOURCING_STEPS } from '@/content/sourcing'
import Section from '@/components/Section'

export const metadata: Metadata = { title: 'Sourcing' }

export default function SourcingPage() {
  return (
    <main id="main">
      <Section eyebrow="How it works" title="Our sourcing process">
        <ProcessTimeline steps={SOURCING_STEPS} />
      </Section>
    </main>
  )
}
```

Run: `npm run dev`, open `/sourcing`.
Expected: eleven numbered gold-ringed markers connected by a hairline; steps 1 and 4 show chip lists; the rule ends at step 11.

- [ ] **Step 3: Check it at 360px and in dark mode**

In browser devtools, set the viewport to 360px wide.
Expected: no horizontal overflow; markers shrink to 40px; chips wrap cleanly.

Switch the OS to dark mode.
Expected: markers stay legible, the rule is visible against the dark ground, chips remain readable.

- [ ] **Step 4: Verify the build**

Run: `npm run build && npm run lint && npx tsc --noEmit && npm test`
Expected: all pass.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add eleven-step sourcing process timeline"
```

---
## Task 9: Homepage

**Files:**
- Modify: `src/app/page.tsx` (currently the token proof from Task 2)

**Interfaces:**
- Consumes: `Container`, `Section`, `Card`, `CTABand`, `WhatsAppLink` (Task 6); `DIVISIONS`, `DIVISIONS_NOTE`; `INDUSTRIES`; `WHY_POINTS`; `SOURCING_STEPS`; `PROJECTS`, `PROJECTS_INTRO`; `TAGLINE`, `SECTORS_LINE`, `CONTACT` from `@/content/site`.
- Produces: the `/` route. No new exports.

- [ ] **Step 1: Build the homepage**

Replace `src/app/page.tsx` in full:

```tsx
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Card from '@/components/Card'
import CTABand from '@/components/CTABand'
import WhatsAppLink from '@/components/WhatsAppLink'
import { TAGLINE, SECTORS_LINE, CONTACT } from '@/content/site'
import { DIVISIONS } from '@/content/divisions'
import { INDUSTRIES } from '@/content/industries'
import { WHY_POINTS } from '@/content/why'
import { SOURCING_STEPS } from '@/content/sourcing'
import { PROJECTS, PROJECTS_INTRO } from '@/content/projects'

/** Four of the nine reasons. The full list lives on /what-we-do. */
const FEATURED_WHY = [1, 4, 6, 7]

export default function Home() {
  const featured = WHY_POINTS.filter((point) => FEATURED_WHY.includes(point.number))
  const project = PROJECTS[0]

  return (
    <main id="main">
      {/* Hero */}
      <section className="border-line border-b pt-20 pb-20 sm:pt-28 sm:pb-28">
        <Container>
          <p className="font-body text-accent mb-5 text-xs font-semibold tracking-[0.18em] uppercase">
            {CONTACT.sourcingOperations}
          </p>
          <h1 className="max-w-4xl text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {TAGLINE}
          </h1>
          <div className="bg-accent mt-8 h-px w-20" aria-hidden="true" />
          <p className="text-body mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl">
            H &amp; A Group of Companies is a growing Liberian business group helping
            organizations source reliable products from international manufacturers —
            and coordinating the process from first request to final delivery.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <WhatsAppLink>Start a sourcing conversation</WhatsAppLink>
            <Link
              href="/sourcing"
              className="font-body text-ink hover:text-accent inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              See how our process works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="font-body text-muted mt-12 text-xs tracking-[0.12em] uppercase">
            {SECTORS_LINE}
          </p>
        </Container>
      </section>

      {/* Divisions */}
      <Section
        eyebrow="What we do"
        title="A diversified business group"
        intro="H & A operates with a primary focus on sourcing and supply, while developing additional divisions based on market opportunities."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((division) => (
            <Card key={division.slug}>
              <p className="font-body text-muted mb-3 text-[10px] font-semibold tracking-[0.16em] uppercase">
                {division.status === 'core' ? 'Core business' : 'Developing'}
              </p>
              <h3 className="text-xl leading-snug">{division.name}</h3>
              <p className="text-body mt-3 text-sm leading-relaxed">
                {division.description}
              </p>
            </Card>
          ))}
        </div>
        <Link
          href="/what-we-do"
          className="font-body text-accent mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
        >
          Explore our divisions
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Section>

      {/* Sourcing teaser */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                Our core business
              </p>
              <h2 className="text-3xl leading-tight sm:text-4xl">
                Eleven steps from your request to your delivery
              </h2>
              <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
              <p className="text-body mt-6 text-lg leading-relaxed">
                Finding the right supplier internationally is difficult. Reliability,
                quality, pricing, minimum order quantities and logistics all create
                risk. We coordinate the whole sequence so you do not have to.
              </p>
              <Link
                href="/sourcing"
                className="font-body text-accent mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
              >
                See the full process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <ol className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {SOURCING_STEPS.map((step) => (
                <li key={step.number} className="flex items-baseline gap-3">
                  <span
                    className="font-display text-accent w-6 shrink-0 text-sm font-semibold"
                    aria-hidden="true"
                  >
                    {String(step.number).padStart(2, '0')}
                  </span>
                  <span className="font-body text-body text-sm">{step.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Industries */}
      <Section
        eyebrow="Industries"
        title="Who we serve"
        intro="H & A is positioned to serve a wide range of industries and organizations."
      >
        <ul className="flex flex-wrap gap-3">
          {INDUSTRIES.map((industry) => (
            <li
              key={industry.slug}
              className="border-line bg-surface font-body text-body rounded-full border px-4 py-2 text-sm"
            >
              {industry.name}
            </li>
          ))}
        </ul>
        <Link
          href="/industries"
          className="font-body text-accent mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
        >
          See what we supply each sector
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Section>

      {/* Why H & A */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Why H &amp; A
          </p>
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Local understanding, global connections
          </h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {featured.map((point) => (
              <div key={point.number}>
                <p
                  className="font-display text-accent/40 text-4xl leading-none"
                  aria-hidden="true"
                >
                  {String(point.number).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-xl leading-snug">{point.title}</h3>
                <p className="text-body mt-2 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
          <Link
            href="/what-we-do#why"
            className="font-body text-accent mt-10 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
          >
            All nine reasons
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      {/* Project highlight */}
      <Section eyebrow="Project experience" title="Work in progress" intro={PROJECTS_INTRO}>
        <Card className="max-w-3xl">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-display text-accent text-3xl leading-none">
              {project.id}
            </p>
            <span className="border-accent text-accent font-body rounded-full border px-3 py-1 text-xs font-semibold">
              {project.status}
            </span>
          </div>
          <h3 className="mt-5 text-2xl leading-snug">{project.title}</h3>
          <p className="font-body text-muted mt-2 text-sm">
            {project.client} &middot; {project.location}
          </p>
          <p className="text-body mt-4 leading-relaxed">{project.scope}</p>
          <Link
            href="/projects"
            className="font-body text-accent mt-6 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
          >
            Read the project detail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Card>
      </Section>

      <CTABand />
    </main>
  )
}
```

- [ ] **Step 2: Verify in the browser**

Run: `npm run dev`, open `/`.
Expected: hero, five division cards, sourcing teaser with an eleven-item two-column list, industry chips, four why-points, one project card, dark CTA band. Every internal link resolves.

- [ ] **Step 3: Check responsive and dark mode**

At 360px: no horizontal overflow, all grids collapse to one column, hero heading stays readable.
In dark mode: every section legible; the CTA band stays dark.

- [ ] **Step 4: Verify the build**

Run: `npm run build && npm run lint && npx tsc --noEmit && npm test`
Expected: all pass.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: build the homepage"
```

---

## Task 10: About page

**Files:**
- Modify: `src/app/about/page.tsx`

**Interfaces:**
- Consumes: `ABOUT_PARAGRAPHS`, `VISION_STATEMENT`, `VISION_DETAIL` from `@/content/about`; `MISSION_STATEMENT`, `MISSION_COMMITMENTS` from `@/content/commitments`; `VALUES`; `FOUNDERS`, `JOINT_LEADERSHIP`; all exports from `@/content/partnerships`; `PageHero`, `Section`, `Card`, `CTABand`, `Container`.
- Produces: the `/about` route with in-page anchors `#vision`, `#mission`, `#values`, `#leadership`, `#partnerships`.

- [ ] **Step 1: Build the about page**

Replace `src/app/about/page.tsx` in full:

```tsx
import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Card from '@/components/Card'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import { ABOUT_PARAGRAPHS, VISION_STATEMENT, VISION_DETAIL } from '@/content/about'
import { MISSION_STATEMENT, MISSION_COMMITMENTS } from '@/content/commitments'
import { VALUES } from '@/content/values'
import { FOUNDERS, JOINT_LEADERSHIP } from '@/content/leadership'
import {
  PARTNERSHIP_INTRO,
  PARTNER_CATEGORIES,
  PARTNERSHIP_BASIS,
  NAMED_PARTNERS,
  PARTNERSHIP_INVITATION,
} from '@/content/partnerships'

export const metadata: Metadata = {
  title: 'About',
  description:
    'H & A Group of Companies is a growing Liberian business group built on integrity, reliability and long-term partnership. Meet our founders and read our vision and mission.',
}

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About us"
        title="A growing Liberian business group"
        intro="Founded on the belief that businesses and organizations in Liberia should have access to reliable products, competitive sourcing opportunities, quality services, and dependable business partners."
      />

      <Section>
        <div className="max-w-3xl space-y-6">
          {ABOUT_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-body text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      {/* Vision and mission */}
      <section id="vision" className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                Our vision
              </p>
              <blockquote className="font-display text-ink text-2xl leading-snug sm:text-3xl">
                {VISION_STATEMENT}
              </blockquote>
              <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
              <div className="mt-6 space-y-4">
                {VISION_DETAIL.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-body leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div id="mission">
              <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                Our mission
              </p>
              <blockquote className="font-display text-ink text-2xl leading-snug sm:text-3xl">
                {MISSION_STATEMENT}
              </blockquote>
              <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
              <p className="font-body text-muted mt-6 text-sm font-semibold">
                We are committed to:
              </p>
              <ul className="mt-4 space-y-2.5">
                {MISSION_COMMITMENTS.map((commitment) => (
                  <li
                    key={commitment}
                    className="text-body flex gap-3 leading-relaxed"
                  >
                    <span className="text-accent shrink-0" aria-hidden="true">
                      &mdash;
                    </span>
                    {commitment}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Core values */}
      <Section
        id="values"
        eyebrow="Core values"
        title="What we hold ourselves to"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <Card key={value.name}>
              <h3 className="text-lg">{value.name}</h3>
              <p className="text-body mt-3 text-sm leading-relaxed">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <section id="leadership" className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Leadership
          </p>
          <h2 className="text-3xl leading-tight sm:text-4xl">Jointly led by its founders</h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <Card key={founder.name}>
                <div className="flex items-center gap-4">
                  <span
                    className="border-accent text-accent font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-full border text-lg font-semibold"
                    aria-hidden="true"
                  >
                    {founder.initials}
                  </span>
                  <div>
                    <h3 className="text-xl leading-snug">{founder.name}</h3>
                    <p className="font-body text-muted text-xs">{founder.credentials}</p>
                  </div>
                </div>
                <p className="font-body text-accent mt-5 text-sm font-semibold">
                  {founder.role}
                </p>
                <p className="text-body mt-4 text-sm leading-relaxed">{founder.bio}</p>
                <p className="font-body text-muted mt-6 text-xs font-semibold tracking-[0.14em] uppercase">
                  Leadership areas
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {founder.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="border-line text-muted font-body rounded-full border px-3 py-1 text-xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="border-line mt-12 max-w-3xl border-t pt-10">
            <p className="text-body leading-relaxed">{JOINT_LEADERSHIP.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {JOINT_LEADERSHIP.areas.map((area) => (
                <li
                  key={area}
                  className="border-line bg-ground text-body font-body rounded-full border px-3 py-1.5 text-xs"
                >
                  {area}
                </li>
              ))}
            </ul>
            <p className="font-display text-ink mt-8 text-xl italic sm:text-2xl">
              {JOINT_LEADERSHIP.philosophy}
            </p>
          </div>
        </Container>
      </section>

      {/* Partnerships */}
      <Section
        id="partnerships"
        eyebrow="Partnerships"
        title="Strategic partnerships"
        intro={PARTNERSHIP_INTRO}
      >
        <p className="font-body text-muted text-sm font-semibold">
          We seek to build relationships with:
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {PARTNER_CATEGORIES.map((category) => (
            <li
              key={category}
              className="border-line bg-surface text-body font-body rounded-full border px-3 py-1.5 text-sm"
            >
              {category}
            </li>
          ))}
        </ul>

        <p className="font-display text-accent mt-10 text-lg tracking-wide">
          {PARTNERSHIP_BASIS}
        </p>

        <div className="border-line mt-10 border-t pt-10">
          <h3 className="text-xl">Current and Future Partnerships</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {NAMED_PARTNERS.map((partner) => (
              <li
                key={partner}
                className="border-line bg-surface font-body text-ink rounded-lg border p-4 text-sm font-medium"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-body mt-10 max-w-3xl leading-relaxed">
          {PARTNERSHIP_INVITATION}
        </p>
      </Section>

      <CTABand
        heading="Interested in partnering with H & A?"
        body="We welcome conversations with manufacturers, suppliers, logistics companies, institutions and organizations who share our commitment to quality and reliability."
      />
    </main>
  )
}
```

The "Current and Future Partnerships" heading is verbatim from the profile and must stay that way — it is what stops four named organisations from reading as four delivered contracts.

- [ ] **Step 2: Verify in the browser**

Run: `npm run dev`, open `/about`.
Expected: hero, five story paragraphs, side-by-side vision and mission, eight value cards, two founder cards with initial avatars, joint-leadership block, partnerships, CTA band. Anchors `#vision`, `#values`, `#leadership`, `#partnerships` all jump correctly.

- [ ] **Step 3: Check responsive and dark mode**

At 360px and in dark mode, per the same expectations as Task 9.

- [ ] **Step 4: Verify the build**

Run: `npm run build && npm run lint && npx tsc --noEmit && npm test`
Expected: all pass.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: build the about page"
```

---

## Task 11: What We Do and Sourcing pages

**Files:**
- Modify: `src/app/what-we-do/page.tsx`, `src/app/sourcing/page.tsx` (currently the Task 8 preview)

**Interfaces:**
- Consumes: `DIVISIONS`, `DIVISIONS_NOTE`; `WHY_POINTS`; `SOURCING_INTRO`, `SOURCING_CHALLENGES`, `SOURCING_SERVICES`, `SOURCING_STEPS`, `SOURCING_GOAL`; `ProcessTimeline`; `PageHero`, `Section`, `Card`, `CTABand`, `Container`, `WhatsAppLink`.
- Produces: the `/what-we-do` route with anchor `#why`, and the `/sourcing` route with anchor `#process`. The homepage links to `/what-we-do#why`, so that `id` must exist.

- [ ] **Step 1: Build the What We Do page**

Replace `src/app/what-we-do/page.tsx` in full:

```tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Card from '@/components/Card'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import { DIVISIONS, DIVISIONS_NOTE } from '@/content/divisions'
import { WHY_POINTS } from '@/content/why'

export const metadata: Metadata = {
  title: 'What We Do',
  description:
    'H & A Group of Companies operates across international sourcing and supply, agricultural value addition, clothing and sportswear, event rentals, and trade ventures.',
}

export default function WhatWeDoPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="What we do"
        title="A diversified group, built around sourcing"
        intro="H & A operates as a diversified business group with a primary focus on sourcing and supply, while developing additional divisions based on market opportunities."
      />

      <Section>
        <div className="space-y-6">
          {DIVISIONS.map((division, index) => (
            <Card key={division.slug}>
              <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
                <p
                  className="font-display text-accent/40 text-4xl leading-none sm:text-5xl"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </p>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl leading-snug">{division.name}</h2>
                    <span
                      className={
                        division.status === 'core'
                          ? 'border-accent text-accent font-body rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase'
                          : 'border-line text-muted font-body rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase'
                      }
                    >
                      {division.status === 'core' ? 'Core business' : 'Developing'}
                    </span>
                  </div>
                  <p className="text-body mt-4 leading-relaxed">{division.description}</p>
                  {division.status === 'core' && (
                    <Link
                      href="/sourcing"
                      className="font-body text-accent mt-5 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      See our sourcing process
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <p className="text-muted mt-10 max-w-3xl text-sm leading-relaxed italic">
          {DIVISIONS_NOTE}
        </p>
      </Section>

      {/* All nine reasons */}
      <section id="why" className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Why H &amp; A
          </p>
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Nine reasons organizations work with us
          </h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_POINTS.map((point) => (
              <div key={point.number}>
                <p
                  className="font-display text-accent/40 text-3xl leading-none"
                  aria-hidden="true"
                >
                  {String(point.number).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-lg leading-snug">{point.title}</h3>
                <p className="text-body mt-2 text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTABand />
    </main>
  )
}
```

- [ ] **Step 2: Build the Sourcing page**

Replace `src/app/sourcing/page.tsx` in full, discarding the Task 8 preview:

```tsx
import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import ProcessTimeline from '@/components/ProcessTimeline'
import WhatsAppLink from '@/components/WhatsAppLink'
import {
  SOURCING_INTRO,
  SOURCING_CHALLENGES,
  SOURCING_SERVICES,
  SOURCING_STEPS,
  SOURCING_GOAL,
} from '@/content/sourcing'

export const metadata: Metadata = {
  title: 'Sourcing & Supply',
  description:
    'H & A coordinates international sourcing for organizations in Liberia — supplier research, price negotiation, quality control, shipping and delivery, in eleven transparent steps.',
}

export default function SourcingPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Our core business"
        title="International sourcing & supply"
        intro={SOURCING_INTRO}
      />

      {/* The problem */}
      <Section
        eyebrow="The challenge"
        title="Finding the right supplier abroad is difficult"
        intro="Issues such as these can create significant difficulties for businesses and organizations sourcing internationally. H & A helps simplify the process."
      >
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SOURCING_CHALLENGES.map((challenge) => (
            <li
              key={challenge}
              className="border-line bg-surface font-body text-body rounded-lg border p-4 text-sm"
            >
              {challenge}
            </li>
          ))}
        </ul>
      </Section>

      {/* Services */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            What we coordinate
          </p>
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Thirteen parts of the sourcing job, handled
          </h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOURCING_SERVICES.map((service) => (
              <li
                key={service}
                className="border-line text-body font-body border-b pb-3 text-sm"
              >
                {service}
              </li>
            ))}
          </ul>
          <p className="text-body mt-10 max-w-3xl leading-relaxed">
            Our objective is to provide customers with a professional and reliable
            sourcing experience from initial request to final delivery.
          </p>
        </Container>
      </section>

      {/* The eleven steps */}
      <Section
        id="process"
        eyebrow="How it works"
        title="Our sourcing process, step by step"
        intro="Our sourcing process is designed to provide customers with transparency and confidence."
      >
        <ProcessTimeline steps={SOURCING_STEPS} />

        <div className="border-line mt-16 border-t pt-10">
          <p className="font-display text-ink text-2xl leading-snug sm:text-3xl">
            {SOURCING_GOAL}
          </p>
          <div className="mt-8">
            <WhatsAppLink>Tell us what you need</WhatsAppLink>
          </div>
        </div>
      </Section>

      <CTABand />
    </main>
  )
}
```

- [ ] **Step 3: Verify both pages in the browser**

Run: `npm run dev`.
- `/what-we-do`: five division rows with core/developing badges, the note in italics, all nine why-points in a three-column grid. Confirm `/what-we-do#why` from the homepage lands on the right section.
- `/sourcing`: challenges grid, thirteen services, the eleven-step timeline, closing statement and WhatsApp CTA.

- [ ] **Step 4: Check responsive and dark mode**

At 360px and in dark mode.

- [ ] **Step 5: Verify the build**

Run: `npm run build && npm run lint && npx tsc --noEmit && npm test`
Expected: all pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: build the what-we-do and sourcing pages"
```

---

## Task 12: Industries and Projects pages

**Files:**
- Modify: `src/app/industries/page.tsx`, `src/app/projects/page.tsx`

**Interfaces:**
- Consumes: `INDUSTRIES`; `PROJECTS`, `PROJECTS_INTRO`; `COMMITMENT_INTRO`, `CUSTOMER_COMMITMENTS`, `COMMITMENT_CLOSING`; `PageHero`, `Section`, `Card`, `CTABand`. The projects page additionally uses `Container`.
- Produces: the `/industries` and `/projects` routes. Each industry card carries `id={industry.slug}` so sectors can be linked directly.

- [ ] **Step 1: Build the Industries page**

Replace `src/app/industries/page.tsx` in full:

```tsx
import type { Metadata } from 'next'
import Section from '@/components/Section'
import Card from '@/components/Card'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import { INDUSTRIES } from '@/content/industries'

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'H & A serves education, agriculture, retail and wholesale, corporate and office, construction, events and hospitality, clothing and sports, and development organizations in Liberia.',
}

export default function IndustriesPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Industries"
        title="Sectors we serve"
        intro="H & A is positioned to serve a wide range of industries and organizations. The products listed below indicate the kinds of solutions we can source for each sector."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {INDUSTRIES.map((industry) => (
            <Card key={industry.slug} id={industry.slug} className="scroll-mt-28">
              <div>
                <h2 className="text-2xl leading-snug">{industry.name}</h2>
                <p className="text-body mt-3 leading-relaxed">{industry.blurb}</p>
                <p className="font-body text-muted mt-6 text-xs font-semibold tracking-[0.14em] uppercase">
                  Potential solutions
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {industry.products.map((product) => (
                    <li
                      key={product}
                      className="border-line bg-ground text-body font-body rounded-full border px-3 py-1.5 text-xs"
                    >
                      {product}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <CTABand
        heading="Sourcing something for your sector?"
        body="Tell us the product, quantity and specifications you need, and we will research suitable suppliers and come back to you with options."
      />
    </main>
  )
}
```

"Potential solutions" repeats the profile's own hedge. Do not change it to "Products we supply" — the company has one delivered project and cannot yet claim a catalogue.

- [ ] **Step 2: Build the Projects page**

Replace `src/app/projects/page.tsx` in full:

```tsx
import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import { PROJECTS, PROJECTS_INTRO } from '@/content/projects'
import {
  COMMITMENT_INTRO,
  CUSTOMER_COMMITMENTS,
  COMMITMENT_CLOSING,
} from '@/content/commitments'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'H & A Group of Companies is building a portfolio of sourcing, procurement and supply projects, including school supplies for Rivercess and Rivergee Counties in Liberia.',
}

export default function ProjectsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Project experience"
        title="Building a portfolio"
        intro={PROJECTS_INTRO}
      />

      <Section>
        <div className="space-y-12">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="border-line bg-surface rounded-lg border p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="font-body text-accent text-xs font-semibold tracking-[0.18em] uppercase">
                  Project {project.id}
                </p>
                <span className="border-accent text-accent font-body rounded-full border px-3 py-1 text-xs font-semibold">
                  {project.status}
                </span>
              </div>

              <h2 className="mt-5 text-2xl leading-snug sm:text-3xl">{project.title}</h2>
              <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />

              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="font-body text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                    Client
                  </dt>
                  <dd className="text-ink font-body mt-2">{project.client}</dd>
                </div>
                <div>
                  <dt className="font-body text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                    Location
                  </dt>
                  <dd className="text-ink font-body mt-2">{project.location}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-body text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                    Scope
                  </dt>
                  <dd className="text-body mt-2 leading-relaxed">{project.scope}</dd>
                </div>
              </dl>

              <p className="font-body text-muted mt-8 text-xs font-semibold tracking-[0.14em] uppercase">
                Materials supplied
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="border-line bg-ground text-body font-body rounded-full border px-3 py-1.5 text-xs"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="border-line mt-8 border-t pt-6">
                <p className="font-body text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                  H &amp; A&rsquo;s role
                </p>
                <p className="text-body mt-3 leading-relaxed">{project.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Commitment to customers */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Our commitment
          </p>
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Every procurement decision represents an investment
          </h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <p className="text-body mt-6 max-w-3xl text-lg leading-relaxed">
            {COMMITMENT_INTRO}
          </p>
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMER_COMMITMENTS.map((commitment) => (
              <li key={commitment} className="text-body flex gap-3 leading-relaxed">
                <span className="text-accent shrink-0" aria-hidden="true">
                  &mdash;
                </span>
                {commitment}
              </li>
            ))}
          </ul>
          <p className="font-display text-ink mt-12 max-w-3xl text-xl leading-snug sm:text-2xl">
            {COMMITMENT_CLOSING}
          </p>
        </Container>
      </section>

      <CTABand />
    </main>
  )
}
```

The page is deliberately built to read well with a single entry and to scale as more are added — `PROJECTS.map` needs no change when the second project arrives.

- [ ] **Step 3: Verify both pages in the browser**

Run: `npm run dev`.
- `/industries`: eight cards in two columns, each with product chips. `/industries#education` scrolls to the education card with clearance below the sticky header.
- `/projects`: one case-study article with a definition list, then the nine customer commitments.

- [ ] **Step 4: Check responsive and dark mode**

At 360px and in dark mode.

- [ ] **Step 5: Verify the build**

Run: `npm run build && npm run lint && npx tsc --noEmit && npm test`
Expected: all pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: build the industries and projects pages"
```

---

## Task 13: Contact page

**Files:**
- Modify: `src/app/contact/page.tsx`

**Interfaces:**
- Consumes: `CONTACT`, `SOCIALS`, `SITE_NAME` from `@/content/site`; `toWhatsAppUrl`, `toTelHref` from `@/lib/phone`; `PageHero`, `Section`, `Card`, `Container`, `WhatsAppLink`.
- Produces: the `/contact` route. No new exports.

There is deliberately **no form** here. The client chose a marketing-only site; WhatsApp is the conversion path. Do not add a form to "improve" this page.

- [ ] **Step 1: Build the contact page**

Replace `src/app/contact/page.tsx` in full:

```tsx
import type { Metadata } from 'next'
import { Mail, MapPin, MessageCircle, Phone, Globe } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Card from '@/components/Card'
import PageHero from '@/components/PageHero'
import WhatsAppLink from '@/components/WhatsAppLink'
import { CONTACT, SOCIALS, SITE_NAME } from '@/content/site'
import { toWhatsAppUrl, toTelHref } from '@/lib/phone'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact H & A Group of Companies in Central New Matadi, Sinkor, Monrovia, Liberia. Reach us on WhatsApp at +231 77 616 1950 for sourcing, procurement and partnership inquiries.',
}

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Contact"
        title="Tell us what you need. We help you source the solution."
        intro="For sourcing, procurement, supply, partnerships or other business inquiries, reach us directly. WhatsApp is the fastest way to get a response."
      />

      {/* Primary contact */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <MessageCircle className="text-accent h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl">Message us on WhatsApp</h2>
            </div>
            <p className="text-body mt-4 leading-relaxed">
              Send us the product, quantity, specifications, budget and delivery
              timeline you have in mind, and we will research suitable suppliers and
              come back to you with options.
            </p>
            <p className="font-display text-ink mt-6 text-2xl sm:text-3xl">
              {CONTACT.primaryPhone.display}
            </p>
            <div className="mt-6">
              <WhatsAppLink>Open WhatsApp chat</WhatsAppLink>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <Mail className="text-accent h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl">Email</h2>
            </div>
            <p className="text-body mt-4 text-sm leading-relaxed">
              For formal inquiries, quotations and documentation.
            </p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-body text-accent mt-6 inline-block text-sm break-all underline underline-offset-4 hover:opacity-80"
            >
              {CONTACT.email}
            </a>
          </Card>
        </div>
      </Section>

      {/* All lines, location, socials */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <Phone className="text-accent h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl">Other lines</h2>
              </div>
              <ul className="mt-6 space-y-4">
                {CONTACT.otherPhones.map((phone) => (
                  <li key={phone.display} className="flex flex-wrap items-center gap-3">
                    <a
                      href={toTelHref(phone.display)}
                      className="font-body text-ink hover:text-accent text-base transition-colors"
                    >
                      {phone.display}
                    </a>
                    {phone.whatsapp && (
                      <a
                        href={toWhatsAppUrl(phone.display, CONTACT.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-accent text-accent font-body rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors hover:opacity-80"
                      >
                        WhatsApp
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <MapPin className="text-accent h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl">Head office</h2>
              </div>
              <address className="font-body text-body mt-6 text-base leading-relaxed not-italic">
                {SITE_NAME}
                <br />
                {CONTACT.headOffice}
              </address>

              <div className="mt-8 flex items-center gap-3">
                <Globe className="text-accent h-5 w-5" aria-hidden="true" />
                <h3 className="text-lg">Sourcing operations</h3>
              </div>
              <p className="font-body text-body mt-4 text-base">
                {CONTACT.sourcingOperations}
              </p>
            </div>

            <div>
              <h2 className="text-xl">Follow H &amp; A</h2>
              <ul className="mt-6 space-y-3">
                {SOCIALS.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-ink hover:text-accent inline-flex flex-col transition-colors"
                    >
                      <span className="text-base">{social.platform}</span>
                      <span className="text-muted text-xs">{social.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
```

This page ends without a `CTABand` — the whole page is the call to action, and a band repeating "message us on WhatsApp" directly under a WhatsApp button would be noise.

- [ ] **Step 2: Verify every link**

Run: `npm run dev`, open `/contact`, and click through:
- The primary WhatsApp button and the two WhatsApp badges all open `wa.me` with a prefilled message.
- All four `tel:` links carry the `+231` prefix.
- The email link opens a mail client addressed to `horkuamuchien@gmail.com`.
- All three social links open in a new tab.

- [ ] **Step 3: Check responsive and dark mode**

At 360px: the three-column block stacks; the long email address wraps rather than overflowing.

- [ ] **Step 4: Verify the build**

Run: `npm run build && npm run lint && npx tsc --noEmit && npm test`
Expected: all pass.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: build the contact page"
```

---

## Task 14: SEO, documentation, and final verification

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`, `src/app/icon.svg`, `README.md`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `SITE_URL`, `SITE_NAME`, `SITE_DESCRIPTION`, `NAV_ITEMS`, `CONTACT`, `SOCIALS` from `@/content/site`.
- Produces: the finished, verified site. No new exports consumed by other tasks.

- [ ] **Step 1: Complete the root metadata and add JSON-LD**

Modify `src/app/layout.tsx`. Replace the `metadata` export and add a structured-data script inside `<body>`, above the skip link:

```tsx
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Sourcing & Supply in Liberia`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'sourcing agent Liberia',
    'procurement Monrovia',
    'import from China to Liberia',
    'supply company Liberia',
    'H & A Group of Companies',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Sourcing & Supply in Liberia`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Sourcing & Supply in Liberia`,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
}

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  email: CONTACT.email,
  telephone: toTelHref(CONTACT.primaryPhone.display).replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Central New Matadi, Sinkor',
    addressLocality: 'Monrovia',
    addressCountry: 'LR',
  },
  sameAs: SOCIALS.map((social) => social.href),
}
```

Add the imports (`SITE_URL`, `SITE_NAME`, `SITE_DESCRIPTION`, `CONTACT`, `SOCIALS` from `@/content/site`; `toTelHref` from `@/lib/phone`), then render inside `<body>`:

```tsx
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
```

`dangerouslySetInnerHTML` is the standard way to emit JSON-LD in Next.js. The content is a locally-constructed object with no user input, so there is no injection surface.

- [ ] **Step 2: Add sitemap and robots**

`src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from 'next'
import { NAV_ITEMS, SITE_URL } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_ITEMS.map((item) => ({
    url: item.href === '/' ? SITE_URL : `${SITE_URL}${item.href}`,
    changeFrequency: 'monthly' as const,
    priority: item.href === '/' ? 1 : 0.8,
  }))
}
```

The sitemap derives from `NAV_ITEMS`, so adding a page to the nav adds it to the sitemap automatically. `lastModified` is deliberately omitted — a build-time timestamp would claim every page changed on every deploy.

`src/app/robots.ts`:

```ts
import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
```

- [ ] **Step 3: Add the favicon and OG image**

`src/app/icon.svg` — a square mark that works at 32px, where the full wordmark would be illegible:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="12" fill="#0B1F3A"/>
  <text x="32" y="43" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-weight="600" fill="#FAF9F6">H</text>
  <circle cx="50" cy="18" r="5" fill="#C08A2E"/>
</svg>
```

`src/app/opengraph-image.tsx` — generated at build time, no photography needed:

```tsx
import { ImageResponse } from 'next/og'
import { SITE_NAME, TAGLINE, SECTORS_LINE } from '@/content/site'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = `${SITE_NAME} — ${TAGLINE}`

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0B1F3A',
          padding: '72px',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: 56, color: '#FAF9F6', fontWeight: 600 }}>H</div>
          <div style={{ fontSize: 56, color: '#C08A2E', fontStyle: 'italic' }}>&amp;</div>
          <div style={{ fontSize: 56, color: '#FAF9F6', fontWeight: 600 }}>A</div>
          <div
            style={{
              fontSize: 20,
              color: '#FAF9F6',
              letterSpacing: 3,
              marginLeft: 16,
              opacity: 0.75,
            }}
          >
            GROUP OF COMPANIES
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ width: 80, height: 3, background: '#C08A2E', marginBottom: 32 }} />
          <div style={{ fontSize: 60, color: '#FAF9F6', lineHeight: 1.15 }}>{TAGLINE}</div>
        </div>

        <div style={{ fontSize: 22, color: '#C08A2E', letterSpacing: 1 }}>
          {SECTORS_LINE}
        </div>
      </div>
    ),
    size,
  )
}
```

Every element inside `ImageResponse` needs an explicit `display: flex` — Satori, the renderer behind it, does not support the default block layout and will throw at build time otherwise.

- [ ] **Step 4: Write the README**

Create `README.md`:

````markdown
# H & A Group of Companies — Website

Static marketing site for H & A Group of Companies, a Liberian sourcing and
supply business.

**Live:** not yet deployed
**Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4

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
| `npm run lint` | ESLint |
| `npm test` | Vitest — content-layer and link-construction tests |
| `npx tsc --noEmit` | Type check |

## Editing the site content

**All copy lives in `src/content/`.** You do not need to touch a page component
to change text.

| To change | Edit |
|---|---|
| Phone numbers, email, address, social links | `src/content/site.ts` |
| The 11 sourcing steps or 13 services | `src/content/sourcing.ts` |
| Industries and their product lists | `src/content/industries.ts` |
| Business divisions | `src/content/divisions.ts` |
| Core values | `src/content/values.ts` |
| Founder bios | `src/content/leadership.ts` |
| Partners | `src/content/partnerships.ts` |
| Projects | `src/content/projects.ts` |

### Adding a project

Append an object to `PROJECTS` in `src/content/projects.ts`. The projects page
renders whatever is in the array — no layout changes needed. Update the
"exactly one project" test in `src/tests/content.test.ts` when you do.

## Dropping in the real logo

1. Replace `public/logo.svg` with the real logo. This updates the favicon source
   and OG image reference.
2. To use it in the header and footer, edit `src/components/Wordmark.tsx` and
   replace the text markup with a `next/image` pointing at the file. Both the
   header and footer read from that one component.

## Content rules

Site copy derives from `docs/source/company-profile.md`. Do not add claims that
document does not support — no invented statistics, client names, or founding
dates. The company is young and its own profile is carefully hedged
("developing", "exploring", "potential solutions"); the site preserves that
deliberately.

## Before launch

- [ ] Register a domain and update `SITE_URL` in `src/content/site.ts`
- [ ] Confirm the Facebook, Instagram and LinkedIn URLs in `src/content/site.ts`
- [ ] Replace the Gmail address with a domain email once available
- [ ] Drop in the real logo

## Deploying

Push to GitHub and import the repository at [vercel.com/new](https://vercel.com/new).
No environment variables are required.
````

- [ ] **Step 5: Run the full automated gate**

```bash
npm run build && npm run lint && npx tsc --noEmit && npm test
```

Expected: build reports seven static routes plus `sitemap.xml`, `robots.txt`, `icon.svg` and `opengraph-image`. Lint and types clean. All tests pass.

Record the actual output. Do not claim completion without it.

- [ ] **Step 6: Verify the generated SEO output**

```bash
npm run build && npm run start
```

Then check:
- `curl -s localhost:3000/sitemap.xml` — seven `<url>` entries
- `curl -s localhost:3000/robots.txt` — allows all, references the sitemap
- `curl -s localhost:3000/ | grep -o 'application/ld+json'` — the schema block is present
- Open `localhost:3000/opengraph-image` — the OG card renders

- [ ] **Step 7: Responsive and dark-mode sweep**

Load all seven routes at 360px, 768px and 1440px. Confirm no horizontal overflow at any width — the fastest check is `document.body.scrollWidth <= window.innerWidth` in the console on each page.

Then repeat all seven in dark mode. Confirm no invisible text and that the CTA band and footer stay dark.

- [ ] **Step 8: Accessibility sweep**

On each of the seven routes:
- Exactly one `<h1>`, and heading levels descend without skipping.
- Tab from the top reveals the skip link, and it moves focus to `<main>`.
- Every interactive element shows a visible focus ring.
- The mobile nav toggle reports `aria-expanded` correctly and closes on `Escape`.

- [ ] **Step 9: Content audit against the source**

Open `docs/source/company-profile.md` beside the running site and walk all
fourteen numbered sections. For each, confirm the content appears on the site and
that nothing has been invented or over-claimed:

| Profile section | Where it must appear |
|---|---|
| 1. About | `/about` story paragraphs |
| 2. Vision | `/about#vision` |
| 3. Mission + 9 commitments | `/about#mission` |
| 4. Core Values (8) | `/about#values` |
| 5. What We Do (5 divisions) | `/what-we-do`, `/` |
| 6. Sourcing + 13 services | `/sourcing` |
| 7. 11-step process | `/sourcing#process`, summarised on `/` |
| 8. Industries (8) | `/industries`, chips on `/` |
| 9. Why Choose H&A (9) | `/what-we-do#why`, four on `/` |
| 10. Management team | `/about#leadership` |
| 11. Strategic partnerships | `/about#partnerships` |
| 12. Project experience | `/projects`, card on `/` |
| 13. Commitment to customers | `/projects` |
| 14. Contact information | `/contact`, footer |

Specifically confirm: agriculture, apparel and rentals are still labelled
*developing*; the partnerships heading still reads *Current and Future
Partnerships*; and only one project is shown.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: add SEO metadata, sitemap, OG image and README"
```

- [ ] **Step 11: Report completion with evidence**

Report to the user:
- The pasted output of the build, lint, type-check and test commands
- Confirmation that the content audit table in Step 9 passed
- The four open items from the README's "Before launch" list, which remain the
  client's to resolve

---

## Open items carried from the spec

These are not implementation blockers. The site ships working without them, and
each is isolated to a single constant or file.

| Item | Where it changes | Owner |
|---|---|---|
| Real logo file | `public/logo.svg`, `src/components/Wordmark.tsx` | Client |
| Domain name | `SITE_URL` in `src/content/site.ts` | Client |
| Domain email replacing Gmail | `CONTACT.email` in `src/content/site.ts` | Client |
| Confirmed social URLs | `SOCIALS` in `src/content/site.ts` | Client |
