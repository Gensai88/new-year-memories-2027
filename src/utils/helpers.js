export function withBaseUrl(assetPath) {
  if (!assetPath) return '';
  if (/^(https?:|data:|blob:)/i.test(assetPath)) {
    return assetPath;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (normalizedBase !== '/' && assetPath.startsWith(normalizedBase)) {
    return assetPath;
  }
  const cleanPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function formatMemoryDate(month, year = 2026) {
  return `${month} ${year}`;
}

export function getSeededNumber(seedStr) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    hash = (hash << 5) - hash + seedStr.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getPolaroidDecoration(id, monthKey) {
  const seed = getSeededNumber(`${id}-${monthKey}`);
  const rotations = [-3.6, -2.4, -1.5, 1.3, 2.3, 3.4, -2.9, 1.9];
  const tapeStyles = [
    { type: 'center', color: 'rgba(255, 224, 130, 0.58)', rotate: -2 },
    { type: 'center', color: 'rgba(189, 231, 255, 0.5)', rotate: 2.5 },
    { type: 'corners', color: 'rgba(235, 196, 140, 0.56)', rotate: 0 },
    { type: 'center', color: 'rgba(220, 95, 110, 0.45)', rotate: -1.5 },
    { type: 'center', color: 'rgba(145, 200, 165, 0.46)', rotate: 1.8 },
  ];
  const stickers = ['star', 'snowflake', 'holly', 'pine', 'sparkle', 'ribbon'];

  return {
    rotation: rotations[seed % rotations.length],
    tape: tapeStyles[seed % tapeStyles.length],
    sticker: stickers[seed % stickers.length],
    showSnowCap: seed % 3 === 0,
  };
}

export function downloadImage(src, filename = 'memory-2026.jpg') {
  const link = document.createElement('a');
  link.href = src;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
