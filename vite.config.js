import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://farah-bldn.github.io/Port/
export default defineConfig({
  base: '/Port/',
  plugins: [react()],
});
