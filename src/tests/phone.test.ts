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
