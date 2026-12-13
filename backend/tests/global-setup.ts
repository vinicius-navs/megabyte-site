import 'dotenv/config';
import { execSync } from 'node:child_process';
import { seedServices } from '../prisma/seed.js';

/** Aplica as migrations e o seed no banco de TESTES antes da suíte. */
export default async function setup() {
  const url = process.env['TEST_DATABASE_URL'];
  if (!url) {
    throw new Error(
      'TEST_DATABASE_URL não definida. Configure um banco exclusivo para testes no backend/.env (veja .env.example).',
    );
  }
  if (url === process.env['DATABASE_URL']) {
    throw new Error('TEST_DATABASE_URL não pode ser igual a DATABASE_URL (os testes apagam dados).');
  }
  execSync('npx prisma migrate deploy', {
    stdio: 'pipe',
    env: { ...process.env, DATABASE_URL: url },
  });
  await seedServices(url);
}
