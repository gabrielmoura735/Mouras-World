import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseEnvironment } from "./env";

export async function createSupabaseServerClient() {
  const environment = getSupabaseEnvironment();

  if (!environment) {
    throw new Error("O Supabase ainda não foi configurado.");
  }

  const cookieStore = await cookies();

  return createServerClient(environment.url, environment.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          cookieStore.set(name, value, options);
        }
      },
    },
  });
}

export async function createSupabaseReadClient() {
  const environment = getSupabaseEnvironment();

  if (!environment) {
    throw new Error("O Supabase ainda não foi configurado.");
  }

  const cookieStore = await cookies();

  return createServerClient(environment.url, environment.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch (error) {
          if (
            error instanceof Error &&
            error.message.startsWith(
              "Cookies can only be modified in a Server Action or Route Handler.",
            )
          ) {
            // The proxy refreshes session cookies before Server Components render.
            return;
          }

          throw error;
        }
      },
    },
  });
}
