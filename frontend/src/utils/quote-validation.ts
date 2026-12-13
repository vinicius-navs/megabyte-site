import * as z from 'zod/mini';
import type { QuoteRequestPayload } from '@/types/quote';
import { isValidBrazilianPhone } from './phone';

/**
 * Validação no navegador para feedback imediato.
 * Espelha as regras do backend (backend/src/validators/quote.validator.ts),
 * que continua sendo a validação autoritativa.
 */
export const QUOTE_LIMITS = {
  nameMax: 120,
  descriptionMin: 10,
  descriptionMax: 2000,
  emailMax: 254,
} as const;

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}' .-]*$/u;
const EMAIL = z.email();

export const quoteFormSchema = z.object({
  name: z
    .string()
    .check(
      z.trim(),
      z.minLength(2, { error: 'Informe seu nome.' }),
      z.maxLength(QUOTE_LIMITS.nameMax, { error: `Use no máximo ${QUOTE_LIMITS.nameMax} caracteres.` }),
      z.regex(NAME_PATTERN, { error: 'Use apenas letras no nome.' }),
    ),
  phone: z.string().check(
    z.trim(),
    z.minLength(1, { error: 'Informe seu telefone ou WhatsApp.' }),
    z.refine((value) => value === '' || isValidBrazilianPhone(value), {
      error: 'Informe um telefone válido com DDD.',
    }),
  ),
  email: z.string().check(
    z.trim(),
    z.maxLength(QUOTE_LIMITS.emailMax, { error: 'E-mail muito longo.' }),
    z.refine((value) => value === '' || EMAIL.safeParse(value).success, {
      error: 'Informe um e-mail válido.',
    }),
  ),
  service: z.string().check(z.minLength(1, { error: 'Selecione o serviço desejado.' })),
  description: z.string().check(
    z.trim(),
    z.minLength(QUOTE_LIMITS.descriptionMin, {
      error: `Descreva sua necessidade com pelo menos ${QUOTE_LIMITS.descriptionMin} caracteres.`,
    }),
    z.maxLength(QUOTE_LIMITS.descriptionMax, {
      error: `Use no máximo ${QUOTE_LIMITS.descriptionMax} caracteres.`,
    }),
  ),
  consent: z.literal(true, { error: 'É preciso concordar com o uso dos dados para contato.' }),
  website: z.string(),
});

export type QuoteField = Exclude<keyof QuoteRequestPayload, 'website'>;
export type QuoteErrors = Partial<Record<QuoteField | '_form', string>>;

export function validateQuote(values: QuoteRequestPayload): QuoteErrors {
  const result = quoteFormSchema.safeParse(values);
  if (result.success) return {};
  const errors: QuoteErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as QuoteField;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export function validateQuoteField(field: QuoteField, values: QuoteRequestPayload): string | undefined {
  return validateQuote(values)[field];
}
