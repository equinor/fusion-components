import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://equinor.github.io',
  base: process.env.ASTRO_BASE ?? '/',
  integrations: [react()],
});
