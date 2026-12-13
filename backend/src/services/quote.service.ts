import type { Database } from '../config/database.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http-error.js';
import { generateProtocol } from '../utils/protocol.js';
import type { CreateQuoteInput } from '../validators/quote.validator.js';
import type { ServiceCatalogService } from './service-catalog.service.js';

export type QuoteReceipt = {
  protocol: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELED';
  createdAt: Date;
  service: { slug: string; name: string };
};

type Options = { duplicateWindowMinutes: number };

/** Regras de negócio das solicitações de orçamento. */
export function createQuoteService(db: Database, catalog: ServiceCatalogService, options: Options) {
  async function assertNotDuplicate(input: CreateQuoteInput, serviceId: string) {
    if (options.duplicateWindowMinutes <= 0) return;
    const since = new Date(Date.now() - options.duplicateWindowMinutes * 60_000);
    const duplicate = await db.quoteRequest.findFirst({
      where: { phone: input.phone, serviceId, description: input.description, createdAt: { gte: since } },
      select: { id: true },
    });
    if (duplicate) {
      throw new HttpError(
        409,
        'DUPLICATE_REQUEST',
        'Já recebemos uma solicitação igual a esta há poucos minutos. Em breve entraremos em contato.',
      );
    }
  }

  return {
    async create(input: CreateQuoteInput): Promise<QuoteReceipt> {
      const service = await catalog.findActiveBySlug(input.service);
      if (!service) {
        throw new HttpError(422, 'VALIDATION_ERROR', 'Verifique os campos destacados.', {
          service: 'Selecione um serviço válido.',
        });
      }

      await assertNotDuplicate(input, service.id);

      // Protocolo único: em caso (raro) de colisão, tenta novamente.
      for (let attempt = 0; attempt < 5; attempt += 1) {
        try {
          const created = await db.quoteRequest.create({
            data: {
              protocol: generateProtocol(),
              customerName: input.name,
              phone: input.phone,
              email: input.email,
              description: input.description,
              serviceId: service.id,
              consentAt: new Date(),
              source: 'website',
            },
            select: { protocol: true, status: true, createdAt: true },
          });
          return { ...created, service: { slug: service.slug, name: service.name } };
        } catch (error) {
          const isProtocolCollision =
            error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
          if (!isProtocolCollision) throw error;
        }
      }
      throw new HttpError(503, 'SERVICE_UNAVAILABLE', 'Não foi possível registrar agora. Tente novamente.');
    },
  };
}

export type QuoteService = ReturnType<typeof createQuoteService>;
