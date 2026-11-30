# Estratégia de Aquisição de Clientes

> Como a Mouras-World vai conquistar os primeiros clientes e construir receita recorrente.

---

## 1. Situação Atual

- Zero clientes fechados. Operação solo (Gabriel).
- Portfólio de sites de demonstração prontos por nicho (barbearia, clínica, churrascaria, etc.) publicados em `moura-hub.vercel.app/preview/*`.
- Sistema de prospecção ativa via WhatsApp com preview personalizado.
- Ferramentas de scraping e qualificação de leads operacionais (MazyOS Scraper).
- Lépore Salgados como caso real de referência (negócio da família).

---

## 2. Perfil do Cliente Ideal

| Critério | Descrição |
|----------|-----------|
| Quem | Dono de pequeno negócio local — restaurante, barbearia, delivery, espetinho, pizzaria, petshop, clínica |
| Região | São Paulo, foco inicial Zona Oeste / Norte |
| Dor | Não tem site, ou tem um site ruim/desatualizado, depende só de Instagram e boca a boca |
| Sinal de qualificação | Tem WhatsApp comercial, posta no Instagram, aparece no Google Maps sem site |
| Ticket | R$ 500 – R$ 1.500 (projeto) + R$ 100 – R$ 200/mês (manutenção) |
| Decisor | O próprio dono — sem burocracia corporativa |

---

## 3. Canais de Aquisição

### Canal principal: Google Maps → WhatsApp

1. **Pesquisa via MazyOS Scraper** (`/prospectar`) — busca por nicho + região, extrai nome, telefone, endereço, se tem site.
2. **Qualificação automática** — filtra quem não tem site ou tem site fraco.
3. **Contato direto no WhatsApp** com preview do site já criado.

### Canais complementares

- **Instagram DM** — para negócios que postam ativamente mas não têm site.
- **Indicação** — após primeiros clientes, pedir indicações (desconto na manutenção como incentivo).
- **Google Meu Negócio** — perfil próprio da Mouras-World para ser encontrado por quem busca "criação de sites".

---

## 4. Processo Comercial

```
Pesquisa (MazyOS) → Qualificação → Preview personalizado → WhatsApp → Apresentação → Fechamento → Entrega → Suporte
```

**Detalhamento:**

1. **Pesquisa** — rodar `/prospectar` por nicho e região. Gera lista de leads qualificados.
2. **Preview** — criar versão personalizada do site demo com nome, fotos e dados do negócio.
3. **Primeiro contato (WhatsApp)** — mensagem direta mostrando o preview. Tom: profissional, sem pressão, mostra valor concreto.
4. **Apresentação** — se houver interesse, mostrar o site funcionando, explicar o que está incluso.
5. **Proposta** — enviar proposta via `/proposta` com escopo, prazo e preço.
6. **Fechamento** — pagamento via Pix (50% entrada + 50% na entrega) ou à vista com desconto.
7. **Entrega** — site publicado, domínio configurado, treinamento básico pro cliente.
8. **Suporte** — plano de manutenção mensal opcional.

**Modelo de mensagem de prospecção:**

> "Opa! Tudo tranquilo? Eu sou o Gabriel, crio sites para negócios como o seu. Montei uma prévia personalizada — posso mandar um print pra você avaliar? Se gostar, a gente finaliza e publica. Sem compromisso."

---

## 5. Precificação

| Pacote | O que inclui | Preço |
|--------|-------------|-------|
| **Site Vitrine** | Landing page responsiva, WhatsApp integrado, SEO básico | R$ 500 – R$ 800 |
| **Site Completo** | Múltiplas páginas, cardápio/catálogo, formulários, Google Maps | R$ 1.000 – R$ 1.500 |
| **Manutenção Mensal** | Atualizações, suporte, hospedagem, pequenas alterações | R$ 100 – R$ 200/mês |

Desconto de 10% para pagamento à vista. Parcelamento em até 3x sem juros via Pix.

---

## 6. Ferramentas

| Ferramenta | Uso |
|-----------|-----|
| MazyOS Scraper (`/prospectar`) | Busca e qualificação de leads no Google Maps |
| Demos por nicho (`moura-hub.vercel.app/preview/*`) | Preview personalizado para o cliente |
| WhatsApp (manual → Evolution API) | Canal de contato e fechamento |
| `/proposta` | Geração de proposta comercial |
| `/salvar` | Backup do progresso |
| Vercel | Deploy dos sites dos clientes |

---

## 7. Metas de Curto Prazo

| Meta | Prazo | Indicador |
|------|-------|-----------|
| Fechar 5 primeiros clientes | 30 dias | Contratos assinados |
| Atingir R$ 5.000 de receita | 30 dias | Pix recebido |
| 20 clientes ativos | 90 dias | Clientes com site publicado |
| R$ 15.000 – R$ 25.000/mês recorrente | 90 dias | Manutenção mensal |
| R$ 45.000/mês (projetos + recorrência) | 6 meses | Faturamento total |

---

## 8. Estratégia de Reputação

1. **Lépore Salgados** como primeiro case real (já existe).
2. Pedir depoimento em vídeo ou texto de cada cliente atendido.
3. Publicar cases com antes/depois no portfólio e Instagram.
4. Criar perfil no Google Meu Negócio para a Mouras-World.
5. Pedir avaliações 5 estrelas dos clientes satisfeitos.

---

## 9. Escala — Do Manual ao Automático

| Fase | O que muda |
|------|-----------|
| **Manual** (agora) | Gabriel pesquisa, cria preview, envia WhatsApp, fecha |
| **Semi-automático** (após 5 clientes) | MazyOS Scraper qualifica, Gabriel só personaliza e envia |
| **Automático** (após 20 clientes) | Bot WhatsApp (Evolution API) envia previews, Gabriel só fecha e entrega |

A automação completa da prospecção é prioridade — Gabriel não quer prospectar manualmente.

---

## 10. Decisões Pendentes do Fundador

- [ ] Definir tabela de preços final (os valores acima são sugestões baseadas no mercado)
- [ ] Escolher se oferece parcelamento e em quantas vezes
- [ ] Criar contrato/termo de serviço modelo
- [ ] Definir política de reembolso
- [ ] Decidir se cobra pela hospedagem separadamente ou inclui na manutenção
- [ ] Definir quantos nichos de demo priorizar primeiro
- [ ] Escolher se usa CNPJ (MEI) ou começa como pessoa física
