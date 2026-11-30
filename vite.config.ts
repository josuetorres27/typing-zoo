/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom gives the tests window, localStorage and document, like the browser.
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
    // Newer Node versions have their own global localStorage, which hides jsdom's.
    poolOptions: {
      forks: { execArgv: ['--no-experimental-webstorage'] },
    },
  },
});
