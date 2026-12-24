import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isSupabaseReady } from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";

/**
 * Returns a Supabase client only if the visitor is an admin. Every admin page
 * and every admin action goes through here; the database checks again.
 */
export const requireAdmin = cache(async () => {
  if (!isSupabaseReady) redirect("/admin/login");
  // Supabase compares the login's expiry with the clock, so wait for a real request.
  await connection();
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/admin/login");
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (isAdmin !== true) redirect("/admin/login?error=not-admin");
  return supabase;
});
