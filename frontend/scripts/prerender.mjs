/**
 * Pré-renderização estática (executada no fim de `npm run build`).
 *
 * Para cada rota pública gera dist/<rota>/index.html já com o conteúdo e os
 * metadados (title, description, Open Graph, JSON-LD). Também gera 404.html,
 * sitemap.xml e robots.txt com a URL definida em VITE_SITE_URL.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const { render, PUBLIC_ROUTES, SITE_URL, SITE_URL_IS_PLACEHOLDER } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const HEAD_BLOCK = /<!--app-head:start-->[\s\S]*?<!--app-head:end-->/;
if (!HEAD_BLOCK.test(template) || !template.includes('<div id="root"><!--app-html--></div>')) {
  throw new Error(
    'index.html sem os marcadores <!--app-head:start/end--> ou <div id="root"><!--app-html--></div>.',
  );
}

/**
 * `marker` registra no HTML qual rota foi pré-renderizada: o navegador só hidrata
 * quando ela corresponde ao endereço aberto (ver src/main.tsx).
 */
function buildPage(url, marker = url) {
  const { html, head } = render(url);
  // Funções de substituição evitam que "$" no conteúdo seja interpretado pelo replace.
  return template
    .replace(HEAD_BLOCK, () => head)
    .replace('<div id="root">', () => `<div id="root" data-prerendered="${marker}">`)
    .replace('<!--app-html-->', () => html);
}

async function writePage(relativeFile, content) {
  const file = path.join(distDir, relativeFile);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content, 'utf8');
  console.log(`  ✓ ${relativeFile}`);
}

console.log('Pré-renderizando páginas…');
// URLs limpas: /servicos/upgrades → servicos/upgrades.html (servido sem redirecionamento).
for (const route of PUBLIC_ROUTES) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  await writePage(file, buildPage(route));
}
await writePage('404.html', buildPage('/404', '404'));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PUBLIC_ROUTES.map(
  (route) => `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${today}</lastmod>
    <priority>${route === '/' ? '1.0' : route.startsWith('/servicos/') ? '0.8' : '0.3'}</priority>
  </url>`,
).join('\n')}
</urlset>
`;
await writePage('sitemap.xml', sitemap);
await writePage('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });

if (SITE_URL_IS_PLACEHOLDER) {
  console.warn(
    `\n⚠ VITE_SITE_URL não definida: canonical, Open Graph e sitemap usam o placeholder ${SITE_URL}.` +
      '\n  Defina o domínio oficial em frontend/.env (ou na variável de ambiente do build) antes de publicar.\n',
  );
}
console.log('Pré-renderização concluída.');
