import { CircleAlert, CircleCheck, LoaderCircle, RotateCcw, Send } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { Link } from 'react-router';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';
import { Button, ButtonExternal } from '@/components/ui/Button';
import { Checkbox, Field, SelectInput, TextArea, TextInput } from '@/components/ui/FormControls';
import { describedBy } from '@/utils/aria';
import { QUOTE_CHANNEL, type QuoteChannel } from '@/config/features';
import { EASE_OUT } from '@/config/motion';
import { WHATSAPP_MESSAGES } from '@/config/whatsapp';
import { QUOTE_FIELD_ID, useQuoteForm } from '@/hooks/useQuoteForm';
import { useServiceOptions } from '@/hooks/useServiceOptions';
import { QUOTE_STATUS_LABEL } from '@/types/quote';
import { QUOTE_LIMITS } from '@/utils/quote-validation';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

const id = QUOTE_FIELD_ID;

/**
 * Leva o foco (e a rolagem) para a confirmação assim que ela aparece, para que leitores de tela
 * anunciem o resultado. É uma ref de callback porque o painel só é montado depois da animação de saída.
 */
const focusOnMount = (element: HTMLDivElement | null) => {
  element?.focus();
};

export function ContactForm({
  initialService = '',
  channel = QUOTE_CHANNEL,
}: {
  initialService?: string;
  /** "api" grava no banco; "whatsapp" abre o WhatsApp com a mensagem pronta (site sem backend). */
  channel?: QuoteChannel;
}) {
  const { options } = useServiceOptions(channel);
  const {
    values,
    errors,
    status,
    serverError,
    receipt,
    whatsAppUrl,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  } = useQuoteForm(initialService, channel);
  const submitting = status === 'submitting';
  const viaWhatsApp = channel === 'whatsapp';

  return (
    <div className="relative rounded-[4px] border border-line bg-surface p-5 shadow-soft sm:p-8 lg:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' && receipt ? (
          <m.div
            key="success"
            ref={focusOnMount}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="flex min-h-[26rem] scroll-mt-[5.5rem] flex-col justify-center outline-none sm:min-h-[32rem]"
          >
            <span className="grid size-14 place-items-center rounded-full bg-success-soft text-success">
              <CircleCheck aria-hidden className="size-7" strokeWidth={1.75} />
            </span>
            <h3 className="display mt-8 text-[clamp(2rem,1.4rem+2vw,3rem)] text-fg">Solicitação enviada.</h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Recebemos o seu pedido de orçamento para{' '}
              <strong className="font-medium text-fg">{receipt.service.name}</strong>. A MegaByte entrará em
              contato pelo telefone informado.
            </p>

            <dl className="mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-line bg-line">
              <div className="bg-bg p-4">
                <dt className="label-mono text-subtle">Protocolo</dt>
                <dd className="mt-2 font-mono text-lg font-medium text-fg">{receipt.protocol}</dd>
              </div>
              <div className="bg-bg p-4">
                <dt className="label-mono text-subtle">Situação</dt>
                <dd className="mt-2 flex items-center gap-2 text-lg font-medium text-fg">
                  <span aria-hidden className="size-2 rounded-full bg-accent" />
                  {QUOTE_STATUS_LABEL[receipt.status]}
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonExternal href={buildWhatsAppUrl(WHATSAPP_MESSAGES.afterQuote(receipt.protocol))}>
                Agilizar pelo WhatsApp
              </ButtonExternal>
              <Button variant="secondary" onClick={reset}>
                <RotateCcw aria-hidden className="size-4" /> Nova solicitação
              </Button>
            </div>
          </m.div>
        ) : status === 'success' && whatsAppUrl ? (
          <m.div
            key="success-whatsapp"
            ref={focusOnMount}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="flex min-h-[26rem] scroll-mt-[5.5rem] flex-col justify-center outline-none sm:min-h-[32rem]"
          >
            <span className="grid size-14 place-items-center rounded-full bg-success-soft text-success">
              <WhatsAppIcon className="size-7" />
            </span>
            <h3 className="display mt-8 text-[clamp(2rem,1.4rem+2vw,3rem)] text-fg">
              Mensagem pronta no WhatsApp.
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Abrimos uma conversa com a MegaByte com os dados da sua solicitação.{' '}
              <strong className="font-medium text-fg">Para concluir, toque em enviar no WhatsApp.</strong>
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-subtle">
              Se o WhatsApp não abriu, use o botão abaixo.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonExternal href={whatsAppUrl}>Abrir o WhatsApp</ButtonExternal>
              <Button variant="secondary" onClick={reset}>
                <RotateCcw aria-hidden className="size-4" /> Nova solicitação
              </Button>
            </div>
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby="form-orcamento-title"
            aria-busy={submitting}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 id="form-orcamento-title" className="text-xl font-semibold tracking-tight text-fg">
                Solicite seu orçamento
              </h3>
              <p className="label-mono text-subtle">
                <span className="text-accent">*</span> Campos obrigatórios
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6">
              <Field id={id('name')} label="Nome" required error={errors.name} className="sm:col-span-2">
                <TextInput
                  id={id('name')}
                  name="name"
                  autoComplete="name"
                  placeholder="Seu nome completo"
                  maxLength={QUOTE_LIMITS.nameMax}
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={!!errors.name}
                  aria-required="true"
                  aria-describedby={describedBy(id('name'), errors.name)}
                />
              </Field>

              <Field id={id('phone')} label="Telefone ou WhatsApp" required error={errors.phone}>
                <TextInput
                  id={id('phone')}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="(34) 90000-0000"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={!!errors.phone}
                  aria-required="true"
                  aria-describedby={describedBy(id('phone'), errors.phone)}
                />
              </Field>

              <Field id={id('email')} label="E-mail" optional error={errors.email}>
                <TextInput
                  id={id('email')}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="voce@email.com"
                  maxLength={QUOTE_LIMITS.emailMax}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={!!errors.email}
                  aria-describedby={describedBy(id('email'), errors.email)}
                />
              </Field>

              <Field
                id={id('service')}
                label="Serviço desejado"
                required
                error={errors.service}
                className="sm:col-span-2"
              >
                <SelectInput
                  id={id('service')}
                  name="service"
                  value={values.service}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={!!errors.service}
                  aria-required="true"
                  aria-describedby={describedBy(id('service'), errors.service)}
                >
                  <option value="" disabled>
                    Selecione um serviço
                  </option>
                  {options.map((option) => (
                    <option key={option.slug} value={option.slug}>
                      {option.name}
                    </option>
                  ))}
                </SelectInput>
              </Field>

              <Field
                id={id('description')}
                label="Descreva sua necessidade"
                required
                error={errors.description}
                hint="Ex.: modelo do equipamento, o que está acontecendo e desde quando."
                className="sm:col-span-2"
              >
                <TextArea
                  id={id('description')}
                  name="description"
                  rows={5}
                  maxLength={QUOTE_LIMITS.descriptionMax}
                  placeholder="Conte um pouco sobre o seu equipamento e o que você precisa."
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={!!errors.description}
                  aria-required="true"
                  aria-describedby={describedBy(id('description'), errors.description, true)}
                />
                <span aria-hidden className="-mt-1 self-end font-mono text-xs text-subtle">
                  {values.description.length}/{QUOTE_LIMITS.descriptionMax}
                </span>
              </Field>

              {/* Honeypot anti-spam: invisível para pessoas e leitores de tela */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor={id('website')}>Não preencha este campo</label>
                <input
                  id={id('website')}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              <div className="sm:col-span-2">
                <Checkbox
                  id={id('consent')}
                  name="consent"
                  checked={values.consent}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={!!errors.consent}
                  aria-required="true"
                  aria-describedby={describedBy(id('consent'), errors.consent)}
                  label={
                    <>
                      Concordo com o uso dos meus dados para que a MegaByte entre em contato sobre esta
                      solicitação, conforme a{' '}
                      <Link
                        to="/privacidade"
                        className="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                      >
                        Política de Privacidade
                      </Link>
                      .
                    </>
                  }
                />
                {errors.consent && (
                  <p
                    id={`${id('consent')}-error`}
                    className="mt-2 ml-8 flex items-center gap-1.5 text-[0.8125rem] text-danger"
                  >
                    <CircleAlert aria-hidden className="size-3.5 shrink-0" />
                    {errors.consent}
                  </p>
                )}
              </div>
            </div>

            <div aria-live="polite" aria-atomic="true">
              {serverError && status === 'error' && (
                <div
                  role="alert"
                  className="mt-8 flex gap-3 rounded-[3px] border border-danger/30 bg-danger-soft p-4 text-sm text-fg motion-safe:animate-fade-up motion-safe:[animation-duration:250ms]"
                >
                  <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-danger" />
                  <div>
                    <p className="font-medium">{serverError}</p>
                    <p className="mt-1 text-muted">
                      Se preferir,{' '}
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-fg underline underline-offset-4"
                      >
                        fale conosco pelo WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col-reverse gap-4 border-t border-line pt-6 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
              {viaWhatsApp ? (
                <p className="max-w-xs text-sm leading-relaxed text-muted">
                  Ao enviar, o WhatsApp abre com a sua mensagem pronta.
                </p>
              ) : (
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
                >
                  <WhatsAppIcon className="size-4" />
                  Prefere o WhatsApp?<span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}
              <Button type="submit" size="lg" disabled={submitting} className="sm:min-w-56">
                {viaWhatsApp ? (
                  <>
                    Enviar pelo WhatsApp <WhatsAppIcon className="size-4" />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </>
                ) : submitting ? (
                  <>
                    <LoaderCircle aria-hidden className="size-4 animate-spin" /> Enviando…
                  </>
                ) : (
                  <>
                    Enviar solicitação <Send aria-hidden className="size-4" />
                  </>
                )}
              </Button>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
