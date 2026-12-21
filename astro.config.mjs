import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://shrinatyarla.com',
  output: 'static',
  build: {
    format: 'file',
    inlineStylesheets: 'never',
  },
  vite: {
    // Keep the SVG sprite external so its symbols can be referenced by ID.
    build: { assetsInlineLimit: 0 },
  },
  devToolbar: { enabled: false },
});
