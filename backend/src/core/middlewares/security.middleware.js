import helmet from 'helmet';
import cors from 'cors';
import { ENV } from '../config/env.js';

export function applySecurityMiddlewares(app) {
  app.disable('x-powered-by');
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' }
    })
  );
  app.use(
    cors({
      origin: ENV.NODE_ENV === 'production' ? ENV.CORS_ORIGIN : true,
      methods: ['GET', 'POST'],
      credentials: false
    })
  );
}
