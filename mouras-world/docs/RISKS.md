# Riscos e Medidas Preventivas — Mouras-World

> Mapeamento de riscos por categoria, com probabilidade, impacto e ação preventiva.

---

## 1. Riscos de Negócio

| Risco | Probabilidade | Impacto | Medida Preventiva |
|-------|:---:|:---:|-------------------|
| Não fechar clientes nos primeiros meses | Alta | Alto | Diversificar canais (WhatsApp, Instagram, indicação). Ajustar abordagem com base em feedback real. Testar nichos diferentes. |
| Pricing errado (muito barato ou caro) | Média | Médio | Pesquisar concorrência local. Começar com preço médio (R$ 750) e ajustar conforme demanda. |
| Dependência de um único canal (WhatsApp) | Alta | Alto | Adicionar Instagram, Google Meu Negócio e indicações como canais complementares desde o início. |
| Clientes desistirem após preview gratuito | Média | Médio | Limitar o nível de detalhe do preview. Deixar claro que a versão final é entregue após pagamento. |

---

## 2. Riscos Financeiros

| Risco | Probabilidade | Impacto | Medida Preventiva |
|-------|:---:|:---:|-------------------|
| Meses sem receita no início | Alta | Alto | Manter custos fixos no mínimo (~R$ 315/mês). Ter reserva pessoal para 3-6 meses. |
| Custos escalando antes da receita | Baixa | Médio | Só sair do free tier quando o volume justificar. Não contratar antes de ter caixa recorrente. |
| Calote de clientes | Média | Médio | Cobrar pelo menos 50% adiantado. Site só vai ao ar após pagamento completo. |
| Investir em ferramentas pagas cedo demais | Média | Baixo | Priorizar ferramentas gratuitas. Cada gasto novo precisa de ROI claro. |

---

## 3. Riscos Técnicos

| Risco | Probabilidade | Impacto | Medida Preventiva |
|-------|:---:|:---:|-------------------|
| Dependência de free tiers (Vercel, GitHub) | Média | Alto | Monitorar uso. Ter plano B (Cloudflare Pages, Netlify). Código é portável. |
| Perda de dados / código | Baixa | Alto | Tudo no GitHub. Manter backups locais das skills do MazyOS (`.claude/` não é versionado). |
| Site de cliente fora do ar | Baixa | Alto | Vercel tem 99.99% uptime. Configurar UptimeRobot (grátis) quando tiver clientes. |
| Vulnerabilidade de segurança | Baixa | Alto | HTTPS padrão (Vercel). Sem dados sensíveis nos sites estáticos. Revisar antes de publicar. |
| Scraper bloqueado pelo Google Maps | Média | Médio | Respeitar rate limits. Ter processo manual como fallback. Diversificar fontes de leads. |

---

## 4. Riscos Legais

| Risco | Probabilidade | Impacto | Medida Preventiva |
|-------|:---:|:---:|-------------------|
| Operar sem CNPJ / nota fiscal | Alta | Médio | Formalizar como MEI assim que fechar o primeiro cliente. Custo: ~R$ 70/mês (DAS). |
| Contratos informais (sem proteção) | Alta | Alto | Criar contrato modelo simples: escopo, prazo, preço, condições de pagamento, garantias. |
| Violação da LGPD (dados de leads) | Média | Alto | Não armazenar dados pessoais desnecessários. Usar dados públicos (Google Maps). Ter política de privacidade. |
| Uso de imagens sem autorização | Baixa | Médio | Usar apenas fotos próprias, do cliente, ou de bancos gratuitos com licença adequada. |

---

## 5. Riscos Operacionais

| Risco | Probabilidade | Impacto | Medida Preventiva |
|-------|:---:|:---:|-------------------|
| Burnout (operação solo, múltiplas funções) | Alta | Alto | Definir horários. Automatizar o que for repetitivo. Recusar projetos quando no limite. |
| Qualidade caindo com aumento de volume | Média | Alto | Templates padronizados por nicho. Checklist de entrega. Não aceitar mais do que consegue entregar bem. |
| Perder controle dos projetos simultâneos | Média | Médio | Usar sistema de tarefas (tarefas.md ou ferramenta dedicada). Um kanban simples resolve. |
| Dependência total do Claude Code | Média | Médio | Manter conhecimento próprio do código. Claude é ferramenta, não substituto de entendimento. |

---

## 6. Riscos de Mercado

| Risco | Probabilidade | Impacto | Medida Preventiva |
|-------|:---:|:---:|-------------------|
| Concorrência de plataformas DIY (Wix, Squarespace) | Alta | Médio | Diferencial: site personalizado, atendimento direto, otimização local. O cliente não quer mexer no Wix — quer que alguém resolva. |
| Clientes não valorizando site (preferem só Instagram) | Alta | Médio | Mostrar valor concreto: Google encontra site, não perfil de Instagram. Apresentar com dados. |
| Mercado de sites "commoditizado" | Média | Médio | Subir o nível: SEO local, integração com WhatsApp, agendamento, cardápio digital. Não competir em preço, competir em valor. |
| Recessão / clientes cortando custos | Baixa | Alto | Oferecer planos acessíveis. Site é investimento que traz clientes — posicionar assim. |

---

## Decisões Pendentes do Fundador

1. **Reserva financeira** — quanto tem disponível para manter a operação enquanto não há receita?
2. **MEI** — decidido: **não agora**, formalizar quando houver caixa.
3. **Contrato modelo** — criar um template ou contratar um advogado para revisar?
4. **Política de pagamento** — 50% adiantado + 50% na entrega? Ou outro modelo?
5. **Limite de projetos simultâneos** — quantos sites consegue entregar por mês sem perder qualidade?
6. **Backup das skills** — definir rotina de backup do `.claude/` (não é versionado no Git).
