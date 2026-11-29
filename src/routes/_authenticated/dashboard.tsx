import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogOut, PenLine, Plus, Star } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { SubscribersPanel } from "@/components/site/SubscribersPanel";
import { canManageArticle } from "@/lib/article-feed";
import { useWriterRoles } from "@/hooks/use-writer";
import { supabase } from "@/integrations/supabase/client";
import { PILLARS, isPillarKey } from "@/lib/pillars";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Writers' dashboard — OPINEO INDIA" },
      { name: "description", content: "Write, edit and publish OPINEO INDIA analysis." },
      { property: "og:title", content: "Writers' dashboard — OPINEO INDIA" },
      { property: "og:description", content: "Write, edit and publish OPINEO INDIA analysis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = Route.useRouteContext();
  const roles = useWriterRoles(user.id);
  const qc = useQueryClient();
  const navigate = useNavigate();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="wrap py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-6">
        <div>
          <p className="eyebrow">Writers' desk</p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl">Dashboard</h1>
          <p className="mt-2 text-sm text-muted-foreground">Signed in as {user.email}</p>
        </div>
        <div className="flex gap-2">
          {roles.data?.canWrite && (
            <Button asChild variant="ink">
              <Link to="/write/$id" params={{ id: "new" }}>
                <Plus /> New article
              </Link>
            </Button>
          )}
          <Button variant="outline" onClick={signOut}>
            <LogOut /> Sign out
          </Button>
        </div>
      </div>

      {roles.isLoading ? (
        <p className="py-10 text-sm text-muted-foreground">Loading…</p>
      ) : !roles.data?.canWrite ? (
        <div className="mt-8 rounded-md border border-dashed bg-card px-6 py-12 text-center">
          <p className="font-serif text-2xl">Your account is awaiting approval</p>
          <p className="mt-2 text-sm text-muted-foreground">The editor will approve you as a writer. Check back soon.</p>
        </div>
      ) : (
        <>
          <ArticleList userId={user.id} isAdmin={roles.data.isAdmin} />
          {roles.data.isAdmin && <Writers selfId={user.id} />}
          {roles.data.isAdmin && <SubscribersPanel />}
        </>
      )}
    </div>
  );
}

function ArticleList({ userId, isAdmin }: { userId: string; isAdmin: boolean }) {
  const qc = useQueryClient();
  const feature = useMutation({
    mutationFn: async ({ id, featured }: { id: string; featured: boolean }) => {
      const { error } = await supabase.from("articles").update({ featured }).eq("id", id).select("id").single();
      if (error) throw error;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["dash-articles"] });
      void qc.invalidateQueries({ queryKey: ["published-articles"] });
      void qc.invalidateQueries({ queryKey: ["article-edit"] });
      toast.success("Featured choice saved");
    },
    onError: () => toast.error("Couldn't change the featured choice. Please try again."),
  });
  const { data, isLoading } = useQuery({
    queryKey: ["dash-articles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("articles")
        .select("id, title, pillar, status, updated_at, author_id, slug, featured")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <section className="mt-8">
      <h2 className="font-serif text-2xl">Articles</h2>
      {isLoading ? (
        <p className="mt-4 text-sm text-muted-foreground">Loading…</p>
      ) : !data?.length ? (
        <p className="mt-4 rounded-md border border-dashed bg-card px-5 py-8 text-center text-sm text-muted-foreground">
          No articles yet. Start with “New article”.
        </p>
      ) : (
        <ul className="mt-4 divide-y rounded-md border bg-card">
          {data.map((a) => {
            const canEdit = canManageArticle(a.author_id, userId, isAdmin);
            return (
              <li key={a.id} data-pillar={a.pillar} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <span className="size-2.5 shrink-0 rounded-full bg-pillar" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-lg">{a.title || "Untitled"}</p>
                  <p className="text-xs text-muted-foreground">
                    {isPillarKey(a.pillar) ? PILLARS[a.pillar].name : a.pillar} · Updated{" "}
                    {new Date(a.updated_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
                <span
                  className={
                    a.status === "published"
                      ? "rounded-full bg-pillar px-2.5 py-0.5 text-[0.65rem] font-bold text-pillar-foreground"
                      : "rounded-full border px-2.5 py-0.5 text-[0.65rem] font-bold text-muted-foreground"
                  }
                >
                  {a.status === "published" ? "Published" : "Draft"}
                </span>
                {a.status === "published" && (
                  <Link to="/analysis/$slug" params={{ slug: a.slug }} className="text-xs font-bold hover:underline">
                    View
                  </Link>
                )}
                {canEdit && (
                  <Button
                    size="sm"
                    variant={a.featured ? "ink" : "outline"}
                    aria-pressed={a.featured}
                    disabled={feature.isPending}
                    onClick={() => feature.mutate({ id: a.id, featured: !a.featured })}
                  >
                    <Star /> {a.featured ? "Featured" : "Feature"}
                  </Button>
                )}
                {canEdit && (
                  <Link to="/write/$id" params={{ id: a.id }} className="inline-flex items-center gap-1 text-xs font-bold hover:underline">
                    <PenLine className="size-3.5" /> Edit
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function Writers({ selfId }: { selfId: string }) {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["writers"],
    queryFn: async () => {
      const [p, r] = await Promise.all([
        supabase.from("profiles").select("id, email, display_name, created_at").order("created_at"),
        supabase.from("user_roles").select("user_id, role"),
      ]);
      if (p.error) throw p.error;
      if (r.error) throw r.error;
      return p.data.map((u) => ({
        ...u,
        writer: r.data.some((x) => x.user_id === u.id && x.role === "writer"),
        admin: r.data.some((x) => x.user_id === u.id && x.role === "admin"),
      }));
    },
  });

  const toggle = useMutation({
    mutationFn: async ({ id, approve }: { id: string; approve: boolean }) => {
      const res = approve
        ? await supabase.from("user_roles").insert({ user_id: id, role: "writer" })
        : await supabase.from("user_roles").delete().eq("user_id", id).eq("role", "writer");
      if (res.error) throw res.error;
    },
    onSuccess: (_, v) => {
      toast.success(v.approve ? "Writer approved" : "Access removed");
      void qc.invalidateQueries({ queryKey: ["writers"] });
    },
    onError: () => toast.error("That didn't work. Please try again."),
  });

  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl">Writers</h2>
      <p className="mt-1 text-sm text-muted-foreground">People who signed up. Approve them before they can publish.</p>
      <ul className="mt-4 divide-y rounded-md border bg-card">
        {(data ?? []).map((u) => (
          <li key={u.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{u.display_name || u.email}</p>
              <p className="text-xs text-muted-foreground">{u.email}</p>
            </div>
            {u.admin ? (
              <span className="text-xs text-muted-foreground">Editor</span>
            ) : u.writer ? (
              <Button size="sm" variant="outline" disabled={u.id === selfId || toggle.isPending} onClick={() => toggle.mutate({ id: u.id, approve: false })}>
                Remove access
              </Button>
            ) : (
              <Button size="sm" variant="ink" disabled={toggle.isPending} onClick={() => toggle.mutate({ id: u.id, approve: true })}>
                Approve
              </Button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
