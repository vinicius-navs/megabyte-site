import { randomInt } from 'node:crypto';

// Alfabeto sem caracteres ambíguos (0/O, 1/I/L, U).
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTVWXYZ';

/** Gera um protocolo curto e legível, ex.: MB-7K2Q9D. */
export function generateProtocol(length = 6): string {
  let code = '';
  for (let i = 0; i < length; i += 1) code += ALPHABET[randomInt(ALPHABET.length)];
  return `MB-${code}`;
}
