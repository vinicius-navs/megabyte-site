import { ArrowUp } from 'lucide-react';
import { AnimatePresence, m, useScroll } from 'motion/react';
import { useLocation } from 'react-router';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';
import { EASE_OUT } from '@/config/motion';
import { useAnyInView } from '@/hooks/useAnyInView';
import { useScrollState } from '@/hooks/useScrollState';
import { cn } from '@/utils/cn';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

/** Marca as seções que já têm o WhatsApp à vista (contato, chamada final, rodapé). */
const SECTIONS_WITH_WHATSAPP = '[data-hide-whatsapp-fab]';

/**
 * Botão flutuante do WhatsApp + voltar ao topo (com anel de progresso da leitura).
 * O botão do WhatsApp sai de cena nas seções que já oferecem o WhatsApp, para
 * não cobrir o formulário nem o rodapé no celular. O "voltar ao topo" flutuante
 * fica só a partir de 640 px: no celular, o rodapé e o menu já cumprem esse papel.
 */
export function FloatingActions() {
  const { pastFold } = useScrollState();
  const { scrollYProgress } = useScroll();
  const { pathname } = useLocation();
  const whatsAppNearby = useAnyInView(SECTIONS_WITH_WHATSAPP, pathname);

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]">
      <AnimatePresence>
        {pastFold && (
          <m.button
            key="topo"
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao topo"
            title="Voltar ao topo"
            className="group pointer-events-auto relative grid size-12 place-items-center rounded-full border border-line bg-surface max-sm:hidden text-fg shadow-soft transition-[border-color] duration-200 hover:border-line-strong"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
              <m.circle
                cx="24"
                cy="24"
                r="22.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-accent"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <ArrowUp
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </m.button>
        )}
      </AnimatePresence>

      {/* A entrada (CSS) fica no invólucro; o botão só anima a saída/volta. */}
      <div className="motion-safe:animate-fade-up motion-safe:[animation-delay:900ms]">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a MegaByte no WhatsApp (abre em nova aba)"
          inert={whatsAppNearby}
          className={cn(
            'group relative grid size-13 place-items-center rounded-full bg-ink text-ink-fg shadow-lift transition-[scale,background-color,opacity,translate] duration-300 hover:bg-ink-hover active:scale-95 sm:size-14',
            whatsAppNearby ? 'pointer-events-none translate-y-3 opacity-0' : 'pointer-events-auto',
          )}
        >
          <WhatsAppIcon className="size-6" />
          <span
            aria-hidden
            className="pointer-events-none absolute right-full mr-3 hidden translate-x-1 rounded-[3px] bg-ink px-3 py-2 text-sm font-medium whitespace-nowrap text-ink-fg opacity-0 shadow-soft transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block"
          >
            Fale no WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
