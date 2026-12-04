import type { APIRoute } from 'astro';

// Plan du site, écrit au build. Pour un site « Plus » (multipage), ajoutez ici
// chaque nouvelle page : elle doit aussi apparaître dans le menu et le CMS.
const pages = ['/', '/mentions-legales/', '/confidentialite/'];

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('`site` doit être défini dans astro.config.mjs pour écrire le plan du site.');
  const lastmod = new Date().toISOString().slice(0, 10);
  const corps = pages
    .map((p) => `  <url>\n    <loc>${new URL(p, site).href}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${corps}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
