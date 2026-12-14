import { ButtonExternal } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { Reveal } from '@/components/ui/Reveal';
import { WaveBackdrop } from '@/components/ui/WaveBackdrop';
import { site } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

export function FinalCta() {
  return (
    <section data-hide-whatsapp-fab aria-labelledby="cta-title" className="pb-16 sm:pb-20 lg:pb-24">
      <div className="container-site">
        <Reveal y={24}>
          <div className="relative isolate overflow-hidden rounded-[4px] border border-line bg-surface-2 px-5 py-12 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <WaveBackdrop className="-z-10 text-surface-3/70" />
            <Logo
              variant="monogram"
              decorative
              className="absolute -right-8 -bottom-6 -z-10 hidden h-[78%] text-fg/[0.045] md:block"
            />

            <p className="label-mono flex items-center gap-3 text-muted">
              <span aria-hidden className="size-1.5 bg-accent" />
              {site.slogan}
            </p>
            <h2
              id="cta-title"
              className="display mt-6 max-w-4xl text-[clamp(2.25rem,1.2rem+4.8vw,6.25rem)] text-fg sm:mt-8"
            >
              Seu equipamento merece o cuidado certo<span className="text-accent">.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-muted sm:mt-6 sm:text-lg">
              Conte com a MegaByte para encontrar a solução ideal para sua necessidade.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-8">
              <ButtonExternal href={buildWhatsAppUrl()} size="lg">
                Falar com a MegaByte
              </ButtonExternal>
              <a
                href={`tel:${site.contact.whatsapp.tel}`}
                className="self-center py-2 font-mono text-sm tracking-wider text-muted transition-colors hover:text-fg sm:self-auto"
              >
                {site.contact.whatsapp.display}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
