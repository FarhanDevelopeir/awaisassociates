import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import starterProjects from "@/data/projects.json";
import {
  isSupabaseReady,
  SUPABASE_KEY,
  SUPABASE_URL,
} from "@/lib/supabase/config";
import type { Project, ProjectRow } from "@/lib/types";

export const PROJECTS_TAG = "projects";

export function rowToProject(row: ProjectRow): Project {
  return {
    slug: row.slug,
    name: row.name,
    developer: row.developer,
    society: row.society,
    type: row.type,
    status: row.status,
    location: row.location,
    sizes: row.sizes,
    priceFrom: row.price_from,
    paymentPlan: {
      downPayment: row.down_payment,
      installments: row.installments,
      possession: row.possession,
    },
    amenities: row.amenities,
    highlights: row.highlights,
    gallery: row.gallery,
    featured: row.featured,
  };
}

/**
 * Published projects, newest first. Cached until the admin panel saves a
 * change. Without Supabase settings it falls back to the starter file.
 */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(PROJECTS_TAG);
  cacheLife("hours");

  if (!isSupabaseReady) return starterProjects as Project[];

  const { data, error } = await createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  return (data as ProjectRow[]).map(rowToProject);
}
