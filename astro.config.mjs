import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// User site: served from the root of https://adamdubnytskyy.github.io
export default defineConfig({
  site: 'https://adamdubnytskyy.github.io',
  integrations: [sitemap()],
});
