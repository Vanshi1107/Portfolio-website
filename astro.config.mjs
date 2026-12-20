import { defineConfig } from 'astro/config';

// `site` is set to the Vercel address after the first deploy (spec §9).
export default defineConfig({
  output: 'static',
});
