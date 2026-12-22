import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        programs: resolve(__dirname, 'programs.html'),
        store: resolve(__dirname, 'store.html'),
        faq: resolve(__dirname, 'faq.html'),
        register: resolve(__dirname, 'register.html'),
      },
    },
  },
});
