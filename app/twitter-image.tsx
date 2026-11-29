import { ImageResponse } from 'next/og';

export const alt = 'TechieGuys — Digital Technology Studio | We Build. You Grow. Beyond.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #050505 0%, #111111 60%, #172600 100%)',
          color: '#f5f5f5',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '9999px',
              background: '#b6ff00',
            }}
          />
          <span
            style={{
              fontSize: '26px',
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: '#f5f5f5',
              display: 'flex',
            }}
          >
            <span>TECHIE</span>
            <span style={{ color: '#b6ff00' }}>GUYS</span>
          </span>
          <span
            style={{
              fontSize: '14px',
              letterSpacing: '0.25em',
              color: '#929292',
              marginLeft: '8px',
            }}
          >
            STUDIO
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '980px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              fontSize: '68px',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#f5f5f5',
            }}
          >
            <span>WE BUILD. YOU GROW.&nbsp;</span>
            <span style={{ color: '#b6ff00' }}>BEYOND.</span>
          </div>
          <div
            style={{
              fontSize: '24px',
              lineHeight: 1.4,
              color: '#929292',
              display: 'flex',
            }}
          >
            <span>Exceptional websites. Intelligent applications. AI-powered experiences. Built for ambitious businesses.</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #242424',
            paddingTop: '28px',
            fontSize: '18px',
            color: '#929292',
            fontWeight: 600,
          }}
        >
          <span>DESIGN / DEVELOPMENT / INTELLIGENCE</span>
          <span style={{ color: '#b6ff00' }}>www.techieguys.in</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
