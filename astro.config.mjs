// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output: served as static files by Cloudflare Workers (see wrangler.jsonc).
export default defineConfig({
  // The live address. Canonical links, hreflang, og:url and the sitemap are built from it.
  site: 'https://badamjav.badamjav070.workers.dev',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
