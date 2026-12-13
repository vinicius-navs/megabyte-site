import type { ServiceOption } from '@/types/quote';
import { apiRequest } from './api';

/** Lista pública de serviços ativos cadastrados no banco. */
export function fetchServiceOptions(signal?: AbortSignal) {
  return apiRequest<ServiceOption[]>('/services', { signal, timeoutMs: 8000 });
}
