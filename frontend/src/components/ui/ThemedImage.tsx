import type { CSSProperties } from 'react';
import { publicAsset } from '@/utils/base-path';
import { cn } from '@/utils/cn';

type ThemedImageProps = {
  light: string;
  dark: string;
  alt: string;
  className?: string;
  /** background-size / position */
  fit?: 'cover' | 'contain';
  position?: string;
  /** Funde o fundo branco/preto da foto ao fundo do site (multiply/lighten). */
  blend?: boolean;
};

/**
 * Imagem com versão para cada tema. Implementada como background para que o
 * navegador baixe somente a versão do tema ativo (e troque sob demanda).
 */
export function ThemedImage({
  light,
  dark,
  alt,
  className,
  fit = 'cover',
  position = 'center',
  blend = false,
}: ThemedImageProps) {
  const style = {
    '--img-light': `url("${publicAsset(light)}")`,
    '--img-dark': `url("${publicAsset(dark)}")`,
    backgroundSize: fit,
    backgroundPosition: position,
  } as CSSProperties;

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn('themed-image', blend && 'blend-theme', className)}
      style={style}
    />
  );
}
