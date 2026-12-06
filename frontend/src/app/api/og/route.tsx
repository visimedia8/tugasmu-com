import { NextRequest } from 'next/server';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text: string, maxChars = 32, maxLines = 3): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, maxChars - 3) + '...';
  }
  return lines;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawTitle = (searchParams.get('title') || 'Teman Pintar Belajarmu').slice(0, 100);
  const rawCat = searchParams.get('category');
  const category =
    rawCat && rawCat !== 'undefined'
      ? rawCat
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : 'TUGASMU EDUKASI';

  const lines = wrapLines(rawTitle, 30, 3);
  const startY = lines.length === 1 ? 330 : lines.length === 2 ? 295 : 265;

  const tspans = lines
    .map(
      (line, idx) =>
        `<tspan x="88" y="${startY + idx * 72}">${escapeXml(line)}</tspan>`
    )
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f1f3d"/>
      <stop offset="100%" stop-color="#172c54"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.85" cy="0.15" r="0.45">
      <stop offset="0%" stop-color="#b8ff57" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#b8ff57" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.15" cy="0.9" r="0.5">
      <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>
  <rect x="88" y="96" width="280" height="44" rx="22" fill="#0ea5e9" fill-opacity="0.18" stroke="#38bdf8" stroke-opacity="0.4"/>
  <text x="228" y="124" text-anchor="middle" fill="#bae6fd" font-family="system-ui,-apple-system,sans-serif" font-size="20" font-weight="700" letter-spacing="1.5">${escapeXml(category.toUpperCase().slice(0, 24))}</text>
  <text fill="#f7f3ec" font-family="Georgia,serif" font-size="56" font-weight="700">${tspans}</text>
  <line x1="88" y1="510" x2="1112" y2="510" stroke="#ffffff" stroke-opacity="0.14"/>
  <text x="88" y="558" fill="#b8ff57" font-family="system-ui,-apple-system,sans-serif" font-size="28" font-weight="800">TugasMu.com</text>
  <text x="1112" y="558" text-anchor="end" fill="#cbd5e1" font-family="system-ui,-apple-system,sans-serif" font-size="22" font-weight="500">AI Edukasi &amp; Glosarium Kurikulum Merdeka</text>
</svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
