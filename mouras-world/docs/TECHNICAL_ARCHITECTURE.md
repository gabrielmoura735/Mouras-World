# Arquitetura Técnica — Mouras-World

> Decisões tecnológicas, stack atual e direção de crescimento.

---

## 1. Stack Atual

| Camada | Tecnologia | Observação |
|--------|-----------|------------|
| Frontend (sites clientes) | HTML, CSS, JavaScript puro | Estático, sem framework |
| Frontend (Moura.ai) | Next.js, TypeScript, React | Projeto separado em `moura-ai/` |
| Hosting | Vercel (free tier) | Monorepo em `moura-hub`, loja oficial em projeto separado |
| Repositório | GitHub | Dois repos: monorepo `Marquinhos` e `Lepore-Salgados.com` |
| Banco de dados | Nenhum | Sem persistência server-side ainda |
| Backend / API | Nenhum | Sites são 100% estáticos |
| Automação | Scripts `.bat`, n8n (pasta separada) | Deploys e tarefas locais |
| Prospecção | MazyOS Scraper | Scraping de Google Maps via servidor local |

Sem custos de infraestrutura além do domínio. Tudo roda em free tier.

---

## 2. Decisões Arquiteturais

**Princípio central: monólito modular primeiro.**

- Não separar em microsserviços antes de ter tráfego ou equipe que justifique.
- Cada projeto (moura-ai, sites de clientes, ferramentas internas) vive em sua própria pasta ou repo, mas compartilha hosting (Vercel).
- Backend só entra quando houver necessidade real: autenticação, pagamentos, dados persistentes.

**Quando migrar:**
- Microsserviços → quando um módulo específico precisar escalar independentemente (ex: API da Moura.ai com alta demanda).
- Backend dedicado → quando sites de clientes precisarem de funcionalidades dinâmicas (formulários, agendamentos, dashboards).

---

## 3. Stack Recomendada para Crescimento

Quando o negócio justificar backend e features dinâmicas:

| Camada | Tecnologia | Motivo |
|--------|-----------|--------|
| Framework | Next.js (App Router) | SSR, API routes, já usado na Moura.ai |
| Linguagem | TypeScript | Tipagem, manutenção, produtividade |
| Estilo | Tailwind CSS | Rápido, consistente, design system fácil |
| Banco de dados | PostgreSQL via Supabase | Free tier generoso, auth inclusa, real-time |
| ORM | Drizzle (já configurado no moura-ai) | Leve, type-safe |
| Autenticação | Supabase Auth | Integrada ao banco, social login, MFA |
| Pagamentos | Stripe ou Mercado Pago | Stripe para internacional, MP para Brasil |
| Email | Resend ou Brevo (free tier) | Transacional e marketing |

Essa stack só deve ser adotada quando houver um produto que precise dela — não para sites estáticos de clientes.

---

## 4. Infraestrutura

**Hoje:**
- Vercel: hosting de tudo (sites, landing pages, Moura.ai)
- GitHub: versionamento, CI/CD via Vercel integrado
- Local: servidor MazyOS Scraper, scripts `.bat`

**Próximo nível (quando tiver receita):**
- Supabase: banco de dados + auth + storage (free tier: 500MB db, 1GB storage)
- Vercel Pro: se ultrapassar limites do free (100GB bandwidth, 100 deploys/dia)
- Domínios dedicados por cliente: registro via Namecheap ou Cloudflare (~R$40-60/ano cada)

**Futuro (quando tiver equipe):**
- Monitoramento: Sentry (free tier) para erros, Vercel Analytics para performance
- CI/CD: GitHub Actions para testes automatizados
- Staging: ambientes de preview por PR (Vercel já faz isso)

---

## 5. Integrações

| Sistema | Uso | Status |
|---------|-----|--------|
| WhatsApp (Evolution API) | Prospecção automatizada, atendimento | Planejado |
| Google Maps (MazyOS Scraper) | Coleta de leads por nicho/região | Operacional |
| Instagram | Prospecção manual, portfólio | Manual |
| Stripe / Mercado Pago | Cobranças de clientes | Futuro |
| n8n | Automações de workflow | Pasta existe, uso inicial |
| APIs de IA (Claude, OpenAI) | Moura.ai, geração de conteúdo | Integrado no moura-ai |

---

## 6. Monitoramento e Observabilidade

**Hoje:** nenhum monitoramento formal. Erros são detectados manualmente.

**Próximo passo (custo zero):**
- Vercel Analytics: métricas de acesso por site
- Console do navegador + testes manuais

**Quando tiver clientes pagando:**
- Sentry (free tier: 5k eventos/mês): captura de erros em produção
- UptimeRobot (free): alerta se um site cair
- Logs estruturados se houver backend

---

## 7. Princípios Técnicos

1. **Começar simples** — HTML estático resolve 90% dos sites de clientes. Não usar Next.js onde não precisa.
2. **Complexidade só com justificativa** — cada dependência ou serviço novo deve resolver um problema real, não hipotético.
3. **Serviços gerenciados** — Vercel, Supabase, GitHub. Não gerenciar servidor próprio enquanto for operação solo.
4. **Código versionado** — tudo no Git, deploys automáticos, nada "na mão" em produção.
5. **Separação de projetos** — cada cliente/produto em seu espaço, sem misturar dados ou deploys.
6. **Segurança desde o início** — HTTPS (Vercel garante), secrets em env vars, sem credenciais no código.

---

## 8. Decisões Pendentes do Fundador

1. **Quando adicionar banco de dados?** — Recomendação: quando o primeiro produto SaaS (Moura.ai ou outro) precisar de login e dados persistentes.
2. **Sistema de autenticação** — Supabase Auth é a opção mais rápida. Decidir quando houver necessidade.
3. **Processamento de pagamentos** — Mercado Pago (mais fácil no Brasil, Pix) ou Stripe (mais profissional, internacional)? Pode começar com Pix manual e formalizar depois.
4. **Domínios de clientes** — quem registra e paga o domínio, o cliente ou a Mouras-World? Impacta o modelo de receita recorrente.
5. **Stack dos sites de clientes** — manter HTML puro ou migrar para um template Next.js? HTML puro é mais rápido de entregar; Next.js dá mais margem para features futuras.

---

## 9. Direção técnica da plataforma Mouras-World

As páginas atuais em `mouras-world/` são protótipos estáticos. Cadastro real, planos, cursos com progresso, permissões e agentes exigem backend; não devem ser simulados com `localStorage` nem com formulários que apenas exibem alertas.

**Direção recomendada, sujeita à decisão antes da implementação:**

- Aplicação web modular em Next.js + TypeScript, mantendo um monólito modular.
- Supabase para PostgreSQL, autenticação e arquivos privados; papéis e políticas de acesso por usuário.
- Mercado Pago é candidato natural para pagamentos no Brasil e Pix; provedor e modelo de cobrança ainda precisam ser confirmados.
- Conteúdo de vídeo deve usar hospedagem própria para vídeo ou um provedor dedicado; não armazenar vídeos grandes no banco de dados.
- Conectores sociais isolados por provedor, usando APIs oficiais, tokens em armazenamento seguro e escopos mínimos.
- Tarefas agendadas executadas no servidor, com idempotência, histórico e limites por usuário.

Comprovantes opcionais de elegibilidade devem ficar em armazenamento privado, acessíveis apenas aos responsáveis pela análise e removidos após a decisão. Nunca armazenar credenciais bancárias. Pagamentos e mudanças automáticas seguem permissões explícitas, limites e trilha de auditoria.
