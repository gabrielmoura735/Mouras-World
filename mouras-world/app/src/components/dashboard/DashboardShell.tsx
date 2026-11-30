import Link from "next/link";
import type { ReactNode } from "react";
import { signOutAction } from "@/app/actions/auth";

const navigation = [
  { href: "/painel", label: "Visão geral" },
  { href: "/painel/cursos", label: "Cursos" },
  { href: "/painel/agentes", label: "Agentes" },
  { href: "/painel/receita", label: "Receita" },
];

type DashboardShellProps = {
  children: ReactNode;
  memberName: string;
};

export function DashboardShell({ children, memberName }: DashboardShellProps) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="border-b border-brand-border bg-brand-card/80 p-4 md:min-h-screen md:border-b-0 md:border-r md:p-5">
        <Link href="/" className="text-sm font-extrabold tracking-wide text-white">
          MOURAS<span className="text-brand-primary">-WORLD</span>
          <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-brand-muted">
            Área do membro
          </span>
        </Link>
        <nav aria-label="Navegação da área do membro" className="mt-6 flex gap-2 overflow-x-auto md:flex-col">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="min-h-11 shrink-0 rounded-lg px-3 py-2.5 text-sm font-semibold text-brand-muted transition hover:bg-brand-surface hover:text-white focus-visible:outline-2 focus-visible:outline-brand-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-brand-border pt-4 md:mt-10 md:block">
          <p className="truncate text-sm font-semibold text-white">{memberName}</p>
          <form action={signOutAction} className="md:mt-3">
            <button
              type="submit"
              className="min-h-10 rounded-lg px-3 text-sm font-semibold text-brand-muted transition hover:bg-brand-surface hover:text-white"
            >
              Sair
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 px-5 py-8 sm:px-8 md:py-10">
        <div className="mx-auto w-full max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
