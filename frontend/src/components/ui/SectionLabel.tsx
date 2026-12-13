import { cn } from '@/utils/cn';

/** Rótulo editorial de seção: ▪ 02 —— SOBRE */
export function SectionLabel({
  index,
  children,
  className,
}: {
  index?: string;
  children: string;
  className?: string;
}) {
  return (
    <p className={cn('label-mono flex items-center gap-3 text-muted', className)}>
      <span aria-hidden className="size-1.5 bg-accent" />
      {index && <span className="text-fg">{index}</span>}
      <span aria-hidden className="h-px w-8 bg-line-strong" />
      <span>{children}</span>
    </p>
  );
}

/** Motivo gráfico da logo: barra + pequeno quadrado. */
export function BitRule({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('flex items-center gap-1.5', className)}>
      <span className="h-[3px] flex-1 bg-current" />
      <span className="size-[3px] bg-accent" />
    </span>
  );
}
