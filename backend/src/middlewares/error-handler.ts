import type { ErrorRequestHandler, RequestHandler } from 'express';
import { HttpError } from '../utils/http-error.js';
import type { Logger } from '../utils/logger.js';

export const notFound: RequestHandler = (_req, _res, next) => {
  next(new HttpError(404, 'NOT_FOUND', 'Recurso não encontrado.'));
};

type BodyParserError = Error & { type?: string; status?: number };

/** Tratamento centralizado: respostas consistentes e sem vazamento de detalhes internos. */
export function errorHandler(logger: Logger): ErrorRequestHandler {
  return (error: unknown, _req, res, _next) => {
    const requestId = res.locals['requestId'] as string | undefined;

    let httpError: HttpError;
    if (error instanceof HttpError) {
      httpError = error;
    } else if ((error as BodyParserError)?.type === 'entity.parse.failed') {
      httpError = new HttpError(400, 'INVALID_JSON', 'JSON inválido.');
    } else if ((error as BodyParserError)?.type === 'entity.too.large') {
      httpError = new HttpError(413, 'PAYLOAD_TOO_LARGE', 'Conteúdo muito grande.');
    } else {
      logger.error('unhandled_error', {
        requestId,
        name: (error as Error)?.name,
        message: (error as Error)?.message,
        stack: (error as Error)?.stack,
      });
      httpError = new HttpError(
        500,
        'INTERNAL_ERROR',
        'Ocorreu um erro inesperado. Tente novamente em instantes.',
      );
    }

    if (httpError.status >= 500 && error instanceof HttpError) {
      logger.error('http_error', { requestId, code: httpError.code, message: httpError.message });
    }

    if (res.headersSent) return;
    res.status(httpError.status).json({
      error: {
        code: httpError.code,
        message: httpError.message,
        ...(httpError.fields ? { fields: httpError.fields } : {}),
        ...(requestId ? { requestId } : {}),
      },
    });
  };
}
