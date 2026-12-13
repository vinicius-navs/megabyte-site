import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

export type Database = InstanceType<typeof PrismaClient>;

/** Cria um PrismaClient com o driver adapter oficial do PostgreSQL. */
export function createPrismaClient(connectionString: string): Database {
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}
