import cors, { type CorsOptions } from 'cors';
import type { RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import { HttpError } from '../utils/http-error.js';

/** CORS restrito às origens configuradas em CORS_ORIGINS. */
export function corsMiddleware(allowedOrigins: string[]): RequestHandler {
  const options: CorsOptions = {
    origin(origin, callback) {
      // Requisições sem Origin (mesma origem via proxy, curl, health checks) são permitidas.
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'X-Request-Id'],
    exposedHeaders: ['X-Request-Id', 'RateLimit', 'RateLimit-Policy', 'Retry-After'],
    maxAge: 600,
  };
  return cors(options);
}

/** Limitador de requisições com resposta JSON padronizada. */
export function createRateLimiter({
  windowMs,
  limit,
  message,
}: {
  windowMs: number;
  limit: number;
  message: string;
}) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_req, res, _next, options) => {
      res.status(options.statusCode).json({ error: { code: 'RATE_LIMITED', message } });
    },
  });
}

/** Exige Content-Type: application/json em requisições com corpo. */
export const requireJson: RequestHandler = (req, _res, next) => {
  if (!req.is('application/json')) {
    return next(new HttpError(415, 'UNSUPPORTED_MEDIA_TYPE', 'Envie os dados no formato JSON.'));
  }
  next();
};
