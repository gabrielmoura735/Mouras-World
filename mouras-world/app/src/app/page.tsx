import Link from "next/link";

const platformAreas = [
  {
    title: "Aprender na prática",
    description:
      "Cursos em vídeo, trilhas e progresso para aprender a aplicar IA em projetos reais.",
  },
  {
    title: "Três agentes separados",
    description:
      "Coordenação de equipe, produtos e oportunidades, e administração em áreas próprias.",
  },
  {
    title: "Acompanhar resultados",
    description:
      "Uma área de receita para distinguir valores estimados, pendentes e pagos.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-sm font-extrabold tracking-wide text-white">
          MOURAS<span className="text-brand-primary">-WORLD</span>
          <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-brand-muted">
            Plataforma em construção
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/entrar"
            className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-brand-muted transition hover:text-white sm:inline-flex"
          >
            Já sou membro
          </Link>
          <Link
            href="/cadastro"
            className="rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            Criar conta
          </Link>
        </div>
      </header>

      <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-brand-primary/15 blur-3xl" />
        <div className="relative max-w-4xl">
          <p className="mb-5 inline-flex rounded-full border border-brand-border bg-brand-card px-4 py-2 text-xs font-semibold tracking-wide text-brand-accent">
            Aprender · construir · vender
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
            Uma plataforma para transformar conhecimento em{" "}
            <span className="brand-gradient-text">prática e oportunidade.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg">
            Cursos práticos de IA, comunidade e ferramentas para organizar
            produtos, vendas e automações — construídos com transparência e por
            etapas.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/cadastro"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent-glow px-6 py-3 font-bold text-white shadow-brand transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Criar minha conta
            </Link>
            <Link
              href="/#planos"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-brand-border bg-brand-card px-6 py-3 font-semibold text-white transition hover:border-brand-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              Conhecer a proposta
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="areas-title"
        className="border-y border-brand-border bg-brand-card/70"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              O que estamos construindo
            </p>
            <h2
              id="areas-title"
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Um espaço para aprender e colocar em ação
            </h2>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {platformAreas.map((area) => (
              <article
                key={area.title}
                className="rounded-2xl border border-brand-border bg-brand-surface/70 p-6"
              >
                <h3 className="text-lg font-bold text-white">{area.title}</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              Acesso com propósito
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Um plano gratuito para quem não pode pagar
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-muted sm:text-base">
              O Essencial é gratuito para quem não pode pagar. Pro custa R$
              39,90 por mês por 6 meses; Max, R$ 59,90 por mês por 12 meses; e
              Infinity, R$ 1.497,00 em pagamento único e acesso vitalício.
            </p>
          </div>
          <Link
            href="/cadastro"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-brand-primary/60 px-6 py-3 font-bold text-brand-accent transition hover:bg-brand-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            Acompanhar a plataforma
          </Link>
        </div>
        <p className="mt-10 border-t border-brand-border pt-5 text-xs leading-5 text-brand-muted">
          As áreas de membros, cursos, agentes, receita e pagamentos estão em
          desenvolvimento. Nenhuma receita ou integração é apresentada como
          ativa antes de estar conectada e validada.
        </p>
      </section>
    </main>
  );
}
