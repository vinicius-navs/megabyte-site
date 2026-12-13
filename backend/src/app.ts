import express from 'express';
import helmet from 'helmet';
import type { Database } from './config/database.js';
import type { Env } from './config/env.js';
import { errorHandler, notFound } from './middlewares/error-handler.js';
import { requestId, requestLogger } from './middlewares/request-context.js';
import { corsMiddleware, createRateLimiter } from './middlewares/security.js';
import { createApiV1Router } from './routes/index.js';
import type { Logger } from './utils/logger.js';

export type AppDeps = { env: Env; db: Database; logger: Logger };

/** Monta a aplicação Express (sem abrir porta) — facilita os testes. */
export function createApp({ env, db, logger }: AppDeps) {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', env.TRUST_PROXY);

  app.use(requestId);
  app.use(requestLogger(logger));
  app.use(helmet());
  app.use(corsMiddleware(env.CORS_ORIGINS));
  app.use(express.json({ limit: '10kb', strict: true }));

  const apiLimiter = createRateLimiter({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit: env.RATE_LIMIT_MAX,
    message: 'Muitas requisições. Aguarde alguns minutos e tente novamente.',
  });
  const quoteLimiter = createRateLimiter({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit: env.QUOTE_RATE_LIMIT_MAX,
    message:
      'Você enviou muitas solicitações em pouco tempo. Aguarde alguns minutos ou fale conosco pelo WhatsApp.',
  });

  app.use('/api', apiLimiter);
  app.use('/api/v1', createApiV1Router({ env, db, logger, quoteLimiter }));

  app.use(notFound);
  app.use(errorHandler(logger));

  return app;
}
