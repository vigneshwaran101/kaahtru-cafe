# Kaahtru, The Cafe

Website for Kaahtru, The Cafe. *Escape the noise, feel the mountains.*

## Change what the site says

Every word, price, hour and link is in **[src/content.js](src/content.js)**. Edit that one file.

- On github.com: open `src/content.js`, click the pencil icon, edit, then "Commit changes".
- `null` means "not sent yet". That part of the page is simply left out until it's filled in.

## Run it on a computer

Needs Node.js 20 or newer.

```bash
npm install
npm run dev      # opens at http://localhost:5173, refreshes when you save
npm run build    # makes the finished site in dist/
```

## How it's built

- [Vite](https://vite.dev), no framework. The page is built from `content.js` into plain HTML, so every word and photo shows even before any script runs.
- `src/render.js` turns the content into HTML. `src/style.css` is the look. `src/main.js` adds the motion (GSAP, Lenis), the reel player and the "Open now" label.
- Fonts: Londrina Solid and Londrina Shadow (headings), Gaegu (handwritten notes), Instrument Sans (reading text). All saved in `public/fonts/`, nothing loads from Google Fonts.
- Photos: put originals in `assets/`, list them in `scripts/images.mjs`, then run `npm run images`. It makes sharp WebP files in several widths in `public/img/`, so phones download small ones.
- Reels load only when someone taps them, and the map only as it comes near the screen, to keep the page fast on slow connections.
