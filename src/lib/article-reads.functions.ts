import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getArticle } from "@/content/articles";

export const articleOpeningSchema = z.object({
  slug: z.string().min(1).max(200).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  openingId: z.string().uuid(),
});

export const recordArticleRead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => articleOpeningSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    if (!getArticle(data.slug)) {
      const { data: article, error } = await supabaseAdmin.from("articles").select("id")
        .eq("slug", data.slug).eq("status", "published").maybeSingle();
      if (error || !article) throw new Error("Article unavailable.");
    }
    const { data: count, error } = await supabaseAdmin.rpc("record_article_opening", {
      p_slug: data.slug, p_opening_id: data.openingId,
    });
    if (error) throw new Error("Unable to update article reads.");
    return { count: Number(count) };
  });