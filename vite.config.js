import { defineConfig } from 'vite';
import { resolve } from 'path';
import sass from 'sass-embedded';

export default defineConfig({
  base: './',
  css: {
    preprocessorOptions: {
      scss: {
        implementation: sass,
      },
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
      output: {
        entryFileNames: 'js/[name].js',
        chunkFileNames: 'js/[name]-[hash].js',
        assetFileNames: ({ name }) => {
          if (name && name.endsWith('.css')) {
            return 'css/style.css';
          }
          return 'assets/[name]-[hash][extname]'; 
        },
      },
    },
  },
});