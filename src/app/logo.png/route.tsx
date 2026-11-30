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
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#B5532F',
          color: '#FAF7F2',
          fontSize: 220,
          fontWeight: 700,
          letterSpacing: '-8px',
        }}
      >
        NH
      </div>
    ),
    { width: 512, height: 512 },
  );
}
