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
