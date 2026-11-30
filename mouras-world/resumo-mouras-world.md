# Resumo Estruturado — Projeto Mouras-World

## O que é

A Mouras-World é uma operação de desenvolvimento web fundada por **Gabriel Lépore Moura**, atuando sozinho como freelancer em São Paulo (Zona Oeste). O foco atual é criar sites para pequenos negócios locais (churrascarias, barbearias, restaurantes, deliveries, salgaderias).

## Situação atual

- **Receita:** R$ 0 (sem clientes pagantes fechados ainda)
- **Portfólio:** Sites de demonstração por nicho sendo construídos
- **Prospecção:** WhatsApp manual + MazyOS Scraper (coleta de leads do Google Maps)
- **Equipe:** apenas o fundador

## Stack tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Sites de clientes | HTML, CSS, JavaScript puro (estáticos, sem framework) |
| Member App / Moura.ai | Next.js 16.4.6 + TypeScript + React 19 + Tailwind CSS 4 |
| Hosting | Vercel (free tier) |
| Banco de dados | Nenhum ainda (planejado Supabase quando houver produto com login/dados persistentes) |
| Automação | Scripts .bat, n8n, MazyOS Scraper |

## Decisões já tomadas

- **Identidade visual:** roxo primário (#7C3AED), tema escuro; proibição explícita de tons quentes (laranja, vermelho, amarelo). A landing page atual (`index.html`) usa ouro/cyan e precisa ser alinhada ao roxo.
- **Modelo de comunidade:** acesso grátis vitalício para quem declara não ter condições financeiras; planos pagos para quem pode (6 meses / 1 ano / vitalício).
- **Formalização jurídica:** adiada para quando houver caixa (CNPJ/MEI mais pra frente).
- **Sem banco de dados agora:** apenas sites estáticos; backend entra quando um produto SaaS precisar.

## Fases do roadmap (resumo)

1. **Fase 1 — Fundação (atual):** 5+ demos de nicho, 50+ leads qualificados, primeiros clientes pagos.
2. **Fase 2 — Receita:** 10+ clientes, processo comercial, receita mensal acima de R$ 5.000.
3. **Fase 3 — Ecossistema:** Mouras Academy, comunidade, CRM, parceiros.
4. **Fase 4+:** Produtos próprios (SaaS, Moura.ai), holding, internacionalização.

## Modelo da comunidade Mouras-World

- Grátis vitalício para quem não tem condições (necessita declaração simples)
- Planos pagos com módulos exclusivos, mentoria, parcerias, IAs e conteúdo ao vivo
- Níveis de membro: Iniciante → Médio → Intermediário → Avançado → Profissional
- Membros podem publicar cursos na plataforma

## O que ainda precisa ser definido

- Preços dos planos pagos (6m / 1a / vitalício)
- Regras de elegibilidade para o acesso gratuito
- Curadoria de cursos publicados por membros
- Quando adicionar banco de dados/backend
- Fechar os primeiros clientes pagos (meta: 5 sites entregues e pagos)
- Formalização jurídica (MEI ou ME)

## Documentos-chave do projeto

- `docs/VISION.md` — Visão executiva, missão, valores, estágios
- `docs/ROADMAP.md` — 10 fases de crescimento com critérios de avanço
- `docs/TECHNICAL_ARCHITECTURE.md` — Stack, princípios técnicos, decisões pendentes
- `docs/BUSINESS_PLAN.md` — Modelo de negócio, 15 frentes futuras, critérios para criar novas empresas
- `docs/MODELO_COMUNIDADE.md` — Modelo gratuito+pago, níveis de membro, sustentabilidade

---

Este resumo está salvo no projeto para que, em futuros chats, ele já conheça o contexto do Mouras-World sem precisar reler tudo do zero.