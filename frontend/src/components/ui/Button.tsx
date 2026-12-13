import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';
type IconKind = 'arrow' | 'down' | 'external' | 'none';

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-3 whitespace-nowrap rounded-[3px] font-medium tracking-[-0.005em] transition-[background-color,border-color,color,box-shadow,scale] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-ink-fg hover:bg-ink-hover hover:shadow-soft',
  secondary: 'border border-line-strong bg-transparent text-fg hover:border-fg hover:bg-surface',
  ghost: 'px-0! text-fg underline-offset-[6px] hover:underline decoration-accent decoration-2',
};

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[0.9375rem]',
  lg: 'h-14 px-7 text-base',
};

function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

function ButtonContent({
  children,
  icon,
  variant,
}: {
  children: ReactNode;
  icon: IconKind;
  variant: Variant;
}) {
  return (
    <>
      {variant === 'primary' && <span aria-hidden className="size-1.5 shrink-0 bg-accent" />}
      <span className="inline-flex items-center gap-2.5">{children}</span>
      {icon === 'arrow' && (
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5"
        />
      )}
      {icon === 'down' && (
        <ArrowDown
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-300 ease-out group-hover/btn:translate-y-0.5"
        />
      )}
      {icon === 'external' && (
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-300 ease-out group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        />
      )}
    </>
  );
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: IconKind;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = 'primary',
  size = 'md',
  icon = 'none',
  className,
  children,
  type = 'button',
  ...props
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      <ButtonContent icon={icon} variant={variant}>
        {children}
      </ButtonContent>
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon = 'arrow',
  className,
  children,
  ...props
}: CommonProps & Omit<LinkProps, 'className' | 'children'>) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      <ButtonContent icon={icon} variant={variant}>
        {children}
      </ButtonContent>
    </Link>
  );
}

/** Link externo: abre em nova aba com rel seguro. */
export function ButtonExternal({
  variant = 'primary',
  size = 'md',
  icon = 'external',
  className,
  children,
  ...props
}: CommonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      <ButtonContent icon={icon} variant={variant}>
        {children}
      </ButtonContent>
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
