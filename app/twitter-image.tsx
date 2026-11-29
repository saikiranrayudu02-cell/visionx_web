import { ImageResponse } from 'next/og';

export const alt = 'Techie Guys Technologies — Custom Websites, Web Applications & AI Voice Agents';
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
          background: 'linear-gradient(135deg, #050505 0%, #0b1120 60%, #111827 100%)',
          color: '#ffffff',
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
              background: '#3b82f6',
            }}
          />
          <span
            style={{
              fontSize: '26px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#f8fafc',
            }}
          >
            TECHIE <span style={{ color: '#3b82f6' }}>GUYS</span> TECHNOLOGIES
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '950px' }}>
          <div
            style={{
              fontSize: '60px',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#ffffff',
            }}
          >
            We Build Digital Experiences That Grow Businesses.
          </div>
          <div
            style={{
              fontSize: '26px',
              lineHeight: 1.4,
              color: '#94a3b8',
            }}
          >
            Custom Business Websites • E-Commerce Stores • Web Applications • Multilingual AI Voice Solutions
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #1e293b',
            paddingTop: '28px',
            fontSize: '20px',
            color: '#60a5fa',
            fontWeight: 600,
          }}
        >
          <span>Next.js • TypeScript • Tailwind CSS • AI Automation</span>
          <span>www.techieguys.in</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

