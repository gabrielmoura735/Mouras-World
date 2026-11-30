import { getMemberContext } from "@/lib/members/get-member-context";
import { SetupNotice } from "@/components/dashboard/SetupNotice";

const statusLabels = {
  estimated: "Estimado",
  pending: "Pendente",
  approved: "Aprovado",
  paid: "Pago",
  reversed: "Estornado",
} as const;

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export default async function ReceitaPage() {
  const member = await getMemberContext();

  if (!member) {
    return <SetupNotice />;
  }

  const [summaryResult, entriesResult] = await Promise.all([
    member.supabase
      .from("earning_summary")
      .select("status, net_amount"),
    member.supabase
      .from("earning_entries")
      .select("id, source_label, net_amount, status, occurred_at")
      .order("occurred_at", { ascending: false })
      .limit(50),
  ]);

  if (summaryResult.error) {
    throw new Error(
      `Não foi possível carregar o resumo da receita: ${summaryResult.error.message}`,
    );
  }
  if (entriesResult.error) {
    throw new Error(
      `Não foi possível carregar a atividade financeira: ${entriesResult.error.message}`,
    );
  }

  const rows = entriesResult.data ?? [];
  const totals = new Map<string, number>();
  for (const summary of summaryResult.data ?? []) {
    const amount = Number(summary.net_amount);
    if (Number.isFinite(amount)) {
      totals.set(summary.status, amount);
    }
  }

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
        Painel financeiro
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Receita e repasses
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-muted">
        Os valores são carregados das fontes conectadas e separados por status.
        O painel só informa um valor como pago quando o provedor confirmar a
        liquidação.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {(["estimated", "pending", "approved", "paid"] as const).map((status) => (
          <section
            key={status}
            className="rounded-2xl border border-brand-border bg-brand-card p-5"
          >
            <h2 className="text-sm font-semibold text-brand-muted">
              {statusLabels[status]}
            </h2>
            <p className="mt-3 text-2xl font-bold text-white">
              {rows.length === 0
                ? "Sem dados"
                : formatCurrency(totals.get(status) ?? 0)}
            </p>
          </section>
        ))}
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-brand-border bg-brand-card">
        <div className="border-b border-brand-border px-5 py-4">
          <h2 className="font-bold text-white">Atividade recente</h2>
        </div>
        {rows.length === 0 ? (
          <p className="px-5 py-8 text-sm leading-6 text-brand-muted">
            Ainda não há receitas conectadas. Quando uma fonte autorizada for
            integrada, as movimentações aparecerão aqui. Não é necessário
            fornecer senha ou acesso à conta bancária.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-brand-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Origem</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Líquido</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Data</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((entry) => (
                  <tr key={entry.id} className="border-t border-brand-border">
                    <td className="px-5 py-4 font-medium text-white">
                      {entry.source_label}
                    </td>
                    <td className="px-5 py-4 text-brand-muted">
                      {Object.entries(statusLabels).find(
                        ([key]) => key === entry.status,
                      )?.[1] ?? "Status não reconhecido"}
                    </td>
                    <td className="px-5 py-4 text-white">
                      {formatCurrency(Number(entry.net_amount))}
                    </td>
                    <td className="px-5 py-4 text-brand-muted">
                      {new Intl.DateTimeFormat("pt-BR", {
                        dateStyle: "medium",
                      }).format(new Date(entry.occurred_at))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
