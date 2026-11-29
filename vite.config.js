import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('/three/') || id.includes('\\three\\')) return 'vendor-three';
          if (id.includes('@react-three')) return 'vendor-r3f';
          if (id.includes('jspdf')) return 'vendor-pdf';
          if (id.includes('framer-motion')) return 'vendor-motion';
          if (
            id.includes('/react/') ||
            id.includes('\\react\\') ||
            id.includes('/react-dom/') ||
            id.includes('\\react-dom\\')
          ) {
            return 'vendor-react';
          }
          return undefined;
        },
      },
    },
  },
});
