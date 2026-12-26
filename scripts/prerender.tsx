/**
 * Runs after `vite build`. Writes the rendered page into dist/index.html so
 * search engines and link previews get the full content without running JavaScript.
 */
import fs from 'node:fs';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import App from '../src/App';

const htmlPath = path.resolve('dist/index.html');
const ROOT = '<div id="root"></div>';

let html = fs.readFileSync(htmlPath, 'utf8');
if (!html.includes(ROOT)) {
  throw new Error(`prerender: ${ROOT} not found in dist/index.html`);
}
html = html.replace(ROOT, () => `<div id="root">${renderToString(<App />)}</div>`);

// Netlify sets URL to the site's primary address during a build.
const siteUrl = process.env.URL?.replace(/\/+$/, '');
if (siteUrl) {
  const tags = [
    `<link rel="canonical" href="${siteUrl}/" />`,
    `<meta property="og:url" content="${siteUrl}/" />`,
    `<meta property="og:image" content="${siteUrl}/assets/generated/hero-workshop.jpg" />`,
  ].join('\n    ');
  html = html.replace('</head>', () => `  ${tags}\n  </head>`);
}

fs.writeFileSync(htmlPath, html);
console.log(`prerender: wrote dist/index.html${siteUrl ? ` for ${siteUrl}` : ' (no URL set, canonical tag skipped)'}`);
