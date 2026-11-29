import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { signupSchema, subscriberDetailsSchema } from "./newsletter";

export const subscribe = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => signupSchema.parse(input))
  .handler(async ({ data }) => {
    // This public endpoint permits only a validated insert; it never returns personal records.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("subscribers").insert({
      full_name: data.fullName, mobile_number: data.mobileNumber, email: data.email,
      interests: data.interests, consent: data.consent,
    });
    if (error?.code === "23505") return { status: "duplicate" as const };
    if (error) throw new Error("Unable to save your subscription. Please try again.");
    return { status: "success" as const };
  });

export const listSubscribers = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ page: z.number().int().min(0).max(100000) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError || !admin) throw new Error("Administrator access required.");
    const { data: rows, count, error } = await context.supabase.from("subscribers")
      .select("id, full_name, mobile_number, email, status, created_at", { count: "exact" })
      .order("created_at", { ascending: false }).order("id")
      .range(data.page * 20, data.page * 20 + 19);
    if (error) throw new Error("Unable to load subscribers.");
    return { rows: rows ?? [], total: count ?? 0 };
  });

export const updateSubscriber = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => subscriberDetailsSchema.extend({ id: z.string().uuid(), status: z.enum(["active", "unsubscribed"]) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError || !admin) throw new Error("Administrator access required.");
    const { error } = await context.supabase.from("subscribers").update({
      full_name: data.fullName, mobile_number: data.mobileNumber, email: data.email, status: data.status,
    }).eq("id", data.id).select("id").single();
    if (error?.code === "23505") throw new Error("That email is already subscribed.");
    if (error) throw new Error("Unable to update subscriber.");
    return { saved: true };
  });

export const deleteSubscriber = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError || !admin) throw new Error("Administrator access required.");
    const { error } = await context.supabase.from("subscribers").delete().eq("id", data.id).select("id").single();
    if (error) throw new Error("Unable to delete subscriber.");
    return { deleted: true };
  });