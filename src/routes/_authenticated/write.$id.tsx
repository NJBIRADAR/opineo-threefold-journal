import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ImagePlus, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { ContentKind } from "@/content/types";
import { publishedArticlesQuery } from "@/hooks/use-articles";
import { supabase } from "@/integrations/supabase/client";
import { CONTENT_KINDS, parseSections, slugify, type DraftSection } from "@/lib/article-row";
import { PILLAR_LIST, PILLARS, isPillarKey, type PillarKey } from "@/lib/pillars";

export const Route = createFileRoute("/_authenticated/write/$id")({
  head: () => ({
    meta: [
      { title: "Write — OPINEO INDIA" },
      { name: "description", content: "Article editor for OPINEO INDIA writers." },
      { property: "og:title", content: "Write — OPINEO INDIA" },
      { property: "og:description", content: "Article editor for OPINEO INDIA writers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Editor,
});

interface Form {
  title: string;
  deck: string;
  pillar: PillarKey;
  topic: string;
  kind: ContentKind;
  imageUrl: string;
  imageAlt: string;
  sections: DraftSection[];
  assessment: string;
  sources: string;
  status: "draft" | "published";
  slug: string;
  featured: boolean;
}

const EMPTY: Form = {
  title: "",
  deck: "",
  pillar: "institutional",
  topic: PILLARS.institutional.topics[0] ?? "",
  kind: "Analysis",
  imageUrl: "",
  imageAlt: "",
  sections: [{ heading: "", text: "" }],
  assessment: "",
  sources: "",
  status: "draft",
  slug: "",
  featured: false,
};

const selectCls = "h-10 w-full rounded-md border bg-card px-3 text-sm";

function Editor() {
  const { id } = Route.useParams();
  const isNew = id === "new";
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [f, setF] = useState<Form>(EMPTY);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const existing = useQuery({
    queryKey: ["article-edit", id],
    enabled: !isNew,
    queryFn: async () => {
      const { data, error } = await supabase.from("articles").select("*").eq("id", id).single();
      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    const r = existing.data;
    if (!r) return;
    const pillar = isPillarKey(r.pillar) ? r.pillar : "institutional";
    setF({
      title: r.title,
      deck: r.deck,
      pillar,
      topic: r.topic,
      kind: (CONTENT_KINDS as string[]).includes(r.kind) ? (r.kind as ContentKind) : "Analysis",
      imageUrl: r.image_url ?? "",
      imageAlt: r.image_alt,
      sections: parseSections(r.sections).length ? parseSections(r.sections) : [{ heading: "", text: "" }],
      assessment: r.assessment,
      sources: r.sources.join("\n"),
      status: r.status === "published" ? "published" : "draft",
      slug: r.slug,
      featured: r.featured,
    });
  }, [existing.data]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const setSection = (i: number, patch: Partial<DraftSection>) =>
    set("sections", f.sections.map((s, j) => (j === i ? { ...s, ...patch } : s)));

  async function upload(file: File) {
    const allowedTypes: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };
    const extension = allowedTypes[file.type];
    if (!extension) { toast.error("Use a JPG, PNG or WebP image."); return; }
    if (file.size > 8 * 1024 * 1024) { toast.error("Images must be under 8 MB."); return; }

    setUploading(true);
    const path = `${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage
      .from("article-images")
      .upload(path, file, { contentType: file.type, upsert: false });
    setUploading(false);
    if (error) {
      toast.error("Upload failed. Please use a JPG, PNG or WebP image under 8 MB.");
      return;
    }

    const { data } = supabase.storage.from("article-images").getPublicUrl(path);
    set("imageUrl", data.publicUrl);
  }

  async function save(status: "draft" | "published") {
    if (!f.title.trim()) { toast.error("Add a headline first."); return; }
    if (status === "published") {
      if (!f.deck.trim()) { toast.error("Add a short summary before publishing."); return; }
      if (!f.sections.some((s) => s.text.trim())) { toast.error("Write at least one section before publishing."); return; }
      if (!f.sources.trim()) { toast.error("Add at least one source before publishing."); return; }
    }
    setBusy(true);
    const row = {
      title: f.title.trim().slice(0, 300),
      deck: f.deck.trim().slice(0, 600),
      pillar: f.pillar,
      topic: f.topic,
      kind: f.kind,
      image_url: f.imageUrl || null,
      image_alt: f.imageAlt.trim().slice(0, 300),
      sections: f.sections.map((s) => ({ heading: s.heading.trim(), text: s.text.trim() })),
      assessment: f.assessment.trim(),
      sources: f.sources.split("\n").map((s) => s.trim()).filter(Boolean),
      status,
      featured: f.featured,
    };
    const res = isNew
      ? await supabase
          .from("articles")
          .insert({ ...row, slug: `${slugify(f.title) || "article"}-${Date.now().toString(36)}` })
          .select("id")
          .single()
      : await supabase.from("articles").update(row).eq("id", id).select("id").single();
    setBusy(false);
    if (res.error) { toast.error("Couldn't save. Please try again."); return; }
    toast.success(status === "published" ? "Published to the website" : "Draft saved");
    void qc.invalidateQueries({ queryKey: publishedArticlesQuery.queryKey });
    void qc.invalidateQueries({ queryKey: ["dash-articles"] });
    set("status", status);
    if (isNew) void navigate({ to: "/write/$id", params: { id: res.data.id }, replace: true });
  }

  async function remove() {
    if (!window.confirm("Delete this article permanently?")) return;
    const { error } = await supabase.from("articles").delete().eq("id", id);
    if (error) { toast.error("Couldn't delete."); return; }
    void qc.invalidateQueries({ queryKey: publishedArticlesQuery.queryKey });
    toast.success("Article deleted");
    void navigate({ to: "/dashboard" });
  }

  if (!isNew && existing.isLoading) return <p className="wrap py-14 text-sm text-muted-foreground">Loading…</p>;
  if (!isNew && existing.error)
    return <p className="wrap py-14 text-sm text-muted-foreground">This article couldn't be opened.</p>;

  const pillar = PILLARS[f.pillar];

  return (
    <div data-pillar={f.pillar} className="wrap max-w-3xl py-10 md:py-14">
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-xs font-bold hover:underline">
        <ArrowLeft className="size-3.5" /> Dashboard
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b pb-5">
        <h1 className="font-serif text-3xl md:text-4xl">{isNew ? "New article" : "Edit article"}</h1>
        <span className="text-xs font-bold text-pillar-text">{f.status === "published" ? "Published" : "Draft"}</span>
      </div>

      <div className="mt-8 grid gap-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="grid gap-1.5">
            <Label htmlFor="pillar">Pillar</Label>
            <select
              id="pillar"
              className={selectCls}
              value={f.pillar}
              onChange={(e) => {
                const p = e.target.value as PillarKey;
                setF((prev) => ({ ...prev, pillar: p, topic: PILLARS[p].topics[0] ?? "" }));
              }}
            >
              {PILLAR_LIST.map((p) => (
                <option key={p.key} value={p.key}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="topic">Topic</Label>
            <select id="topic" className={selectCls} value={f.topic} onChange={(e) => set("topic", e.target.value)}>
              {pillar.topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="kind">Type</Label>
            <select id="kind" className={selectCls} value={f.kind} onChange={(e) => set("kind", e.target.value as ContentKind)}>
              {CONTENT_KINDS.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="title">Headline</Label>
          <Input id="title" value={f.title} maxLength={300} onChange={(e) => set("title", e.target.value)} className="font-serif text-lg" />
        </div>
        <div className="flex items-center gap-3">
          <Switch id="featured" checked={f.featured} onCheckedChange={(checked) => set("featured", checked)} />
          <Label htmlFor="featured">Featured Analysis</Label>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="deck">Short summary</Label>
          <Textarea id="deck" rows={2} maxLength={600} value={f.deck} onChange={(e) => set("deck", e.target.value)} />
        </div>

        <div className="grid gap-2 rounded-md border bg-card p-4">
          <Label>Main image</Label>
          {f.imageUrl ? (
            <img src={f.imageUrl} alt="" className="aspect-[16/9] w-full rounded object-cover" />
          ) : (
            <p className="text-xs text-muted-foreground">No image yet — a default OPINEO image will be used.</p>
          )}
          <label className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-md border bg-background px-3 py-2 text-xs font-bold">
            <ImagePlus className="size-4" /> {uploading ? "Uploading…" : f.imageUrl ? "Replace image" : "Upload image"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void upload(file);
                e.target.value = "";
              }}
            />
          </label>
          <Input placeholder="Describe the image (for screen readers)" value={f.imageAlt} onChange={(e) => set("imageAlt", e.target.value)} />
        </div>

        <div className="grid gap-4">
          <div>
            <Label>Article sections</Label>
            <p className="mt-1 text-xs text-muted-foreground">
              Suggested {pillar.series} structure: {pillar.framework.map((s) => s.title).join(" · ")}. Leave a blank line between paragraphs.
            </p>
          </div>
          {f.sections.map((s, i) => (
            <div key={i} className="grid gap-2 rounded-md border bg-card p-4">
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg text-pillar-text tabular-nums">{i + 1}</span>
                <Input
                  placeholder={pillar.framework[i]?.title ?? "Section heading"}
                  value={s.heading}
                  onChange={(e) => setSection(i, { heading: e.target.value })}
                />
                {f.sections.length > 1 && (
                  <Button type="button" size="icon" variant="ghost" aria-label="Remove section" onClick={() => set("sections", f.sections.filter((_, j) => j !== i))}>
                    <Trash2 />
                  </Button>
                )}
              </div>
              <Textarea rows={7} value={s.text} onChange={(e) => setSection(i, { text: e.target.value })} />
            </div>
          ))}
          <Button type="button" variant="outline" className="w-fit" onClick={() => set("sections", [...f.sections, { heading: "", text: "" }])}>
            <Plus /> Add section
          </Button>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="assessment">OPINEO Assessment</Label>
          <Textarea id="assessment" rows={3} value={f.assessment} onChange={(e) => set("assessment", e.target.value)} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="sources">Sources (one per line)</Label>
          <Textarea id="sources" rows={4} value={f.sources} onChange={(e) => set("sources", e.target.value)} />
        </div>

        <div className="sticky bottom-0 -mx-[1.125rem] flex flex-wrap gap-2 border-t bg-background px-[1.125rem] py-4">
          <Button variant="outline" disabled={busy} onClick={() => save("draft")}>
            {f.status === "published" ? "Unpublish & save draft" : "Save draft"}
          </Button>
          <Button variant="ink" disabled={busy} onClick={() => save("published")}>
            {f.status === "published" ? "Update live article" : "Publish"}
          </Button>
          {!isNew && (
            <Button variant="ghost" className="ml-auto" disabled={busy} onClick={remove}>
              <Trash2 /> Delete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
