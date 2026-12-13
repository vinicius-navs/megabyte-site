import type { Database } from '../config/database.js';

export type PublicService = { slug: string; name: string; summary: string };

/** Regras de negócio do catálogo de serviços (somente dados públicos). */
export function createServiceCatalogService(db: Database) {
  return {
    async listActive(): Promise<PublicService[]> {
      return db.service.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
        select: { slug: true, name: true, summary: true },
      });
    },

    async findActiveBySlug(slug: string) {
      return db.service.findFirst({
        where: { slug, isActive: true },
        select: { id: true, slug: true, name: true },
      });
    },
  };
}

export type ServiceCatalogService = ReturnType<typeof createServiceCatalogService>;
