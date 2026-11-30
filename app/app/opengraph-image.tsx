import { ImageResponse } from 'next/og';

export const alt = 'CannonBench Workbench — Live HTTP Load & Stress Testing Dashboard';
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
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundColor: '#0B0F19',
          backgroundImage:
            'radial-gradient(circle at 80% 25%, rgba(234, 88, 12, 0.24) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(79, 70, 229, 0.22) 0%, transparent 45%)',
          padding: '60px 80px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              backgroundColor: '#EA580C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 900,
              color: '#FFFFFF',
            }}
          >
            CB
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '28px', fontWeight: 800, color: '#FFFFFF' }}>
              CannonBench Workbench
            </span>
            <span
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#FB923C',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Interactive Load Testing Console
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '980px' }}>
          <h1
            style={{
              fontSize: '58px',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              margin: 0,
              color: '#FFFFFF',
            }}
          >
            Live SSE Socket Telemetry &amp; SLO Quality Gates.
          </h1>
          <p
            style={{
              fontSize: '24px',
              color: '#94A3B8',
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Paste a URL or cURL command, run Autocannon or Browser Edge load tests, and export PDF/HTML reports.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {['Raw TCP Sockets', 'p50 / p90 / p99 Histograms', 'cURL Auto-Import', 'Zero-DB Local History'].map(
            (badge) => (
              <div
                key={badge}
                style={{
                  display: 'flex',
                  padding: '10px 18px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(30, 41, 59, 0.75)',
                  border: '1px solid rgba(51, 65, 85, 0.85)',
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#E2E8F0',
                }}
              >
                {badge}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
