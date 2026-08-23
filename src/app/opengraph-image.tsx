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
          background: '#DCE3E8',
          padding: '72px',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', fontSize: 56, color: '#0F1417', fontWeight: 600 }}>H</div>
          <div style={{ display: 'flex', fontSize: 56, color: '#A8231B' }}>&amp;</div>
          <div style={{ display: 'flex', fontSize: 56, color: '#0F1417', fontWeight: 600 }}>A</div>
          <div
            style={{
              display: 'flex',
              fontSize: 20,
              color: '#5C6670',
              letterSpacing: 3,
              marginLeft: 16,
              opacity: 0.75,
            }}
          >
            GROUP OF COMPANIES
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', width: 80, height: 3, background: '#A8231B', marginBottom: 32 }} />
          <div style={{ display: 'flex', fontSize: 62, color: '#0F1417', lineHeight: 1.08, fontWeight: 700, letterSpacing: '-0.03em' }}>
            {TAGLINE}
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 20, color: '#A8231B', letterSpacing: 2 }}>
          {SECTORS_LINE}
        </div>
      </div>
    ),
    size,
  )
}
