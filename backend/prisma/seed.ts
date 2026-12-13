import 'dotenv/config';
import { createPrismaClient } from '../src/config/database.js';
import { SERVICE_SEED } from './seed-data.js';

/** Idempotente: pode ser executado várias vezes sem duplicar registros. */
export async function seedServices(databaseUrl = process.env['DATABASE_URL']) {
  if (!databaseUrl) throw new Error('DATABASE_URL não definida.');
  const prisma = createPrismaClient(databaseUrl);
  try {
    for (const [index, service] of SERVICE_SEED.entries()) {
      await prisma.service.upsert({
        where: { slug: service.slug },
        update: { name: service.name, summary: service.summary, sortOrder: index },
        create: { ...service, sortOrder: index },
      });
    }
    return SERVICE_SEED.length;
  } finally {
    await prisma.$disconnect();
  }
}

const isDirectRun = process.argv[1]?.replace(/\\/g, '/').endsWith('prisma/seed.ts');
if (isDirectRun) {
  seedServices()
    .then((count) => console.log(`Seed concluído: ${count} serviços.`))
    .catch((error: unknown) => {
      console.error('Falha no seed:', error);
      process.exitCode = 1;
    });
}
