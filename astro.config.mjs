import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

export default defineConfig({
  integrations: [
    sanity({
      projectId: 'jmw4g7u3',
      dataset: 'production',
      useCdn: true,
      apiVersion: '2026-12-01',
      studioBasePath: '/admin',
    }),
    react(),
  ],
});