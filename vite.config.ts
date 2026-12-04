/// <reference types="vitest/config" />
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SPRITE_SOURCES, isValidSpritePayload, writeSpriteToSource } from './src/utils/spriteSource';

/**
 * Dev-only endpoint behind the sprite editor's "Save to the game" button. It rewrites the
 * sprite inside its .tsx file, and Vite's hot reload shows the change in the game at once.
 * It only exists while `npm run dev` runs, never in the production build.
 */
function spriteSavePlugin(): Plugin {
  return {
    name: 'typing-zoo-sprite-save',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__sprites/save', (req, res) => {
        const reply = (status: number, body: object) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(body));
        };
        if (req.method !== 'POST') return reply(405, { error: 'POST only' });

        let raw = '';
        req.on('data', (chunk) => (raw += chunk));
        req.on('end', async () => {
          try {
            const payload: unknown = JSON.parse(raw);
            if (!isValidSpritePayload(payload)) return reply(400, { error: 'Invalid sprite' });
            const { file, exportName } = SPRITE_SOURCES[payload.group];
            const path = resolve(server.config.root, file);
            const source = await readFile(path, 'utf8');
            await writeFile(path, writeSpriteToSource(source, exportName, payload.id, payload.palette, payload.rows));
            reply(200, { file });
          } catch (err) {
            reply(500, { error: err instanceof Error ? err.message : String(err) });
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), spriteSavePlugin()],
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
