import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export default function CadastroPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-md rounded-3xl border border-brand-border bg-brand-card/90 p-6 shadow-brand sm:p-9">
        <Link href="/" className="text-sm font-extrabold tracking-wide text-white">
          MOURAS<span className="text-brand-primary">-WORLD</span>
        </Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
          Sua jornada começa aqui
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
          Criar conta
        </h1>
        <p className="mb-7 mt-3 text-sm leading-6 text-brand-muted">
          Para criar sua conta, informe seu nome, e-mail e senha. Depois do
          cadastro e da confirmação de e-mail, se solicitada, você poderá
          comparar os planos e apresentar uma ideia de parceria ou projeto.
        </p>
        <AuthForm mode="signup" />
        <p className="mt-7 border-t border-brand-border pt-5 text-xs leading-5 text-brand-muted">
          O cadastro não libera automaticamente um plano pago. O acesso será
          ativado conforme o plano escolhido ou a análise do pedido gratuito.
        </p>
      </section>
    </main>
  );
}
