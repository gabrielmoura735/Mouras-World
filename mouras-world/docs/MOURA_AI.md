# Moura.ai — Plano de Desenvolvimento

> Inteligência artificial central do grupo Mouras-World. Plataforma de agentes especializados para operações de negócio.

---

## 1. Estado Atual

O projeto `moura-ai/` já existe como aplicação Next.js + TypeScript com:

- System prompt definido em `src/lib/ai/system-prompt.ts`
- Foco atual: engenharia de vendas, prospecção ativa, tráfego pago, estratégias de retenção (MRR)
- Cobertura de 6 nichos (churrascaria, barbearia, clínica, restaurante, delivery, salgados)
- Configuração Drizzle ORM e deploy Vercel prontos
- **Não gera receita ainda** — está em desenvolvimento

---

## 2. Visão

Construir uma plataforma onde agentes de IA especializados executam tarefas de negócio com supervisão humana. Cada agente domina uma área e pode ser acionado por demanda ou operar em fluxos automatizados.

A Moura.ai não é um chatbot genérico. É uma ferramenta de trabalho — cada agente tem escopo, permissões e métricas próprias.

---

## 3. Arquitetura de Agentes

### Três agentes de automação para os membros

Além dos agentes especializados internos abaixo, a experiência dos membros será organizada em três agentes de produto separados:

| Agente | Função |
|--------|--------|
| **Coordenador de Equipe** | Entende o objetivo do membro, monta uma equipe de agentes, distribui tarefas e coordena prospecção, conteúdo e vendas. |
| **Produtos e Oportunidades** | Organiza produtos próprios, de vendedores autorizados e de afiliados; envia itens e links ao Coordenador de Equipe. Produtos sem vínculo comercial apontam para a página original da loja, sem checkout ou promessa de comissão. |
| **Administrativo** | Organiza agendas, preços, valores e cobranças dentro de permissões e limites configurados. Registra ações e solicita confirmação quando sair desses limites. |

Os agentes podem operar em canais como WhatsApp, Instagram e Facebook somente por integrações oficiais e contas autorizadas pelo membro. Cada agente deve poder ser ativado ou pausado separadamente.

| Agente | Função |
|--------|--------|
| **Developer Agent** | Gera, revisa e corrige código. Cria componentes, APIs e integrações. |
| **Designer Agent** | Produz layouts, identidade visual, materiais de marketing e protótipos. |
| **Business Analyst Agent** | Analisa mercado, concorrência, oportunidades e viabilidade de projetos. |
| **Automation Agent** | Cria e gerencia fluxos automatizados (n8n, bots, integrações). |
| **Research Agent** | Pesquisa informações, tendências, tecnologias e dados de mercado. |
| **Sales Agent** | Prospecta, qualifica leads, gera propostas e acompanha pipeline comercial. |
| **Customer Support Agent** | Responde dúvidas, resolve problemas e gerencia tickets de suporte. |
| **Finance Analyst Agent** | Controla receitas, despesas, projeções e relatórios financeiros. |
| **Project Manager Agent** | Coordena tarefas, prazos, entregas e comunicação entre agentes. |
| **Quality Assurance Agent** | Testa entregas, valida funcionalidades e identifica falhas. |
| **Education Agent** | Cria conteúdo educacional, trilhas de aprendizado e materiais de treinamento. |
| **Operations Agent** | Monitora infraestrutura, processos operacionais e indicadores do sistema. |

---

## 4. Requisitos de Segurança

Toda operação de IA segue estas regras:

- **Permissões por agente:** cada agente só acessa o que precisa. Sales Agent não toca código; Developer Agent não movimenta dinheiro.
- **Registro de atividades:** toda ação é logada com timestamp, agente, entrada e saída.
- **Permissões configuráveis:** o titular pode pré-autorizar ações específicas dentro de limites definidos; ações fora do escopo exigem confirmação e são registradas.
- **Operações críticas:** pagamentos, reembolsos, alterações de preço e mensagens comerciais só podem ocorrer conforme permissões explícitas, limites e trilha de auditoria. A autorização não permite acesso a credenciais bancárias nem contorno das regras dos canais.
- **Controle de custos:** limite de tokens/chamadas por agente por período. Alerta quando se aproximar do teto.
- **Memória contextual:** cada agente mantém contexto relevante, mas não acessa memória de outros agentes sem permissão.
- **Proteção contra vazamento:** dados de clientes nunca são enviados para APIs externas sem sanitização.
- **Limites de execução:** timeout por tarefa, retry limitado, fallback para ação humana.

---

## 5. Fases de Desenvolvimento

### v0.1 — MVP (Médio prazo)
**Objetivo:** Validar o conceito com 1-2 agentes funcionais.
- **Sales Agent** — prospecção automatizada, qualificação de leads, geração de propostas
- **Developer Agent** — geração de código assistida, revisão, deploy
- Interface simples (chat ou painel)
- Integração com WhatsApp e GitHub
- **Custo estimado:** APIs de IA (~R$ 200-500/mês)
- **Critério de sucesso:** pelo menos 1 agente usado em produção no fluxo real de trabalho

### v0.5 — Expansão (Longo prazo — depende de receita)
**Objetivo:** 5 agentes integrados trabalhando em conjunto.
- Adicionar: Business Analyst, Automation, Support
- Pipeline de agentes: Sales encontra lead → Developer cria preview → Support acompanha
- Painel de monitoramento com métricas por agente
- Sistema de permissões RBAC
- **Custo estimado:** R$ 1.000-3.000/mês (APIs + infra)
- **Critério de sucesso:** fluxo completo lead-to-delivery operando com supervisão mínima

### v1.0 — Plataforma completa (Longo prazo — depende de escala)
**Objetivo:** Todos os 12 agentes operacionais, disponíveis como produto.
- Todos os agentes da tabela acima
- Marketplace de agentes (clientes podem usar agentes específicos)
- API pública para integrações
- Multi-tenant (cada cliente com seus dados isolados)
- **Custo estimado:** R$ 10.000+/mês (infra, APIs, equipe)
- **Critério de sucesso:** Moura.ai gerando receita própria como SaaS

---

## 6. Decisões Pendentes do Fundador

1. **Quais agentes primeiro?** Sales + Developer são os mais úteis agora, mas o fundador pode priorizar outros.
2. **Modelo de precificação:** assinatura mensal? por uso? freemium?
3. **Self-hosted vs cloud:** rodar na infra própria (mais controle, mais custo) ou cloud (Vercel/AWS)?
4. **Provider de IA:** continuar com Anthropic (Claude)? Adicionar OpenAI? Modelos open-source?
5. **Nome comercial:** Moura.ai é o nome final ou precisa de registro/validação?
6. **Quando lançar o MVP:** esperar receita dos sites para financiar, ou investir agora?
