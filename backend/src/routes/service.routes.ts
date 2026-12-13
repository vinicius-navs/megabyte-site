import { Router } from 'express';
import type { createServiceController } from '../controllers/service.controller.js';

export function serviceRoutes(controller: ReturnType<typeof createServiceController>) {
  const router = Router();
  router.get('/', controller.list);
  return router;
}
