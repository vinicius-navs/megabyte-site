/**
 * PostgreSQL local SEM Docker (opcional), usando binários oficiais empacotados
 * pelo pacote `embedded-postgres`. Útil em máquinas sem Docker.
 *
 *   npm run db:local          → inicia o servidor (Ctrl+C para parar)
 *
 * Cria os bancos `megabyte` (desenvolvimento) e `megabyte_test` (testes).
 * Os dados ficam em backend/.local-postgres (ignorado pelo Git).
 * Credenciais APENAS para desenvolvimento local.
 */
import EmbeddedPostgres from 'embedded-postgres';
import { existsSync } from 'node:fs';
import path from 'node:path';

const databaseDir = path.resolve('.local-postgres');
const port = Number(process.env.LOCAL_PG_PORT ?? 5432);
const user = process.env.LOCAL_PG_USER ?? 'megabyte';
const password = process.env.LOCAL_PG_PASSWORD ?? 'megabyte';

const pg = new EmbeddedPostgres({
  databaseDir,
  port,
  user,
  password,
  persistent: true,
  initdbFlags: ['--encoding=UTF8', '--locale=C'],
  onLog: () => {},
  onError: (message) => {
    const text = String(message);
    if (/error|fatal/i.test(text)) console.error(text.trim());
  },
});

if (!existsSync(path.join(databaseDir, 'PG_VERSION'))) {
  console.log('Inicializando cluster PostgreSQL local...');
  await pg.initialise();
}

await pg.start();

for (const name of ['megabyte', 'megabyte_test']) {
  try {
    await pg.createDatabase(name);
    console.log(`Banco "${name}" criado.`);
  } catch {
    // já existe
  }
}

console.log(`PostgreSQL local em execução: postgresql://${user}:***@localhost:${port}/megabyte`);
console.log('Pressione Ctrl+C para encerrar.');

let stopping = false;
async function stop() {
  if (stopping) return;
  stopping = true;
  await pg.stop();
  process.exit(0);
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
setInterval(() => {}, 1 << 30);
