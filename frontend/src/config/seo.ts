import { getServiceBySlug, SERVICES } from './services';
import { site } from './site';

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  image?: string;
};

const DEFAULT_TITLE = 'MegaByte | Manutenção e Montagem de Computadores em Monte Carmelo – MG';

/** Metadados por rota — usados pelo componente <Seo> (cliente) e pelo pré-render (build). */
export function getPageMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/';

  if (path === '/') {
    return {
      title: DEFAULT_TITLE,
      description:
        'MegaByte – Soluções Tecnológicas: manutenção de computadores e notebooks, formatação, montagem de PCs, upgrades, diagnóstico técnico e consultoria de peças em Monte Carmelo – MG.',
      path,
    };
  }

  const serviceMatch = path.match(/^\/servicos\/([\w-]+)$/);
  if (serviceMatch) {
    const service = getServiceBySlug(serviceMatch[1]);
    if (service)
      return { title: `${service.seo.title} | MegaByte`, description: service.seo.description, path };
  }

  if (path === '/privacidade') {
    return {
      title: 'Política de Privacidade | MegaByte',
      description:
        'Como a MegaByte – Soluções Tecnológicas trata os dados enviados pelo formulário de orçamento, conforme a LGPD.',
      path,
    };
  }

  return {
    title: 'Página não encontrada | MegaByte',
    description: 'A página que você procura não existe ou foi movida.',
    path,
    noindex: true,
  };
}

/** Rotas públicas indexáveis (sitemap e pré-render). */
export const PUBLIC_ROUTES = ['/', ...SERVICES.map((s) => `/servicos/${s.slug}`), '/privacidade'];

export function absoluteUrl(path: string) {
  return `${site.url}${path === '/' ? '/' : path}`;
}

/** Dados estruturados (schema.org) para negócio local — apenas informações verdadeiras. */
export function getLocalBusinessJsonLd() {
  const sameAs = [site.contact.instagram.url].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#empresa`,
    name: site.legalName,
    alternateName: site.name,
    slogan: site.slogan,
    description: site.description,
    url: `${site.url}/`,
    logo: `${site.url}/brand/logo-megabyte-preta.png`,
    image: `${site.url}/og-image.jpg`,
    telephone: site.contact.whatsapp.tel,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressRegion: site.location.state,
      addressCountry: site.location.country,
      ...(site.location.streetAddress ? { streetAddress: site.location.streetAddress } : {}),
      ...(site.location.postalCode ? { postalCode: site.location.postalCode } : {}),
    },
    areaServed: { '@type': 'City', name: `${site.location.city}, ${site.location.stateName}` },
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de informática',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          url: `${site.url}/servicos/${service.slug}`,
          areaServed: `${site.location.city} – ${site.location.state}`,
        },
      })),
    },
  };
}
