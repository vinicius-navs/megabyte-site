import { Router, type RequestHandler } from 'express';
import type { Database } from '../config/database.js';
import type { Env } from '../config/env.js';
import { createHealthController } from '../controllers/health.controller.js';
import { createQuoteController } from '../controllers/quote.controller.js';
import { createServiceController } from '../controllers/service.controller.js';
import { createHealthService } from '../services/health.service.js';
import { createQuoteService } from '../services/quote.service.js';
import { createServiceCatalogService } from '../services/service-catalog.service.js';
import type { Logger } from '../utils/logger.js';
import { healthRoutes } from './health.routes.js';
import { quoteRoutes } from './quote.routes.js';
import { serviceRoutes } from './service.routes.js';

type Deps = { env: Env; db: Database; logger: Logger; quoteLimiter: RequestHandler };

/**
 * API pública v1. Rotas futuras (não implementadas nesta versão):
 *   /admin/auth, /admin/quotes, /admin/services, /admin/customers, /products, /orders, /payments
 * Rotas administrativas deverão exigir autenticação e nunca ficar sob o prefixo público.
 */
export function createApiV1Router({ env, db, logger, quoteLimiter }: Deps) {
  const catalog = createServiceCatalogService(db);
  const quotes = createQuoteService(db, catalog, { duplicateWindowMinutes: env.DUPLICATE_WINDOW_MINUTES });

  const router = Router();
  router.get('/', (_req, res) => {
    res.json({ data: { name: 'MegaByte API', version: 'v1' } });
  });
  router.use('/health', healthRoutes(createHealthController(createHealthService(db))));
  router.use('/services', serviceRoutes(createServiceController(catalog)));
  router.use('/quotes', quoteRoutes(createQuoteController(quotes, logger), quoteLimiter));
  return router;
}
