import { execFile } from 'node:child_process';
import https from 'node:https';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

interface LiveTftStatus {
  connected: boolean;
  state: 'OFFLINE' | 'CLIENT_OPEN' | 'IN_MATCH';
  processName: string | null;
  liveApiActive: boolean;
  activePlayerName: string | null;
  gameTimeSec: number | null;
  checkedAt: string;
}

function checkWindowsTftProcess(): Promise<string | null> {
  return new Promise((resolve) => {
    if (process.platform !== 'win32') {
      resolve(null);
      return;
    }
    execFile(
      'tasklist',
      ['/FO', 'CSV', '/NH'],
      { timeout: 2500, maxBuffer: 1024 * 1024 },
      (err, stdout) => {
        if (err || !stdout) {
          resolve(null);
          return;
        }
        const lower = stdout.toLowerCase();
        if (lower.includes('tftclient-win64-shipping.exe')) {
          resolve('TFTClient-Win64-Shipping.exe');
        } else if (lower.includes('league of legends.exe')) {
          resolve('League of Legends.exe');
        } else if (lower.includes('tftclient.exe')) {
          resolve('TFTClient.exe');
        } else if (lower.includes('riot client.exe')) {
          resolve('Riot Client.exe');
        } else {
          resolve(null);
        }
      }
    );
  });
}

function probeRiotLiveClientApi(): Promise<{ active: boolean; playerName: string | null; gameTime: number | null }> {
  return new Promise((resolve) => {
    const req = https.get(
      'https://127.0.0.1:2999/liveclientdata/allgamedata',
      { rejectUnauthorized: false, timeout: 900 },
      (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          resolve({ active: false, playerName: null, gameTime: null });
          return;
        }
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
          if (body.length > 200000) req.destroy();
        });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(body);
            const playerName =
              parsed?.activePlayer?.riotId ||
              parsed?.activePlayer?.summonerName ||
              null;
            const gameTime =
              typeof parsed?.gameData?.gameTime === 'number'
                ? Math.floor(parsed.gameData.gameTime)
                : null;
            resolve({ active: true, playerName, gameTime });
          } catch {
            resolve({ active: false, playerName: null, gameTime: null });
          }
        });
      }
    );
    req.on('error', () => resolve({ active: false, playerName: null, gameTime: null }));
    req.on('timeout', () => {
      req.destroy();
      resolve({ active: false, playerName: null, gameTime: null });
    });
  });
}

function liveTftBridgePlugin(): Plugin {
  return {
    name: 'hexboard-live-tft-bridge',
    configureServer(server) {
      server.middlewares.use('/api/live-tft', async (_req, res) => {
        const [proc, liveApi] = await Promise.all([
          checkWindowsTftProcess(),
          probeRiotLiveClientApi(),
        ]);

        let state: LiveTftStatus['state'] = 'OFFLINE';
        if (liveApi.active) {
          state = 'IN_MATCH';
        } else if (proc) {
          state = 'CLIENT_OPEN';
        }

        const payload: LiveTftStatus = {
          connected: state !== 'OFFLINE',
          state,
          processName: proc,
          liveApiActive: liveApi.active,
          activePlayerName: liveApi.playerName,
          gameTimeSec: liveApi.gameTime,
          checkedAt: new Date().toISOString(),
        };

        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(payload));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), liveTftBridgePlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      '/riot-api/sea': {
        target: 'https://sea.api.riotgames.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/riot-api\/sea/, ''),
      },
      '/riot-api/asia': {
        target: 'https://asia.api.riotgames.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/riot-api\/asia/, ''),
      },
      '/riot-api/americas': {
        target: 'https://americas.api.riotgames.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/riot-api\/americas/, ''),
      },
      '/riot-api/europe': {
        target: 'https://europe.api.riotgames.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/riot-api\/europe/, ''),
      },
    },
  },
});
