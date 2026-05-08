import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleChat } from './chat';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Railway sets PORT for us. Locally we default to 3001 so Vite (5173) can proxy.
const PORT = Number(process.env.PORT) || 3001;
const HOST = '0.0.0.0';
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// Health check — Railway pings this style of endpoint and it's handy for sanity tests
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, hasKey: Boolean(process.env.ANTHROPIC_API_KEY) });
});

app.post('/api/chat', handleChat);

// Block stray /api/* requests from falling through to the SPA fallback
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Static frontend (only present after `vite build`). In dev we run Vite separately.
app.use(express.static(DIST_DIR, { index: false, maxAge: '1h' }));

// SPA fallback — any non-/api GET serves index.html so client-side routing works
app.get('*', (req, res, next) => {
  if (req.method !== 'GET') return next();
  res.sendFile(path.join(DIST_DIR, 'index.html'), (err) => {
    if (err) next(err);
  });
});

app.listen(PORT, HOST, () => {
  console.log(`▸ sport-chatbot listening on http://${HOST}:${PORT}`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠  ANTHROPIC_API_KEY is not set — /api/chat will return 500');
  }
});
