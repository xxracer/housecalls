import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FAF7F2',
          color: '#26201C',
          padding: '72px',
        }}
      >
        <div style={{ fontSize: 36, color: '#B5532F', fontWeight: 700 }}>
          NOBLE HEALTH HOUSE CALLS
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 72,
            lineHeight: 1.1,
            fontWeight: 700,
          }}
        >
          <span>House calls, telehealth,</span>
          <span>and a clinic in Katy.</span>
        </div>
        <div style={{ fontSize: 30, color: '#7A6D63' }}>
          Greater Houston &middot; Most insurance accepted &middot; (832) 263-1582
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
