import { SetupNotice } from "@/components/dashboard/SetupNotice";
import { getMemberContext } from "@/lib/members/get-member-context";
import { hasActiveEntitlement } from "@/lib/members/entitlement";

export default async function CursosPage() {
  const member = await getMemberContext();

  if (!member) {
    return <SetupNotice />;
  }

  const [entitlementResult, coursesResult] = await Promise.all([
    member.supabase
      .from("membership_entitlements")
      .select("plan_code, status, expires_at")
      .maybeSingle(),
    member.supabase
      .from("courses")
      .select("id, title, summary")
      .eq("status", "published")
      .order("created_at", { ascending: false }),
  ]);

  if (entitlementResult.error) {
    throw new Error(
      `Não foi possível verificar o acesso aos cursos: ${entitlementResult.error.message}`,
    );
  }
  if (coursesResult.error) {
    throw new Error(
      `Não foi possível carregar os cursos: ${coursesResult.error.message}`,
    );
  }

  const courses = coursesResult.data ?? [];
  const hasAccess = hasActiveEntitlement(entitlementResult.data);

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
        Mouras Academy
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Cursos práticos de IA
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-muted">
        Aulas em vídeo e trilhas para aprender fazendo. O conteúdo publicado
        aparecerá aqui quando a Academy estiver conectada.
      </p>
      {!hasAccess ? (
        <p className="mt-8 rounded-2xl border border-brand-border bg-brand-card p-5 text-sm leading-6 text-brand-muted">
          Ainda não há um plano ativo vinculado a esta conta. Os cursos serão
          liberados depois da confirmação do plano ou da aprovação do acesso
          gratuito.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
          <article
            key={course.id}
            className="rounded-2xl border border-brand-border bg-brand-card p-5"
          >
            <h2 className="text-lg font-bold text-white">{course.title}</h2>
            {course.summary && (
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                {course.summary}
              </p>
            )}
          </article>
          ))}
          {courses.length === 0 && (
            <p className="rounded-2xl border border-brand-border bg-brand-card p-5 text-sm leading-6 text-brand-muted">
              Os primeiros cursos estão sendo preparados. Nenhum curso fictício
              será exibido como publicado.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
