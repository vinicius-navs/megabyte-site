import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE_OUT } from '@/config/motion';
import { cn } from '@/utils/cn';

const TAGS = { div: m.div, li: m.li, p: m.p, span: m.span, section: m.section, article: m.article } as const;

type RevealProps = {
  as?: keyof typeof TAGS;
  delay?: number;
  /** Deslocamento vertical inicial (px). */
  y?: number;
  duration?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Entrada suave ao rolar (opacidade + leve deslocamento), executada uma única vez.
 * Com `prefers-reduced-motion`, o MotionConfig remove o movimento e mantém só o fade.
 * A classe `reveal` garante conteúdo visível mesmo sem JavaScript (ver index.html).
 */
export function Reveal({ as = 'div', delay = 0, y = 18, duration = 0.6, className, children }: RevealProps) {
  const Tag = TAGS[as];
  return (
    <Tag
      className={cn('reveal', className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </Tag>
  );
}
