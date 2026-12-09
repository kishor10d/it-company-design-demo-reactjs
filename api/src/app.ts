import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { env } from './config/env.js';
import { router } from './routes/index.js';
import { errorHandler, notFound } from './middleware/index.js';

export function createApp() {
  const app = express();

  // behind Vercel's (or any) proxy, trust X-Forwarded-For so rate limiting sees the real visitor IP
  if (env.TRUST_PROXY || process.env.VERCEL) app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(helmet());
  app.use(
    cors({
      origin(origin, cb) {
        // allow same-origin / server-to-server (no Origin header) and whitelisted origins
        if (!origin || env.CORS_ORIGIN.includes(origin)) return cb(null, true);
        return cb(null, false);
      },
      methods: ['GET', 'POST'],
      allowedHeaders: ['Content-Type'],
    }),
  );
  app.use(express.json({ limit: '20kb' }));

  app.use('/api', router);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

/**
 * Default export for Vercel: Vercel's zero-config Express support looks for a
 * default-exported app in src/app.ts and runs it as a serverless function.
 * Locally, src/server.ts still starts it with app.listen().
 */
const app = createApp();
export default app;
