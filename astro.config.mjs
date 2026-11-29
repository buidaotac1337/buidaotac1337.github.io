// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // User site on GitHub Pages: served from the domain root, so no `base`.
  site: 'https://buidaotac1337.github.io',

  // Light code blocks to match the light-only theme.
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [mdx(), sitemap()],
});
