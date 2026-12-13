import 'dotenv/config';
import { createApp } from './app.js';
import { createPrismaClient } from './config/database.js';
import { loadEnv } from './config/env.js';
import { createLogger } from './utils/logger.js';

const env = loadEnv();
const logger = createLogger(env.LOG_LEVEL);
const db = createPrismaClient(env.DATABASE_URL);
const app = createApp({ env, db, logger });

const server = app.listen(env.PORT, env.HOST, (error?: Error) => {
  if (error) {
    logger.error('Falha ao iniciar a API', { message: error.message });
    process.exit(1);
  }
  logger.info('API da MegaByte em execução', {
    url: `http://localhost:${env.PORT}/api/v1`,
    env: env.NODE_ENV,
  });
});

let shuttingDown = false;
async function shutdown(signal: string) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info('Encerrando a API', { signal });
  server.close(async () => {
    await db.$disconnect();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('unhandledRejection', (reason) => {
  logger.error('unhandledRejection', { reason: String(reason) });
});
