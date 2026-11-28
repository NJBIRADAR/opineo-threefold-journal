-- OPINEO INDIA security hardening.
-- Existing administrator roles are preserved; public sign-ups no longer receive roles.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );

  -- Access is granted only by an existing administrator through the dashboard
  -- or a trusted service-role operation. Never promote a public sign-up.
  return new;
end;
$$;

-- Article imagery is public editorial content. Stable public URLs avoid
-- ten-year signed URLs expiring and make CDN caching possible.
update storage.buckets
set
  public = true,
  file_size_limit = 8388608,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
where id = 'article-images';

-- Convert existing signed URLs for this public editorial bucket to stable URLs.
-- External image URLs are left untouched.
update public.articles
set image_url = regexp_replace(
  image_url,
  '/storage/v1/object/sign/article-images/([^?]+).*$', 
  '/storage/v1/object/public/article-images/\1'
)
where image_url like '%/storage/v1/object/sign/article-images/%';
