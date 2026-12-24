import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { PAGES } from './src/data.js';

// Set your real domain here, or build with SITE_URL=https://your.domain
const SITE = process.env.SITE_URL || 'https://YOUR-DOMAIN';

const seo = {
  name: 'seo-files',
  generateBundle() {
    const urls = ['', ...Object.keys(PAGES)].map(p => `<url><loc>${SITE}/${p}</loc></url>`).join('');
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>` });
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n` });
  },
};

export default defineConfig({ plugins: [react(), tailwindcss(), seo] });
