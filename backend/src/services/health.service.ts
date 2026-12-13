import type { Database } from '../config/database.js';

export function createHealthService(db: Database) {
  return {
    async check() {
      let database: 'up' | 'down' = 'up';
      try {
        await db.$queryRaw`SELECT 1`;
      } catch {
        database = 'down';
      }
      return {
        status: database === 'up' ? ('ok' as const) : ('degraded' as const),
        database,
        uptime: Math.round(process.uptime()),
        timestamp: new Date().toISOString(),
      };
    },
  };
}

export type HealthService = ReturnType<typeof createHealthService>;
