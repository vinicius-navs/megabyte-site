/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base da API (padrão: /api/v1, servida pelo mesmo domínio via proxy). */
  readonly VITE_API_URL?: string;
  /** URL pública do site, usada em canonical, Open Graph e sitemap. */
  readonly VITE_SITE_URL?: string;
  /** Número do WhatsApp no formato internacional, somente dígitos. */
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_INSTAGRAM_URL?: string;
  readonly VITE_INSTAGRAM_HANDLE?: string;
  readonly VITE_CONTACT_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
