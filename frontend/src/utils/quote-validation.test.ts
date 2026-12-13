import { describe, expect, it } from 'vitest';
import type { QuoteRequestPayload } from '@/types/quote';
import { validateQuote } from './quote-validation';

const valid: QuoteRequestPayload = {
  name: 'Maria José da Silva',
  phone: '(34) 98878-5335',
  email: '',
  service: 'upgrades',
  description: 'Quero trocar o HD por um SSD no meu notebook.',
  consent: true,
  website: '',
};

describe('validação do formulário', () => {
  it('aceita dados válidos (e-mail opcional)', () => {
    expect(validateQuote(valid)).toEqual({});
    expect(validateQuote({ ...valid, email: 'maria@exemplo.com.br' })).toEqual({});
  });

  it('aponta cada campo obrigatório', () => {
    const errors = validateQuote({
      ...valid,
      name: '',
      phone: '',
      service: '',
      description: '',
      consent: false,
    });
    expect(errors.name).toBe('Informe seu nome.');
    expect(errors.phone).toBe('Informe seu telefone ou WhatsApp.');
    expect(errors.service).toBe('Selecione o serviço desejado.');
    expect(errors.description).toMatch(/pelo menos 10 caracteres/);
    expect(errors.consent).toMatch(/concordar/);
  });

  it('rejeita formatos inválidos', () => {
    expect(validateQuote({ ...valid, name: 'Maria123' }).name).toBe('Use apenas letras no nome.');
    expect(validateQuote({ ...valid, phone: '1234' }).phone).toBe('Informe um telefone válido com DDD.');
    expect(validateQuote({ ...valid, email: 'maria@' }).email).toBe('Informe um e-mail válido.');
    expect(validateQuote({ ...valid, description: 'x'.repeat(2001) }).description).toMatch(/no máximo 2000/);
  });
});
