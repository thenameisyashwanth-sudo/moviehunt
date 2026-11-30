import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const tmdbProxy = {
  '/tmdb-api': {
    target: 'https://api.themoviedb.org/3',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/tmdb-api/, ''),
  },
  '/tmdb-img': {
    target: 'https://image.tmdb.org',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/tmdb-img/, ''),
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: tmdbProxy,
  },
  preview: {
    proxy: tmdbProxy,
  },
})
