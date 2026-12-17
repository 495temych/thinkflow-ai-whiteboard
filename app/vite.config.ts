import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { aiApi } from './server/ai';

// One process: the Vite dev server also serves the small AI API (server/ai.ts).
export default defineConfig({
  plugins: [react(), aiApi()],
  server: { port: 5173 },
});
