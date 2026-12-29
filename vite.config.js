import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { execFile } from 'node:child_process';

function photoManifestWatchPlugin() {
  const scriptPath = path.resolve(process.cwd(), 'scripts/generate-photo-manifest.mjs');
  let timer = null;

  const regenerate = (server) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      execFile(process.execPath, [scriptPath], (err) => {
        if (err) {
          server?.config.logger.error(`[photo-manifest] Failed to regenerate: ${err.message}`);
        }
      });
    }, 150);
  };

  return {
    name: 'photo-manifest-watch',
    configureServer(server) {
      const imagesDir = path.resolve(process.cwd(), 'public/images');
      server.watcher.add(imagesDir);
      const onChange = (filePath) => {
        if (filePath.startsWith(imagesDir)) {
          regenerate(server);
        }
      };
      server.watcher.on('add', onChange);
      server.watcher.on('unlink', onChange);
      server.watcher.on('change', onChange);
    },
  };
}

export default defineConfig({
  base: '/new-year-memories-2027/',
  plugins: [react(), tailwindcss(), photoManifestWatchPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
