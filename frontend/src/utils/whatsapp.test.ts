import { describe, expect, it } from 'vitest';
import { WHATSAPP_MESSAGES } from '@/config/whatsapp';
import { SERVICE_SLUGS } from '@/config/services';
import { buildQuoteWhatsAppMessage, buildWhatsAppUrl, whatsAppUrlForService } from './whatsapp';

describe('links do WhatsApp', () => {
  it('usa o número oficial e a mensagem padrão codificada', () => {
    const url = new URL(buildWhatsAppUrl());
    expect(url.origin + url.pathname).toBe('https://wa.me/5534988785335');
    expect(url.searchParams.get('text')).toBe(
      'Olá! Conheci a MegaByte pelo site e gostaria de solicitar um orçamento.',
    );
    // Acentos e espaços precisam estar codificados na URL final.
    expect(buildWhatsAppUrl()).toContain('Ol%C3%A1!%20Conheci');
  });

  it('tem mensagem específica para cada serviço', () => {
    for (const slug of SERVICE_SLUGS) {
      const url = new URL(whatsAppUrlForService(slug));
      expect(url.searchParams.get('text')).toBe(WHATSAPP_MESSAGES.services[slug]);
    }
    expect(new URL(whatsAppUrlForService('montagem-de-computadores')).searchParams.get('text')).toBe(
      'Olá! Tenho interesse em montar um computador personalizado.',
    );
  });

  it('codifica caracteres especiais sem quebrar a URL', () => {
    const url = buildWhatsAppUrl('Peças & upgrade #1? 100%');
    expect(url).toBe('https://wa.me/5534988785335?text=Pe%C3%A7as%20%26%20upgrade%20%231%3F%20100%25');
  });

  it('omite o texto quando a mensagem é vazia', () => {
    expect(buildWhatsAppUrl('   ')).toBe('https://wa.me/5534988785335');
  });
});

describe('mensagem do formulário pelo WhatsApp', () => {
  it('inclui os campos preenchidos e omite o e-mail vazio', () => {
    const values = {
      name: '  Maria  ',
      phone: '(34) 98878-5335',
      email: '',
      service: 'upgrades',
      description: 'Trocar o HD por SSD.',
      consent: true,
      website: '',
    };
    const text = buildQuoteWhatsAppMessage(values, 'Upgrades');
    expect(text.split('\n')[0]).toBe(WHATSAPP_MESSAGES.quoteIntro);
    expect(text).toContain('*Nome:* Maria\n');
    expect(text).toContain('*Serviço:* Upgrades');
    expect(text).not.toContain('E-mail');
    expect(buildQuoteWhatsAppMessage({ ...values, email: 'maria@exemplo.com' }, 'Upgrades')).toContain(
      '*E-mail:* maria@exemplo.com',
    );
  });
});
