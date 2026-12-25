/*
  Sitemap for SGQR Studio. The app is one page that switches language at
  runtime, so the sitemap lists that single URL.
*/
import { SITE } from '../content.js';

export function buildSitemap() {
  const url = `${SITE.url}/`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}
