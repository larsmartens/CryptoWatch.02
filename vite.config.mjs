import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Existing .env files keep working: REACT_APP_* is exposed via import.meta.env.
  envPrefix: ['VITE_', 'REACT_APP_'],
  // Same output folder as Create React App, so existing hosting setups keep working.
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    // react-vis' "main" is a prebuilt bundle with JSX compiled for React 16.
    // Point Vitest at its ES build, which the app build already uses via "module".
    alias: [{ find: /^react-vis$/, replacement: 'react-vis/es/index.js' }],
  },
});
