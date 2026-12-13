import { Link } from 'react-router';
import type { NavItem } from '@/config/navigation';
import { cn } from '@/utils/cn';

/** Link de navegação para seções da home, com sublinhado animado e estado ativo. */
export function NavLinkItem({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      to={item.href}
      onClick={onNavigate}
      aria-current={active ? 'location' : undefined}
      className={cn(
        'group/nav relative inline-flex items-center gap-2 px-4 py-2 text-[0.8125rem] font-medium tracking-wide uppercase transition-colors duration-200',
        active ? 'text-fg' : 'text-muted hover:text-fg',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-1.5 bg-accent transition-[scale,opacity] duration-300',
          active ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
        )}
      />
      <span className="relative">
        {item.label}
        <span
          aria-hidden
          className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-current transition-[scale] duration-300 ease-[var(--ease-out-expo)] group-hover/nav:scale-x-100"
        />
      </span>
    </Link>
  );
}
