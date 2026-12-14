import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { site } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { ContactForm } from './ContactForm';
import { AccentDot, DisplayLines } from '@/components/ui/DisplayLines';

function ContactRow({
  icon,
  label,
  value,
  href,
  note,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  note?: string;
}) {
  const content = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-fg transition-[background-color,border-color,color] duration-300 group-hover/row:border-ink group-hover/row:bg-ink group-hover/row:text-ink-fg">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="label-mono block text-subtle">{label}</span>
        <span className="mt-1.5 block font-medium break-words text-fg sm:text-lg">{value}</span>
        {note && <span className="mt-0.5 block text-sm text-subtle">{note}</span>}
      </span>
      {href && (
        <ArrowUpRight
          aria-hidden
          className="size-5 shrink-0 text-muted transition-[translate,color] duration-300 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-fg"
        />
      )}
    </>
  );

  return (
    <li className="border-b border-line">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/row flex items-center gap-4 py-4 sm:gap-5 sm:py-5"
        >
          {content}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      ) : (
        <div className="group/row flex items-center gap-4 py-4 sm:gap-5 sm:py-5">{content}</div>
      )}
    </li>
  );
}

export function Contact({ initialService }: { initialService?: string }) {
  const { whatsapp, instagram, email } = site.contact;

  return (
    <section
      id="contato"
      data-hide-whatsapp-fab
      aria-labelledby="contato-title"
      className="section-y border-t border-line"
    >
      <div className="container-site grid gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="06">Contato</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="contato-title" className="display title-section mt-6 sm:mt-8">
              <DisplayLines lines={['Fale com', 'a MegaByte']} end={<AccentDot />} />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
              Envie sua solicitação de orçamento pelo formulário ou chame diretamente no WhatsApp.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-8 border-t border-line sm:mt-10">
              <ContactRow
                icon={<WhatsAppIcon className="size-[18px]" />}
                label="WhatsApp"
                value={whatsapp.display}
                href={buildWhatsAppUrl()}
              />
              {instagram.url ? (
                <ContactRow
                  icon={<InstagramIcon className="size-[18px]" />}
                  label="Instagram"
                  value={instagram.handle || 'Instagram'}
                  href={instagram.url}
                />
              ) : (
                <ContactRow
                  icon={<InstagramIcon className="size-[18px]" />}
                  label="Instagram"
                  value="Em breve"
                />
              )}
              {email && (
                <ContactRow
                  icon={<Mail aria-hidden className="size-[18px]" />}
                  label="E-mail"
                  value={email}
                />
              )}
              <ContactRow
                icon={<MapPin aria-hidden className="size-[18px]" strokeWidth={1.75} />}
                label="Endereço"
                value={site.location.streetAddress || site.location.label}
                note={site.location.streetAddress ? `${site.location.label} · Ver no mapa` : undefined}
                href={site.location.streetAddress ? site.location.mapsUrl : undefined}
              />
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="hidden sm:block">
            <p className="label-mono mt-6 text-subtle">{site.location.coordinates.label}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          {/* A chave recria o formulário quando o serviço pré-selecionado muda (ex.: /?servico=upgrades). */}
          <ContactForm key={initialService || 'padrao'} initialService={initialService} />
        </Reveal>
      </div>
    </section>
  );
}
