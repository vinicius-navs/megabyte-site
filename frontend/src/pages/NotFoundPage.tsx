import { ButtonExternal, ButtonLink } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { WaveBackdrop } from '@/components/ui/WaveBackdrop';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { AccentDot, DisplayLines } from '@/components/ui/DisplayLines';

export function NotFoundPage() {
  return (
    <section aria-labelledby="nf-title" className="relative isolate overflow-hidden pt-16 lg:pt-[72px]">
      <WaveBackdrop className="-z-10 text-wave" />
      <div className="container-site flex min-h-[72svh] flex-col items-start justify-center py-16 sm:py-20">
        <Logo variant="monogram" decorative className="h-16 text-fg motion-safe:animate-fade-up" />
        <p className="label-mono mt-10 flex items-center gap-3 text-muted">
          <span aria-hidden className="size-1.5 bg-accent" />
          Erro 404
        </p>
        <h1
          id="nf-title"
          className="display mt-6 text-[clamp(2.75rem,1.5rem+6vw,7.5rem)] text-fg motion-safe:animate-fade-up"
          style={{ animationDelay: '80ms' }}
        >
          <DisplayLines lines={['Página não', 'encontrada']} end={<AccentDot />} />
        </h1>
        <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
          O endereço pode ter mudado ou não existe. Volte para o início ou fale com a gente.
        </p>
        <div className="mt-10 flex flex-col gap-3 xs:flex-row">
          <ButtonLink to="/" size="lg">
            Voltar para o início
          </ButtonLink>
          <ButtonExternal href={buildWhatsAppUrl()} variant="secondary" size="lg">
            Falar no WhatsApp
          </ButtonExternal>
        </div>
      </div>
    </section>
  );
}
