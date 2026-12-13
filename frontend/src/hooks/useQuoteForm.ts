import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ApiError } from '@/services/api';
import { createQuoteRequest } from '@/services/quotes.service';
import type { QuoteReceipt, QuoteRequestPayload } from '@/types/quote';
import { maskBrazilianPhone } from '@/utils/phone';
import { validateQuote, type QuoteErrors, type QuoteField } from '@/utils/quote-validation';

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY: QuoteRequestPayload = {
  name: '',
  phone: '',
  email: '',
  service: '',
  description: '',
  consent: false,
  website: '',
};

const FIELD_ORDER: QuoteField[] = ['name', 'phone', 'email', 'service', 'description', 'consent'];

/** Prefixo dos ids dos campos (usado para focar o primeiro campo inválido). */
export const QUOTE_FIELD_ID = (field: string) => `orcamento-${field}`;

/**
 * Estado e regras do formulário de orçamento:
 * validação local → envio à API → validação no backend → gravação no PostgreSQL
 * → confirmação real (protocolo) ou erro tratado.
 */
export function useQuoteForm(initialService = '') {
  const [values, setValues] = useState<QuoteRequestPayload>({ ...EMPTY, service: initialService });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [touched, setTouched] = useState<Partial<Record<QuoteField, boolean>>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<QuoteReceipt | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, type } = event.target;
      const field = name as keyof QuoteRequestPayload;
      let value: string | boolean =
        type === 'checkbox' ? (event.target as HTMLInputElement).checked : event.target.value;
      if (field === 'phone' && typeof value === 'string') value = maskBrazilianPhone(value);

      const next = { ...values, [field]: value };
      setValues(next);
      // Depois que o campo foi visitado, o erro é atualizado enquanto a pessoa digita.
      if (field !== 'website' && touched[field]) {
        setErrors((prev) => ({ ...prev, [field]: validateQuote(next)[field] }));
      }
      if (status === 'error') setStatus('idle');
    },
    [values, touched, status],
  );

  const handleBlur = useCallback(
    (event: { target: { name: string } }) => {
      const field = event.target.name as QuoteField;
      if (!FIELD_ORDER.includes(field)) return;
      setTouched((prev) => ({ ...prev, [field]: true }));
      // Só mostra erro ao sair do campo se ele tiver conteúdo (não "grita" ao navegar com Tab).
      const raw = values[field];
      const hasContent = typeof raw === 'string' ? raw.trim() !== '' : raw === true;
      if (hasContent || errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: validateQuote(values)[field] }));
      }
    },
    [values, errors],
  );

  const focusFirstInvalid = (fieldErrors: QuoteErrors) => {
    const first = FIELD_ORDER.find((field) => fieldErrors[field]);
    if (first) {
      window.requestAnimationFrame(() => document.getElementById(QUOTE_FIELD_ID(first))?.focus());
    }
  };

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (status === 'submitting') return;

      const localErrors = validateQuote(values);
      setTouched(Object.fromEntries(FIELD_ORDER.map((field) => [field, true])));
      setErrors(localErrors);
      if (Object.keys(localErrors).length) {
        setServerError(null);
        focusFirstInvalid(localErrors);
        return;
      }

      setStatus('submitting');
      setServerError(null);
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const result = await createQuoteRequest(values, controller.signal);
        setReceipt(result);
        setStatus('success');
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof ApiError) {
          const fieldErrors = error.fields as QuoteErrors;
          if (Object.keys(fieldErrors).length) {
            setErrors(fieldErrors);
            focusFirstInvalid(fieldErrors);
          }
          setServerError(error.message);
        } else {
          setServerError('Ocorreu um erro inesperado. Tente novamente em instantes.');
        }
        setStatus('error');
      }
    },
    [status, values],
  );

  const reset = useCallback(() => {
    setValues({ ...EMPTY, service: initialService });
    setErrors({});
    setTouched({});
    setServerError(null);
    setReceipt(null);
    setStatus('idle');
  }, [initialService]);

  return { values, errors, status, serverError, receipt, handleChange, handleBlur, handleSubmit, reset };
}
