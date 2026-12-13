import type { RequestHandler } from 'express';
import type { QuoteService } from '../services/quote.service.js';
import { HttpError } from '../utils/http-error.js';
import type { Logger } from '../utils/logger.js';
import type { CreateQuoteInput } from '../validators/quote.validator.js';

export function createQuoteController(quotes: QuoteService, logger: Logger) {
  const create: RequestHandler = async (req, res) => {
    const input = req.body as CreateQuoteInput;

    // Honeypot preenchido: provável robô. Nada é salvo e nenhuma confirmação é dada.
    if (input.website && input.website.trim() !== '') {
      logger.warn('honeypot_triggered', { requestId: res.locals['requestId'] });
      throw new HttpError(400, 'BAD_REQUEST', 'Não foi possível processar a solicitação.');
    }

    const receipt = await quotes.create(input);
    logger.info('quote_created', { requestId: res.locals['requestId'], protocol: receipt.protocol });

    // Retorna apenas dados não sensíveis (nenhum dado pessoal é ecoado).
    res.status(201).set('Cache-Control', 'no-store').json({ data: receipt });
  };
  return { create };
}
