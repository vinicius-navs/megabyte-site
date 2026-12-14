import { MapPin } from 'lucide-react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Fragment, useRef, type CSSProperties } from 'react';
import { ButtonExternal, ButtonLink } from '@/components/ui/Button';
import { ThemedImage } from '@/components/ui/ThemedImage';
import { SERVICES } from '@/config/services';
import { site } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { displayLineGap } from '@/utils/display-type';

const TITLE_LINES = ['Tecnologia', 'e desempenho', 'para acompanhar'];

/** Atraso de animação via CSS (roda antes mesmo da hidratação — bom para o LCP). */
const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 64]);
  const discY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 28]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-16 lg:pt-[72px]"
    >
      <div className="container-site">
        {/* Linha de metadados (referência editorial) */}
        <div
          className="label-mono flex items-center justify-between gap-6 border-b border-line py-4 text-muted motion-safe:animate-fade-in"
          style={delay(80)}
        >
          <p className="flex items-center gap-3 max-[374px]:text-[0.625rem]">
            {/* No celular fica só o rótulo, em uma linha; o contador entra a partir de 640 px. */}
            <span className="hidden whitespace-nowrap text-fg sm:inline">01 / 06</span>
            <span aria-hidden className="hidden h-px w-12 shrink-0 bg-line-strong sm:block" />
            <span className="flex items-center gap-2.5">
              <span aria-hidden className="size-1.5 shrink-0 bg-accent sm:hidden" />
              Assistência técnica em informática
            </span>
          </p>
          <p className="hidden items-center gap-3 sm:flex">
            <MapPin aria-hidden className="size-3.5" />
            <span>{site.location.label}</span>
            <span aria-hidden className="hidden text-subtle lg:inline">
              {site.location.coordinates.label}
            </span>
          </p>
        </div>

        <div className="relative grid gap-2 pt-8 pb-10 sm:gap-6 sm:pt-14 sm:pb-12 lg:grid-cols-12 lg:gap-0 lg:pt-16 lg:pb-16">
          <div className="relative z-10 lg:col-span-7 lg:pt-4">
            <h1 id="hero-title" className="display title-hero text-fg">
              {TITLE_LINES.map((line, index) => (
                <Fragment key={line}>
                  <span className="-mt-[0.26em] block overflow-hidden pt-[0.26em]">
                    <span className="block motion-safe:animate-rise" style={delay(140 + index * 90)}>
                      {line}
                    </span>
                  </span>{' '}
                </Fragment>
              ))}
              <span
                className="block overflow-hidden pt-[0.26em]"
                // "VOCÊ": o acento precisa de respiro em relação à linha de cima (ver utils/display-type.ts).
                style={{ marginTop: `${displayLineGap('você', TITLE_LINES.at(-1)) - 0.26}em` }}
              >
                <span className="block motion-safe:animate-rise" style={delay(140 + 3 * 90)}>
                  você<span className="text-accent">.</span>
                </span>
              </span>
            </h1>

            <p
              className="mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-muted sm:mt-8 sm:text-lg lg:max-w-[27rem] xl:max-w-[34rem] motion-safe:animate-fade-up"
              style={delay(520)}
            >
              Na MegaByte, oferecemos soluções tecnológicas com qualidade, confiança e atendimento
              especializado para manter seus equipamentos funcionando e ajudar você a alcançar o melhor
              desempenho.
            </p>

            <div
              className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:mt-9 motion-safe:animate-fade-up"
              style={delay(640)}
            >
              <ButtonExternal href={buildWhatsAppUrl()} size="lg">
                Solicitar orçamento
              </ButtonExternal>
              <ButtonLink to="/#servicos" variant="secondary" size="lg" icon="down">
                Conhecer nossos serviços
              </ButtonLink>
            </div>

            <ul
              aria-label="Serviços"
              className="label-mono mt-12 hidden flex-wrap gap-x-5 gap-y-2 text-subtle sm:flex motion-safe:animate-fade-in"
              style={delay(820)}
            >
              {SERVICES.map((service) => (
                <li key={service.slug} className="group/svc flex items-center gap-5">
                  {service.shortName}
                  <span aria-hidden className="size-[3px] bg-line-strong group-last/svc:hidden" />
                </li>
              ))}
            </ul>
          </div>

          {/* Composição visual: disco + órbita + foto fundida ao tema */}
          <div className="relative lg:col-span-5 lg:-ml-20">
            <div className="relative mx-auto aspect-[764/1024] w-full max-w-[420px] sm:max-w-[520px] lg:-mt-6 lg:max-w-none">
              <m.div
                aria-hidden
                style={{ y: discY }}
                className="absolute top-[55%] left-1/2 aspect-square w-[96%] -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  className="size-full rounded-full bg-surface-2 motion-safe:animate-scale-in"
                  style={delay(200)}
                />
              </m.div>

              <svg
                aria-hidden
                viewBox="0 0 100 134"
                className="absolute inset-0 size-full overflow-visible text-line-strong"
              >
                <circle
                  cx="50"
                  cy="73.7"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.18"
                  pathLength={1}
                  strokeDasharray="1"
                  className="motion-safe:animate-draw"
                  style={{ ...delay(450), animationDuration: '1.6s' }}
                />
                <circle
                  cx="88.2"
                  cy="35.5"
                  r="1.1"
                  className="fill-accent motion-safe:animate-fade-in"
                  style={delay(1300)}
                />
                {[
                  [8, 26],
                  [93, 112],
                ].map(([x, y]) => (
                  <g key={`${x}-${y}`} stroke="currentColor" strokeWidth="0.22" className="text-subtle">
                    <line x1={x! - 2.2} y1={y} x2={x! + 2.2} y2={y} />
                    <line x1={x} y1={y! - 2.2} x2={x} y2={y! + 2.2} />
                  </g>
                ))}
              </svg>

              <m.div style={{ y: imageY }} className="absolute inset-0">
                <ThemedImage
                  light="/images/workstation-light.webp"
                  dark="/images/workstation-dark.webp"
                  alt="Computador desktop com gabinete de vidro, ventoinhas iluminadas, monitor, teclado e mouse"
                  fit="contain"
                  position="center 62%"
                  blend
                  className="size-full motion-safe:animate-fade-up"
                />
              </m.div>

              <p
                className="label-mono absolute top-[3%] right-0 hidden text-right leading-[1.8] text-muted motion-safe:animate-fade-in sm:right-2 sm:block"
                style={delay(1000)}
              >
                <span aria-hidden className="mb-2 ml-auto block h-px w-10 bg-accent" />
                <span className="block text-fg">Qualidade</span>
                <span className="block">Confiança</span>
                <span className="block">Preço justo</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
