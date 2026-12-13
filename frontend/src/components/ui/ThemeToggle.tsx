import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/utils/cn';

/**
 * Alterna entre claro e escuro. Os ícones são controlados por CSS ([data-theme]),
 * evitando divergência entre o HTML pré-renderizado e a hidratação.
 */
export function ThemeToggle({ withLabel = false, className }: { withLabel?: boolean; className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const label =
    theme === 'dark' ? 'Ativar modo claro' : theme === 'light' ? 'Ativar modo escuro' : 'Alternar tema';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={withLabel ? undefined : label}
      title={label}
      className={cn(
        'group/theme relative inline-flex h-10 shrink-0 items-center justify-center gap-3 rounded-full border border-line-strong text-fg transition-[border-color,background-color,scale] duration-200 hover:border-fg hover:bg-surface active:scale-95',
        withLabel ? 'px-4' : 'w-10',
        className,
      )}
    >
      <span className="relative size-[18px]" aria-hidden>
        <Moon
          strokeWidth={1.75}
          className="absolute inset-0 size-[18px] transition-[rotate,scale,opacity] duration-500 ease-[var(--ease-out-expo)] dark:-rotate-90 dark:scale-50 dark:opacity-0"
        />
        <Sun
          strokeWidth={1.75}
          className="absolute inset-0 size-[18px] rotate-90 scale-50 opacity-0 transition-[rotate,scale,opacity] duration-500 ease-[var(--ease-out-expo)] dark:rotate-0 dark:scale-100 dark:opacity-100"
        />
      </span>
      {withLabel && (
        <span className="text-sm font-medium">
          <span className="dark:hidden">Modo escuro</span>
          <span className="hidden dark:inline">Modo claro</span>
        </span>
      )}
    </button>
  );
}
