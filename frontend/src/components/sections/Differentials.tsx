import { Award, Headset, HandCoins, ShieldCheck, type LucideIcon } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { DisplayLines } from '@/components/ui/DisplayLines';

const ITEMS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Award,
    title: 'Qualidade',
    text: 'Atenção aos detalhes em cada etapa, do diagnóstico à entrega do equipamento.',
  },
  {
    icon: ShieldCheck,
    title: 'Confiança',
    text: 'Transparência sobre o que será feito, com orientação clara antes de qualquer decisão.',
  },
  {
    icon: HandCoins,
    title: 'Preço justo',
    text: 'Orçamentos coerentes com a necessidade real do seu equipamento.',
  },
  {
    icon: Headset,
    title: 'Atendimento especializado',
    text: 'Orientação técnica para resolver problemas e indicar as soluções mais adequadas ao seu uso.',
  },
];

export function Differentials() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-title"
      className="section-y border-t border-line"
    >
      <div className="container-site grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionLabel index="04">Diferenciais</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="diferenciais-title"
                className="display title-section mt-6 sm:mt-8 lg:text-[clamp(2.5rem,1.4rem+2.6vw,4rem)]"
              >
                <DisplayLines lines={['Por que', 'escolher a', 'MegaByte?']} />
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm leading-relaxed text-muted">
                Os princípios que orientam cada atendimento — do primeiro contato à entrega.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-12 hidden lg:block">
              <Logo variant="monogram" decorative className="h-20 text-fg opacity-90" />
            </Reveal>
          </div>
        </div>

        <ol className="border-t border-line lg:col-span-8">
          {ITEMS.map(({ icon: Icon, title, text }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 0.06}
              className="group/row grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-3 border-b border-line py-6 sm:grid-cols-[3.5rem_1fr] sm:py-8 md:grid-cols-[3.5rem_1fr_minmax(0,16rem)] md:items-center md:gap-x-8 lg:py-10"
            >
              <span className="label-mono flex flex-col gap-3 self-start pt-2 text-subtle md:pt-3">
                {String(index + 1).padStart(2, '0')}
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className="size-5 text-muted transition-colors duration-300 group-hover/row:text-accent"
                />
              </span>
              <h3 className="display flex items-center gap-4 text-[clamp(1.875rem,1.2rem+3.6vw,4.75rem)] leading-[1.16] text-fg transition-[translate] duration-500 ease-[var(--ease-out-expo)] md:group-hover/row:translate-x-2">
                {title}
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 scale-0 bg-accent transition-[scale] duration-300 group-hover/row:scale-100"
                />
              </h3>
              <p className="col-start-2 max-w-md leading-relaxed text-muted transition-colors duration-300 group-hover/row:text-fg md:col-start-3">
                {text}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
