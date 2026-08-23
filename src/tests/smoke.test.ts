import { describe, it, expect } from 'vitest'
import { SITE_NAME } from '@/content/site'

describe('toolchain', () => {
  it('resolves the @ alias into src/', () => {
    expect(SITE_NAME).toBe('H & A Group of Companies')
  })
})
