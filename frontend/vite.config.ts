import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Em desenvolvimento, /api é encaminhado ao backend (evita CORS e mantém URLs relativas).
  const apiProxy = {
    '/api': {
      target: env.DEV_API_PROXY_TARGET || 'http://localhost:3333',
      changeOrigin: true,
    },
  };

  return {
    // Caminho base: "/" na raiz do domínio; "/megabyte-site/" no GitHub Pages.
    base: env.BASE_PATH || '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': path.resolve(import.meta.dirname, 'src') },
    },
    server: { port: 5173, proxy: apiProxy },
    preview: { port: 4173, proxy: apiProxy },
    build: {
      target: 'es2022',
      sourcemap: false,
      assetsInlineLimit: 2048,
      rolldownOptions: {
        output: {
          // Bibliotecas em arquivos próprios: mudam pouco e ficam em cache entre publicações.
          codeSplitting: {
            groups: [
              { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
              {
                name: 'motion',
                test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/,
              },
            ],
          },
        },
      },
    },
  };
});
