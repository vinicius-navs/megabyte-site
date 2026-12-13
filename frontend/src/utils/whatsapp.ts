import { site } from '@/config/site';
import type { ServiceSlug } from '@/config/services';
import { WHATSAPP_MESSAGES } from '@/config/whatsapp';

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
