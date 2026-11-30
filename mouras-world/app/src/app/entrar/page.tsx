import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";

type EntrarPageProps = {
  searchParams: Promise<{ confirmacao?: string }>;
};

export default function EntrarPage({ searchParams }: EntrarPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center px-5 py-12">
          <p className="text-sm text-brand-muted">Carregando acesso...</p>
        </main>
      }
    >
      <EntrarContent searchParams={searchParams} />
    </Suspense>
  );
}

async function EntrarContent({ searchParams }: EntrarPageProps) {
  const params = await searchParams;

  return (
    <EntrarCard confirmationError={params.confirmacao === "erro"} />
  );
}

function EntrarCard({ confirmationError }: { confirmationError: boolean }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-md rounded-3xl border border-brand-border bg-brand-card/90 p-6 shadow-brand sm:p-9">
        <Link href="/" className="text-sm font-extrabold tracking-wide text-white">
          MOURAS<span className="text-brand-primary">-WORLD</span>
        </Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
          Bom ter você de volta
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
          Entrar na conta
        </h1>
        <p className="mb-7 mt-3 text-sm leading-6 text-brand-muted">
          Acesse seus cursos, agentes e painel de receita.
        </p>
        {confirmationError && (
          <p role="alert" className="mb-5 rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">
            Não foi possível confirmar o e-mail. Tente criar a conta novamente
            ou solicite um novo link de confirmação.
          </p>
        )}
        <AuthForm mode="signin" />
      </section>
    </main>
  );
}
