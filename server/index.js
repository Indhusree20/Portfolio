import fs from 'node:fs';
import path from 'node:path';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { config } from './config.js';
import apiRouter from './routes/api.js';

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use(cors());
app.use(express.json({ limit: '16kb' }));

app.use('/api', apiRouter);

app.use('/api/*', (_req, res) => {
  res.status(404).json({ success: false, error: 'API endpoint not found.' });
});

// Serve static production frontend when dist/ exists
if (fs.existsSync(config.distDir)) {
  app.use(express.static(config.distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(config.distDir, 'index.html'));
  });
}

app.listen(config.port, '127.0.0.1', () => {
  console.log(`Portfolio backend listening on http://127.0.0.1:${config.port}`);
});
