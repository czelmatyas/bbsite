// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://burritobear.com',
  output: 'static',
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});