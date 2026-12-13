import { MapPin, X } from 'lucide-react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { ButtonExternal } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { EASE_OUT } from '@/config/motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { NAV_ITEMS } from '@/config/navigation';
import { site } from '@/config/site';
import { useDialogBehavior } from '@/hooks/useDialogBehavior';
import { cn } from '@/utils/cn';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

type Props = { open: boolean; onClose: () => void; activeId: string | null };

const LINKS = [{ id: 'inicio', label: 'Início', href: '/' }, ...NAV_ITEMS];

export function MobileMenu({ open, onClose, activeId }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  useDialogBehavior(panelRef, open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={panelRef}
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-bg lg:hidden"
          initial={reduceMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
          animate={reduceMotion ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
          exit={reduceMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <div className="container-site flex h-16 shrink-0 items-center justify-between border-b border-line">
            <Link to="/" onClick={onClose} aria-label="MegaByte, página inicial">
              <Logo variant="wordmark" decorative className="h-9 text-fg" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-medium transition-[border-color,background-color] hover:border-fg hover:bg-surface"
            >
              <X aria-hidden className="size-4" strokeWidth={1.75} />
              Fechar
            </button>
          </div>

          <nav aria-label="Menu" className="container-site flex-1 py-8">
            <ul className="border-t border-line">
              {LINKS.map((item, index) => (
                <m.li
                  key={item.id}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 + index * 0.05, ease: EASE_OUT }}
                >
                  <Link
                    to={item.href}
                    onClick={onClose}
                    aria-current={activeId === item.id ? 'location' : undefined}
                    className="group/item flex items-baseline gap-5 py-4"
                  >
                    <span className="label-mono w-6 text-subtle">{String(index + 1).padStart(2, '0')}</span>
                    <span
                      className={cn(
                        'display text-[clamp(2.25rem,10vw,3.5rem)] transition-[translate,color] duration-300 group-hover/item:translate-x-1.5',
                        activeId === item.id ? 'text-fg' : 'text-fg/85',
                      )}
                    >
                      {item.label}
                    </span>
                    {activeId === item.id && <span aria-hidden className="size-2 self-center bg-accent" />}
                  </Link>
                </m.li>
              ))}
            </ul>
          </nav>

          <m.div
            className="container-site flex flex-col gap-4 border-t border-line py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ThemeToggle withLabel />
              <span className="label-mono flex items-center gap-2 text-muted">
                <MapPin aria-hidden className="size-3.5" /> {site.location.label}
              </span>
            </div>
            <ButtonExternal href={buildWhatsAppUrl()} size="lg" className="w-full">
              Solicitar orçamento no WhatsApp
            </ButtonExternal>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
