import type { ServiceSlug } from './services';

/**
 * Mensagens pré-preenchidas do WhatsApp. Centralizadas aqui para facilitar ajustes.
 * A codificação para URL é feita em `utils/whatsapp.ts`.
 */
export const WHATSAPP_MESSAGES = {
  default: 'Olá! Conheci a MegaByte pelo site e gostaria de solicitar um orçamento.',
  services: {
    'manutencao-de-computadores': 'Olá! Gostaria de solicitar um orçamento para manutenção de computador.',
    'formatacao-e-otimizacao': 'Olá! Gostaria de solicitar um orçamento para formatação e otimização.',
    'montagem-de-computadores': 'Olá! Tenho interesse em montar um computador personalizado.',
    upgrades: 'Olá! Gostaria de informações sobre upgrades para meu computador.',
    'diagnostico-tecnico': 'Olá! Gostaria de solicitar um diagnóstico técnico para meu equipamento.',
    'consultoria-de-pecas': 'Olá! Gostaria de ajuda para escolher peças para meu computador.',
  } satisfies Record<ServiceSlug, string>,
  /** Abertura da mensagem montada pelo formulário quando ele envia pelo WhatsApp. */
  quoteIntro: 'Olá! Vim pelo site da MegaByte e gostaria de solicitar um orçamento.',
  afterQuote: (protocol: string) =>
    `Olá! Acabei de enviar uma solicitação de orçamento pelo site (protocolo ${protocol}).`,
} as const;
