/**
 * Entrada de renderização no servidor (usada apenas no build — scripts/prerender.mjs).
 * Gera o HTML estático de cada rota para SEO, desempenho (LCP) e funcionamento sem JavaScript.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { absoluteUrl, getLocalBusinessJsonLd, getPageMeta, PUBLIC_ROUTES } from './config/seo';
import { getServiceBySlug } from './config/services';
import { site } from './config/site';
import { ROUTER_BASENAME } from './utils/base-path';

export { PUBLIC_ROUTES };
export const SITE_URL = site.url;
export const SITE_URL_IS_PLACEHOLDER = !import.meta.env.VITE_SITE_URL;

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** JSON seguro dentro de <script> (evita fechar a tag com "</"). */
function jsonLd(data: unknown) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

function structuredData(path: string) {
  if (path === '/') {
    return [
      getLocalBusinessJsonLd(),
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.legalName,
        url: `${site.url}/`,
        inLanguage: 'pt-BR',
      },
    ];
  }
  const slug = path.match(/^\/servicos\/([\w-]+)$/)?.[1];
  const service = getServiceBySlug(slug);
  if (service) {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: absoluteUrl(path),
        areaServed: { '@type': 'City', name: `${site.location.city}, ${site.location.stateName}` },
        provider: { '@type': 'LocalBusiness', '@id': `${site.url}/#empresa`, name: site.legalName },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${site.url}/#servicos` },
          { '@type': 'ListItem', position: 3, name: service.name, item: absoluteUrl(path) },
        ],
      },
    ];
  }
  return [];
}

function renderHead(url: string) {
  const meta = getPageMeta(url);
  const canonical = absoluteUrl(meta.path);
  const image = `${site.url}${meta.image ?? '/og-image.jpg'}`;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    meta.noindex ? '' : `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${escapeHtml(site.legalName)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(`${site.legalName} — ${site.slogan}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<meta name="geo.region" content="BR-${site.location.state}" />`,
    `<meta name="geo.placename" content="${escapeHtml(site.location.city)}" />`,
    ...structuredData(meta.path).map(jsonLd),
  ];
  return tags.filter(Boolean).join('\n    ');
}

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter basename={ROUTER_BASENAME || undefined} location={`${ROUTER_BASENAME}${url}`}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, head: renderHead(url) };
}
