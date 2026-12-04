// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Domaine de production, version canonique : l'apex, sans www.
  // Toutes les URL absolues (canonical, og:url, og:image, sitemap,
  // données structurées) en sont dérivées.
  site: 'https://{{DOMAINE}}',
});
