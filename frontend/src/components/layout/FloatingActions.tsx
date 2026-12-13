import { ArrowUp } from 'lucide-react';
import { AnimatePresence, m, useScroll } from 'motion/react';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';
import { EASE_OUT } from '@/config/motion';
import { useScrollState } from '@/hooks/useScrollState';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

/** Botão flutuante do WhatsApp + voltar ao topo (com anel de progresso da leitura). */
export function FloatingActions() {
  const { pastFold } = useScrollState();
  const { scrollYProgress } = useScroll();

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {pastFold && (
          <m.button
            key="topo"
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao topo"
            title="Voltar ao topo"
            className="group pointer-events-auto relative grid size-12 place-items-center rounded-full border border-line bg-surface text-fg shadow-soft transition-[border-color] duration-200 hover:border-line-strong"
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

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a MegaByte no WhatsApp (abre em nova aba)"
        className="group pointer-events-auto relative grid size-14 place-items-center rounded-full bg-ink text-ink-fg shadow-lift transition-[scale,background-color] duration-200 hover:bg-ink-hover active:scale-95 motion-safe:animate-fade-up motion-safe:[animation-delay:900ms]"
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
  );
}
