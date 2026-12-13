import {
  CircuitBoard,
  MemoryStick,
  MessagesSquare,
  MonitorCog,
  ScanSearch,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

/**
 * Serviços da MegaByte. Os slugs devem coincidir com o seed do backend
 * (backend/prisma/seed-data.ts), pois o formulário envia o slug para a API.
 */
export const SERVICE_SLUGS = [
  'manutencao-de-computadores',
  'formatacao-e-otimizacao',
  'montagem-de-computadores',
  'upgrades',
  'diagnostico-tecnico',
  'consultoria-de-pecas',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
export type ServiceVisualKey = 'fan' | 'install' | 'assembly' | 'upgrade' | 'pulse' | 'nodes';

export type ServiceInfo = {
  slug: ServiceSlug;
  number: string;
  name: string;
  /** Rótulo curto para menus e rodapé. */
  shortName: string;
  description: string;
  icon: LucideIcon;
  visual: ServiceVisualKey;
  /** Situações em que o serviço costuma ser procurado (página do serviço). */
  signs: string[];
  seo: { title: string; description: string };
};

export const SERVICES: ServiceInfo[] = [
  {
    slug: 'manutencao-de-computadores',
    number: '01',
    name: 'Manutenção de computadores',
    shortName: 'Manutenção',
    description:
      'Manutenção preventiva e corretiva para computadores e notebooks, buscando garantir funcionamento adequado e confiabilidade.',
    icon: Wrench,
    visual: 'fan',
    signs: [
      'Computador ou notebook esquentando ou desligando sozinho',
      'Ventoinhas com ruído excessivo',
      'Equipamento sem manutenção há muito tempo',
      'Travamentos durante o uso',
    ],
    seo: {
      title: 'Manutenção de computadores e notebooks em Monte Carmelo – MG',
      description:
        'Manutenção preventiva e corretiva de computadores e notebooks em Monte Carmelo – MG. Solicite um orçamento com a MegaByte.',
    },
  },
  {
    slug: 'formatacao-e-otimizacao',
    number: '02',
    name: 'Formatação e otimização',
    shortName: 'Formatação',
    description:
      'Instalação e configuração de sistemas operacionais, organização e otimização dos equipamentos.',
    icon: MonitorCog,
    visual: 'install',
    signs: [
      'Sistema lento para iniciar ou abrir programas',
      'Erros frequentes ou programas indesejados',
      'Necessidade de reinstalar o sistema operacional',
      'Computador novo que precisa ser configurado',
    ],
    seo: {
      title: 'Formatação de computadores e notebooks em Monte Carmelo – MG',
      description:
        'Formatação, instalação de sistema operacional e otimização de computadores em Monte Carmelo – MG. Fale com a MegaByte.',
    },
  },
  {
    slug: 'montagem-de-computadores',
    number: '03',
    name: 'Montagem de computadores',
    shortName: 'Montagem',
    description: 'Montagem personalizada de computadores para jogos, trabalho, estudos e uso profissional.',
    icon: CircuitBoard,
    visual: 'assembly',
    signs: [
      'Você quer um computador para jogos, trabalho ou estudos',
      'Já tem as peças e precisa da montagem',
      'Busca uma configuração adequada ao seu orçamento',
      'Quer um computador pensado para o seu uso',
    ],
    seo: {
      title: 'Montagem de computadores personalizados em Monte Carmelo – MG',
      description:
        'Montagem de PCs personalizados para jogos, trabalho, estudos e uso profissional em Monte Carmelo – MG. Solicite seu orçamento.',
    },
  },
  {
    slug: 'upgrades',
    number: '04',
    name: 'Upgrades',
    shortName: 'Upgrades',
    description: 'Atualização de componentes para melhorar o desempenho dos equipamentos.',
    icon: MemoryStick,
    visual: 'upgrade',
    signs: [
      'Computador lento para as tarefas do dia a dia',
      'Pouco espaço de armazenamento',
      'Memória insuficiente para os seus programas',
      'Jogos ou aplicativos exigindo mais desempenho',
    ],
    seo: {
      title: 'Upgrade de computadores em Monte Carmelo – MG',
      description:
        'Upgrade de memória, armazenamento e outros componentes para melhorar o desempenho do seu computador em Monte Carmelo – MG.',
    },
  },
  {
    slug: 'diagnostico-tecnico',
    number: '05',
    name: 'Diagnóstico técnico',
    shortName: 'Diagnóstico',
    description: 'Identificação de problemas e possíveis falhas de hardware e software.',
    icon: ScanSearch,
    visual: 'pulse',
    signs: [
      'Computador não liga ou reinicia sozinho',
      'Telas de erro ou travamentos frequentes',
      'Ruídos, aquecimento ou falhas sem causa aparente',
      'Dúvida se o conserto vale a pena',
    ],
    seo: {
      title: 'Diagnóstico técnico de computadores em Monte Carmelo – MG',
      description:
        'Diagnóstico de falhas de hardware e software em computadores e notebooks em Monte Carmelo – MG. Fale com a MegaByte.',
    },
  },
  {
    slug: 'consultoria-de-pecas',
    number: '06',
    name: 'Consultoria de peças',
    shortName: 'Consultoria',
    description:
      'Orientação na escolha de componentes, considerando compatibilidade, desempenho e orçamento disponível.',
    icon: MessagesSquare,
    visual: 'nodes',
    signs: [
      'Vai comprar peças e quer evitar incompatibilidades',
      'Quer o melhor desempenho dentro do orçamento',
      'Precisa decidir entre fazer upgrade ou trocar o equipamento',
      'Tem dúvidas sobre especificações técnicas',
    ],
    seo: {
      title: 'Consultoria na escolha de peças de computador em Monte Carmelo – MG',
      description:
        'Orientação na escolha de peças considerando compatibilidade, desempenho e orçamento. Consultoria MegaByte em Monte Carmelo – MG.',
    },
  },
];

export function getServiceBySlug(slug: string | undefined): ServiceInfo | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

/** Opções do formulário (o backend é a fonte final; ver hook useServiceOptions). */
export const FALLBACK_SERVICE_OPTIONS = [
  ...SERVICES.map((service) => ({ slug: service.slug as string, name: service.name })),
  { slug: 'outro', name: 'Outro assunto' },
];
