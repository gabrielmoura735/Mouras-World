export function SetupNotice() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-xl rounded-3xl border border-brand-border bg-brand-card p-7 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
          Configuração necessária
        </p>
        <h1 className="mt-3 text-2xl font-bold text-white">
          A área de membros ainda não está conectada
        </h1>
        <p className="mt-4 text-sm leading-6 text-brand-muted">
          Configure o projeto Supabase e as variáveis de ambiente indicadas no
          README do aplicativo para ativar cadastro, cursos e dados reais.
          Nenhum dado financeiro de demonstração será exibido.
        </p>
      </section>
    </main>
  );
}
