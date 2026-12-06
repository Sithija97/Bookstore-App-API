import { ImageResponse } from 'next/og';

export const alt = 'AuraLab: every A/L paper, one calm app';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#1d4ed8', color: 'white' }}>
        <div style={{ fontSize: 34, fontWeight: 700, opacity: 0.85 }}>AuraLab</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 88, fontWeight: 700, lineHeight: 1.05, marginTop: 24 }}>
          <div>Every A/L paper.</div>
          <div>One calm app.</div>
        </div>
        <div style={{ fontSize: 32, marginTop: 32, opacity: 0.9 }}>Past papers, model papers and notes from your tutors. Works offline.</div>
      </div>
    ),
    size,
  );
}
