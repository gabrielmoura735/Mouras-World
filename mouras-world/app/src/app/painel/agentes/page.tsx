const agents = [
  {
    number: "01",
    title: "Coordenador de equipe",
    description:
      "Vai montar uma equipe de agentes e organizar tarefas de prospecção, conteúdo e vendas.",
  },
  {
    number: "02",
    title: "Produtos e oportunidades",
    description:
      "Vai organizar produtos próprios, autorizados e afiliados e encaminhar oportunidades para a equipe de vendas.",
  },
  {
    number: "03",
    title: "Administrativo",
    description:
      "Vai organizar agenda, preços e cobranças conforme as permissões e os limites definidos pelo membro.",
  },
];

export default function AgentesPage() {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
        Mouras Automation
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Três agentes, funções separadas
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-muted">
        Cada agente poderá ser configurado e pausado separadamente. As conexões
        com redes sociais e as automações ainda não estão ativas.
      </p>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {agents.map((agent) => (
          <article
            key={agent.number}
            className="rounded-2xl border border-brand-border bg-brand-card p-6"
          >
            <p className="text-sm font-bold tracking-[0.15em] text-brand-accent">
              AGENTE {agent.number}
            </p>
            <h2 className="mt-4 text-xl font-bold text-white">{agent.title}</h2>
            <p className="mt-3 text-sm leading-6 text-brand-muted">
              {agent.description}
            </p>
            <p className="mt-6 inline-flex rounded-full border border-brand-border px-3 py-1.5 text-xs font-semibold text-brand-muted">
              Em desenvolvimento
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
