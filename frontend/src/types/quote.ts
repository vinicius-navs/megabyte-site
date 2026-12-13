export type QuoteStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELED';

export const QUOTE_STATUS_LABEL: Record<QuoteStatus, string> = {
  PENDING: 'Pendente',
  IN_PROGRESS: 'Em atendimento',
  COMPLETED: 'Concluído',
  CANCELED: 'Cancelado',
};

/** Dados enviados pelo formulário de orçamento. */
export type QuoteRequestPayload = {
  name: string;
  phone: string;
  email: string;
  service: string;
  description: string;
  consent: boolean;
  /** Honeypot anti-spam: deve permanecer vazio. */
  website: string;
};

/** Confirmação real retornada pela API após gravar no banco. */
export type QuoteReceipt = {
  protocol: string;
  status: QuoteStatus;
  createdAt: string;
  service: { slug: string; name: string };
};

export type ServiceOption = { slug: string; name: string; summary?: string };
