import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [
    tailwind(),
    mdx()
  ],
  site: 'https://lean-startup-resumen.com',
  // Agrega esta configuración:
  output: 'static',
  build: {
    format: 'directory'
  }
});
