import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';
import path from 'path';
import url from 'url';

// Load root .env
dotenv.config({ path: path.resolve(__dirname, '../.env') });

function localApiServerPlugin() {
  return {
    name: 'local-api-server',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api')) {
          return next();
        }

        const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost:3000'}`);
        const pathname = parsedUrl.pathname;
        const queryObj = Object.fromEntries(parsedUrl.searchParams.entries());

        // Helper to buffer request body
        const getBody = () =>
          new Promise((resolve) => {
            let data = '';
            req.on('data', (chunk) => {
              data += chunk;
            });
            req.on('end', () => {
              try {
                resolve(data ? JSON.parse(data) : {});
              } catch (e) {
                resolve({});
              }
            });
          });

        const body = await getBody();

        // Enhance req and res with Express/Serverless helpers
        req.query = queryObj;
        req.body = body;

        res.status = (code) => {
          res.statusCode = code;
          return res;
        };
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
          return res;
        };

        try {
          // Route mapping
          let modulePath = null;

          if (pathname === '/api/auth/login') {
            req.query.action = 'login';
            modulePath = path.resolve(__dirname, '../api/auth.js');
          } else if (pathname === '/api/auth/me') {
            req.query.action = 'me';
            modulePath = path.resolve(__dirname, '../api/auth.js');
          } else if (pathname === '/api/profile') {
            modulePath = path.resolve(__dirname, '../api/profile.js');
          } else if (pathname === '/api/projects' || pathname === '/api/projects/') {
            modulePath = path.resolve(__dirname, '../api/projects.js');
          } else if (pathname.startsWith('/api/projects/')) {
            req.query.id = pathname.replace('/api/projects/', '').split('/')[0];
            modulePath = path.resolve(__dirname, '../api/projects.js');
          } else if (pathname === '/api/testimonials' || pathname === '/api/testimonials/') {
            modulePath = path.resolve(__dirname, '../api/testimonials.js');
          } else if (pathname.startsWith('/api/testimonials/')) {
            req.query.id = pathname.replace('/api/testimonials/', '').split('/')[0];
            modulePath = path.resolve(__dirname, '../api/testimonials.js');
          } else if (pathname === '/api/services' || pathname === '/api/services/') {
            modulePath = path.resolve(__dirname, '../api/services.js');
          } else if (pathname.startsWith('/api/services/')) {
            req.query.id = pathname.replace('/api/services/', '').split('/')[0];
            modulePath = path.resolve(__dirname, '../api/services.js');
          } else if (pathname === '/api/messages' || pathname === '/api/messages/') {
            modulePath = path.resolve(__dirname, '../api/messages.js');
          } else if (pathname.startsWith('/api/messages/')) {
            req.query.id = pathname.replace('/api/messages/', '').split('/')[0];
            modulePath = path.resolve(__dirname, '../api/messages.js');
          } else if (pathname === '/api/chat') {
            modulePath = path.resolve(__dirname, '../api/chat.js');
          } else if (pathname === '/api/upload') {
            modulePath = path.resolve(__dirname, '../api/upload.js');
          } else if (pathname === '/api/seed') {
            modulePath = path.resolve(__dirname, '../api/seed.js');
          }

          if (modulePath) {
            const fileUrl = url.pathToFileURL(modulePath).href;
            const importedModule = await import(/* @vite-ignore */ `${fileUrl}?t=${Date.now()}`);
            const handler = importedModule.default;
            if (typeof handler === 'function') {
              return await handler(req, res);
            }
          }

          res.status(404).json({ success: false, message: `Route ${pathname} not found on local API server` });
        } catch (err) {
          console.error('[Local API Error]:', err);
          res.status(500).json({ success: false, message: err.message });
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localApiServerPlugin()],
  server: {
  port: 3000,
  host: true,
  watch: {
    usePolling: true,
    interval: 100,
  },
  hmr: {
    overlay: true,
  },
},

  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion', 'gsap'],
          'three-vendor': ['three'],
        },
      },
    },
  },
});
