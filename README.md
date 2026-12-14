# MegaByte – Soluções Tecnológicas

Site institucional da **MegaByte** (Monte Carmelo – MG) — *Qualidade, confiança e preço justo.*

Aplicação full stack: site em React pré-renderizado (SEO e desempenho), API REST em Node.js/Express e
banco PostgreSQL. O formulário de orçamento é real: valida no navegador, valida de novo no servidor,
grava no PostgreSQL e devolve um protocolo de confirmação.

| Camada   | Tecnologias |
| -------- | ----------- |
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS 4, React Router 8, Motion, Lucide, Zod (mini) |
| Backend  | Node.js, Express 5, TypeScript, Zod 4, Helmet, CORS, express-rate-limit |
| Banco    | PostgreSQL + Prisma ORM 7 (driver adapter `pg`) |
| Qualidade | ESLint, Prettier, Vitest, Testing Library, Supertest |
| Entrega  | Docker, Docker Compose, Nginx |

Documentos de apoio: [planejamento](docs/planejamento.md) e [direção visual](docs/direcao-visual.md).

---

## Sumário

1. [Estrutura](#estrutura)
2. [Pré-requisitos](#pré-requisitos)
3. [Instalação](#instalação)
4. [Variáveis de ambiente](#variáveis-de-ambiente)
5. [Banco de dados](#banco-de-dados)
6. [Executando em desenvolvimento](#executando-em-desenvolvimento)
7. [Testes e qualidade](#testes-e-qualidade)
8. [Build de produção](#build-de-produção)
9. [Deploy](#deploy)
10. [API](#api)
11. [Personalização (logo, imagens, Instagram, e-mail, endereço)](#personalização)
12. [Segurança e LGPD](#segurança-e-lgpd)
13. [Informações pendentes](#informações-pendentes)

---

## Estrutura

```
megabyte/
├── backend/                 API REST (Express + Prisma)
│   ├── prisma/              schema.prisma, migrations e seed dos serviços
│   ├── scripts/             local-postgres.mjs (PostgreSQL embutido para desenvolvimento)
│   ├── src/
│   │   ├── config/          variáveis de ambiente (Zod) e conexão com o banco
│   │   ├── controllers/     camada HTTP
│   │   ├── middlewares/     segurança, validação, erros, request id
│   │   ├── routes/          rotas da API v1
│   │   ├── services/        regras de negócio (orçamentos, catálogo, health)
│   │   ├── validators/      schemas Zod
│   │   ├── utils/           logger, erros, telefone, protocolo
│   │   ├── app.ts           montagem do Express
│   │   └── server.ts        inicialização e encerramento gracioso
│   └── tests/               testes de integração (Supertest + PostgreSQL real)
├── frontend/                Site (React + Vite)
│   ├── nginx/               configuração do Nginx (produção)
│   ├── public/              fontes, imagens por tema, favicons, og-image, theme-init.js
│   ├── scripts/             prerender.mjs (gera HTML estático, sitemap e robots)
│   └── src/
│       ├── assets/brand/    máscaras da logo (PNG com transparência)
│       ├── components/      layout/, sections/, ui/
│       ├── config/          site.ts (dados da empresa), services, whatsapp, seo, navegação
│       ├── contexts/ hooks/ layouts/ pages/ services/ types/ utils/
│       ├── styles/index.css design system (tokens claro/escuro, utilitários)
│       ├── entry-server.tsx renderização no build (pré-render)
│       └── main.tsx         entrada do navegador
├── docs/                    planejamento e direção visual
├── docker-compose.yml
├── .env.example
└── README.md
```

## Pré-requisitos

- **Node.js 22.12 ou superior** (desenvolvido e testado com Node 26.15 e npm 11.21).
- **PostgreSQL 16 ou superior** — ou use o PostgreSQL embutido de desenvolvimento (`npm run db:local`,
  sem instalar nada) — ou Docker.
- Docker + Docker Compose (opcional, para rodar tudo em contêineres).

> **npm 11 e scripts de instalação:** o npm 11 pede aprovação para pacotes que executam scripts na
> instalação. O `backend/package.json` já lista em `allowScripts` os pacotes revisados (Prisma,
> esbuild e o PostgreSQL embutido). Se o npm pedir, aprove com `npm install-scripts approve <pacote>`.

## Instalação

```bash
cd backend  && npm install
cd ../frontend && npm install
```

## Variáveis de ambiente

Cada parte tem um `.env.example` comentado. Copie e ajuste:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env      # opcional em desenvolvimento
cp .env.example .env                        # somente para o Docker Compose
```

**Backend (`backend/.env`)**

| Variável | Descrição |
| --- | --- |
| `DATABASE_URL` | Conexão PostgreSQL |
| `TEST_DATABASE_URL` | Banco **separado** usado pelos testes (é migrado e limpo) |
| `PORT`, `HOST` | Porta/host da API (padrão `3333`, `0.0.0.0`) |
| `CORS_ORIGINS` | Origens autorizadas, separadas por vírgula |
| `TRUST_PROXY` | Nº de proxies à frente da API (`1` atrás do Nginx) |
| `RATE_LIMIT_*`, `QUOTE_RATE_LIMIT_MAX` | Limites contra abuso (geral e envio de orçamentos) |
| `DUPLICATE_WINDOW_MINUTES` | Janela para bloquear envios idênticos repetidos |
| `LOG_LEVEL` | `debug`, `info`, `warn`, `error` ou `silent` |

**Frontend (`frontend/.env`)** — tudo que começa com `VITE_` é **público** (vai para o navegador):

| Variável | Descrição |
| --- | --- |
| `VITE_SITE_URL` | Domínio oficial (canonical, Open Graph, sitemap, JSON-LD) — **pendente** |
| `VITE_API_URL` | Endereço da API (padrão `/api/v1`) |
| `VITE_QUOTE_CHANNEL` | `api` (padrão: grava no PostgreSQL) ou `whatsapp` (site sem backend: abre o WhatsApp com a mensagem pronta) |
| `BASE_PATH` | Caminho base do site (`/`; no GitHub Pages sem domínio próprio, `/megabyte-site/`) |
| `VITE_WHATSAPP_NUMBER` | WhatsApp internacional só com números (padrão `5534988785335`) |
| `VITE_INSTAGRAM_URL`, `VITE_INSTAGRAM_HANDLE` | Instagram (padrão: `@mega.byt3`) |
| `VITE_CONTACT_EMAIL` | E-mail comercial — **pendente** (vazio fica oculto) |
| `DEV_API_PROXY_TARGET` | Só em desenvolvimento: destino do proxy `/api` do Vite |

## Banco de dados

**Opção A — PostgreSQL embutido (desenvolvimento, sem instalação):**

```bash
cd backend
npm run db:local        # deixa rodando; cria os bancos "megabyte" e "megabyte_test" na porta 5432
```

Os dados ficam em `backend/.local-postgres/` (ignorado pelo Git). O usuário/senha `megabyte`/`megabyte`
desse banco serve **apenas** para desenvolvimento local; use-o em `DATABASE_URL` e `TEST_DATABASE_URL`
(`postgresql://megabyte:megabyte@localhost:5432/megabyte?schema=public` e `.../megabyte_test?...`).

**Opção B — PostgreSQL próprio:** crie um usuário e dois bancos (`megabyte` e `megabyte_test`) e ajuste
`DATABASE_URL` / `TEST_DATABASE_URL`.

**Migrations e serviços iniciais:**

```bash
cd backend
npm run db:migrate      # desenvolvimento: aplica/cria migrations (prisma migrate dev)
npm run db:seed         # cadastra/atualiza os serviços (idempotente)
npm run db:deploy       # produção: aplica migrations existentes (prisma migrate deploy)
npm run db:studio       # Prisma Studio para consultar os pedidos LOCALMENTE
```

## Executando em desenvolvimento

Em dois terminais:

```bash
cd backend  && npm run dev     # API em http://localhost:3333/api/v1 (recarrega ao salvar)
cd frontend && npm run dev     # Site em http://localhost:5173 (encaminha /api para a API)
```

## Testes e qualidade

```bash
cd backend
npm run typecheck && npm run lint && npm run format:check
npm test          # 30 testes: API + PostgreSQL real (usa TEST_DATABASE_URL, nunca o banco principal)

cd ../frontend
npm run typecheck && npm run lint && npm run format:check
npm test          # 20 testes: WhatsApp, telefone, validação, formulário, rotas, tema
```

Os testes do backend exigem o PostgreSQL ativo e `TEST_DATABASE_URL` diferente de `DATABASE_URL`.

## Build de produção

```bash
cd backend  && npm run build && npm start          # API compilada (dist/)
cd frontend && npm run build && npm run preview    # site em http://localhost:4173
```

O `npm run build` do frontend:

1. checa os tipos e gera o bundle do navegador;
2. renderiza cada rota no build (`scripts/prerender.mjs`): `index.html`, `servicos/<serviço>.html`,
   `privacidade.html` e `404.html`, já com conteúdo, título, descrição, Open Graph e dados estruturados;
3. gera `sitemap.xml` e `robots.txt` com o domínio de `VITE_SITE_URL` (avisa se ainda estiver pendente).

## Deploy

### GitHub Pages (publicado hoje)

O site está no ar em **https://vinicius-navs.github.io/megabyte-site/**, publicado pelo workflow
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml): a cada envio para a branch
`main` que altere `frontend/`, o GitHub roda lint, testes e build e publica `frontend/dist`.

O GitHub Pages hospeda **apenas arquivos estáticos** — não executa a API nem o PostgreSQL. Por isso,
nessa publicação o formulário usa `VITE_QUOTE_CHANNEL=whatsapp`: ele valida os campos e abre o
WhatsApp da MegaByte com a mensagem pronta (nada é gravado; a confirmação diz que falta tocar em
enviar). Para voltar ao formulário com banco de dados e protocolo, publique também a API (veja as
opções abaixo) e gere o site com `VITE_QUOTE_CHANNEL=api`.

**Domínio próprio no Pages:** em *Settings → Pages → Custom domain* informe o domínio e configure o
DNS conforme as instruções do GitHub; depois crie as variáveis do repositório `SITE_URL`
(ex.: `https://www.megabyte.com.br`) e `BASE_PATH` (`/`) em *Settings → Secrets and variables →
Actions → Variables* e rode o workflow de novo.

### Com Docker Compose (site + API + banco em um servidor)

```bash
cp .env.example .env          # defina POSTGRES_PASSWORD, SITE_URL, CORS_ORIGINS...
docker compose up -d --build  # site em http://<servidor>:8080
```

O Compose sobe: `db` (PostgreSQL 18, sem porta exposta), `migrate` (aplica migrations e seed e
encerra), `backend` (API) e `frontend` (Nginx servindo o site e encaminhando `/api` para a API).
Coloque **HTTPS** à frente (proxy reverso/CDN com certificado ou `listen 443 ssl` no Nginx) e, com o
HTTPS funcionando, ative o HSTS em `frontend/nginx/security-headers.conf`.

> Os arquivos Docker foram escritos e revisados, mas **não puderam ser executados neste ambiente**
> (Docker não instalado). Rode `docker compose up --build` uma vez em um ambiente com Docker antes de
> publicar.

### Separado (hospedagem estática + Node)

- **Site:** publique `frontend/dist/` em qualquer hospedagem estática. Configure URLs limpas
  (`/servicos/upgrades` → `servicos/upgrades.html`) e `404.html` como página de erro (o
  `frontend/nginx/default.conf` serve de referência, inclusive os cabeçalhos de segurança).
- **API:** `npm ci && npm run build && npm run db:deploy && npm start` em um servidor Node, com
  `NODE_ENV=production`, `DATABASE_URL`, `CORS_ORIGINS` (domínio do site) e `TRUST_PROXY` corretos.
  Se a API ficar em outro domínio, defina `VITE_API_URL` com a URL completa antes do build do site.

## API

Base: `/api/v1`. Respostas no formato `{ "data": ... }` ou `{ "error": { code, message, fields?, requestId } }`.

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/` | Informações públicas da API |
| `GET` | `/health` | Saúde da API e do banco (`200` ok / `503` degradado) |
| `GET` | `/services` | Serviços ativos (slug, nome, resumo) — alimenta o formulário |
| `POST` | `/quotes` | Cria um pedido de orçamento e devolve `protocol`, `status`, `service`, `createdAt` |

Não existe rota pública de leitura de pedidos: dados de clientes **nunca** são expostos. Exemplo:

```bash
curl -X POST http://localhost:3333/api/v1/quotes \
  -H "Content-Type: application/json" \
  -d '{"name":"Maria Silva","phone":"(34) 99999-0000","email":"","service":"upgrades","description":"Quero instalar um SSD.","consent":true,"website":""}'
```

Erros tratados: `422` validação (com campo a campo), `409` envio duplicado, `429` excesso de envios,
`415` conteúdo não JSON, `400` JSON inválido ou bot (campo isca preenchido), `413` corpo grande.

O banco (`prisma/schema.prisma`) já prevê a evolução: status do pedido (Pendente, Em atendimento,
Concluído, Cancelado), catálogo de serviços e comentários indicando os módulos futuros (usuários
administrativos com autenticação, clientes, produtos/categorias, pedidos e pagamentos). Esses módulos
**não** foram implementados nesta versão.

## Personalização

Todos os dados da empresa estão centralizados em **`frontend/src/config/site.ts`** (e podem ser
sobrescritos por variáveis `VITE_*`). Itens marcados com `PENDENTE` ainda não foram informados.

- **Instagram / e-mail:** o Instagram oficial (`@mega.byt3`) já é o padrão em `site.ts`; para trocar,
  use `VITE_INSTAGRAM_URL` e `VITE_INSTAGRAM_HANDLE`. O e-mail vem de `VITE_CONTACT_EMAIL` (ou
  `INSTAGRAM_URL`, `INSTAGRAM_HANDLE`, `CONTACT_EMAIL` no `.env` do Compose); vazio, ele fica oculto.
- **Endereço do estabelecimento:** `streetAddress` (Rua José Avelino, 757), `postalCode` e `mapsUrl`
  em `site.location`. O endereço aparece no contato e no rodapé (com link para o mapa) e nos dados
  estruturados (`LocalBusiness`).
- **Domínio:** `VITE_SITE_URL` (ou `SITE_URL` no Compose).
- **WhatsApp e mensagens:** número em `VITE_WHATSAPP_NUMBER`; textos pré-preenchidos em
  `frontend/src/config/whatsapp.ts`.
- **Serviços:** textos e ícones em `frontend/src/config/services.ts`; no banco, em
  `backend/prisma/seed-data.ts` (rode `npm run db:seed` após alterar).
- **Logo:** o site usa a logo como *máscara* (PNG com fundo transparente), então a mesma imagem fica
  preta no tema claro e creme no escuro. Para trocar, substitua mantendo os nomes:
  - `frontend/src/assets/brand/logo-wordmark-mask.png` (MEGA BYTE), `logo-full-mask.png` (com a
    linha "Manutenção e montagem de computadores") e `monogram-mask.png` (MB);
  - se a proporção mudar, ajuste `aspect` em `frontend/src/components/ui/Logo.tsx`;
  - versões coloridas para uso externo: `frontend/public/brand/`; ícones: `frontend/public/favicon.ico`,
    `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`; compartilhamento:
    `frontend/public/og-image.jpg` (1200×630).
- **Imagens por tema:** cada foto tem versão para fundo claro e escuro (separadas das imagens
  originais) em `frontend/public/images/` — `workstation-light.webp` / `workstation-dark.webp` e
  `peripherals-light.webp` / `peripherals-dark.webp`. Só a imagem do tema ativo é baixada.
- **Cores e tipografia:** tokens em `frontend/src/styles/index.css` (`:root` para o claro e
  `[data-theme='dark']` para o escuro).
- **Política de privacidade:** `frontend/src/pages/PrivacyPage.tsx` — texto-base que deve ser
  revisado pela empresa antes da publicação.

## Segurança e LGPD

- Validação dupla (navegador + Zod no servidor), JSON estrito e limite de 10 KB por requisição.
- Helmet, CORS com lista de origens, rate limit geral e específico para orçamentos, bloqueio de envios
  duplicados e campo isca (*honeypot*) contra robôs.
- Erros centralizados sem vazar detalhes internos; logs em JSON **sem dados pessoais**.
- Nenhuma credencial no frontend; segredos apenas em `.env` (fora do Git).
- Banco sem porta pública no Compose; Nginx com CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy`
  e `Permissions-Policy`.
- Consentimento explícito registrado (`consent_at`), política de privacidade publicada, sem cookies de
  rastreamento (apenas a preferência de tema no `localStorage`).
- Para consultar os pedidos hoje, use o Prisma Studio localmente (`npm run db:studio`) ou acesso
  direto ao banco — nunca exponha o banco ou crie rotas públicas de listagem. Um painel administrativo
  com autenticação é o próximo passo natural.

## Informações pendentes

| Item | Onde configurar |
| --- | --- |
| Domínio oficial | `VITE_SITE_URL` / `SITE_URL` |
| E-mail comercial | `VITE_CONTACT_EMAIL` |
| Bairro e CEP do endereço | `site.location` em `frontend/src/config/site.ts` |
| Revisão da política de privacidade | `frontend/src/pages/PrivacyPage.tsx` |

Nenhuma informação sobre tempo de mercado, número de clientes, certificações ou avaliações foi
incluída — o site só apresenta dados confirmados.
