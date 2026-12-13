import fullMask from '@/assets/brand/logo-full-mask.png';
import monogramMask from '@/assets/brand/monogram-mask.png';
import wordmarkMask from '@/assets/brand/logo-wordmark-mask.png';
import { cn } from '@/utils/cn';

/**
 * Logo oficial da MegaByte aplicada como máscara CSS: a cor segue `currentColor`,
 * então a mesma arte funciona no tema claro (preta) e escuro (creme).
 *
 * Para trocar a logo, substitua os PNGs em src/assets/brand (fundo transparente)
 * ou passe um SVG com a mesma proporção. Veja o README, seção "Logo".
 */
const VARIANTS = {
  wordmark: { src: wordmarkMask, ratio: '866 / 583' },
  full: { src: fullMask, ratio: '866 / 698' },
  monogram: { src: monogramMask, ratio: '817 / 559' },
} as const;

type LogoProps = {
  variant?: keyof typeof VARIANTS;
  className?: string;
  /** Texto alternativo; use `decorative` quando houver texto equivalente ao lado. */
  label?: string;
  decorative?: boolean;
};

export function Logo({
  variant = 'wordmark',
  className,
  label = 'MegaByte – Soluções Tecnológicas',
  decorative = false,
}: LogoProps) {
  const { src, ratio } = VARIANTS[variant];
  return (
    <span
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label })}
      className={cn('logo-mask inline-block shrink-0', className)}
      style={{ aspectRatio: ratio, maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }}
    />
  );
}
