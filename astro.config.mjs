import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rekatk7.dnlmn.dev',
  output: 'static',
  integrations: [sitemap()],
});