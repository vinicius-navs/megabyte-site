export type NavItem = { id: string; label: string; href: string };

/** Seções da página inicial (âncoras). */
export const NAV_ITEMS: NavItem[] = [
  { id: 'sobre', label: 'Sobre', href: '/#sobre' },
  { id: 'servicos', label: 'Serviços', href: '/#servicos' },
  { id: 'diferenciais', label: 'Diferenciais', href: '/#diferenciais' },
  { id: 'como-funciona', label: 'Como funciona', href: '/#como-funciona' },
  { id: 'contato', label: 'Contato', href: '/#contato' },
];
