# Home Cocktail & Bites Menu

A static, mobile-friendly guest preview page for hosting food and cocktail nights, hosted on GitHub Pages with zero build step.

**Live Menu:** https://00longma00.github.io/house-menu/

## Architecture (Built for Quick Future Updates)

- **`menu-data.js`** — Single source of truth for the page title, welcome note, active theme/accent, cocktail list, food & bites list, and pairings. Update this file (or ask an AI with a new menu photo/list) to refresh the menu for any gathering.
- **`site-themes.js`** — Swappable visual theme & ambient accent engine (similar to `champion-archery-league/site-themes.js`).
  - Themes (`activeTheme`): `'speakeasy'` (default), `'aperitivo'`, `'izakaya'`, `'bistro'`
  - Ambient Accents (`activeAccent`): `'string_lights'` (default warm Edison lights), `'holiday_lights'`, `'evening_glow'`, `'botanical'`, `'none'`
- **`styles.css`** — Vanilla CSS design tokens and responsive layout (including a printable `@media print` Bar Counter QR card).
- **`app.js`** — Renders the menu dynamically, handles section tabs (`Full Menu` / `Cocktails` / `Food & Bites`), interactive pairing jump links, and the scannable Bar Counter QR modal.
- **`images/`** — Optimized `4:3` photos for cocktails (`images/cocktails/`), food plates (`images/food/`), and social link previews (`images/og-preview.jpg`).

## Preview Locally

Because the site uses browser ES modules, run any static server from the repo root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
