import { describe, expect, it } from 'vitest';
import { isValidBrazilianPhone, maskBrazilianPhone, normalizeBrazilianPhone } from './phone';

describe('telefone', () => {
  it('aplica a máscara progressivamente', () => {
    expect(maskBrazilianPhone('')).toBe('');
    expect(maskBrazilianPhone('3')).toBe('(3');
    expect(maskBrazilianPhone('349')).toBe('(34) 9');
    expect(maskBrazilianPhone('3438421234')).toBe('(34) 3842-1234');
    expect(maskBrazilianPhone('34988785335')).toBe('(34) 98878-5335');
    expect(maskBrazilianPhone('5534988785335')).toBe('(34) 98878-5335');
    expect(maskBrazilianPhone('349887853359999')).toBe('(34) 98878-5335');
  });

  it('normaliza com as mesmas regras do backend', () => {
    expect(normalizeBrazilianPhone('+55 (34) 98878-5335')).toBe('34988785335');
    expect(normalizeBrazilianPhone('034 98878-5335')).toBe('34988785335');
  });

  it('valida celulares e fixos com DDD', () => {
    expect(isValidBrazilianPhone('(34) 98878-5335')).toBe(true);
    expect(isValidBrazilianPhone('(34) 3842-1234')).toBe(true);
    expect(isValidBrazilianPhone('(34) 8878-5335')).toBe(false);
    expect(isValidBrazilianPhone('98878-5335')).toBe(false);
    expect(isValidBrazilianPhone('(01) 98878-5335')).toBe(false);
  });
});
