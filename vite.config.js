import { defineConfig } from 'vite';
import { content } from './src/content.js';
import { renderHead, renderPage } from './src/render.js';

// Fills index.html from src/content.js when the site is built, so the live page is plain
// HTML and CSS. In the dev server, saving content.js restarts it and the page reloads.
export default defineConfig({
  plugins: [
    {
      name: 'kaahtru-content',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replace('<!--head-->', renderHead(content)).replace('<!--page-->', renderPage(content)),
      },
    },
  ],
});
