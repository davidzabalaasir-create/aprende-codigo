import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' permite servir el build estático desde cualquier carpeta o subruta.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
  },
});
