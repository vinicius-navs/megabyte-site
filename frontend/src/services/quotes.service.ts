import type { QuoteReceipt, QuoteRequestPayload } from '@/types/quote';
import { apiRequest } from './api';

export function createQuoteRequest(payload: QuoteRequestPayload, signal?: AbortSignal) {
  return apiRequest<QuoteReceipt>('/quotes', { method: 'POST', body: payload, signal });
}
