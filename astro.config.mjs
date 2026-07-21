// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://insights.wraptron.com',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [svelte(), sitemap()],
});
