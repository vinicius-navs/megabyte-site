import { site } from '@/config/site';
import type { ServiceSlug } from '@/config/services';
import { WHATSAPP_MESSAGES } from '@/config/whatsapp';
import type { QuoteRequestPayload } from '@/types/quote';

/** Monta o link oficial do WhatsApp com a mensagem codificada para URL. */
export function buildWhatsAppUrl(
  message: string = WHATSAPP_MESSAGES.default,
  number = site.contact.whatsapp.number,
) {
  const text = message.trim();
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export function whatsAppUrlForService(slug: ServiceSlug) {
  return buildWhatsAppUrl(WHATSAPP_MESSAGES.services[slug]);
}

/** Mensagem de orçamento montada com os dados do formulário (modo WhatsApp). */
export function buildQuoteWhatsAppMessage(values: QuoteRequestPayload, serviceName: string) {
  const email = values.email.trim();
  return [
    WHATSAPP_MESSAGES.quoteIntro,
    '',
    `*Nome:* ${values.name.trim()}`,
    `*Telefone:* ${values.phone.trim()}`,
    ...(email ? [`*E-mail:* ${email}`] : []),
    `*Serviço:* ${serviceName}`,
    '',
    '*Descrição:*',
    values.description.trim(),
  ].join('\n');
}
