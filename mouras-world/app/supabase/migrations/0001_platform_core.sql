create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 120),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), 'Membro')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create table if not exists public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  declared_financial_need boolean not null default false,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists public.membership_entitlements (
  user_id uuid primary key references auth.users (id) on delete cascade,
  plan_code text not null
    check (plan_code in ('free', 'six_months', 'one_year', 'lifetime')),
  status text not null default 'pending'
    check (status in ('pending', 'active', 'expired', 'cancelled')),
  starts_at timestamptz,
  expires_at timestamptz,
  updated_at timestamptz not null default now(),
  check (expires_at is null or starts_at is null or expires_at > starts_at)
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 180),
  summary text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 180),
  video_url text,
  position integer not null check (position >= 0),
  status text not null default 'draft'
    check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  unique (course_id, position)
);

create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id uuid not null references public.course_lessons (id) on delete cascade,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table if not exists public.earning_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  source_provider text not null check (char_length(source_provider) between 1 and 80),
  source_label text not null check (char_length(source_label) between 1 and 180),
  gross_amount numeric(14, 2) not null default 0 check (gross_amount >= 0),
  fees numeric(14, 2) not null default 0 check (fees >= 0),
  net_amount numeric(14, 2) not null default 0,
  currency text not null default 'BRL' check (currency = 'BRL'),
  status text not null
    check (status in ('estimated', 'pending', 'approved', 'paid', 'reversed')),
  source_reference text,
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  settled_at timestamptz
);

create table if not exists public.agent_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  agent_code smallint not null check (agent_code between 1 and 3),
  enabled boolean not null default false,
  permissions jsonb not null default '{}'::jsonb,
  daily_action_limit integer not null default 0 check (daily_action_limit >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, agent_code)
);

create table if not exists public.agent_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  agent_code smallint not null check (agent_code between 1 and 3),
  action text not null check (char_length(action) between 1 and 120),
  status text not null check (status in ('queued', 'completed', 'failed', 'awaiting_confirmation')),
  created_at timestamptz not null default now()
);

create index if not exists membership_applications_user_status_idx
  on public.membership_applications (user_id, status, created_at desc);
create unique index if not exists membership_applications_one_pending_per_user_idx
  on public.membership_applications (user_id)
  where status = 'pending';
create index if not exists courses_status_created_idx
  on public.courses (status, created_at desc);
create index if not exists course_lessons_course_position_idx
  on public.course_lessons (course_id, position);
create index if not exists lesson_progress_user_updated_idx
  on public.lesson_progress (user_id, updated_at desc);
create index if not exists earning_entries_user_created_idx
  on public.earning_entries (user_id, created_at desc);
create index if not exists agent_activity_user_created_idx
  on public.agent_activity (user_id, created_at desc);

create or replace view public.earning_summary
with (security_invoker = true)
as
select status, sum(net_amount)::numeric(14, 2) as net_amount
from public.earning_entries
group by status;

grant select on public.earning_summary to authenticated;

alter table public.profiles enable row level security;
alter table public.membership_applications enable row level security;
alter table public.membership_entitlements enable row level security;
alter table public.courses enable row level security;
alter table public.course_lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.earning_entries enable row level security;
alter table public.agent_settings enable row level security;
alter table public.agent_activity enable row level security;

grant usage on schema public to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert on public.membership_applications to authenticated;
grant select on public.membership_entitlements to authenticated;
grant select on public.courses to authenticated;
grant select on public.course_lessons to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
grant select on public.earning_entries to authenticated;
grant select, insert, update on public.agent_settings to authenticated;
grant select on public.agent_activity to authenticated;

create policy "Members can read their profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create policy "Members can update their profile name"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "Members can create their own access request"
  on public.membership_applications for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and declared_financial_need = true
    and status = 'pending'
    and reviewed_at is null
  );

create policy "Members can read their own access requests"
  on public.membership_applications for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Members can read their own plan"
  on public.membership_entitlements for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Members can read published courses"
  on public.courses for select to authenticated
  using (
    status = 'published'
    and exists (
      select 1
      from public.membership_entitlements
      where membership_entitlements.user_id = (select auth.uid())
        and membership_entitlements.status = 'active'
        and (
          membership_entitlements.expires_at is null
          or membership_entitlements.expires_at > now()
        )
    )
  );

create policy "Members can read published lessons"
  on public.course_lessons for select to authenticated
  using (
    status = 'published'
    and exists (
      select 1
      from public.courses
      where courses.id = course_lessons.course_id
        and courses.status = 'published'
    )
    and exists (
      select 1
      from public.membership_entitlements
      where membership_entitlements.user_id = (select auth.uid())
        and membership_entitlements.status = 'active'
        and (
          membership_entitlements.expires_at is null
          or membership_entitlements.expires_at > now()
        )
    )
  );

create policy "Members can read their lesson progress"
  on public.lesson_progress for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Members can write their lesson progress"
  on public.lesson_progress for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.course_lessons
      join public.courses on courses.id = course_lessons.course_id
      where course_lessons.id = lesson_progress.lesson_id
        and course_lessons.status = 'published'
        and courses.status = 'published'
        and exists (
          select 1
          from public.membership_entitlements
          where membership_entitlements.user_id = (select auth.uid())
            and membership_entitlements.status = 'active'
            and (
              membership_entitlements.expires_at is null
              or membership_entitlements.expires_at > now()
            )
        )
    )
  );

create policy "Members can update their lesson progress"
  on public.lesson_progress for update to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.course_lessons
      join public.courses on courses.id = course_lessons.course_id
      where course_lessons.id = lesson_progress.lesson_id
        and course_lessons.status = 'published'
        and courses.status = 'published'
        and exists (
          select 1
          from public.membership_entitlements
          where membership_entitlements.user_id = (select auth.uid())
            and membership_entitlements.status = 'active'
            and (
              membership_entitlements.expires_at is null
              or membership_entitlements.expires_at > now()
            )
        )
    )
  );

create policy "Members can read their earning entries"
  on public.earning_entries for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Members can read their agent settings"
  on public.agent_settings for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Members can create their agent settings"
  on public.agent_settings for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy "Members can update their agent settings"
  on public.agent_settings for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "Members can read their agent activity"
  on public.agent_activity for select to authenticated
  using (user_id = (select auth.uid()));
