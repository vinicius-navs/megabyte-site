import { CircleCheck, ClipboardList, MessageCircle, ReceiptText, Route, type LucideIcon } from 'lucide-react';
import { m, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { AccentDot, DisplayLines } from '@/components/ui/DisplayLines';

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MessageCircle,
    title: 'Entre em contato pelo WhatsApp',
    text: 'Chame a MegaByte no WhatsApp ou envie o formulário de orçamento.',
  },
  {
    icon: ClipboardList,
    title: 'Explique sua necessidade',
    text: 'Conte o que está acontecendo com o equipamento ou o que você procura.',
  },
  {
    icon: ReceiptText,
    title: 'Receba orientações e orçamento',
    text: 'Você recebe a orientação técnica e o valor do serviço.',
  },
  {
    icon: CircleCheck,
    title: 'Aprove o serviço',
    text: 'O serviço segue somente após a sua aprovação.',
  },
  {
    icon: Route,
    title: 'Acompanhe o atendimento',
    text: 'Acompanhe as etapas até a conclusão do serviço.',
  },
];

export function HowItWorks({ index = '05' }: { index?: string }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 85%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="section-y border-t border-line"
    >
      <div className="container-site">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index={index}>Como funciona</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="como-funciona-title" className="display title-section mt-6 sm:mt-8">
                <DisplayLines lines={['Simples, do contato', 'à conclusão']} end={<AccentDot />} />
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted sm:text-lg lg:ml-auto">
              Um processo claro em cinco etapas, para você saber exatamente o que esperar.
            </p>
          </Reveal>
        </div>

        <ol
          ref={listRef}
          className="relative mt-12 grid gap-8 sm:mt-16 sm:gap-10 lg:mt-20 lg:grid-cols-5 lg:gap-6"
        >
          {/* Linha do processo: horizontal no desktop, vertical no mobile */}
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-[1.4375rem] w-px bg-line lg:top-[1.4375rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
          />
          <m.span
            aria-hidden
            style={reduceMotion ? undefined : { scaleY: progress }}
            className="absolute top-0 bottom-0 left-[1.4375rem] w-px origin-top bg-accent lg:hidden"
          />
          <m.span
            aria-hidden
            style={reduceMotion ? undefined : { scaleX: progress }}
            className="absolute top-[1.4375rem] right-0 left-0 hidden h-px origin-left bg-accent lg:block"
          />

          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 0.08}
              className="group/step relative grid grid-cols-[3rem_1fr] gap-x-5 lg:block"
            >
              <span className="relative z-10 grid size-[2.875rem] place-items-center rounded-full border border-line-strong bg-bg font-mono text-sm text-fg transition-[background-color,border-color,color] duration-300 group-hover/step:border-ink group-hover/step:bg-ink group-hover/step:text-ink-fg">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="pt-2 lg:pt-8 lg:pr-4">
                <Icon aria-hidden strokeWidth={1.6} className="size-5 text-muted" />
                <h3 className="mt-4 text-lg leading-snug font-semibold tracking-tight text-fg">{title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{text}</p>
                {index === 0 && (
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-fg underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
                  >
                    Abrir WhatsApp<span className="sr-only"> (abre em nova aba)</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
