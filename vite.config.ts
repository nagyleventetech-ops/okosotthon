import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          mainEn: path.resolve(__dirname, 'index-en.html'),
          szallasadok: path.resolve(__dirname, 'szallasadok.html'),
          szallasadokEn: path.resolve(__dirname, 'szallasadok-en.html'),
          okosotthon: path.resolve(__dirname, 'okosotthon.html'),
          okosotthonEn: path.resolve(__dirname, 'okosotthon-en.html'),
          foglalas: path.resolve(__dirname, 'foglalas.html'),
          foglalasEn: path.resolve(__dirname, 'foglalas-en.html'),
          koszonjuk: path.resolve(__dirname, 'koszonjuk.html'),
          koszonjukEn: path.resolve(__dirname, 'koszonjuk-en.html'),
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
