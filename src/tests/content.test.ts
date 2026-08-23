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
