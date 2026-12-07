# Kaahtru, The Cafe

Website for Kaahtru, The Cafe. *Escape the noise, feel the mountains.*

## Change what the site says

Every word, price, hour and link is in **[src/content.js](src/content.js)**. Edit that one file.

- On github.com: open `src/content.js`, click the pencil icon, edit, then "Commit changes".
- `null` means "not sent yet". The page shows a dashed **To be added** box in its place.

## Run it on a computer

Needs Node.js 20 or newer.

```bash
npm install
npm run dev      # opens at http://localhost:5173, refreshes when you save
npm run build    # makes the finished site in dist/
```

## How it's built

- [Vite](https://vite.dev), no framework. The page is built from `content.js` into plain HTML and CSS, so visitors download almost nothing and need no JavaScript.
- `src/render.js` turns the content into HTML. `src/style.css` is the look.
- Photos go in `public/img/` as WebP in three widths: `name-480.webp`, `name-768.webp`, `name-1200.webp`.
