import { siInstagram, siWhatsapp } from 'simple-icons';

/** Ícones de marca (Simple Icons, licença CC0). Lucide não inclui logotipos de marcas. */
type IconProps = { className?: string };

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" className={className}>
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" className={className}>
      <path d={siInstagram.path} />
    </svg>
  );
}
