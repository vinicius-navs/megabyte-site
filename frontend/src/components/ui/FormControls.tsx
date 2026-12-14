import { Check, ChevronDown, CircleAlert } from 'lucide-react';
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

const controlBase =
  'w-full rounded-[3px] border bg-bg text-base text-fg sm:text-[0.9375rem] outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-subtle focus:border-fg focus:ring-4 focus:ring-accent-soft disabled:opacity-60';

function controlClasses(invalid?: boolean) {
  return cn(controlBase, invalid ? 'border-danger' : 'border-line-strong hover:border-subtle');
}

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Rótulo + controle + mensagem de erro/ajuda, com ids para aria-describedby. */
export function Field({ id, label, required, optional, error, hint, children, className }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-medium text-fg">
        <span>
          {label}
          {required && (
            <span aria-hidden className="ml-0.5 text-accent">
              *
            </span>
          )}
        </span>
        {optional && <span className="label-mono text-subtle">Opcional</span>}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          className="flex items-start gap-1.5 text-[0.8125rem] leading-snug text-danger motion-safe:animate-fade-up motion-safe:[animation-duration:220ms]"
        >
          <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[0.8125rem] leading-snug text-subtle">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({
  invalid,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(controlClasses(invalid), 'h-12 px-4', className)}
      {...props}
    />
  );
}

export function TextArea({
  invalid,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn(controlClasses(invalid), 'min-h-36 resize-y px-4 py-3 leading-relaxed', className)}
      {...props}
    />
  );
}

export function SelectInput({
  invalid,
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <div className="relative">
      <select
        aria-invalid={invalid || undefined}
        className={cn(controlClasses(invalid), 'h-12 cursor-pointer appearance-none pr-11 pl-4', className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
      />
    </div>
  );
}

export function Checkbox({
  invalid,
  label,
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; label: ReactNode; id: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="relative mt-0.5 inline-flex size-5 shrink-0">
        <input
          id={id}
          type="checkbox"
          aria-invalid={invalid || undefined}
          className={cn(
            'peer size-5 cursor-pointer appearance-none rounded-[3px] border bg-bg outline-none transition-[background-color,border-color,box-shadow] duration-200 checked:border-ink checked:bg-ink focus-visible:ring-4 focus-visible:ring-accent-soft',
            invalid ? 'border-danger' : 'border-line-strong hover:border-fg',
          )}
          {...props}
        />
        <Check
          aria-hidden
          strokeWidth={3}
          className="pointer-events-none absolute inset-0 m-auto size-3.5 scale-50 text-ink-fg opacity-0 transition-[scale,opacity] duration-200 peer-checked:scale-100 peer-checked:opacity-100"
        />
      </span>
      <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-muted">
        {label}
      </label>
    </div>
  );
}
