import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { SITE_NAME, TAGLINE, SECTORS_LINE } from '@/content/site'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = `${SITE_NAME} — ${TAGLINE}`

/**
 * Colours match the site theme.
 * Satori has no filesystem access at render time, so the mark is read at build
 * time and embedded as a data URI. Every element needs an explicit display:flex
 * — Satori does not implement block layout and throws without it.
 */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'src/app/og-logo.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0D1317',
          padding: '72px',
          fontFamily: 'Helvetica, Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <img src={logoSrc} width={300} alt="" style={{ objectFit: 'contain' }} />
          <div
            style={{
              display: 'flex',
              fontSize: 20,
              color: '#7C8A94',
              letterSpacing: 3,
            }}
          >
            GROUP OF COMPANIES
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', width: 80, height: 4, background: '#FB2D2B', marginBottom: 32 }} />
          <div
            style={{
              display: 'flex',
              fontSize: 62,
              color: '#E4EAEE',
              lineHeight: 1.08,
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            {TAGLINE}
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 20, color: '#FB2D2B', letterSpacing: 2 }}>
          {SECTORS_LINE}
        </div>
      </div>
    ),
    size,
  )
}

// Built once at build time (required for the Cloudflare static export).
export const dynamic = 'force-static'
