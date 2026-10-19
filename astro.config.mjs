import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://qdhxy.tech',
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'auto',
  },
});
