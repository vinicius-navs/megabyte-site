import type { RequestHandler } from 'express';
import type { HealthService } from '../services/health.service.js';

export function createHealthController(health: HealthService) {
  const show: RequestHandler = async (_req, res) => {
    const result = await health.check();
    res
      .status(result.status === 'ok' ? 200 : 503)
      .set('Cache-Control', 'no-store')
      .json({ data: result });
  };
  return { show };
}
