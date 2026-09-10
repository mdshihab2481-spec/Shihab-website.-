import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

function visitorsApiPlugin(): Plugin {
  return {
    name: 'visitors-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || '';
        if (url.startsWith('/api/visitors')) {
          const dataFile = path.join(process.cwd(), 'data', 'visitors.json');
          const getVisitors = () => {
            try {
              if (fs.existsSync(dataFile)) {
                return JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
              }
            } catch (e) {
              console.error(e);
            }
            return [
              { id: '1', name: 'SHIHAB', initial: 'S', timestamp: 1788400000000 },
              { id: '2', name: 'RAHIM', initial: 'R', timestamp: 1788401000000 },
              { id: '3', name: 'AYAN', initial: 'A', timestamp: 1788402000000 },
              { id: '4', name: 'NABIL', initial: 'N', timestamp: 1788403000000 },
              { id: '5', name: 'MAYA', initial: 'M', timestamp: 1788404000000 },
              { id: '6', name: 'JAMIL', initial: 'J', timestamp: 1788405000000 },
              { id: '7', name: 'TARIQ', initial: 'T', timestamp: 1788406000000 },
            ];
          };

          if (req.method === 'GET') {
            const visitors = getVisitors();
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ visitors }));
            return;
          }

          if (req.method === 'POST') {
            let body = '';
            req.on('data', (chunk) => { body += chunk; });
            req.on('end', () => {
              try {
                const parsed = JSON.parse(body || '{}');
                const name = (parsed.name || '').replace(/[^a-zA-Z\s]/g, '').trim().toUpperCase();
                if (!name) {
                  res.statusCode = 400;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ error: 'Name must contain English letters' }));
                  return;
                }
                const visitors = getVisitors();
                const filtered = visitors.filter((v: any) => v.name !== name);
                const newVisitor = {
                  id: Date.now().toString(),
                  name,
                  initial: name.charAt(0).toUpperCase(),
                  timestamp: Date.now(),
                };
                const updated = [newVisitor, ...filtered].slice(0, 30);
                const dir = path.dirname(dataFile);
                if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
                fs.writeFileSync(dataFile, JSON.stringify(updated, null, 2), 'utf-8');

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: true, visitors: updated, visitor: newVisitor }));
              } catch (err: any) {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: err?.message || 'Server error' }));
              }
            });
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), visitorsApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
      dedupe: ['react', 'react-dom'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
