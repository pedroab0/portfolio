import { ImageResponse } from 'next/og';
import { BREU_SWATCHES } from '@/data/breu';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const PALETTE = Object.fromEntries(BREU_SWATCHES.map((s) => [s.token, s.hex]));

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
          backgroundColor: PALETTE['*BG'],
          color: PALETTE['*FG'],
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: 22, color: PALETTE['*CYAN'] }}>
          <span>pedroab0 / portfolio.breu</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: '-0.03em' }}>
            Pedro de Almeida Barbosa
          </div>
          <div style={{ fontSize: 30, opacity: 0.78 }}>
            Front-End Engineer | React, Next.js, TypeScript
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', fontSize: 22 }}>
          <span style={{ color: PALETTE['*PURPLE'] }}>Breu Theme</span>
          <span style={{ color: PALETTE['*GREEN'] }}>swr-catalyst</span>
          <span style={{ color: PALETTE['*PINK'] }}>@pedroab0/skills</span>
          <span style={{ color: PALETTE['*ORANGE'] }}>cnpj-vo</span>
        </div>
      </div>
    ),
    size
  );
}
