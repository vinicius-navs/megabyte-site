import { BadgeCheck, Eye, HandCoins, Lightbulb, Puzzle, type LucideIcon } from 'lucide-react';
import { ButtonExternal } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ThemedImage } from '@/components/ui/ThemedImage';
import { site } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { AccentDot, DisplayLines } from '@/components/ui/DisplayLines';

const COMMITMENTS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BadgeCheck,
    title: 'Compromisso com qualidade',
    text: 'Cuidado e atenção em cada etapa do atendimento.',
  },
  { icon: Eye, title: 'Atendimento transparente', text: 'Você entende o que será feito e por quê.' },
  {
    icon: Puzzle,
    title: 'Soluções para cada necessidade',
    text: 'Indicações adequadas ao seu uso e ao seu equipamento.',
  },
  { icon: Lightbulb, title: 'Orientação especializada', text: 'Apoio técnico para decidir com segurança.' },
  { icon: HandCoins, title: 'Preço justo', text: 'Orçamentos coerentes com o serviço necessário.' },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="border-t border-line">
      <div className="container-site grid lg:grid-cols-12">
        <div className="pt-16 pb-10 sm:py-20 lg:col-span-7 lg:py-24 lg:pr-12 xl:col-span-5">
          <Reveal>
            <SectionLabel index="02">Sobre a MegaByte</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="sobre-title" className="display title-section mt-6 sm:mt-8">
              <DisplayLines lines={['Tecnologia', 'com transparência']} end={<AccentDot />} />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-fg sm:mt-8 sm:text-lg">
              A MegaByte é uma empresa de tecnologia de {site.location.label} que cuida de computadores e
              notebooks — da manutenção do dia a dia à montagem de máquinas sob medida.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Cada atendimento começa entendendo a sua necessidade. Você recebe orientação clara e o orçamento
              antes de qualquer serviço, para decidir com tranquilidade.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 sm:mt-10">
            <ButtonExternal href={buildWhatsAppUrl()} variant="secondary">
              Fale com a MegaByte
            </ButtonExternal>
          </Reveal>
        </div>

        <Reveal
          delay={0.1}
          className="relative border-line lg:col-span-5 lg:border-l lg:py-24 lg:pl-8 xl:col-span-4 xl:border-r xl:pr-8"
        >
          <figure className="relative mx-auto sm:max-w-md lg:max-w-none">
            <div className="overflow-hidden border border-line bg-surface">
              <ThemedImage
                light="/images/peripherals-light.webp"
                dark="/images/peripherals-dark.webp"
                alt="Teclado, mouse, headset e placa de vídeo dispostos sobre blocos"
                position="center 58%"
                className="aspect-[4/3] w-full sm:aspect-[620/832] transition-[scale] duration-[1.2s] ease-[var(--ease-out-expo)] hover:scale-[1.03]"
              />
            </div>
            <figcaption className="label-mono mt-4 flex items-start justify-between gap-4 text-subtle">
              <span className="shrink-0">Fig. 01</span>
              <span className="text-right">Hardware &amp; periféricos</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="pt-12 pb-16 sm:py-20 lg:col-span-12 lg:border-t lg:border-line lg:pt-12 lg:pb-20 xl:col-span-3 xl:border-t-0 xl:py-24 xl:pl-8">
          <Reveal>
            <h3 className="label-mono text-muted">Nosso compromisso</h3>
          </Reveal>
          <ul className="mt-6 border-t border-line lg:grid lg:grid-cols-5 lg:gap-x-6 xl:block">
            {COMMITMENTS.map(({ icon: Icon, title, text }, index) => (
              <Reveal
                as="li"
                key={title}
                delay={0.05 * index}
                className="group/item border-b border-line py-5"
              >
                <div className="flex items-start gap-4">
                  <span className="label-mono mt-1 text-subtle">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="flex items-start gap-2.5 font-medium text-fg">
                      <Icon
                        aria-hidden
                        strokeWidth={1.75}
                        className="mt-[3px] size-4 shrink-0 text-muted transition-colors duration-300 group-hover/item:text-accent"
                      />
                      {title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
