CREATE TABLE public.subscribers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
 mobile_number text NOT NULL CHECK (mobile_number ~ '^\+[1-9][0-9]{7,14}$'),
 email text NOT NULL UNIQUE CHECK (email = lower(btrim(email)) AND char_length(email) <= 254 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 interests text[] NOT NULL DEFAULT '{}',
 consent boolean NOT NULL DEFAULT true CHECK (consent = true),
 status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','unsubscribed')),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE, DELETE ON public.subscribers TO authenticated;
GRANT ALL ON public.subscribers TO service_role;
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "administrators read subscribers" ON public.subscribers FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "administrators update subscribers" ON public.subscribers FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "administrators delete subscribers" ON public.subscribers FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX subscribers_created_at_idx ON public.subscribers(created_at DESC, id);
CREATE TABLE public.article_read_counts (
 slug text PRIMARY KEY,
 read_count bigint NOT NULL DEFAULT 527 CHECK (read_count >= 527)
);
GRANT ALL ON public.article_read_counts TO service_role;
ALTER TABLE public.article_read_counts ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.article_read_openings (
 slug text NOT NULL REFERENCES public.article_read_counts(slug),
 opening_id uuid NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (slug, opening_id)
);
GRANT ALL ON public.article_read_openings TO service_role;
ALTER TABLE public.article_read_openings ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.record_article_opening(p_slug text, p_opening_id uuid) RETURNS bigint
LANGUAGE plpgsql SET search_path = public AS $$
DECLARE current_count bigint; first_open boolean; added integer;
BEGIN
 IF char_length(p_slug) NOT BETWEEN 1 AND 200 OR p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' THEN RAISE EXCEPTION 'Invalid slug'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(p_slug, 0));
 INSERT INTO public.article_read_counts(slug) VALUES (p_slug) ON CONFLICT DO NOTHING;
 GET DIAGNOSTICS added = ROW_COUNT;
 first_open := added = 1;
 INSERT INTO public.article_read_openings(slug, opening_id) VALUES (p_slug, p_opening_id) ON CONFLICT DO NOTHING;
 GET DIAGNOSTICS added = ROW_COUNT;
 IF added = 1 AND NOT first_open THEN
   UPDATE public.article_read_counts SET read_count = read_count + 1 WHERE slug = p_slug;
 END IF;
 SELECT read_count INTO current_count FROM public.article_read_counts WHERE slug = p_slug;
 RETURN current_count;
END;
$$;
REVOKE ALL ON FUNCTION public.record_article_opening(text, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_article_opening(text, uuid) TO service_role;