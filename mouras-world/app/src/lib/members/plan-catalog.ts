export type PlanCode = "free" | "six_months" | "one_year" | "lifetime";

type ResourceCategoryId = "ai" | "content" | "automation" | "academy" | "business";

type PreviewResource = {
  title: string;
  description: string;
};

type ResourceCategory = {
  id: ResourceCategoryId;
  title: string;
  items: readonly PreviewResource[];
};

export type PlanDefinition = {
  code: PlanCode;
  name: string;
  duration: string;
  billing: string;
  price: string;
  resourceCount: number;
  summary: string;
  calls: string;
};

export const plans: readonly PlanDefinition[] = [
  {
    code: "free",
    name: "Essencial",
    duration: "Sem prazo, mediante aprovação",
    billing: "Gratuito",
    price: "Gratuito",
    resourceCount: 12,
    summary:
      "Um começo acessível para conhecer as ferramentas, aprender e organizar as primeiras ideias.",
    calls: "1–2 sessões em grupo por fim de semana",
  },
  {
    code: "six_months",
    name: "Pro",
    duration: "6 meses",
    billing: "Cobrança mensal",
    price: "R$ 39,90/mês · R$ 239,40 no período",
    resourceCount: 21,
    summary:
      "Mais opções para criar, estudar e testar rotinas com o mesmo conjunto de categorias.",
    calls: "1–2 sessões em grupo por fim de semana",
  },
  {
    code: "one_year",
    name: "Max",
    duration: "1 ano",
    billing: "Cobrança mensal",
    price: "R$ 59,90/mês · R$ 718,80 no período",
    resourceCount: 36,
    summary:
      "Uma biblioteca mais ampla, com mais recursos e calls agendadas com antecedência.",
    calls: "Calls agendadas com o Gabriel",
  },
  {
    code: "lifetime",
    name: "Infinity",
    duration: "Acesso vitalício",
    billing: "Pagamento único",
    price: "R$ 1.497,00",
    resourceCount: 55,
    summary:
      "A maior quantidade prevista, incluindo recursos avançados de bots, automação e mídia.",
    calls: "Calls agendadas com o Gabriel",
  },
];

const resourceCategories: readonly ResourceCategory[] = [
  {
    id: "ai",
    title: "IA e modelos",
    items: [
      {
        title: "Espaço de ferramentas de IA",
        description: "Um ponto de partida para conhecer os recursos de IA previstos.",
      },
      {
        title: "Biblioteca de prompts",
        description: "Instruções organizadas para tarefas do dia a dia.",
      },
      {
        title: "Organizador de ideias",
        description: "Ajuda visual para estruturar ideias e próximos passos.",
      },
      {
        title: "Pesquisa assistida",
        description: "Apoio para reunir referências e organizar descobertas.",
      },
      {
        title: "Resumo de conteúdos",
        description: "Demonstração de síntese de textos e materiais.",
      },
      {
        title: "Escrita e revisão",
        description: "Apoio conceitual para rascunhos e revisão de textos.",
      },
      {
        title: "Criador de prompts",
        description: "Modelos para personalizar instruções para diferentes tarefas.",
      },
      {
        title: "Comparador de respostas",
        description: "Visualização prevista para comparar resultados de modelos.",
      },
      {
        title: "Planejamento com IA",
        description: "Estruturação de objetivos e etapas em uma prévia guiada.",
      },
      {
        title: "Fluxos com múltiplos modelos",
        description: "Conceito de uso de diferentes modelos em uma mesma rotina.",
      },
      {
        title: "Assistência multimodal",
        description: "Prévia de tarefas que combinam texto e mídia.",
      },
      {
        title: "Novos modelos no catálogo",
        description: "Espaço previsto para modelos adicionados futuramente.",
      },
    ],
  },
  {
    id: "content",
    title: "Criação de conteúdo",
    items: [
      {
        title: "Ideias de conteúdo",
        description: "Pontos de partida para publicações e projetos.",
      },
      {
        title: "Legendas e textos curtos",
        description: "Estruturas para textos de redes sociais.",
      },
      {
        title: "Roteiros curtos",
        description: "Modelos de roteiro para vídeos e apresentações.",
      },
      {
        title: "Calendário editorial",
        description: "Organização visual de temas e datas.",
      },
      {
        title: "Posts para redes sociais",
        description: "Estruturas de publicação para diferentes canais.",
      },
      {
        title: "Carrosséis de conteúdo",
        description: "Organização de ideias em sequências de slides.",
      },
      {
        title: "Textos para ofertas e anúncios",
        description: "Rascunhos para apresentar produtos e serviços.",
      },
      {
        title: "Artigos e newsletters",
        description: "Modelos para conteúdos mais completos.",
      },
      {
        title: "Páginas de apresentação",
        description: "Estruturas para explicar uma ideia ou projeto.",
      },
      {
        title: "Variações de criativos",
        description: "Alternativas visuais e textuais para uma mesma ideia.",
      },
      {
        title: "Imagens em alta resolução",
        description: "Geração de imagens avançada prevista para o Infinity.",
      },
      {
        title: "Vídeos em alta resolução",
        description: "Criação de vídeos avançada prevista para o Infinity.",
      },
    ],
  },
  {
    id: "automation",
    title: "Automação e bots",
    items: [
      {
        title: "Checklists de fluxo",
        description: "Passos visuais para entender uma rotina automatizada.",
      },
      {
        title: "Modelos de automação",
        description: "Exemplos editáveis planejados para tarefas recorrentes.",
      },
      {
        title: "Bot de dúvidas frequentes",
        description: "Conceito de atendimento para perguntas comuns.",
      },
      {
        title: "Bot de atendimento",
        description: "Prévia de um fluxo de conversa com etapas definidas.",
      },
      {
        title: "Conexões entre ferramentas",
        description: "Exemplos de integrações previstas para a plataforma.",
      },
      {
        title: "Fluxos de WhatsApp",
        description: "Demonstração visual de etapas de atendimento.",
      },
      {
        title: "Acompanhamento de leads",
        description: "Rotinas previstas para organizar contatos e retornos.",
      },
      {
        title: "Automação de conteúdo",
        description: "Exemplo de sequência de planejamento e publicação.",
      },
      {
        title: "Rotinas com vários agentes",
        description: "Coordenação planejada entre agentes especializados.",
      },
      {
        title: "Controles e permissões",
        description: "Definições previstas para limitar ações automatizadas.",
      },
      {
        title: "Agentes personalizados",
        description: "Conceito de agentes configurados para tarefas específicas.",
      },
    ],
  },
  {
    id: "academy",
    title: "Academy e aprendizado",
    items: [
      {
        title: "Trilha de IA para iniciantes",
        description: "Conteúdo introdutório para começar com clareza.",
      },
      {
        title: "Aulas de prompts",
        description: "Exemplos práticos para escrever instruções melhores.",
      },
      {
        title: "Projetos guiados",
        description: "Exercícios planejados para aprender fazendo.",
      },
      {
        title: "Criação com IA",
        description: "Aulas previstas sobre usos criativos de IA.",
      },
      {
        title: "Automação aplicada",
        description: "Conteúdo sobre rotinas e integrações.",
      },
      {
        title: "Vendas e atendimento",
        description: "Materiais planejados para melhorar processos comerciais.",
      },
      {
        title: "Biblioteca de aulas",
        description: "Área prevista para organizar os conteúdos publicados.",
      },
      {
        title: "Workshops práticos",
        description: "Encontros temáticos planejados para praticar em grupo.",
      },
      {
        title: "Trilhas avançadas",
        description: "Percursos previstos para quem quiser se aprofundar.",
      },
      {
        title: "Novas trilhas",
        description: "Espaço para conteúdos futuros da Academy.",
      },
    ],
  },
  {
    id: "business",
    title: "Organização e resultados",
    items: [
      {
        title: "Painel de projetos",
        description: "Visão planejada para organizar iniciativas em andamento.",
      },
      {
        title: "Metas e progresso",
        description: "Acompanhamento visual de objetivos e etapas.",
      },
      {
        title: "Organização de tarefas",
        description: "Lista prevista para priorizar atividades.",
      },
      {
        title: "Cadastro de oportunidades",
        description: "Espaço planejado para registrar contatos e ideias.",
      },
      {
        title: "Pipeline comercial",
        description: "Visão de etapas para acompanhar oportunidades.",
      },
      {
        title: "Métricas de campanhas",
        description: "Painel previsto para reunir indicadores de campanhas.",
      },
      {
        title: "Relatórios de atividades",
        description: "Resumo visual de ações e tarefas registradas.",
      },
      {
        title: "Análise de resultados",
        description: "Organização de dados para apoiar decisões.",
      },
      {
        title: "Painel personalizável",
        description: "Opções previstas para adaptar a área de trabalho.",
      },
      {
        title: "Acompanhamento estratégico",
        description: "Espaço planejado para revisar prioridades e evolução.",
      },
    ],
  },
];

const resourceLimits: Record<PlanCode, Record<ResourceCategoryId, number>> = {
  free: { ai: 3, content: 3, automation: 2, academy: 2, business: 2 },
  six_months: { ai: 5, content: 5, automation: 4, academy: 4, business: 3 },
  one_year: { ai: 8, content: 8, automation: 7, academy: 7, business: 6 },
  lifetime: { ai: 12, content: 12, automation: 11, academy: 10, business: 10 },
};

export const previewSlides = [
  {
    src: "/previews/plan-essencial.svg",
    alt: "Prévia do plano Essencial com seus recursos previstos",
    title: "Essencial",
    description: "12 recursos previstos nas 5 categorias.",
  },
  {
    src: "/previews/plan-pro.svg",
    alt: "Prévia do plano Pro com seus recursos previstos",
    title: "Pro",
    description: "21 recursos previstos nas 5 categorias.",
  },
  {
    src: "/previews/plan-max.svg",
    alt: "Prévia do plano Max com seus recursos previstos",
    title: "Max",
    description: "36 recursos previstos nas 5 categorias.",
  },
  {
    src: "/previews/plan-infinity.svg",
    alt: "Prévia do plano Infinity com seus recursos previstos",
    title: "Infinity",
    description: "55 recursos previstos nas 5 categorias.",
  },
] as const;

export function isPlanCode(code: string): code is PlanCode {
  return plans.some((plan) => plan.code === code);
}

export function getPlan(code: string | null): PlanDefinition | null {
  return plans.find((plan) => plan.code === code) ?? null;
}

export function getPlanResources(code: PlanCode) {
  return resourceCategories.map((category) => ({
    id: category.id,
    title: category.title,
    resources: category.items.slice(0, resourceLimits[code][category.id]),
  }));
}

export function getPlanResourceCount(code: PlanCode): number {
  return getPlanResources(code).reduce(
    (total, category) => total + category.resources.length,
    0,
  );
}
