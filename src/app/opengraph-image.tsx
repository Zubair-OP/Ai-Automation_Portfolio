import { ImageResponse } from 'next/og'

export const alt = 'Muhammad Zubair, full-stack web developer for startups and small businesses'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#f7f6f2',
          color: '#141414',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: '#141414',
              color: '#f7f6f2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            MZ
          </div>
          <div style={{ fontSize: 28, fontWeight: 600 }}>Muhammad Zubair</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 960 }}>
            Full-stack web developer for startups and small businesses
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: '#5c5b57' }}>
            Websites · Web apps · SaaS MVPs · AI features
          </div>
        </div>
        <div style={{ display: 'flex', height: 8, width: 120, background: '#e5531a', borderRadius: 8 }} />
      </div>
    ),
    size,
  )
}
