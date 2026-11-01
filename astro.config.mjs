// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output: deploys to Cloudflare Pages with no adapter needed.
export default defineConfig({
  // The address on Cloudflare Pages (project name "badamjav").
  site: 'https://badamjav.pages.dev',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
