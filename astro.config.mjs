import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  adapter: cloudflare(),
  integrations: [react()],
  vite: {
    ssr: {
      external: ['@aws-sdk/client-s3'],
    },

    plugins: [tailwindcss()]
  },
  output: 'server'
});