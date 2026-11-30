import type { ReactNode } from "react";
import { Suspense } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SetupNotice } from "@/components/dashboard/SetupNotice";
import { getMemberContext } from "@/lib/members/get-member-context";

export default function PainelLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<SetupNotice />}>
      <AuthenticatedPainel>{children}</AuthenticatedPainel>
    </Suspense>
  );
}

async function AuthenticatedPainel({ children }: { children: ReactNode }) {
  const member = await getMemberContext();

  if (!member) {
    return <SetupNotice />;
  }

  const memberName =
    member.user.user_metadata.full_name ||
    member.user.email ||
    "Membro";

  return (
    <DashboardShell memberName={memberName}>{children}</DashboardShell>
  );
}
