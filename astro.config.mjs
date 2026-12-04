import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Fully static site: every tool is its own page and runs in the visitor's browser.
// `site` is used for canonical links and the sitemap.
export default defineConfig({
  site: 'https://pebblebox.site',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
