import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { ButtonExternal } from '@/components/ui/Button';
import { ServiceVisual } from '@/components/ui/ServiceVisual';
import { SERVICES, type ServiceInfo } from '@/config/services';
import { cn } from '@/utils/cn';
import { whatsAppUrlForService } from '@/utils/whatsapp';

/**
 * Card de serviço: número, ícone, ilustração própria, descrição e ações.
 * No celular o card é compacto (sem a ilustração), para a lista de serviços
 * caber em poucas rolagens; a ilustração aparece a partir de 640 px.
 */
export function ServiceCard({ service, compact = false }: { service: ServiceInfo; compact?: boolean }) {
  const Icon = service.icon;
  const headingId = `servico-${service.slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className="group/card relative flex h-full flex-col rounded-[4px] border border-line bg-surface p-5 transition-[translate,box-shadow,border-color] duration-300 ease-[var(--ease-out-quint)] hover:-translate-y-1 hover:border-line-strong hover:shadow-lift sm:p-7"
    >
      <div className="flex items-center justify-between">
        <span className="label-mono text-subtle">
          <span className="text-fg">{service.number}</span> / {String(SERVICES.length).padStart(2, '0')}
        </span>
        <span className="grid size-10 place-items-center rounded-full border border-line text-fg transition-[background-color,border-color,color,rotate] duration-300 group-hover/card:-rotate-6 group-hover/card:border-ink group-hover/card:bg-ink group-hover/card:text-ink-fg">
          <Icon aria-hidden strokeWidth={1.6} className="size-[18px]" />
        </span>
      </div>

      {!compact && (
        <div
          className="mt-6 hidden aspect-[16/10] rounded-[3px] border border-line bg-bg px-4 py-3 text-muted transition-colors duration-500 group-hover/card:text-fg sm:block"
          style={{
            backgroundImage: 'radial-gradient(var(--line-strong) 0.8px, transparent 0.8px)',
            backgroundSize: '14px 14px',
          }}
        >
          <ServiceVisual visual={service.visual} />
        </div>
      )}

      <h3
        id={headingId}
        className={cn(
          'font-semibold tracking-tight text-fg',
          compact ? 'mt-6 text-lg sm:mt-8' : 'mt-5 text-lg sm:mt-7 sm:text-xl',
        )}
      >
        {service.name}
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted sm:mt-3">{service.description}</p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6 sm:pt-7">
        <ButtonExternal
          href={whatsAppUrlForService(service.slug)}
          variant="secondary"
          size="sm"
          aria-label={`Solicitar orçamento de ${service.name.toLowerCase()} pelo WhatsApp`}
        >
          Solicitar orçamento
        </ButtonExternal>
        <Link
          to={`/servicos/${service.slug}`}
          aria-label={`Saiba mais sobre ${service.name.toLowerCase()}`}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-[background-color,border-color,color] duration-300 hover:border-ink hover:bg-ink hover:text-ink-fg"
        >
          <ArrowRight
            aria-hidden
            className="size-4 transition-[rotate] duration-300 ease-[var(--ease-out-expo)] group-hover/card:-rotate-45"
          />
        </Link>
      </div>
    </article>
  );
}
