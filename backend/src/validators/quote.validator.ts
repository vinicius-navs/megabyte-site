import { z } from 'zod';
import { isValidBrazilianPhone, normalizeBrazilianPhone, sanitizeText } from '../utils/text.js';

export const QUOTE_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  emailMax: 254,
  descriptionMin: 10,
  descriptionMax: 2000,
} as const;

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}' .-]*$/u;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Validação autoritativa do formulário de orçamento.
 * O frontend valida as mesmas regras para dar feedback imediato,
 * mas somente esta validação é confiável.
 */
export const createQuoteSchema = z
  .object({
    name: z
      .string({ error: 'Informe seu nome.' })
      .transform((value) => sanitizeText(value))
      .pipe(
        z
          .string()
          .min(QUOTE_LIMITS.nameMin, { error: 'Informe seu nome.' })
          .max(QUOTE_LIMITS.nameMax, { error: `Use no máximo ${QUOTE_LIMITS.nameMax} caracteres.` })
          .regex(NAME_PATTERN, { error: 'Use apenas letras no nome.' }),
      ),
    phone: z
      .string({ error: 'Informe seu telefone ou WhatsApp.' })
      .max(30, { error: 'Telefone inválido.' })
      .transform(normalizeBrazilianPhone)
      .refine(isValidBrazilianPhone, { error: 'Informe um telefone válido com DDD.' }),
    email: z
      .string()
      .max(QUOTE_LIMITS.emailMax, { error: 'E-mail muito longo.' })
      .transform((value) => value.trim().toLowerCase())
      .pipe(z.union([z.literal(''), z.email({ error: 'Informe um e-mail válido.' })]))
      .optional()
      .transform((value) => (value ? value : null)),
    service: z
      .string({ error: 'Selecione o serviço desejado.' })
      .trim()
      .min(1, { error: 'Selecione o serviço desejado.' })
      .max(80)
      .regex(SLUG_PATTERN, { error: 'Serviço inválido.' }),
    description: z
      .string({ error: 'Descreva sua necessidade.' })
      .transform((value) => sanitizeText(value, { multiline: true }))
      .pipe(
        z
          .string()
          .min(QUOTE_LIMITS.descriptionMin, {
            error: `Descreva sua necessidade com pelo menos ${QUOTE_LIMITS.descriptionMin} caracteres.`,
          })
          .max(QUOTE_LIMITS.descriptionMax, {
            error: `Use no máximo ${QUOTE_LIMITS.descriptionMax} caracteres.`,
          }),
      ),
    consent: z.literal(true, { error: 'É preciso concordar com o uso dos dados para contato.' }),
    /** Honeypot: campo invisível para pessoas; robôs costumam preenchê-lo. */
    website: z.string().max(200).optional(),
  })
  .strict();

export type CreateQuoteInput = z.output<typeof createQuoteSchema>;

/** Converte erros do Zod em um mapa campo → primeira mensagem. */
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.code === 'unrecognized_keys' ? '_form' : String(issue.path[0] ?? '_form');
    if (!fields[key])
      fields[key] = issue.code === 'unrecognized_keys' ? 'Campos não permitidos.' : issue.message;
  }
  return fields;
}
