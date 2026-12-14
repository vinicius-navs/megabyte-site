/**
 * Para onde vai o formulário de orçamento.
 *
 * - "api" (padrão): envia ao backend, que valida e grava no PostgreSQL e devolve um protocolo.
 * - "whatsapp": para hospedagem somente estática (ex.: GitHub Pages), onde não há backend.
 *   O formulário valida os dados e abre o WhatsApp com a mensagem pronta; nada é gravado.
 */
export type QuoteChannel = 'api' | 'whatsapp';

export const QUOTE_CHANNEL: QuoteChannel =
  import.meta.env.VITE_QUOTE_CHANNEL === 'whatsapp' ? 'whatsapp' : 'api';
