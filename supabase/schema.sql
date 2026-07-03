-- ============================================================
-- Constructor IA — Esquema Supabase + Row Level Security (RLS)
-- Ejecuta este script en el SQL Editor de Supabase.
-- La seguridad se basa en RLS: cada usuario solo ve lo que le corresponde.
-- ============================================================

-- ---------- Perfiles ----------
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  name text,
  email text unique,
  role text not null default 'lead' check (role in ('visitor','lead','student','admin')),
  avatar_color text default 'from-cyan to-neon',
  created_at timestamptz default now()
);

-- ---------- Membresías (sincronizadas desde Skool) ----------
create table if not exists memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  email text not null,
  status text not null default 'inactive' check (status in ('active','inactive','trial','cancelled')),
  plan text not null default 'free' check (plan in ('free','monthly','lifetime','premium')),
  source text default 'skool',
  start_date timestamptz,
  end_date timestamptz,
  updated_at timestamptz default now()
);
create index if not exists memberships_email_idx on memberships(email);

-- ---------- Contenido ----------
create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  title text not null, description text, tag text,
  level text default 'inicial', access text default 'premium',
  "order" int default 0, created_at timestamptz default now()
);

create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id) on delete cascade,
  title text not null, description text, video_url text, thumbnail text,
  duration text, level text default 'inicial',
  access text default 'premium' check (access in ('free','premium')),
  status text default 'draft' check (status in ('draft','published','hidden')),
  skill_slug text, agent_slug text, "order" int default 0,
  published_at timestamptz, created_at timestamptz default now()
);

create table if not exists learning_paths (
  id uuid primary key default gen_random_uuid(),
  name text not null, description text, "order" int default 0
);

create table if not exists path_steps (
  id uuid primary key default gen_random_uuid(),
  path_id uuid references learning_paths(id) on delete cascade,
  step_number int, name text, objective text, agent_slug text
);

create table if not exists skills (
  slug text primary key, name text not null, level text, icon text, agent_slug text
);

create table if not exists agents (
  slug text primary key, name text not null, description text, category text,
  icon text, system_prompt text, is_active boolean default true
);

create table if not exists resources (
  id uuid primary key default gen_random_uuid(),
  title text not null, type text, url text,
  access text default 'premium' check (access in ('free','premium')), icon text
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  name text not null, day text, "time" text, description text,
  category text, zoom_url text, recurring boolean default true, replay_id uuid
);

-- ---------- Progreso y agentes ----------
create table if not exists user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  lesson_id uuid references lessons(id) on delete cascade,
  state text default 'pending' check (state in ('pending','in_progress','completed')),
  progress int default 0, updated_at timestamptz default now(),
  unique(user_id, lesson_id)
);

create table if not exists agent_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  agent_slug text, title text, created_at timestamptz default now()
);

create table if not exists agent_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references agent_conversations(id) on delete cascade,
  role text check (role in ('user','assistant')), content text,
  created_at timestamptz default now()
);

create table if not exists community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  content text, likes int default 0, created_at timestamptz default now()
);

-- ============================================================
-- Función auxiliar: ¿es admin el usuario actual?
-- ============================================================
create or replace function is_admin() returns boolean as $$
  select exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer stable;

-- Función: ¿tiene membresía activa el usuario actual?
create or replace function has_active_membership() returns boolean as $$
  select exists (
    select 1 from memberships
    where user_id = auth.uid() and status in ('active','trial')
  );
$$ language sql security definer stable;

-- ============================================================
-- RLS — activar en todas las tablas
-- ============================================================
alter table profiles enable row level security;
alter table memberships enable row level security;
alter table lessons enable row level security;
alter table user_progress enable row level security;
alter table agent_conversations enable row level security;
alter table agent_messages enable row level security;
alter table community_posts enable row level security;

-- Perfiles: cada quien ve/edita el suyo; admin ve todo.
create policy "profiles: self read" on profiles for select using (id = auth.uid() or is_admin());
create policy "profiles: self update" on profiles for update using (id = auth.uid());

-- Membresías: el usuario ve la suya; admin gestiona todo.
create policy "memberships: self read" on memberships for select using (user_id = auth.uid() or is_admin());
create policy "memberships: admin write" on memberships for all using (is_admin()) with check (is_admin());

-- Clases: las gratuitas las ve cualquiera autenticado; las premium requieren membresía activa.
create policy "lessons: read by access" on lessons for select
  using (
    status = 'published'
    and (access = 'free' or has_active_membership() or is_admin())
  );
create policy "lessons: admin write" on lessons for all using (is_admin()) with check (is_admin());

-- Progreso: solo el propio usuario.
create policy "progress: self" on user_progress for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Conversaciones y mensajes de agentes: privados del usuario.
create policy "conv: self" on agent_conversations for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "msg: self" on agent_messages for all
  using (exists (select 1 from agent_conversations c where c.id = conversation_id and c.user_id = auth.uid()))
  with check (exists (select 1 from agent_conversations c where c.id = conversation_id and c.user_id = auth.uid()));

-- Comunidad: lectura para miembros; escritura solo del propio autor.
create policy "posts: members read" on community_posts for select using (has_active_membership() or is_admin());
create policy "posts: self write" on community_posts for insert with check (user_id = auth.uid());
create policy "posts: self update" on community_posts for update using (user_id = auth.uid());

-- ============================================================
-- Trigger: crear profile automáticamente al registrarse
-- ============================================================
create or replace function handle_new_user() returns trigger as $$
begin
  insert into public.profiles (id, name, email)
  values (new.id, new.raw_user_meta_data->>'name', new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
