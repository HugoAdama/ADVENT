import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hugoadama.github.io',
  base: '/ADVENT',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
