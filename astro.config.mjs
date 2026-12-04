import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Fully static site: every tool is its own page and runs in the visitor's browser.
// Add `site: 'https://your-domain.com'` here once the domain is chosen (needed for the sitemap).
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});
