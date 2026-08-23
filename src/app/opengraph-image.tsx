import { ImageResponse } from 'next/og'
import { SITE_NAME, TAGLINE, SECTORS_LINE } from '@/content/site'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = `${SITE_NAME} — ${TAGLINE}`

/**
 * Every element needs an explicit display:flex — Satori, the renderer behind
 * ImageResponse, does not support the default block layout and throws at build.
 */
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
          <div style={{ display: 'flex', fontSize: 56, color: '#FAF9F6', fontWeight: 600 }}>H</div>
          <div style={{ display: 'flex', fontSize: 56, color: '#C08A2E', fontStyle: 'italic' }}>&amp;</div>
          <div style={{ display: 'flex', fontSize: 56, color: '#FAF9F6', fontWeight: 600 }}>A</div>
          <div
            style={{
              display: 'flex',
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
          <div style={{ display: 'flex', width: 80, height: 3, background: '#C08A2E', marginBottom: 32 }} />
          <div style={{ display: 'flex', fontSize: 60, color: '#FAF9F6', lineHeight: 1.15 }}>
            {TAGLINE}
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 22, color: '#C08A2E', letterSpacing: 1 }}>
          {SECTORS_LINE}
        </div>
      </div>
    ),
    size,
  )
}
