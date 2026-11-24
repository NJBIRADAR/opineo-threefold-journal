import { useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

/** The signed-in user's publishing roles. Writers and admins can publish; admins approve writers. */
export function useWriterRoles(userId: string) {
  return useQuery({
    queryKey: ["my-roles", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId);
      if (error) throw error;
      const roles = new Set(data.map((r) => r.role));
      return { isAdmin: roles.has("admin"), canWrite: roles.has("writer") || roles.has("admin") };
    },
  });
}
