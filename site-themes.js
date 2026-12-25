// ============================================================================
// EXTENSIBLE THEME & AMBIENT ACCENT ENGINE
// ----------------------------------------------------------------------------
// Inspired by champion-archery-league/site-themes.js.
// Switch activeTheme or activeAccent in menu-data.js to restyle the entire
// site without touching HTML or layout logic.
// ============================================================================

export const SITE_THEMES = {
  speakeasy: {
    id: 'speakeasy',
    label: 'Midnight Speakeasy',
    metaThemeColor: '#120f0d'
  },
  christmas: {
    id: 'christmas',
    label: 'Christmas Holiday Lounge',
    metaThemeColor: '#0c1b14'
  },
  aperitivo: {
    id: 'aperitivo',
    label: 'Sunlit Aperitivo',
    metaThemeColor: '#faf4ea'
  },
  izakaya: {
    id: 'izakaya',
    label: 'Modern Izakaya',
    metaThemeColor: '#f4efe6'
  },
  bistro: {
    id: 'bistro',
    label: 'Bright Modern Bistro',
    metaThemeColor: '#f6f8f7'
  }
};

const CORNER_DECORATIONS = {
  pine_holly: (transform = 'none') => `
    <svg viewBox="0 0 64 64" class="ambient-holly-svg" style="transform:${transform};" aria-hidden="true">
      <path d="M4 8 Q24 14 48 8" stroke="#166534" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M8 4 Q14 24 8 48" stroke="#15803d" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M8 8 Q22 22 34 29" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M18 9 L23 3 M28 10 L34 4 M9 18 L3 23 M10 28 L4 34" stroke="#22c55e" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="15" cy="15" r="4.8" fill="#dc2626"/>
      <circle cx="22" cy="13" r="3.9" fill="#ef4444"/>
      <circle cx="13" cy="22" r="3.9" fill="#b91c1c"/>
      <circle cx="14" cy="14" r="1.25" fill="#fecaca"/>
      <circle cx="21" cy="12" r="1.05" fill="#fecaca"/>
      <circle cx="30" cy="25" r="3.1" fill="#facc15" stroke="#b45309" stroke-width="0.7"/>
    </svg>`
};

export const AMBIENT_ACCENTS = {
  none: {
    id: 'none',
    type: 'none'
  },
  // Warm Edison-bulb bistro string lights tailored for Midnight Speakeasy
  string_lights: {
    id: 'string_lights',
    type: 'string_lights',
    spacingPx: 54,
    wireColor: 'rgba(180, 146, 94, 0.45)',
    socketColor: '#6b563a',
    palette: [
      { body: '#f6cf7f', core: '#fffbeb', halo: '#f59e0b', stroke: '#b45309' },
      { body: '#fbbf24', core: '#fefce8', halo: '#d97706', stroke: '#92400e' },
      { body: '#fed7aa', core: '#fff7ed', halo: '#ea580c', stroke: '#9a3412' },
      { body: '#f59e0b', core: '#fef3c7', halo: '#d97706', stroke: '#b45309' },
      { body: '#fde68a', core: '#ffffff', halo: '#eab308', stroke: '#a16207' }
    ]
  },
  // Colorful Christmas string lights + pine/holly garlands + gentle falling snow
  christmas_lights: {
    id: 'christmas_lights',
    type: 'string_lights',
    spacingPx: 46,
    wireColor: 'rgba(34, 197, 94, 0.65)',
    socketColor: '#14532d',
    corners: 'pine_holly',
    palette: [
      { body: '#ef4444', core: '#fee2e2', halo: '#ef4444', stroke: '#b91c1c' }, // ruby red
      { body: '#facc15', core: '#fefce8', halo: '#f59e0b', stroke: '#ca8a04' }, // warm gold
      { body: '#22c55e', core: '#dcfce7', halo: '#16a34a', stroke: '#15803d' }, // emerald green
      { body: '#38bdf8', core: '#e0f2fe', halo: '#0284c7', stroke: '#0369a1' }, // winter blue
      { body: '#fb923c', core: '#ffedd5', halo: '#f97316', stroke: '#c2410c' }  // warm amber
    ],
    particles: {
      chars: ['❄', '❅', '✦'],
      colors: ['#e0f2fe', '#fef08a', '#bbf7d0'],
      count: 18
    }
  },
  evening_glow: {
    id: 'evening_glow',
    type: 'glow'
  },
  botanical: {
    id: 'botanical',
    type: 'botanical'
  }
};

function buildStringLightStrand(width, cfg) {
  const safeW = Math.max(320, Math.round(width));
  const margin = 14;
  const usable = Math.max(160, safeW - margin * 2);
  const count = Math.max(7, Math.round(usable / (cfg.spacingPx || 50)));
  const step = usable / count;

  const yWire = 6;
  const ySag = 18;
  const ySocket = 16;
  const yBulb = 21;

  let wirePath = `M ${margin} ${yWire}`;
  const groups = ['', '', ''];
  let sockets = '';

  for (let i = 0; i < count; i++) {
    const x1 = margin + i * step;
    const x2 = margin + (i + 1) * step;
    const xm = (x1 + x2) / 2;
    const xStr = xm.toFixed(1);

    wirePath += ` Q ${xStr} ${ySag} ${x2.toFixed(1)} ${yWire}`;
    sockets += `<rect x="${(xm - 2.3).toFixed(1)}" y="${(ySocket - 2).toFixed(1)}" width="4.6" height="4.4" rx="1" fill="${cfg.socketColor || '#6b563a'}"/>`;

    const c = cfg.palette[i % cfg.palette.length];
    const gIdx = i % 3;
    groups[gIdx] +=
      `<circle cx="${xStr}" cy="${yBulb}" r="14.5" fill="${c.halo}" fill-opacity="0.24"/>` +
      `<circle cx="${xStr}" cy="${yBulb}" r="7.4" fill="${c.body}" fill-opacity="0.42"/>` +
      `<circle cx="${xStr}" cy="${yBulb}" r="4.0" fill="${c.body}" stroke="${c.stroke}" stroke-width="0.65"/>` +
      `<circle cx="${(xm - 1.0).toFixed(1)}" cy="${(yBulb - 1.1).toFixed(1)}" r="1.45" fill="${c.core}" fill-opacity="0.95"/>`;
  }

  const wireSvg =
    `<svg viewBox="0 0 ${safeW} 40" width="${safeW}" height="40" class="ambient-strand-svg" aria-hidden="true">` +
      `<path d="${wirePath}" fill="none" stroke="${cfg.wireColor}" stroke-width="1.6"/>` +
      sockets +
    `</svg>`;

  const bulbLayers = groups
    .map((markup, idx) =>
      markup
        ? `<svg viewBox="0 0 ${safeW} 40" width="${safeW}" height="40" class="ambient-strand-svg ambient-strand-layer ambient-twinkle-${idx}" aria-hidden="true">${markup}</svg>`
        : ''
    )
    .join('');

  const cornerFn = cfg.corners ? CORNER_DECORATIONS[cfg.corners] : null;
  const cornersMarkup = cornerFn
    ? `<div class="ambient-corner ambient-corner-tl">${cornerFn('none')}</div>` +
      `<div class="ambient-corner ambient-corner-tr">${cornerFn('scaleX(-1)')}</div>`
    : '';

  return `<div class="ambient-string-lights">${wireSvg}${bulbLayers}</div>${cornersMarkup}`;
}

function buildParticlesMarkup(particlesCfg) {
  if (!particlesCfg) return '';
  const { chars, colors, count } = particlesCfg;
  const spans = Array.from({ length: count }, (_, i) => {
    const left = ((i * 5.7 + 4) % 92).toFixed(1);
    const delay = ((i * 0.9) % 9).toFixed(1);
    const dur = (9.5 + (i % 5) * 1.9).toFixed(1);
    const size = 10 + (i % 3) * 3;
    const ch = chars[i % chars.length];
    const color = colors[i % colors.length];
    return `<span class="ambient-snow-particle" style="left:${left}%;font-size:${size}px;color:${color};animation-delay:-${delay}s;animation-duration:${dur}s;">${ch}</span>`;
  }).join('');
  return `<div id="ambient-snow-layer" class="ambient-snow-layer" aria-hidden="true">${spans}</div>`;
}

function buildBotanicalCorners() {
  const sprig = (transform) => `
    <svg viewBox="0 0 88 88" class="ambient-botanical-svg" style="transform:${transform};" aria-hidden="true">
      <path d="M8 14 Q32 22 60 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M14 8 Q22 32 10 60" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="30" cy="17" rx="8" ry="3.4" transform="rotate(-14 30 17)" fill="currentColor" fill-opacity="0.22"/>
      <ellipse cx="17" cy="31" rx="3.4" ry="8" transform="rotate(-12 17 31)" fill="currentColor" fill-opacity="0.22"/>
      <circle cx="20" cy="20" r="5" fill="var(--accent)" fill-opacity="0.7"/>
    </svg>`;
  return (
    `<div class="ambient-corner ambient-corner-tl">${sprig('none')}</div>` +
    `<div class="ambient-corner ambient-corner-tr">${sprig('scaleX(-1)')}</div>`
  );
}

export function applySiteTheme({ themeId = 'christmas', accentId = 'christmas_lights' } = {}) {
  const theme = SITE_THEMES[themeId] || SITE_THEMES.speakeasy;
  const accent = AMBIENT_ACCENTS[accentId] || AMBIENT_ACCENTS.none;

  document.documentElement.setAttribute('data-theme', theme.id);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme && theme.metaThemeColor) {
    metaTheme.setAttribute('content', theme.metaThemeColor);
  }

  const host = document.getElementById('ambient-layer');
  if (!host) return;

  // Manage background snowfall layer cleanly
  const existingSnow = document.getElementById('ambient-snow-layer');
  if (existingSnow) existingSnow.remove();
  if (accent.particles) {
    document.body.insertAdjacentHTML('afterbegin', buildParticlesMarkup(accent.particles));
  }

  const renderAccent = () => {
    if (accent.type === 'none') {
      host.innerHTML = '';
      return;
    }
    if (accent.type === 'string_lights') {
      host.innerHTML = buildStringLightStrand(window.innerWidth || 1024, accent);
      return;
    }
    if (accent.type === 'glow') {
      host.innerHTML = '<div class="ambient-glow-backdrop" aria-hidden="true"></div>';
      return;
    }
    if (accent.type === 'botanical') {
      host.innerHTML = buildBotanicalCorners();
    }
  };

  renderAccent();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (accent.type !== 'string_lights') return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderAccent, 140);
  });
}
