import { redirect } from "next/navigation";
import { getSupabaseEnvironment } from "@/lib/supabase/env";
import { createSupabaseReadClient } from "@/lib/supabase/server";

export async function getMemberContext() {
  if (!getSupabaseEnvironment()) {
    return null;
  }

  const supabase = await createSupabaseReadClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    throw new Error(`Não foi possível validar a sessão: ${error.message}`);
  }

  if (!user) {
    redirect("/entrar");
  }

  return { supabase, user };
}
