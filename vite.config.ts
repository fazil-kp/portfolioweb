import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lottie')) return 'lottie-vendor';
            if (id.includes('redux') || id.includes('immer')) return 'redux-vendor';
            if (id.includes('lucide-react')) return 'icons-vendor';
            if (id.includes('react')) return 'react-vendor';
          }
        },
      },
    },
  },
});
