import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Aditya Moitra — Digital Creator, Developer & Technology Enthusiast';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#080809',
          color: '#ECE8E1',
          padding: '56px 64px',
          border: '2px solid rgba(236,232,225,0.12)',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(236,232,225,0.12)',
            paddingBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                backgroundColor: '#C81E2B',
                color: '#ECE8E1',
                padding: '8px 16px',
                fontSize: '20px',
                fontWeight: 900,
                letterSpacing: '0.15em',
              }}
            >
              AM
            </div>
            <div style={{ fontSize: '20px', letterSpacing: '0.2em', color: '#8E8A84' }}>
              PORTFOLIO / 2026
            </div>
          </div>
          <div style={{ fontSize: '18px', letterSpacing: '0.18em', color: '#E6C79C', fontWeight: 700 }}>
            WEST BENGAL, INDIA
          </div>
        </div>

        {/* Main Center Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ fontSize: '22px', letterSpacing: '0.22em', color: '#C81E2B', fontWeight: 700 }}>
            DIGITAL CREATOR. DEVELOPER. TECHNOLOGY ENTHUSIAST.
          </div>
          <div
            style={{
              fontSize: '96px',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              lineHeight: 0.95,
              color: '#ECE8E1',
            }}
          >
            ADITYA MOITRA
          </div>
          <div style={{ fontSize: '24px', color: '#8E8A84', maxWidth: '880px', marginTop: '8px' }}>
            Full-Stack Web Development &bull; Technical Operations &bull; Digital Marketing
          </div>
        </div>

        {/* Bottom Stats Strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(236,232,225,0.12)',
            paddingTop: '24px',
            fontSize: '18px',
            letterSpacing: '0.14em',
          }}
        >
          <div style={{ display: 'flex', gap: '36px', color: '#ECE8E1' }}>
            <span>08 PROJECTS</span>
            <span style={{ color: '#C81E2B' }}>&bull;</span>
            <span>06 LIVE DEPLOYMENTS</span>
            <span style={{ color: '#C81E2B' }}>&bull;</span>
            <span>NEXT.JS / REACT / NODE</span>
          </div>
          <div style={{ color: '#8E8A84' }}>aditya-moitra-portfolio.vercel.app</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
