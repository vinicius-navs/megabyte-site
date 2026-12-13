/**
 * ============================================================================
 *  DADOS DA EMPRESA — fonte única para todo o site.
 *  Altere aqui (ou via variáveis de ambiente VITE_*) para atualizar o site.
 *
 *  Itens marcados com "PENDENTE" ainda não foram informados pela MegaByte e,
 *  enquanto vazios, NÃO são exibidos como links (o site mostra "Em breve").
 * ============================================================================
 */

const env = import.meta.env;

/** Formata 5534988785335 → (34) 98878-5335 */
export function formatBrazilianPhone(international: string): string {
  const digits = international.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');
  if (digits.length === 11) return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  if (digits.length === 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return international;
}

const whatsappNumber = (env.VITE_WHATSAPP_NUMBER || '5534988785335').replace(/\D/g, '');

export const site = {
  name: 'MegaByte',
  legalName: 'MegaByte – Soluções Tecnológicas',
  tagline: 'Soluções Tecnológicas',
  slogan: 'Qualidade, confiança e preço justo.',
  description:
    'Manutenção de computadores e notebooks, formatação, montagem de PCs, upgrades, diagnóstico técnico e consultoria de peças em Monte Carmelo – MG.',

  /** URL pública do site (sem barra no final). PENDENTE: defina VITE_SITE_URL com o domínio oficial. */
  url: (env.VITE_SITE_URL || 'https://www.seudominio.com.br').replace(/\/+$/, ''),

  location: {
    city: 'Monte Carmelo',
    state: 'MG',
    stateName: 'Minas Gerais',
    country: 'BR',
    label: 'Monte Carmelo – MG',
    /** Centro aproximado do município (fonte: IBGE/Wikipédia). */
    coordinates: { latitude: -18.7267, longitude: -47.4994, label: '18°43′ S · 47°30′ W' },
    /** Endereço do estabelecimento. PENDENTE: bairro e CEP. */
    streetAddress: 'Rua José Avelino, 757',
    postalCode: '',
    /** Link para abrir o endereço no Google Maps. */
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Rua José Avelino, 757, Monte Carmelo - MG')}`,
  },

  contact: {
    whatsapp: {
      /** Formato internacional, somente dígitos (usado nos links wa.me). */
      number: whatsappNumber,
      display: formatBrazilianPhone(whatsappNumber),
      tel: `+${whatsappNumber}`,
    },
    instagram: {
      url: env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/mega.byt3/',
      handle: env.VITE_INSTAGRAM_HANDLE || '@mega.byt3',
    },
    /** PENDENTE: e-mail comercial. */
    email: env.VITE_CONTACT_EMAIL || '',
  },
} as const;

export type Site = typeof site;
