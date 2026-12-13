import type { RequestHandler } from 'express';
import type { ServiceCatalogService } from '../services/service-catalog.service.js';

export function createServiceController(catalog: ServiceCatalogService) {
  const list: RequestHandler = async (_req, res) => {
    const services = await catalog.listActive();
    res.set('Cache-Control', 'public, max-age=300').json({ data: services });
  };
  return { list };
}
