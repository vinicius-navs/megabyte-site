import { Menu } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ButtonExternal } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { NAV_ITEMS } from '@/config/navigation';
import { site } from '@/config/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollState } from '@/hooks/useScrollState';
import { cn } from '@/utils/cn';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { MobileMenu } from './MobileMenu';
import { NavLinkItem } from './NavLinkItem';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const { scrolled, hidden } = useScrollState();
  const active = useActiveSection(SECTION_IDS, isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,border-color,backdrop-filter] duration-300 ease-out',
          scrolled ? 'border-line bg-bg/85 backdrop-blur-xl backdrop-saturate-150' : 'border-transparent',
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0',
        )}
      >
        <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link
            to="/"
            aria-label="MegaByte – Soluções Tecnológicas, página inicial"
            className="flex items-center gap-4"
          >
            <Logo variant="wordmark" decorative className="h-9 text-fg lg:h-10" />
            <span aria-hidden className="hidden h-8 w-px bg-line-strong xl:block" />
            <span aria-hidden className="label-mono hidden leading-[1.6] text-muted xl:block">
              {site.tagline}
              <br />
              {site.location.label}
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.id} className="flex items-center">
                  {index > 0 && <span aria-hidden className="h-3.5 w-px bg-line-strong" />}
                  <NavLinkItem item={item} active={active === item.id} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <ButtonExternal href={buildWhatsAppUrl()} size="sm" className="max-sm:hidden">
              Orçamento
            </ButtonExternal>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-medium transition-[border-color,background-color,scale] duration-200 hover:border-fg hover:bg-surface active:scale-95 lg:hidden"
            >
              <Menu aria-hidden className="size-4" strokeWidth={1.75} />
              Menu
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} activeId={active} />
    </>
  );
}
