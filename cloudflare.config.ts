import { defineConfig } from 'cf/config';

// A static site: Cloudflare serves the files in dist/ and runs no Worker code.
export default defineConfig({
  worker: {
    name: 'mericsson-com',
    compatibilityDate: '2026-12-17',
    assets: {
      notFoundHandling: '404-page',
    },
  },
});
