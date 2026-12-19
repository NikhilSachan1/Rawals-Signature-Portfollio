// Static hosts (Vercel, Netlify, GitHub Pages) serve /404.html for unknown URLs.
// It is a copy of the home page, and the router then changes the address to "/".
import { copyFileSync } from 'node:fs';

const dist = 'dist/f2y-spices/browser';
copyFileSync(`${dist}/index.html`, `${dist}/404.html`);
