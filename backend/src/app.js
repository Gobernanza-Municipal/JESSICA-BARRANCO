import express from 'express';
import compression from 'compression';
import { applySecurityMiddlewares } from './core/middlewares/security.middleware.js';
import { generalRateLimiter } from './core/middlewares/rateLimit.middleware.js';
import { portalRouter } from './modules/portal/index.js';
import { contactoRouter } from './modules/contacto/index.js';

export const app = express();

applySecurityMiddlewares(app);
app.use(compression({ threshold: 1024 }));
app.use(express.json({ limit: '16kb' }));
app.use('/api', generalRateLimiter);

app.get('/api/health', (_req, res) => {
  res.status(200).json({ ok: true, status: 'operational', project: 'jessica-barranco' });
});

app.use('/api/portal', portalRouter);
app.use('/api/contacto', contactoRouter);
