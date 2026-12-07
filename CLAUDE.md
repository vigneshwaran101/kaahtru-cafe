# Kaahtru cafe site: notes for Claude

- All text lives in `src/content.js`. Never hard-code copy in `render.js` or `index.html`.
- Never invent facts (hours, prices, address, phone, dishes). Unknown = `null`, which renders a dashed "To be added" box.
- The page is rendered at build time by the plugin in `vite.config.js` (no client JS). Keep it that way unless a feature truly needs JS.
- Photos: `public/img/<name>-{480,768,1200}.webp`. Originals go in `assets/` (git-ignored). The counter QR code in the cafe photo must stay blurred.
- Hosting: GitHub Pages, published by `.github/workflows/deploy.yml` on every push to `main`. Domain `kaahtrucafe.online` is registered at Hostinger and only its DNS points here; nothing is hosted at Hostinger.
- `searchVisible: false` in `content.js` keeps the site out of search engines until launch.
- This repo is public: keep personal details, emails and private notes out of it.
