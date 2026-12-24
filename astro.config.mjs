import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

function segmentedSitemap() {
  const entryLimit = 500;
  const siteUrl = 'https://georgiademolitionandremoval.com';

  const xmlEscape = (s) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  return {
    name: 'segmented-sitemap',
    hooks: {
      'astro:build:done': ({ dir, pages, logger }) => {
        const dest = fileURLToPath(dir);
        const lastmod = new Date().toISOString().slice(0, 10);

        const urls = pages
          .map((p) => (p.pathname ? `/${p.pathname.replace(/^\/+|\/+$/g, '')}/` : '/'))
          .filter((p) => p !== '/404/' && p !== '/404.html/' && p !== '/500/' && p !== '/thank-you/')
          .sort();

        const groups = {
          core: [],
          services: [],
          counties: [],
          places: [],
          matrix: [],
        };

        for (const p of Array.from(new Set(urls))) {
          const full = `${siteUrl}${p}`;
          if (p.startsWith('/services/')) {
            groups.services.push(full);
          } else if (p.startsWith('/counties/')) {
            groups.counties.push(full);
          } else if (p.startsWith('/locations/')) {
            const segs = p.split('/').filter(Boolean);
            if (segs.length <= 2) groups.places.push(full);
            else groups.matrix.push(full);
          } else {
            groups.core.push(full);
          }
        }

        const indexEntries = [];
        for (const [key, list] of Object.entries(groups)) {
          if (list.length === 0) continue;
          const chunks = [];
          for (let i = 0; i < list.length; i += entryLimit) {
            chunks.push(list.slice(i, i + entryLimit));
          }
          chunks.forEach((chunk, idx) => {
            const filename = chunks.length === 1 ? `sitemap-${key}.xml` : `sitemap-${key}-${idx}.xml`;
            const urlXml = chunk
              .map((u) => `  <url><loc>${xmlEscape(u)}</loc><lastmod>${lastmod}</lastmod></url>`)
              .join('\n');
            writeFileSync(
              resolve(dest, filename),
              `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlXml}\n</urlset>\n`,
              'utf8'
            );
            indexEntries.push(`  <sitemap><loc>${siteUrl}/${filename}</loc><lastmod>${lastmod}</lastmod></sitemap>`);
          });
        }

        writeFileSync(
          resolve(dest, 'sitemap-index.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexEntries.join('\n')}\n</sitemapindex>\n`,
          'utf8'
        );
        logger.info(`\`sitemap-index.xml\` (${indexEntries.length} segmented files) created at \`dist\``);
      },
    },
  };
}

export default defineConfig({
  output: 'static',
  integrations: [segmentedSitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://georgiademolitionandremoval.com',
  trailingSlash: 'always',
});
