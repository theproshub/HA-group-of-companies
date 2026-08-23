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

import { DIVISION_ART, INDUSTRY_ART } from '@/content/pictograms'

describe('pictogram coverage', () => {
  it('gives every division an illustration', () => {
    for (const division of DIVISIONS) {
      expect(DIVISION_ART[division.slug]).toBeTruthy()
    }
  })

  it('gives every industry an illustration', () => {
    for (const industry of INDUSTRIES) {
      expect(INDUSTRY_ART[industry.slug]).toBeTruthy()
    }
  })

  it('does not map slugs that no longer exist', () => {
    const divisionSlugs = new Set(DIVISIONS.map((d) => d.slug))
    const industrySlugs = new Set(INDUSTRIES.map((i) => i.slug))
    for (const slug of Object.keys(DIVISION_ART)) expect(divisionSlugs.has(slug)).toBe(true)
    for (const slug of Object.keys(INDUSTRY_ART)) expect(industrySlugs.has(slug)).toBe(true)
  })
})
