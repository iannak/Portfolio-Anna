-- Recomendações enviadas pelo portfólio.
-- Execute uma vez no SQL Editor do Supabase.

create table public.recommendations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 254 and email like '%_@_%'),
  relation text not null check (char_length(relation) between 2 and 160),
  linkedin text check (char_length(linkedin) <= 300 and linkedin ~ '^https://([a-z]+\.)?linkedin\.com/'),
  message text not null check (char_length(message) between 20 and 1500),
  consent boolean not null check (consent),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected'))
);

-- Quem pode aprovar. Ter uma conta no projeto não basta: é preciso estar nesta lista.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.recommendations enable row level security;
alter table public.admins enable row level security;

revoke all on public.recommendations, public.admins from anon, authenticated;

-- Visitantes: enviam (sempre como pendente) e leem as aprovadas, sem acesso ao e-mail.
grant insert (name, email, relation, linkedin, message, consent) on public.recommendations to anon;
grant select (id, created_at, name, relation, linkedin, message, status) on public.recommendations to anon;

create policy "visitante envia pendente" on public.recommendations
  for insert to anon with check (status = 'pending');
create policy "visitante le aprovadas" on public.recommendations
  for select to anon using (status = 'approved');

-- Administração: lê tudo e muda apenas o status.
grant select on public.admins to authenticated;
grant select, update (status) on public.recommendations to authenticated;

create policy "ve o proprio acesso" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));
create policy "admin le tudo" on public.recommendations
  for select to authenticated
  using (exists (select 1 from public.admins where user_id = (select auth.uid())));
create policy "admin muda status" on public.recommendations
  for update to authenticated
  using (exists (select 1 from public.admins where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where user_id = (select auth.uid())));
