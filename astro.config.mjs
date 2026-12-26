import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import markdownPages from './integrations/markdown-pages.mjs';
import { aliasDefs } from './src/data/aliases.ts';

// Fully static site: every tool is its own page and runs in the visitor's browser.
// `site` is used for canonical links and the sitemap.
// The AI background remover loads its ONNX runtime files from a CDN at run time, so the bundler copy
// (27 MB, over the Cloudflare Pages 25 MB file limit) is left out of the build.
const dropOrtWasm = {
  name: 'drop-ort-wasm',
  generateBundle(_, bundle) {
    for (const key of Object.keys(bundle)) if (/ort-wasm.*\.wasm$/.test(key)) delete bundle[key];
  },
};

// Search phrase pages point search engines to their main tool, so only the main tool is in the sitemap.
const aliasUrls = new Set(aliasDefs.map(([slug]) => `https://pebblebox.site/tools/${slug}/`));

export default defineConfig({
  site: 'https://pebblebox.site',
  integrations: [sitemap({ filter: (page) => !aliasUrls.has(page) }), markdownPages()],
  // Pages start loading when a link is hovered or touched, so moving around feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss(), dropOrtWasm],
  },
});
