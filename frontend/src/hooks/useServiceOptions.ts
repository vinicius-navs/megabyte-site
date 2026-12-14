import { useEffect, useState } from 'react';
import { QUOTE_CHANNEL, type QuoteChannel } from '@/config/features';
import { FALLBACK_SERVICE_OPTIONS } from '@/config/services';
import { fetchServiceOptions } from '@/services/catalog.service';
import type { ServiceOption } from '@/types/quote';

/**
 * Opções de serviço do formulário vindas do banco (GET /services).
 * Começa com a lista local (renderização imediata/SSR) e é substituída
 * pela lista oficial assim que a API responde.
 */
export function useServiceOptions(channel: QuoteChannel = QUOTE_CHANNEL) {
  const [options, setOptions] = useState<ServiceOption[]>(FALLBACK_SERVICE_OPTIONS);
  const [source, setSource] = useState<'local' | 'api'>('local');

  useEffect(() => {
    // Sem backend (modo WhatsApp), a lista local é a oficial.
    if (channel !== 'api') return;
    const controller = new AbortController();
    fetchServiceOptions(controller.signal)
      .then((data) => {
        if (data.length) {
          setOptions(data);
          setSource('api');
        }
      })
      .catch(() => {
        /* mantém a lista local; o envio continua sendo validado pelo backend */
      });
    return () => controller.abort();
  }, [channel]);

  return { options, source };
}
