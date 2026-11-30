# Marquinhos — workspace MazyOS

> Workspace do Gabriel Moura. Roda sobre o **MazyOS** (sistema operacional do negócio dentro do Claude Code).
> Antes de responder qualquer coisa ligada a marca, conteúdo, vendas ou clientes, ler `_memoria/` e `identidade/`.

## Memória do sistema (ler primeiro)

- `_memoria/empresa.md` — quem é o negócio em foco (hoje: **Lépore Salgados**)
- `_memoria/preferencias.md` — tom de voz, estilo, o que evitar
- `_memoria/estrategia.md` — prioridade da semana, o que pode esperar
- `identidade/design-guide.md` — cores, tipografia e padrão visual de tudo que o sistema gera
- `tarefas.md` — tarefas e metas operacionais em aberto

Toda sessão de trabalho começa com `/abrir`. Skills do MazyOS ficam em `.claude/skills/`.

**Operacionais / sistema:** `/abrir`, `/salvar`, `/atualizar`, `/instalar`, `/novo-projeto`, `/mapear-rotinas`, `/criar-skill`, `/tokens-economize`, `/plano-acao`, `/ata-reuniao`, `/onboarding-cliente`, `/fechamento-mes`, `/analisar-dados`.

**Conteúdo / social:** `/carrossel`, `/carrossel-educativo`, `/reels-roteiro`, `/tiktok-script`, `/youtube-short`, `/stories-pack`, `/enquete-stories`, `/status-whatsapp`, `/post-feed`, `/legenda-insta`, `/bio-insta`, `/linkedin-post`, `/twitter-thread`, `/pinterest-pin`, `/depoimento-visual`, `/antes-depois`, `/bastidores-post`, `/trend-hook`, `/hashtag-research`, `/feed-planner`, `/calendario-conteudo`, `/edicao-brief`, `/roteiro-podcast`, `/google-minha-empresa`, `/agenda-posts`.

**Sites / landing:** `/landing-page`, `/one-page`, `/menu-digital`, `/cardapio-qr`, `/catalogo-produtos`, `/pagina-links`, `/portfolio`, `/sobre-empresa`, `/site-servicos`, `/captura-lead`, `/obrigado-page`, `/formulario-contato`, `/popup-oferta`, `/banner-site`, `/sitemap-planner`, `/site-review`, `/site-cliente`, `/funil-sites`, `/publicar-tema`, `/seo`, `/meta-tags`, `/faq-seo`, `/keyword-research`, `/rich-snippet`, `/artigo-blog`, `/press-release`, `/backlink-outreach`.

**WhatsApp / atendimento:** `/script-whatsapp`, `/mensagem-boas-vindas`, `/confirmar-pedido`, `/orcamento-whatsapp`, `/followup-venda`, `/recuperar-carrinho`, `/pesquisa-satisfacao`, `/responder-avaliacoes`, `/aniversario-cliente`, `/reativacao-cliente`, `/broadcast-whatsapp`, `/bot-perguntas`, `/depoimento-coleta`.

**Vendas / CRM:** `/prospectar`, `/scraper-leads`, `/pipeline-vendas`, `/proposta`, `/proposta-rapida`, `/vender-site`, `/planos`, `/script-ligacao`, `/objecao-resposta`, `/fechamento-venda`, `/upsell-script`, `/indicacao-script`, `/contrato-simples`.

**Ads / tráfego:** `/anuncio-google`, `/relatorio-ads`, `/copy-anuncio`, `/headline-ads`, `/descricao-ads`, `/criativo-brief`, `/publico-alvo`, `/campanha-local`, `/campanha-leads`, `/remarketing-copy`, `/black-friday-ads`, `/otimizar-campanha`.

**E-mail:** `/email-profissional`, `/email-boas-vindas`, `/email-promocional`, `/email-newsletter`, `/sequencia-email`, `/email-carrinho`, `/email-pos-compra`, `/email-recuperacao`, `/email-aniversario`, `/assunto-email`.

**Automações / bots / scripts:** `/fluxo-n8n`, `/webhook-setup`, `/integracao-sheets`, `/notificacao-pedido`, `/relatorio-automatico`, `/backup-dados`, `/monitor-site`, `/csv-cleaner`, `/image-to-code`, `/firecrawl-search`.

## Negócio em foco: Lépore Salgados

Salgados artesanais fritos na hora e congelados — mini (cento) e tamanho grande — para a região do Jaraguá / Jardim Ipanema, Zona Oeste de SP. Pedidos chegam pela loja online com checkout direto no WhatsApp.

- **Tom:** familiar, caloroso, apetitoso (crocante, sequinho, quentinho, feito na hora). Nada de "Prezado", "alavancar", "sinergia".
- **Loja online oficial:** `Lepore-Salgados.com/` — é um **repositório git separado** (`github.com/gabrielmoura735/Lepore-Salgados.com`), não rastreado por este monorepo. Toda alteração na loja é feita **lá** e commitada lá. Preços atuais: 1/2/3 centos frito R$ 50/100/150, congelado R$ 45/90/135.
- **`loja/`** é só um espelho dentro deste monorepo, servido em `moura-hub.vercel.app/loja` pelo `vercel.json` da raiz. Não editar direto: depois de mudar a oficial, copiar `index.html` e `js/app.js` pra cá (CSS e assets são idênticos).
- Fotos reais de produção ficam em `Lepore-Salgados.com/assets/`. Mídia bruta (vídeos, screenshots, catálogo) fica em `salgados-lepore/` — não é site.
- **Mídia para anúncios e Instagram:** criar em `marketing/`.
- **Propostas, tabelas de preço, recibos:** em `saidas/`.
- **Relatórios e feedbacks:** em `dados/`.

## Outros projetos deste workspace

Cada um tem sua própria pasta e stack. Ao mexer neles, respeitar a estrutura local e não misturar com a identidade da Lépore.

- `moura-ai/` — produto SaaS (TypeScript). Prompt do sistema em `src/lib/ai/system-prompt.ts`.
- `mente-forjada/` — PWA (app.js, sw.js, settings.js).
- `Status/` — painéis e landing pages estáticas (central de anúncios, vendas, Moura Zap, sites_vercel/, geradores Python).
- `loja-instagram/` — página de links estilo bio ("Loja Virtual | Links"), não é a loja da Lépore.
- `automacoes-n8n/`, `saas-revenda/`, `encurtador-links/`, `mouras-world/` — projetos paralelos.
- Scripts `.bat` na raiz iniciam servidores locais e deploys; `vercel.json` na raiz define as rotas públicas.

## Git e deploy

- Este monorepo (`Marquinhos/`) tem remote `github.com/gabrielmoura720/L-pore-Salgados` e está linkado ao projeto Vercel **moura-hub**.
- A loja oficial vive em outro repo e outra conta (`gabrielmoura735/Lepore-Salgados.com`). São dois `git push` diferentes — não confundir.

## Regras do sistema

- `.claude/` está no `.gitignore` — as skills do MazyOS **não** são versionadas. Backup delas é manual.
- Antes de apagar ou sobrescrever pasta de projeto, confirmar com o usuário: há várias cópias e variações convivendo na raiz.
- Não criar arquivos de marca fora de `marketing/` e `saidas/`.
- Responder em português brasileiro.

## Ferramentas conectadas

- [x] WhatsApp (interface de pedidos da loja)
- [x] Loja online local (servidor de visualização)
- [x] Vercel (deploy via `vercel.json` e `.bat`)
- [ ] Google Ads (MCP — futuro)
- [ ] Meta Ads (MCP — futuro)
