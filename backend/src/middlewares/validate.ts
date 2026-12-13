import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';
import { HttpError } from '../utils/http-error.js';
import { toFieldErrors } from '../validators/quote.validator.js';

/** Valida e normaliza `req.body`. Em caso de erro, responde 422 com erros por campo. */
export function validateBody(schema: ZodType): RequestHandler {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body ?? {});
    if (!result.success) {
      return next(
        new HttpError(
          422,
          'VALIDATION_ERROR',
          'Verifique os campos destacados.',
          toFieldErrors(result.error),
        ),
      );
    }
    req.body = result.data;
    next();
  };
}
