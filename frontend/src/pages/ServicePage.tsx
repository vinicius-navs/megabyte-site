import { Check, ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { ButtonExternal, ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ServiceVisual } from '@/components/ui/ServiceVisual';
import { getServiceBySlug, SERVICES } from '@/config/services';
import { site } from '@/config/site';
import { whatsAppUrlForService } from '@/utils/whatsapp';
import { NotFoundPage } from './NotFoundPage';
import { AccentDot, DisplayLines } from '@/components/ui/DisplayLines';

export function ServicePage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  if (!service) return <NotFoundPage />;

  const Icon = service.icon;
  const others = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <section aria-labelledby="servico-title" className="pt-16 lg:pt-[72px]">
        <div className="container-site">
          <nav aria-label="Trilha de navegação" className="border-b border-line py-4">
            <ol className="label-mono flex flex-wrap items-center gap-2 text-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-fg">
                  Início
                </Link>
              </li>
              <ChevronRight aria-hidden className="size-3" />
              <li>
                <Link to="/#servicos" className="transition-colors hover:text-fg">
                  Serviços
                </Link>
              </li>
              <ChevronRight aria-hidden className="size-3" />
              <li aria-current="page" className="text-fg">
                {service.shortName}
              </li>
            </ol>
          </nav>

          <div className="grid gap-10 py-10 sm:gap-12 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
            <div className="lg:col-span-7">
              <p className="label-mono flex items-center gap-3 text-muted motion-safe:animate-fade-in">
                <span aria-hidden className="size-1.5 bg-accent" />
                <span className="text-fg">{service.number}</span>
                <span aria-hidden className="hidden h-px w-8 bg-line-strong xs:block" />
                Serviço em {site.location.label}
              </p>
              <h1
                id="servico-title"
                className="display mt-6 text-[clamp(2.375rem,1.2rem+4.6vw,6rem)] leading-[1.14] text-fg sm:mt-8 motion-safe:animate-fade-up"
              >
                {service.name}
                <span className="text-accent">.</span>
              </h1>
              <p
                className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-muted sm:mt-8 sm:text-lg motion-safe:animate-fade-up"
                style={{ animationDelay: '120ms' }}
              >
                {service.description}
              </p>
              <div
                className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:mt-10 motion-safe:animate-fade-up"
                style={{ animationDelay: '220ms' }}
              >
                <ButtonExternal href={whatsAppUrlForService(service.slug)} size="lg">
                  Solicitar orçamento
                </ButtonExternal>
                <ButtonLink to={`/?servico=${service.slug}#contato`} variant="secondary" size="lg">
                  Enviar pelo formulário
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5 motion-safe:animate-scale-in" style={{ animationDelay: '150ms' }}>
              <div
                className="group/card relative aspect-[4/3] rounded-[4px] border border-line bg-surface p-6 text-muted transition-colors duration-500 hover:text-fg sm:p-10"
                style={{
                  backgroundImage: 'radial-gradient(var(--line-strong) 0.8px, transparent 0.8px)',
                  backgroundSize: '16px 16px',
                }}
              >
                <ServiceVisual visual={service.visual} />
                <span className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-ink text-ink-fg">
                  <Icon aria-hidden strokeWidth={1.6} className="size-5" />
                </span>
                <span className="label-mono absolute bottom-4 left-4 text-subtle">Fig. {service.number}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="sinais-title" className="section-y border-t border-line">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="02">Quando procurar</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="sinais-title"
                className="display mt-6 text-[clamp(2.125rem,1.3rem+2.6vw,3.75rem)] sm:mt-8"
              >
                <DisplayLines lines={['Situações em que', 'podemos ajudar']} end={<AccentDot />} />
              </h2>
            </Reveal>
          </div>
          <ul className="border-t border-line lg:col-span-7">
            {service.signs.map((sign, index) => (
              <Reveal
                as="li"
                key={sign}
                delay={index * 0.05}
                className="group/row flex items-center gap-4 border-b border-line py-4 sm:gap-5 sm:py-5"
              >
                <span className="label-mono w-6 text-subtle">{String(index + 1).padStart(2, '0')}</span>
                <span className="flex-1 text-fg sm:text-lg">{sign}</span>
                <Check
                  aria-hidden
                  className="size-4 text-muted transition-colors duration-300 group-hover/row:text-accent"
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks index="03" />

      <section aria-labelledby="outros-title" className="section-y border-t border-line">
        <div className="container-site">
          <Reveal>
            <SectionLabel index="04">Outros serviços</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="outros-title"
              className="display mt-6 text-[clamp(2.125rem,1.3rem+2.6vw,3.75rem)] sm:mt-8"
            >
              Veja também<span className="text-accent">.</span>
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
            {others.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * 0.05} className="h-full">
                <ServiceCard service={item} compact />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
