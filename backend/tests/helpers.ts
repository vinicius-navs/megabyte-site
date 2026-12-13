import 'dotenv/config';
import { createApp } from '../src/app.js';
import { createPrismaClient } from '../src/config/database.js';
import { loadEnv } from '../src/config/env.js';
import { createLogger } from '../src/utils/logger.js';

const TEST_DATABASE_URL = process.env['TEST_DATABASE_URL'] ?? '';

/** Cria a aplicação conectada ao banco de testes, com overrides de configuração. */
export function buildTestApp(overrides: Record<string, string> = {}) {
  const env = loadEnv({
    ...process.env,
    NODE_ENV: 'test',
    DATABASE_URL: TEST_DATABASE_URL,
    LOG_LEVEL: 'silent',
    CORS_ORIGINS: 'http://localhost:5173',
    ...overrides,
  });
  const db = createPrismaClient(TEST_DATABASE_URL);
  const app = createApp({ env, db, logger: createLogger('silent') });
  return { app, db };
}

export const validQuote = () => ({
  name: 'Maria da Silva',
  phone: '(34) 98877-6655',
  email: 'Maria@Example.com ',
  service: 'formatacao-e-otimizacao',
  description: 'Meu notebook está muito lento e gostaria de formatar.',
  consent: true,
  website: '',
});
