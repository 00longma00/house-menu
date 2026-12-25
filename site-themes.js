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
    palette: [
      { body: '#f6cf7f', core: '#fffbeb', halo: '#f59e0b', stroke: '#b45309' }, // warm champagne
      { body: '#fbbf24', core: '#fefce8', halo: '#d97706', stroke: '#92400e' }, // edison gold
      { body: '#fed7aa', core: '#fff7ed', halo: '#ea580c', stroke: '#9a3412' }, // soft candle ivory
      { body: '#f59e0b', core: '#fef3c7', halo: '#d97706', stroke: '#b45309' }, // honey amber
      { body: '#fde68a', core: '#ffffff', halo: '#eab308', stroke: '#a16207' }  // pale glow
    ]
  },
  // Optional multicolor festive lights preset (swap activeAccent to 'holiday_lights')
  holiday_lights: {
    id: 'holiday_lights',
    type: 'string_lights',
    spacingPx: 50,
    wireColor: 'rgba(34, 84, 61, 0.65)',
    palette: [
      { body: '#ef4444', core: '#fee2e2', halo: '#ef4444', stroke: '#b91c1c' },
      { body: '#facc15', core: '#fefce8', halo: '#f59e0b', stroke: '#ca8a04' },
      { body: '#22c55e', core: '#dcfce7', halo: '#16a34a', stroke: '#15803d' },
      { body: '#38bdf8', core: '#e0f2fe', halo: '#0284c7', stroke: '#0369a1' },
      { body: '#fb923c', core: '#ffedd5', halo: '#f97316', stroke: '#c2410c' }
    ]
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
  const margin = 12;
  const usable = Math.max(160, safeW - margin * 2);
  const count = Math.max(6, Math.round(usable / (cfg.spacingPx || 54)));
  const step = usable / count;

  const yWire = 5;
  const ySag = 17;
  const ySocket = 15;
  const yBulb = 20;

  let wirePath = `M ${margin} ${yWire}`;
  const groups = ['', '', ''];
  let sockets = '';

  for (let i = 0; i < count; i++) {
    const x1 = margin + i * step;
    const x2 = margin + (i + 1) * step;
    const xm = (x1 + x2) / 2;
    const xStr = xm.toFixed(1);

    wirePath += ` Q ${xStr} ${ySag} ${x2.toFixed(1)} ${yWire}`;

    // Tiny brass socket cap
    sockets += `<rect x="${(xm - 2.2).toFixed(1)}" y="${(ySocket - 2).toFixed(1)}" width="4.4" height="4.2" rx="1" fill="#6b563a"/>`;

    const c = cfg.palette[i % cfg.palette.length];
    const gIdx = i % 3;
    groups[gIdx] +=
      `<circle cx="${xStr}" cy="${yBulb}" r="13.5" fill="${c.halo}" fill-opacity="0.18"/>` +
      `<circle cx="${xStr}" cy="${yBulb}" r="6.8" fill="${c.body}" fill-opacity="0.34"/>` +
      `<circle cx="${xStr}" cy="${yBulb}" r="3.6" fill="${c.body}" stroke="${c.stroke}" stroke-width="0.6"/>` +
      `<circle cx="${(xm - 0.9).toFixed(1)}" cy="${(yBulb - 1).toFixed(1)}" r="1.35" fill="${c.core}" fill-opacity="0.95"/>`;
  }

  const wireSvg =
    `<svg viewBox="0 0 ${safeW} 38" width="${safeW}" height="38" class="ambient-strand-svg" aria-hidden="true">` +
      `<path d="${wirePath}" fill="none" stroke="${cfg.wireColor}" stroke-width="1.35"/>` +
      sockets +
    `</svg>`;

  const bulbLayers = groups
    .map((markup, idx) =>
      markup
        ? `<svg viewBox="0 0 ${safeW} 38" width="${safeW}" height="38" class="ambient-strand-svg ambient-strand-layer ambient-twinkle-${idx}" aria-hidden="true">${markup}</svg>`
        : ''
    )
    .join('');

  return `<div class="ambient-string-lights">${wireSvg}${bulbLayers}</div>`;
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

export function applySiteTheme({ themeId = 'speakeasy', accentId = 'string_lights' } = {}) {
  const theme = SITE_THEMES[themeId] || SITE_THEMES.speakeasy;
  const accent = AMBIENT_ACCENTS[accentId] || AMBIENT_ACCENTS.none;

  document.documentElement.setAttribute('data-theme', theme.id);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme && theme.metaThemeColor) {
    metaTheme.setAttribute('content', theme.metaThemeColor);
  }

  const host = document.getElementById('ambient-layer');
  if (!host) return;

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

  // Keep string-light bulbs perfectly circular on viewport resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (accent.type !== 'string_lights') return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderAccent, 140);
  });
}
