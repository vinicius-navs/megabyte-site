# Etapa 1 — Planejamento

## Objetivo

Site institucional profissional para a MegaByte – Soluções Tecnológicas (Monte Carmelo – MG), que
transmita qualidade, confiança e preço justo, gere pedidos de orçamento reais (formulário + WhatsApp) e
esteja pronto para crescer (painel administrativo, catálogo, loja, pagamentos).

## Arquitetura

```
Navegador ──► Nginx ──► arquivos estáticos pré-renderizados (React hidrata a página)
                  └──► /api/* ──► Express (Zod, Helmet, CORS, rate limit) ──► Prisma ──► PostgreSQL
```

- **Frontend estático pré-renderizado:** cada rota é renderizada no build (React no servidor), então o
  HTML já chega com conteúdo e metadados (SEO, desempenho, funciona sem JavaScript para leitura). No
  navegador o React assume a página (hidratação).
- **API REST pequena e explícita:** apenas o necessário e público — saúde, lista de serviços e criação
  de pedidos. Nenhuma rota pública de leitura de dados pessoais.
- **Camadas no backend:** rotas → controllers (HTTP) → services (regras) → Prisma (dados), com
  validação em middleware e tratamento de erros centralizado. Dependências injetadas em `createApp`,
  o que facilita testes e a inclusão de módulos futuros.

## Modelo de dados

- `services` — catálogo (slug, nome, resumo, ativo, ordem). Alimenta o formulário e prepara o
  catálogo/loja futuros.
- `quote_requests` — pedidos (protocolo público, nome, telefone normalizado, e-mail opcional,
  serviço, descrição, status, origem, data do consentimento, datas de criação/atualização).
- Enum `quote_status`: `PENDING`, `IN_PROGRESS`, `COMPLETED`, `CANCELED` (Pendente, Em atendimento,
  Concluído, Cancelado).
- Índices para o futuro painel: por status/data, telefone/data e serviço.

Módulos futuros previstos (comentados no schema, não implementados): usuários administrativos e
sessões, clientes, produtos e categorias, pedidos, itens e pagamentos.

## Páginas e seções

| Rota | Conteúdo |
| --- | --- |
| `/` | Hero, Sobre, Serviços (6), Por que escolher a MegaByte?, Como funciona (5 etapas), Contato (formulário), chamada final |
| `/servicos/:slug` | Página de cada serviço: descrição, quando procurar, etapas, outros serviços |
| `/privacidade` | Política de privacidade (LGPD) |
| 404 | Página não encontrada |

Elementos globais: cabeçalho com navegação e alternância de tema, menu móvel, rodapé, botão flutuante
do WhatsApp, botão "voltar ao topo" com progresso de leitura.

## Fluxo do orçamento

1. Validação no navegador (Zod mini, mesmas regras do servidor) com mensagens por campo e foco no
   primeiro erro.
2. `POST /api/v1/quotes` (JSON).
3. Servidor: rate limit → exige JSON → validação Zod estrita → honeypot → serviço existe e está ativo →
   bloqueio de envio idêntico recente → gravação com protocolo único.
4. Resposta `201` com protocolo e situação "Pendente". A tela de sucesso só aparece com essa resposta
   real; qualquer falha mostra erro claro e a alternativa do WhatsApp.

## Decisões técnicas

- **Prisma 7** estável (o 8 ainda estava em release candidate) com driver adapter `pg`.
- **Tailwind CSS 4** com tokens em CSS e tema por atributo `data-theme`.
- **Tema** aplicado antes da primeira pintura (`public/theme-init.js`): preferência salva → preferência
  do sistema → claro. Sem "piscar" de tema errado.
- **Imagens por tema** via CSS: só a versão do tema ativo é baixada.
- **Animações** com Motion (carregamento enxuto) + CSS; todas respeitam `prefers-reduced-motion`.
- **Sem dados inventados:** contatos pendentes aparecem como "Em breve" ou ficam ocultos.

## Etapas de execução

1. Planejamento (este documento)
2. Análise das referências → [direção visual](direcao-visual.md)
3. Frontend
4. Backend
5. Integração
6. Refinamento visual e responsivo (desktop, tablet, celular; temas claro e escuro)
7. Testes automatizados e verificação manual no navegador
8. Documentação (README)
