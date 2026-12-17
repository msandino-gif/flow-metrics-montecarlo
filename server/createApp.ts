import cors from 'cors';
import express from 'express';
import { serverConfig } from './config.js';
import { createRateLimiter } from './middleware/rateLimit.js';
import { securityHeaders } from './middleware/securityHeaders.js';
import { jiraRouter } from './routes/jira.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(securityHeaders);
  app.use(
    cors({
      origin: serverConfig.corsOrigins,
      methods: ['GET', 'POST'],
      allowedHeaders: ['Content-Type'],
    }),
  );
  app.use(express.json({ limit: serverConfig.jsonLimit }));
  app.use('/api', createRateLimiter(serverConfig.rateLimit));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/jira', jiraRouter);

  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      console.error('[api]', err instanceof Error ? err.message : err);
      res.status(500).json({ error: 'Internal server error' });
    },
  );

  return app;
}
