import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ontime.bz',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // English at /, Arabic at /ar/. Adds hreflang links between the two versions of each page.
      i18n: { defaultLocale: 'en', locales: { en: 'en-AE', ar: 'ar-AE' } },
    }),
  ],
});
