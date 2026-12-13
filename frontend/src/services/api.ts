import type { ApiErrorBody, ApiSuccess } from '@/types/api';

const API_URL = (import.meta.env.VITE_API_URL || '/api/v1').replace(/\/+$/, '');
const DEFAULT_TIMEOUT_MS = 15_000;

/** Erro normalizado da API, com mensagem segura para exibir ao usuário. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly fields: Record<string, string> = {},
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type RequestOptions = Omit<RequestInit, 'body'> & { body?: unknown; timeoutMs?: number };

/** Cliente HTTP mínimo baseado em Fetch, com timeout e tratamento de erros padronizado. */
export async function apiRequest<T>(
  path: string,
  { body, timeoutMs = DEFAULT_TIMEOUT_MS, ...init }: RequestOptions = {},
) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const abortFromCaller = () => controller.abort();
  init.signal?.addEventListener('abort', abortFromCaller, { once: true });

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (init.signal?.aborted) throw error;
    const timedOut = controller.signal.aborted;
    throw new ApiError(
      0,
      timedOut ? 'TIMEOUT' : 'NETWORK_ERROR',
      timedOut
        ? 'O servidor demorou para responder. Tente novamente em instantes.'
        : 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.',
    );
  } finally {
    clearTimeout(timeout);
    init.signal?.removeEventListener('abort', abortFromCaller);
  }

  const payload = (await response.json().catch(() => null)) as ApiSuccess<T> | ApiErrorBody | null;

  if (!response.ok) {
    const error = payload && 'error' in payload ? payload.error : null;
    if (!error && response.status >= 500) {
      // Resposta de proxy/gateway sem o formato da API: servidor fora do ar ou reiniciando.
      throw new ApiError(
        response.status,
        'SERVICE_UNAVAILABLE',
        'O serviço está temporariamente indisponível. Tente novamente em instantes.',
      );
    }
    throw new ApiError(
      response.status,
      error?.code ?? 'UNKNOWN_ERROR',
      error?.message ?? 'Ocorreu um erro inesperado. Tente novamente em instantes.',
      error?.fields,
    );
  }

  if (!payload || !('data' in payload)) {
    throw new ApiError(response.status, 'INVALID_RESPONSE', 'Resposta inesperada do servidor.');
  }
  return payload.data;
}
