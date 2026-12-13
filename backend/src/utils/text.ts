// Caracteres de controle, exceto \t (09), \n (0A) e \r (0D).
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Remove caracteres de controle (exceto quebra de linha/tab) e normaliza espaços. */
export function sanitizeText(value: string, { multiline = false } = {}): string {
  const withoutControl = value.normalize('NFC').replace(CONTROL_CHARS, '');
  if (!multiline) return withoutControl.replace(/\s+/g, ' ').trim();
  return withoutControl
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Normaliza telefones brasileiros para somente dígitos com DDD.
 * Aceita formatos como "(34) 98878-5335", "+55 34 98878-5335", "034988785335".
 */
export function normalizeBrazilianPhone(value: string): string {
  let digits = value.replace(/\D/g, '');
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) digits = digits.slice(2);
  if (digits.length === 11 || digits.length === 12) {
    // remove zero de operadora/DDD à esquerda (ex.: 034...)
    if (digits.startsWith('0')) digits = digits.slice(1);
  }
  return digits;
}

/** Telefone válido: DDD (11–99) + 8 dígitos (fixo) ou 9 dígitos iniciando em 9 (celular). */
export function isValidBrazilianPhone(digits: string): boolean {
  return /^[1-9][1-9](?:9\d{8}|[2-5]\d{7})$/.test(digits);
}
