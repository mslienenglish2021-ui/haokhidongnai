import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative, so the same build works on
// AI Studio / Cloud Run, GitHub Pages (/haokhidongnai/) or any static host.
export default defineConfig({
  plugins: [react()],
  base: './',
});
