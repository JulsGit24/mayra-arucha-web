import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'exclude-docs-plugin',
      closeBundle() {
        const docsPath = resolve(process.cwd(), 'dist', 'docs');
        if (fs.existsSync(docsPath)) {
          fs.rmSync(docsPath, { recursive: true, force: true });
        }
      }
    }
  ],
});
