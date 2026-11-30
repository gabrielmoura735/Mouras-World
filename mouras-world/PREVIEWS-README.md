# Pré-visuais Mouras-World

Imagens de fundo (SVG vetoriais) para o carrossel da área de membros, com
identidade dark + neon azul/roxo (`#7c3aed`, `#c084fc`) sobre fundo `#0a0612`.

## Estrutura adotada

Em vez de um carrossel com dezenas de slides soltos, cada **slide do carrossel
representa uma área inteira** do Mouras-World: título grande no topo, contagem de
recursos e um grid com todos os recursos daquela categoria em cartões pequenos
(nome + descrição curta), para ver a área e o conteúdo dela de uma vez.

## Arquivos em uso

| Arquivo | Área | Recursos |
|---------|------|----------|
| `slide-ai.svg` | IA e modelos | 12 |
| `slide-content.svg` | Criação de conteúdo | 12 |
| `slide-automation.svg` | Automação e bots | 11 |
| `slide-academy.svg` | Academy e aprendizado | 10 |
| `slide-business.svg` | Organização e resultados | 10 |

Referenciados em `app/src/lib/members/plan-catalog.ts` no array `previewSlides`.

## Outros arquivos

Os SVGs `ai-toolspace.svg`, `content-studio.svg`, `automation-flow.svg`,
`academy-trilha.svg`, `bot-faq.svg`, `bot-atendimento.svg`, `fluxos-whatsapp.svg`,
`automacao-conteudo.svg`, `painel-projetos.svg`, `metas-progresso.svg`,
`vendas-atendimento.svg`, `roteiros-curtos.svg`, `calendario-editorial.svg`,
`pipeline-comercial.svg`, `analise-resultados.svg`, `agentes-personalizados.svg`
são ilustrações individuais por módulo e podem ser usadas como plano de fundo
pontual (ex.: hero de cada página de módulo).

## Paleta

- Fundo: `#0a0612`
- Superfície: `#1a1030`
- Primária: `#7c3aed`
- Acento: `#c084fc`
- Texto: `#f1f0f5`
- Texto secundário: `#a09bb5`
