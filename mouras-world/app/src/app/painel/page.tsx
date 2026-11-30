import { SetupNotice } from "@/components/dashboard/SetupNotice";
import { PlanShowcase } from "@/components/dashboard/PlanShowcase";
import { getMemberContext } from "@/lib/members/get-member-context";
import { hasActiveEntitlement } from "@/lib/members/entitlement";
import { getPlan, isPlanCode } from "@/lib/members/plan-catalog";

export default async function PainelPage() {
  const member = await getMemberContext();

  if (!member) {
    return <SetupNotice />;
  }

  const { data: entitlement, error } = await member.supabase
    .from("membership_entitlements")
    .select("plan_code, status, expires_at")
    .maybeSingle();

  if (error) {
    throw new Error(`Não foi possível carregar seu plano: ${error.message}`);
  }

  const planIsActive = hasActiveEntitlement(entitlement);
  const entitlementPlan = entitlement && isPlanCode(entitlement.plan_code)
    ? getPlan(entitlement.plan_code)
    : null;
  const activePlanCode =
    planIsActive && entitlementPlan ? entitlementPlan.code : null;
  const accessMessage =
    planIsActive && entitlementPlan
      ? `Seu plano ${entitlementPlan.name} está ativo. As imagens e a lista abaixo são uma prévia conceitual dos recursos previstos.`
      : entitlement?.status === "pending"
        ? "Seu acesso está pendente de confirmação. Enquanto isso, você pode comparar os planos e ver as prévias conceituais."
        : entitlement?.status === "expired"
          ? "Seu plano expirou. Você ainda pode comparar as opções; esta página não renova o plano nem inicia uma cobrança."
          : "Nenhum plano ativo está vinculado a esta conta. A seleção abaixo é apenas para comparação e não envia pedido nem libera acesso.";
  const memberName =
    typeof member.user.user_metadata.full_name === "string"
      ? member.user.user_metadata.full_name
      : "";

  return (
    <PlanShowcase
      activePlanCode={activePlanCode}
      accessMessage={accessMessage}
      memberName={memberName}
      memberEmail={member.user.email ?? ""}
    />
  );
}
