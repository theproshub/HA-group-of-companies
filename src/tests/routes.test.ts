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
