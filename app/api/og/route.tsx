import { ImageResponse } from 'next/og';

export const runtime = 'edge';

// Advient 2026 palette (tokens/colors.css)
const GROUND = '#E9EDF0';
const INK = '#16181B';
const SLATE = '#3D4A56';
const MUTE = '#6B7883';
const OXBLOOD = '#8C1D18'; // large type only

export async function GET() {
  try {
    const [bitter, publicSans] = await Promise.all([
      fetch(new URL('./fonts/bitter-latin-600-normal.woff', import.meta.url)).then((r) =>
        r.arrayBuffer()
      ),
      fetch(new URL('./fonts/public-sans-latin-400-normal.woff', import.meta.url)).then((r) =>
        r.arrayBuffer()
      ),
    ]);

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '60px 76px 56px',
            backgroundColor: GROUND,
            fontFamily: 'Public Sans',
            color: INK,
          }}
        >
          {/* Wordmark over a 2px ledger rule */}
          <div
            style={{
              display: 'flex',
              paddingBottom: 18,
              borderBottom: `2px solid ${INK}`,
              fontFamily: 'Bitter',
              fontWeight: 600,
              fontSize: 34,
              letterSpacing: '-0.02em',
            }}
          >
            Advient Advisors
          </div>

          {/* Headline */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontFamily: 'Bitter',
              fontWeight: 600,
              fontSize: 70,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
            }}
          >
            <div style={{ display: 'flex' }}>
              <span style={{ marginRight: '0.16em' }}>The</span>
              <span style={{ color: OXBLOOD }}>human side of AI,</span>
            </div>
            <div style={{ display: 'flex' }}>from strategy to everyday use</div>
          </div>

          {/* Credential stamp: signer and role left, site right */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              paddingTop: 16,
              borderTop: `3px solid ${INK}`,
              fontSize: 26,
            }}
          >
            <div style={{ display: 'flex' }}>
              <span>Cory Kidd, Ph.D.</span>
              <span style={{ color: MUTE, marginLeft: 10 }}>· Principal, Advient Advisors</span>
            </div>
            <div style={{ display: 'flex', color: SLATE }}>advientadvisors.com</div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts: [
          { name: 'Bitter', data: bitter, weight: 600, style: 'normal' },
          { name: 'Public Sans', data: publicSans, weight: 400, style: 'normal' },
        ],
      }
    );
  } catch (e: any) {
    console.log(`${e.message}`);
    return new Response(`Could not generate the image`, { status: 500 });
  }
}
