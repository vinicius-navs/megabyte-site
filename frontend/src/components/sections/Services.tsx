import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SERVICES } from '@/config/services';
import { site } from '@/config/site';
import { ServiceCard } from './ServiceCard';
import { AccentDot, DisplayLines } from '@/components/ui/DisplayLines';

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="section-y border-t border-line">
      <div className="container-site">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="03">Serviços</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="servicos-title" className="display title-section mt-6 sm:mt-8">
                <DisplayLines lines={['Soluções para', 'o seu equipamento']} end={<AccentDot />} />
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted sm:text-lg lg:ml-auto">
              Do diagnóstico à montagem completa: atendimento técnico para computadores e notebooks em{' '}
              {site.location.label}.
            </p>
          </Reveal>
        </div>

        <ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {SERVICES.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={(index % 3) * 0.07} className="h-full">
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
