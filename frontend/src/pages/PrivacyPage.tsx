import type { ReactNode } from 'react';
import { ButtonExternal } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { QUOTE_CHANNEL } from '@/config/features';
import { site } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { AccentDot, DisplayLines } from '@/components/ui/DisplayLines';

/**
 * Política de privacidade (LGPD — Lei nº 13.709/2018).
 * Texto-base preparado para o site; recomenda-se revisão pela empresa antes da publicação.
 */
const LAST_UPDATE = 'dezembro de 2026';

/** No modo WhatsApp (site sem backend) o formulário não grava nada: os dados seguem pelo WhatsApp. */
const VIA_WHATSAPP = QUOTE_CHANNEL === 'whatsapp';

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  {
    id: 'dados-coletados',
    title: 'Quais dados coletamos',
    body: (
      <>
        <p>
          Coletamos apenas os dados que você informa no formulário de orçamento: <strong>nome</strong>,{' '}
          <strong>telefone/WhatsApp</strong>, <strong>e-mail</strong> (opcional),{' '}
          <strong>serviço desejado</strong> e a <strong>descrição</strong> da sua necessidade.{' '}
          {VIA_WHATSAPP
            ? 'O site não grava esses dados: o formulário apenas monta uma mensagem no WhatsApp, e ela só chega à MegaByte se você confirmar o envio.'
            : 'Também registramos a data e a hora do envio e do seu consentimento.'}
        </p>
        <p>
          Não pedimos documentos, senhas ou dados de pagamento pelo site. Evite incluir esse tipo de
          informação na descrição.
        </p>
      </>
    ),
  },
  {
    id: 'finalidade',
    title: 'Para que usamos',
    body: (
      <ul>
        <li>Responder à sua solicitação e entrar em contato pelo telefone/WhatsApp ou e-mail informado;</li>
        <li>Preparar o orçamento e acompanhar o atendimento do serviço solicitado;</li>
        {!VIA_WHATSAPP && <li>Prevenir envios abusivos ou automatizados no formulário.</li>}
      </ul>
    ),
  },
  {
    id: 'base-legal',
    title: 'Base legal',
    body: (
      <p>
        O tratamento é feito com base no seu <strong>consentimento</strong> (art. 7º, I, da LGPD), registrado
        ao marcar a caixa de concordância do formulário, e na execução de{' '}
        <strong>procedimentos preliminares</strong> a um contrato de prestação de serviço solicitado por você
        (art. 7º, V).
      </p>
    ),
  },
  {
    id: 'compartilhamento',
    title: 'Compartilhamento',
    body: (
      <>
        <p>
          Seus dados <strong>não são vendidos nem cedidos</strong> a terceiros para fins de marketing.{' '}
          {VIA_WHATSAPP
            ? `Eles ficam na conversa do WhatsApp com a ${site.name} e são usados apenas pela equipe para o atendimento.`
            : `Eles ficam armazenados no banco de dados do site e são acessados apenas pela equipe da ${site.name} para o atendimento.`}
        </p>
        <p>
          Ao clicar em um botão de WhatsApp, você é direcionado ao aplicativo do WhatsApp, serviço de
          terceiros com política de privacidade própria. A mensagem só é enviada se você confirmar o envio.
        </p>
      </>
    ),
  },
  {
    id: 'retencao',
    title: 'Por quanto tempo guardamos',
    body: (
      <p>
        Mantemos os dados pelo tempo necessário para concluir o atendimento e cumprir obrigações legais.
        Depois disso, eles são excluídos ou anonimizados. Você pode pedir a exclusão antes, a qualquer
        momento.
      </p>
    ),
  },
  {
    id: 'direitos',
    title: 'Seus direitos',
    body: (
      <>
        <p>
          Conforme o art. 18 da LGPD, você pode solicitar: confirmação de que tratamos seus dados, acesso,
          correção, anonimização ou exclusão, informações sobre compartilhamento e a revogação do
          consentimento.
        </p>
        <p>
          Para exercer esses direitos, fale com a {site.name} pelo WhatsApp {site.contact.whatsapp.display}
          {site.contact.email ? ` ou pelo e-mail ${site.contact.email}` : ''}.
        </p>
      </>
    ),
  },
  {
    id: 'seguranca',
    title: 'Segurança',
    body: (
      <p>
        {VIA_WHATSAPP
          ? 'O site é acessado por conexão criptografada (HTTPS) e não armazena os dados digitados no formulário. Os dados dos clientes nunca ficam disponíveis publicamente no site.'
          : 'Adotamos medidas técnicas para proteger as informações: conexão criptografada (HTTPS), validação dos dados enviados, limite de envios para evitar abuso e acesso restrito ao banco de dados. Os dados dos clientes nunca ficam disponíveis publicamente no site.'}
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies e armazenamento local',
    body: (
      <p>
        O site não usa cookies de rastreamento, publicidade ou ferramentas de análise de terceiros. Guardamos
        apenas a sua preferência de tema (claro ou escuro) no armazenamento local do navegador, sem qualquer
        dado pessoal.
      </p>
    ),
  },
];

export function PrivacyPage() {
  return (
    <article aria-labelledby="privacidade-title" className="pt-16 lg:pt-[72px]">
      <div className="container-site grid gap-10 py-12 sm:gap-12 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <header className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <SectionLabel index="LGPD">Privacidade</SectionLabel>
          <h1 id="privacidade-title" className="display title-section mt-6 sm:mt-8">
            <DisplayLines lines={['Política de', 'privacidade']} end={<AccentDot />} />
          </h1>
          <p className="label-mono mt-6 text-subtle">Última atualização: {LAST_UPDATE}</p>
          <nav aria-label="Seções da política" className="mt-10 hidden lg:block">
            <ol className="space-y-2 text-sm">
              {SECTIONS.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group/toc flex items-center gap-3 text-muted transition-colors hover:text-fg"
                  >
                    <span className="label-mono w-5 text-subtle">{String(index + 1).padStart(2, '0')}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        <div className="lg:col-span-8">
          <p className="text-[1.0625rem] leading-relaxed text-fg sm:text-lg">
            Esta política explica como a <strong>{site.legalName}</strong>, de {site.location.label}, trata os
            dados pessoais enviados por este site, em conformidade com a Lei Geral de Proteção de Dados (Lei
            nº 13.709/2018).
          </p>

          <div className="mt-10 border-t border-line sm:mt-12">
            {SECTIONS.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="grid gap-3 border-b border-line py-8 sm:grid-cols-[4rem_1fr] sm:gap-4 sm:py-10"
              >
                <span aria-hidden className="label-mono text-subtle">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2
                    id={`${section.id}-title`}
                    className="text-lg font-semibold tracking-tight text-fg sm:text-xl"
                  >
                    {section.title}
                  </h2>
                  <div className="prose-site mt-4">{section.body}</div>
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start gap-4 rounded-[4px] border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-md text-muted">
              Dúvidas sobre seus dados ou quer solicitar a exclusão? Fale diretamente com a {site.name}.
            </p>
            <ButtonExternal
              href={buildWhatsAppUrl(
                'Olá! Gostaria de falar sobre os meus dados pessoais enviados pelo site.',
              )}
              variant="secondary"
            >
              Falar no WhatsApp
            </ButtonExternal>
          </div>
        </div>
      </div>
    </article>
  );
}
