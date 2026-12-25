import { SITE_CONFIG, COCKTAILS, CLASSICS_AND_WINE, FOOD_ITEMS } from './menu-data.js';
import { applySiteTheme } from './site-themes.js';

const ALL_ITEMS_BY_ID = new Map(
  [...COCKTAILS, ...CLASSICS_AND_WINE, ...FOOD_ITEMS].map((item) => [item.id, item])
);

let activeView = 'all'; // 'all' | 'cocktails' | 'cellar' | 'food'
let qrRendered = false;

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function renderHero() {
  document.title = SITE_CONFIG.title;
  document.getElementById('hero-eyebrow').textContent = SITE_CONFIG.eyebrow;
  document.getElementById('hero-title').textContent = SITE_CONFIG.title;
  document.getElementById('hero-subtitle').textContent = SITE_CONFIG.subtitle;
  document.getElementById('hero-note').textContent = SITE_CONFIG.welcomeNote;
}

function renderNav() {
  const nav = document.getElementById('menu-nav');
  const buttons = [];

  buttons.push(`
    <button type="button" id="tab-all" class="nav-btn is-active" data-view="all">
      <span class="nav-label-full">Full Menu</span><span class="nav-label-short">All</span>
    </button>
    <button type="button" id="tab-cocktails" class="nav-btn" data-view="cocktails">
      Cocktails <span class="nav-count">${COCKTAILS.length}</span>
    </button>
  `);

  if (CLASSICS_AND_WINE.length) {
    buttons.push(`
      <button type="button" id="tab-cellar" class="nav-btn" data-view="cellar">
        <span class="nav-label-full">Wine &amp; Spirits</span><span class="nav-label-short">Wine &amp; Spirits</span> <span class="nav-count">${CLASSICS_AND_WINE.length}</span>
      </button>
    `);
  }

  if (SITE_CONFIG.features.foodSection) {
    buttons.push(`
      <button type="button" id="tab-food" class="nav-btn" data-view="food">
        <span class="nav-label-full">Food &amp; Bites</span><span class="nav-label-short">Food</span> <span class="nav-count">${FOOD_ITEMS.length}</span>
      </button>
    `);
  }

  if (SITE_CONFIG.features.qrCode) {
    buttons.push(`
      <span class="nav-divider" aria-hidden="true"></span>
      <button type="button" id="open-qr-nav-btn" class="nav-btn nav-qr-btn" aria-haspopup="dialog" aria-label="Bar Counter QR">
        <svg class="nav-qr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
          <path d="M14 14h3v3h-3zM18 18h3v3h-3zM21 14h-3M14 21h3"></path>
        </svg>
        <span class="nav-qr-label">Bar Counter QR</span>
      </button>
    `);
  }

  nav.innerHTML = buttons.join('');
}

function buildPairingsMarkup(pairingIds) {
  if (!SITE_CONFIG.features.pairings || !SITE_CONFIG.features.foodSection) return '';
  const valid = (pairingIds || [])
    .map((id) => ALL_ITEMS_BY_ID.get(id))
    .filter(Boolean);
  if (!valid.length) return '';

  const links = valid
    .map(
      (target) => `
        <button type="button" class="pairing-link" data-jump-to="${escapeHtml(target.id)}">
          <span>${escapeHtml(target.name)}</span>
          <span class="pairing-arrow" aria-hidden="true">↗</span>
        </button>`
    )
    .join('');

  return `
    <div class="card-pairings">
      <span class="pairing-label">Pairs well with</span>
      ${links}
    </div>
  `;
}

function renderCocktails() {
  document.getElementById('cocktails-meta').textContent = `${COCKTAILS.length} Light & Refreshing`;
  const container = document.getElementById('cocktails-list');

  container.innerHTML = COCKTAILS.map((drink) => {
    const ingredientsLine = drink.ingredients
      .map((item) => `<span>${escapeHtml(item)}</span>`)
      .join('<span class="spec-dot" aria-hidden="true">·</span>');

    return `
      <article class="menu-card" id="item-${escapeHtml(drink.id)}">
        <div class="card-media">
          <img src="${escapeHtml(drink.image)}" alt="${escapeHtml(drink.imageAlt)}" decoding="async" />
        </div>
        <div class="card-body">
          <div class="card-head">
            <h3 class="card-title">${escapeHtml(drink.name)}</h3>
            <span class="card-subtitle">${escapeHtml(drink.spirit)}</span>
          </div>
          <p class="card-taste"><strong>Taste:</strong> ${escapeHtml(drink.taste)}</p>
          <div class="card-specs">
            <p class="card-ingredients">${ingredientsLine}</p>
            <p class="card-method">${escapeHtml(drink.method)}</p>
          </div>
          ${buildPairingsMarkup(drink.pairings)}
        </div>
      </article>
    `;
  }).join('');
}

function renderClassicsAndWine() {
  const section = document.getElementById('cellar-section');
  if (!CLASSICS_AND_WINE.length) {
    section.classList.add('is-hidden');
    return;
  }

  document.getElementById('cellar-meta').textContent = `${CLASSICS_AND_WINE.length} By the Glass`;
  const container = document.getElementById('cellar-list');

  container.innerHTML = CLASSICS_AND_WINE.map((item) => {
    const hasImage = Boolean(item.image);
    const mediaHtml = hasImage
      ? `<div class="card-media">
           <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.name)}" decoding="async" />
         </div>`
      : '';

    return `
      <article class="menu-card ${hasImage ? 'menu-card--pour' : 'menu-card--editorial menu-card--pour'}" id="item-${escapeHtml(item.id)}">
        ${mediaHtml}
        <div class="card-body">
          <div class="card-head">
            <div class="card-title-row">
              <h3 class="card-title">${escapeHtml(item.name)}</h3>
              ${item.badgeText ? `<span class="editorial-tag">${escapeHtml(item.badgeText)}</span>` : ''}
            </div>
            <span class="card-subtitle">${escapeHtml(item.category)}</span>
          </div>
          <p class="card-taste">${escapeHtml(item.taste)}</p>
        </div>
      </article>
    `;
  }).join('');
}

function renderFood() {
  const foodSection = document.getElementById('food-section');
  if (!SITE_CONFIG.features.foodSection) {
    foodSection.classList.add('is-hidden');
    return;
  }

  document.getElementById('food-meta').textContent = `${FOOD_ITEMS.length} Tonight`;
  const container = document.getElementById('food-list');

  container.innerHTML = FOOD_ITEMS.map((dish) => {
    const hasImage = Boolean(dish.image);
    const mediaHtml = hasImage
      ? `<div class="card-media">
           <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.imageAlt || dish.name)}" decoding="async" />
         </div>`
      : '';

    return `
      <article class="menu-card ${hasImage ? '' : 'menu-card--editorial'}" id="item-${escapeHtml(dish.id)}">
        ${mediaHtml}
        <div class="card-body">
          <div class="card-head">
            <div class="card-title-row">
              <h3 class="card-title">${escapeHtml(dish.name)}</h3>
              ${dish.badgeText ? `<span class="editorial-tag">${escapeHtml(dish.badgeText)}</span>` : ''}
            </div>
            <span class="card-subtitle">${escapeHtml(dish.category)}</span>
          </div>
          <p class="card-taste">${escapeHtml(dish.description)}</p>
          ${buildPairingsMarkup(dish.pairings)}
        </div>
      </article>
    `;
  }).join('');
}

function setActiveView(view) {
  activeView = view;
  const cocktailsSection = document.getElementById('cocktails-section');
  const cellarSection = document.getElementById('cellar-section');
  const foodSection = document.getElementById('food-section');

  cocktailsSection.classList.toggle('is-hidden', view !== 'all' && view !== 'cocktails');
  if (CLASSICS_AND_WINE.length) {
    cellarSection.classList.toggle('is-hidden', view !== 'all' && view !== 'cellar');
  }
  if (SITE_CONFIG.features.foodSection) {
    foodSection.classList.toggle('is-hidden', view !== 'all' && view !== 'food');
  }

  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-view') === view);
  });
}

function jumpToMenuItem(itemId) {
  setActiveView('all');
  const card = document.getElementById(`item-${itemId}`);
  if (!card) return;

  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.classList.remove('is-highlighted');
  void card.offsetWidth;
  card.classList.add('is-highlighted');
  setTimeout(() => card.classList.remove('is-highlighted'), 2200);
}

// ============================================================================
// BAR COUNTER QR CODE MODAL
// ============================================================================
function getShareUrl() {
  const isLocal =
    window.location.protocol === 'file:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';
  return isLocal ? SITE_CONFIG.liveUrl : window.location.href.split('#')[0];
}

function openQrModal() {
  const backdrop = document.getElementById('qr-modal-backdrop');
  const url = getShareUrl();

  document.getElementById('qr-card-title').textContent = SITE_CONFIG.title;
  document.getElementById('qr-card-url').textContent = url;

  const box = document.getElementById('qr-code-box');
  if (!qrRendered && typeof window.QRCode === 'function') {
    box.innerHTML = '';
    new window.QRCode(box, {
      text: url,
      width: 176,
      height: 176,
      colorDark: '#18130f',
      colorLight: '#ffffff',
      correctLevel: window.QRCode.CorrectLevel.M
    });
    qrRendered = true;
  } else if (!qrRendered) {
    box.innerHTML = `<p style="font-size:12px;color:#5c4f43;padding:12px;">QR unavailable offline — share the link below.</p>`;
  }

  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
}

function closeQrModal() {
  const backdrop = document.getElementById('qr-modal-backdrop');
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
}

function setupModalEvents() {
  const backdrop = document.getElementById('qr-modal-backdrop');
  const closeBtn = document.getElementById('qr-modal-close');
  const copyBtn = document.getElementById('qr-copy-link-btn');
  const printBtn = document.getElementById('qr-print-btn');
  const footerQrBtn = document.getElementById('footer-qr-btn');

  if (!SITE_CONFIG.features.qrCode && footerQrBtn) {
    footerQrBtn.style.display = 'none';
  }

  if (footerQrBtn) footerQrBtn.addEventListener('click', openQrModal);
  closeBtn.addEventListener('click', closeQrModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeQrModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeQrModal();
    }
  });

  copyBtn.addEventListener('click', () => {
    const url = getShareUrl();
    const finish = () => {
      copyBtn.textContent = 'Link Copied';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Menu Link';
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(finish).catch(finish);
    } else {
      finish();
    }
  });

  printBtn.addEventListener('click', () => window.print());
}

// ============================================================================
// INIT
// ============================================================================
function init() {
  applySiteTheme({
    themeId: SITE_CONFIG.activeTheme,
    accentId: SITE_CONFIG.activeAccent
  });
  renderHero();
  renderNav();
  renderCocktails();
  renderClassicsAndWine();
  renderFood();
  setupModalEvents();

  document.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('[data-view]');
    if (viewBtn) {
      setActiveView(viewBtn.getAttribute('data-view'));
      return;
    }

    if (e.target.closest('#open-qr-nav-btn')) {
      openQrModal();
      return;
    }

    const pairingBtn = e.target.closest('[data-jump-to]');
    if (pairingBtn) {
      jumpToMenuItem(pairingBtn.getAttribute('data-jump-to'));
    }
  });
}

init();
