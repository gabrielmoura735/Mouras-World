export type MembershipEntitlement = {
  plan_code: string;
  status: string;
  expires_at: string | null;
};

export function hasActiveEntitlement(
  entitlement: MembershipEntitlement | null,
): boolean {
  if (!entitlement || entitlement.status !== "active") {
    return false;
  }

  return (
    entitlement.expires_at === null ||
    Date.parse(entitlement.expires_at) > Date.now()
  );
}
