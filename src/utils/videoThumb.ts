export function getVideoThumbnail(
  thumbnailUrl: string,
  title: string,
  category: string,
  duration: string,
): string {
  if (thumbnailUrl && thumbnailUrl.trim().length > 0) {
    return thumbnailUrl;
  }

  const safeTitle = title.replace(/[&<>'"]/g, '');
  const safeCat = category.replace(/[&<>'"]/g, '');
  const safeDur = duration.replace(/[&<>'"]/g, '');

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#05070B"/>
          <stop offset="55%" stop-color="#0B1324"/>
          <stop offset="100%" stop-color="#061A17"/>
        </linearGradient>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1E293B" stroke-width="0.8" stroke-opacity="0.45"/>
        </pattern>
      </defs>
      <rect width="800" height="450" fill="url(#bg)"/>
      <rect width="800" height="450" fill="url(#grid)"/>
      <circle cx="660" cy="100" r="180" fill="#2563EB" fill-opacity="0.16"/>
      <circle cx="140" cy="370" r="140" fill="#10B981" fill-opacity="0.12"/>
      <path d="M 40 64 L 40 40 L 64 40 M 736 40 L 760 40 L 760 64 M 40 386 L 40 410 L 64 410 M 736 410 L 760 410 L 760 386"
            fill="none" stroke="#38BDF8" stroke-width="2" stroke-opacity="0.55"/>
      <rect x="64" y="64" width="168" height="30" rx="6" fill="#0F172A" stroke="#2563EB" stroke-opacity="0.6"/>
      <text x="80" y="84" font-family="monospace" font-size="13" font-weight="bold" fill="#38BDF8">${safeCat.toUpperCase()}</text>
      <rect x="646" y="64" width="90" height="30" rx="6" fill="#052E23" stroke="#10B981" stroke-opacity="0.7"/>
      <text x="665" y="84" font-family="monospace" font-size="13" font-weight="bold" fill="#34D399">${safeDur}</text>
      <text x="64" y="346" font-family="system-ui, sans-serif" font-size="28" font-weight="700" fill="#F8FAFC">${safeTitle}</text>
      <text x="64" y="380" font-family="monospace" font-size="14" fill="#94A3B8">TIMECODE // 24FPS // 16:9</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
