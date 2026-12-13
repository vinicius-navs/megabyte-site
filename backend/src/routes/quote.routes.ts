import { Router, type RequestHandler } from 'express';
import type { createQuoteController } from '../controllers/quote.controller.js';
import { requireJson } from '../middlewares/security.js';
import { validateBody } from '../middlewares/validate.js';
import { createQuoteSchema } from '../validators/quote.validator.js';

/**
 * Somente criação é pública. Listagem/consulta de orçamentos contém dados
 * pessoais e ficará restrita ao futuro painel administrativo autenticado.
 */
export function quoteRoutes(controller: ReturnType<typeof createQuoteController>, limiter: RequestHandler) {
  const router = Router();
  router.post('/', limiter, requireJson, validateBody(createQuoteSchema), controller.create);
  return router;
}
