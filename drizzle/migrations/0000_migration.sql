create type public.app_role as enum ('admin', 'writer');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select, insert, delete on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create policy "read own roles or admin reads all" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "admins grant roles" on public.user_roles for insert to authenticated
  with check (public.has_role(auth.uid(), 'admin'));
create policy "admins remove roles" on public.user_roles for delete to authenticated
  using (public.has_role(auth.uid(), 'admin') and user_id <> auth.uid());

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz not null default now()
);
grant select, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "own profile or admin" on public.profiles for select to authenticated
  using (id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "update own profile" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)));
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin'), (new.id, 'writer');
  end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  pillar text not null check (pillar in ('institutional','political','electoral')),
  topic text not null default '',
  kind text not null default 'Analysis',
  title text not null,
  deck text not null default '',
  image_url text,
  image_alt text not null default '',
  sections jsonb not null default '[]'::jsonb,
  assessment text not null default '',
  sources text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  author_id uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.articles to anon;
grant select, insert, update, delete on public.articles to authenticated;
grant all on public.articles to service_role;
alter table public.articles enable row level security;
create policy "public reads published" on public.articles for select to anon, authenticated
  using (status = 'published');
create policy "writers read all" on public.articles for select to authenticated
  using (public.has_role(auth.uid(), 'writer') or public.has_role(auth.uid(), 'admin'));
create policy "writers create" on public.articles for insert to authenticated
  with check ((public.has_role(auth.uid(), 'writer') or public.has_role(auth.uid(), 'admin')) and author_id = auth.uid());
create policy "author or admin updates" on public.articles for update to authenticated
  using ((author_id = auth.uid() and public.has_role(auth.uid(), 'writer')) or public.has_role(auth.uid(), 'admin'));
create policy "author or admin deletes" on public.articles for delete to authenticated
  using ((author_id = auth.uid() and public.has_role(auth.uid(), 'writer')) or public.has_role(auth.uid(), 'admin'));

create or replace function public.touch_article()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at = now();
  if new.status = 'published' and new.published_at is null then new.published_at = now(); end if;
  return new;
end $$;
create trigger articles_touch before insert or update on public.articles
  for each row execute function public.touch_article();

create policy "public reads article images" on storage.objects for select using (bucket_id = 'article-images');
create policy "writers upload article images" on storage.objects for insert to authenticated
  with check (bucket_id = 'article-images' and (public.has_role(auth.uid(), 'writer') or public.has_role(auth.uid(), 'admin')));