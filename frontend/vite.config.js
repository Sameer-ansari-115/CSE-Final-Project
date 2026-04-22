import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: false, // use next available port if 3000 is busy
    proxy: {
      '/api': {
        target: 'http://localhost:5001', // backend port
        changeOrigin: true,
      },
    },
  },
});
