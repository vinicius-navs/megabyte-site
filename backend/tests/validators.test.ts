import { describe, expect, it } from 'vitest';
import { generateProtocol } from '../src/utils/protocol.js';
import { isValidBrazilianPhone, normalizeBrazilianPhone, sanitizeText } from '../src/utils/text.js';
import { createQuoteSchema } from '../src/validators/quote.validator.js';
import { validQuote } from './helpers.js';

describe('normalizeBrazilianPhone / isValidBrazilianPhone', () => {
  it.each([
    ['(34) 98878-5335', '34988785335'],
    ['+55 34 98878-5335', '34988785335'],
    ['034 98878-5335', '34988785335'],
    ['34 3842-1234', '3438421234'],
    ['5534988785335', '34988785335'],
  ])('%s → %s', (input, expected) => {
    const digits = normalizeBrazilianPhone(input);
    expect(digits).toBe(expected);
    expect(isValidBrazilianPhone(digits)).toBe(true);
  });

  it.each(['123', '00 98878-5335', '34 18878-5335', '(34) 8878-53355'])('rejeita %s', (input) => {
    expect(isValidBrazilianPhone(normalizeBrazilianPhone(input))).toBe(false);
  });
});

describe('sanitizeText', () => {
  it('remove caracteres de controle e espaços excedentes', () => {
    expect(sanitizeText('  Maria\u0000   da  Silva ')).toBe('Maria da Silva');
  });
  it('preserva quebras de linha em textos multilinha', () => {
    expect(sanitizeText('Linha 1\r\n\r\n\r\nLinha   2', { multiline: true })).toBe('Linha 1\n\nLinha 2');
  });
});

describe('createQuoteSchema', () => {
  it('normaliza os dados válidos', () => {
    const parsed = createQuoteSchema.parse(validQuote());
    expect(parsed).toMatchObject({ phone: '34988776655', email: 'maria@example.com', consent: true });
  });

  it('exige consentimento', () => {
    const result = createQuoteSchema.safeParse({ ...validQuote(), consent: false });
    expect(result.success).toBe(false);
  });

  it('aceita nomes com acentos e apóstrofo', () => {
    expect(createQuoteSchema.safeParse({ ...validQuote(), name: "João D'Ávila" }).success).toBe(true);
  });
});

describe('generateProtocol', () => {
  it('gera códigos no formato MB-XXXXXX sem caracteres ambíguos', () => {
    for (let i = 0; i < 200; i += 1) expect(generateProtocol()).toMatch(/^MB-[2-9A-HJKMNP-TV-Z]{6}$/);
  });
});
