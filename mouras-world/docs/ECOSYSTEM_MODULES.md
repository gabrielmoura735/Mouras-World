# Ecossistema Digital — Módulos da Mouras-World

> Arquitetura dos 16 módulos que compõem a plataforma Mouras-World. A maioria é visão de longo prazo — o foco agora são os módulos que geram receita.

---

## Módulos por Prioridade

### IMEDIATO — Sustentam a aquisição de clientes

#### Mouras Leads
**Objetivo:** Encontrar e qualificar potenciais clientes automaticamente.
- Scraping de Google Maps por nicho e região (MazyOS Scraper)
- Qualificação automática (tem site? tem WhatsApp? ativo no Instagram?)
- Fila de leads prontos para contato
- Histórico de prospecção por lead

**Prioridade:** IMEDIATO
**Dependências:** MazyOS Scraper (já funcional)

#### Mouras CRM
**Objetivo:** Gerenciar o relacionamento com leads e clientes.
- Pipeline visual: lead → contato → proposta → fechamento → entrega → suporte
- Registro de conversas e follow-ups
- Alertas de follow-up pendente
- Histórico por cliente

**Prioridade:** IMEDIATO (versão simples — pode ser planilha ou Notion no início)
**Dependências:** Leads

#### Mouras Studio
**Objetivo:** Criar e entregar sites, SaaS e aplicativos para clientes.
- Templates por nicho prontos para personalização
- Preview publicável para prospecção (moura-hub.vercel.app/preview/*)
- Fluxo: template → personalização → aprovação → deploy
- Gestão de projetos em andamento

**Prioridade:** IMEDIATO (já funciona parcialmente com os demos)
**Dependências:** Nenhuma — já opera de forma manual

---

### MÉDIO PRAZO — Escalam o negócio

#### Mouras Core
**Objetivo:** Núcleo da plataforma — autenticação, permissões, dados compartilhados.
- Login e cadastro de usuários
- Sistema de permissões (RBAC)
- API central para os demais módulos
- Painel administrativo

**Prioridade:** MÉDIO PRAZO
**Dependências:** Necessário quando houver mais de 1 módulo integrado

#### Mouras Automation
**Objetivo:** Automações e bots para operações internas e clientes.
- Bot de prospecção WhatsApp (Evolution API)
- Automações n8n para fluxos repetitivos
- Templates de automação por caso de uso
- Monitoramento de execuções
- Três agentes separados para os membros:
  1. **Coordenador de equipe** — monta uma equipe de agentes e coordena prospecção, conteúdo e vendas.
  2. **Produtos e oportunidades** — organiza ofertas próprias, autorizadas e afiliadas e envia os itens ao coordenador.
  3. **Administrativo** — organiza agenda, preços, valores e cobranças dentro das permissões configuradas.
- Conectores planejados para WhatsApp, Instagram, Facebook e outras redes, usando APIs oficiais e contas autorizadas.
- Ações registradas, limites por agente e confirmação para ações fora do escopo concedido.

**Prioridade:** MÉDIO PRAZO
**Dependências:** Core, receita para custear infraestrutura

#### Mouras Support
**Objetivo:** Suporte técnico aos clientes da Mouras-World.
- Tickets de suporte
- Base de conhecimento / FAQ
- SLA por tipo de contrato
- Histórico por cliente

**Prioridade:** MÉDIO PRAZO (quando houver >5 clientes ativos)
**Dependências:** CRM

#### Mouras Finance
**Objetivo:** Gestão financeira interna — receitas, despesas, cobranças.
- Controle de receitas e despesas
- Emissão de cobranças / links de pagamento
- Relatórios mensais
- Projeção de fluxo de caixa
- Área financeira do membro: vendas, comissões, taxas, valores líquidos e status dos repasses
- Sincronização por APIs oficiais; separar estimativas, valores pendentes e pagamentos confirmados

**Prioridade:** MÉDIO PRAZO
**Dependências:** Receita recorrente

---

### LONGO PRAZO — Dependem de escala, capital e equipe

#### Mouras Community
**Objetivo:** Comunidade aberta — grátis vitalício para quem não tem condições, planos pagos para quem pode. O coração da visão (ver [MODELO_COMUNIDADE.md](MODELO_COMUNIDADE.md)).
- Perfis, fórum, grupos por interesse
- Níveis de membro (iniciante → profissional), todos colaborando
- Eventos, encontros e **conteúdo ao vivo**
- Mentoria e parcerias para membros dos planos pagos
**Prioridade:** MÉDIO PRAZO (construir aos poucos) | **Dependências:** Core, base de usuários

#### Mouras Academy
**Objetivo:** Cursos e formação — incluindo **cursos publicados pelos próprios membros** para ensinar de graça.
- Cursos gravados e ao vivo
- Vídeos com demonstrações práticas de IA, organizados em trilhas e níveis
- Trilhas de aprendizado por área e por nível de membro
- Conteúdo da comunidade + certificados
**Prioridade:** MÉDIO PRAZO | **Dependências:** Core, Community, conteúdo produzido

#### Mouras Partners
**Objetivo:** Rede de parceiros e prestadores de serviço.
- Cadastro de parceiros por especialidade
- Indicações e comissões
- Projetos colaborativos
**Prioridade:** LONGO PRAZO | **Dependências:** Core, volume de projetos

#### Mouras Talent
**Objetivo:** Conectar talentos a oportunidades dentro do grupo.
- Perfis profissionais
- Vagas e projetos abertos
- Matching por habilidade
**Prioridade:** LONGO PRAZO | **Dependências:** Core, Community, equipe de RH

#### Mouras Marketplace
**Objetivo:** Venda de produtos e serviços digitais (templates, automações, cursos).
- Catálogo de produtos
- Checkout e pagamento
- Avaliações
- Links de afiliados para lojas externas e ofertas de vendedores autorizados
- Checkout interno e repasses a terceiros somente para vendedores autorizados e após definir regras financeiras
**Prioridade:** LONGO PRAZO | **Dependências:** Core, Studio, produtos prontos

#### Mouras Headquarters
**Objetivo:** Sede virtual — painel central do grupo para diretoria e gestão.
- Dashboard executivo (KPIs de todas as empresas)
- Comunicação interna
- Documentos e políticas
**Prioridade:** LONGO PRAZO | **Dependências:** Holding formalizada, múltiplas empresas

#### Mouras Innovation
**Objetivo:** Pesquisa e desenvolvimento de novas tecnologias e produtos.
- Laboratório de protótipos
- Pipeline de ideias → validação → desenvolvimento
- Parcerias com universidades
**Prioridade:** LONGO PRAZO | **Dependências:** Capital, equipe técnica

#### Mouras Global Investments
**Objetivo:** Análise e gestão de oportunidades de investimento internacional.
- Pesquisa de mercados por país
- Avaliação de risco e cenários
- Portfólio de investimentos
**Prioridade:** LONGO PRAZO | **Dependências:** Capital significativo, assessoria jurídica internacional

#### Moura.ai
**Objetivo:** Plataforma de IA com agentes especializados para negócios.
- Agentes autônomos por função (dev, design, vendas, suporte…)
- Integração com APIs e ferramentas externas
- Painel de controle e monitoramento
- Memória contextual e permissões

**Prioridade:** MÉDIO/LONGO PRAZO (MVP em médio prazo, plataforma completa em longo)
**Dependências:** Core, receita para custear APIs de IA, ver [MOURA_AI.md](MOURA_AI.md)

---

## Decisões pendentes do fundador

1. **CRM inicial:** usar Notion/planilha ou já construir algo próprio?
2. **Leads:** expandir o MazyOS Scraper ou integrar outra ferramenta?
3. **Prioridade entre Automation e Support:** qual vem primeiro?
4. **Community:** lançar um Discord/grupo simples antes de construir módulo próprio?
5. **Marketplace:** vender templates avulsos antes de ter a plataforma?
