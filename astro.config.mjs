import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://maciorraga.dev',
  output: 'static',
  // Precarga la página al acercarse a un enlace, para que el cambio de sección sea inmediato.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [mdx()],
});
