// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import expressiveCode from 'astro-expressive-code';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.ozturkbatu.com',
  redirects: {
    '/about': '/#about',
    '/projects': '/#projects',
  },
  integrations: [
    expressiveCode({
      themes: ['github-dark', 'github-light'],
      styleOverrides: {
        borderRadius: '0.5rem',
      },
    }),
    mdx(),
    react(),
    sitemap({ filter: (page) => !page.includes('/resources') }),
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});