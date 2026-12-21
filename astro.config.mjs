// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// SUSTITUIR por el dominio real antes de publicar.
const SITE = 'https://piroforo.pages.dev';

export default defineConfig({
  site: SITE,
  output: 'static',
  outDir: 'dist-astro',
  build: { format: 'directory' },
  integrations: [react(), sitemap()],
});
