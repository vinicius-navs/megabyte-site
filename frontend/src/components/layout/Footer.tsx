import { ArrowUp, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { Logo } from '@/components/ui/Logo';
import { BitRule } from '@/components/ui/SectionLabel';
import { NAV_ITEMS } from '@/config/navigation';
import { SERVICES } from '@/config/services';
import { site } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

function FooterHeading({ children }: { children: ReactNode }) {
  return <h2 className="label-mono mb-5 text-subtle">{children}</h2>;
}

const linkClass =
  'inline-flex items-center gap-2 py-1 text-[0.9375rem] text-muted transition-colors duration-200 hover:text-fg';

export function Footer() {
  const { whatsapp, instagram, email } = site.contact;

  return (
    <footer className="border-t border-line">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-12 lg:col-span-4">
          <Link to="/" aria-label="MegaByte – Soluções Tecnológicas, página inicial" className="inline-block">
            <Logo variant="full" decorative className="h-28 text-fg sm:h-32" />
          </Link>
          <p className="mt-8 max-w-xs text-lg leading-snug font-medium text-fg">{site.slogan}</p>
          <BitRule className="mt-6 w-24 text-fg" />
        </div>

        <nav aria-label="Navegação do rodapé" className="md:col-span-4 lg:col-span-2">
          <FooterHeading>Navegação</FooterHeading>
          <ul>
            <li>
              <Link to="/" className={linkClass}>
                Início
              </Link>
            </li>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link to={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Serviços" className="md:col-span-4 lg:col-span-3">
          <FooterHeading>Serviços</FooterHeading>
          <ul>
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link to={`/servicos/${service.slug}`} className={linkClass}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4 lg:col-span-3">
          <FooterHeading>Contato</FooterHeading>
          <ul className="space-y-1">
            <li>
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <WhatsAppIcon className="size-4" />
                <span className="sr-only">WhatsApp </span>
                <span className="whitespace-nowrap">{whatsapp.display}</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              {instagram.url ? (
                <a href={instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <InstagramIcon className="size-4" />
                  {instagram.handle || 'Instagram'}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 py-1 text-[0.9375rem] text-subtle">
                  <InstagramIcon className="size-4" />
                  Instagram — em breve
                </span>
              )}
            </li>
            {email && (
              <li>
                <a href={`mailto:${email}`} className={linkClass}>
                  {email}
                </a>
              </li>
            )}
            <li>
              <a
                href={site.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 py-1 text-[0.9375rem] text-muted transition-colors duration-200 hover:text-fg"
              >
                <MapPin aria-hidden className="mt-[3px] size-4 shrink-0" />
                <span>
                  {site.location.streetAddress && (
                    <span className="block">{site.location.streetAddress}</span>
                  )}
                  <span className="block">{site.location.label}</span>
                </span>
                <span className="sr-only"> (abre o mapa em nova aba)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-4 py-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.legalName}. Todos os
            direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacidade" className="transition-colors hover:text-fg">
              Política de privacidade
            </Link>
            <a
              href="#topo"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-fg"
            >
              Voltar ao topo
              <ArrowUp aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
