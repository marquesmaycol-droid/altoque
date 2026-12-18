import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const distDir = path.resolve(__dirname, 'dist');
const indexFile = path.join(distDir, 'index.html');
const port = Number(process.env.PORT) || 3000;

app.disable('x-powered-by');

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.use(
  '/assets',
  express.static(path.join(distDir, 'assets'), {
    maxAge: '1y',
    immutable: true,
  }),
);

app.use(
  express.static(distDir, {
    index: false,
    maxAge: '1d',
  }),
);

app.use((_req, res) => {
  if (!fs.existsSync(indexFile)) {
    res.status(503).send('Build not found. Run "npm run build" first.');
    return;
  }
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(indexFile);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`altoque server listening on http://0.0.0.0:${port}`);
});
