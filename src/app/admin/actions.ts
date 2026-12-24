"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { parseProjectInput, slugify } from "@/lib/project-input";
import { PROJECTS_TAG } from "@/lib/projects-data";
import {
  isSupabaseReady,
  PHOTO_BASE_URL,
  PHOTO_BUCKET,
} from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";

export type FormState = { error: string } | null;

const storagePaths = (gallery: Project["gallery"]) =>
  gallery
    .filter((p) => p.src.startsWith(PHOTO_BASE_URL))
    .map((p) => p.src.slice(PHOTO_BASE_URL.length));

export async function signIn(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  if (!isSupabaseReady)
    return { error: "The admin panel isn't connected yet." };
  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  });
  if (error) {
    return {
      error:
        error.code === "invalid_credentials"
          ? "Wrong email or password."
          : error.status === 429
            ? "Too many attempts. Wait a few minutes and try again."
            : "Couldn't log in right now. Try again.",
    };
  }
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (isAdmin !== true) {
    await supabase.auth.signOut();
    return { error: "This account can't manage the website." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveProject(
  id: string | null,
  raw: unknown,
): Promise<FormState> {
  const supabase = await requireAdmin();
  const parsed = parseProjectInput(raw);
  if (!parsed.ok) return { error: parsed.error };

  if (id) {
    const { data: before } = await supabase
      .from("projects")
      .select("gallery")
      .eq("id", id)
      .maybeSingle();
    if (!before) return { error: "This project no longer exists." };

    // The web address stays the same when the name changes, so shared links keep working.
    const { data, error } = await supabase
      .from("projects")
      .update(parsed.value)
      .eq("id", id)
      .select("id");
    if (error || !data?.length) return { error: "Couldn't save. Try again." };

    const kept = new Set(storagePaths(parsed.value.gallery));
    const removed = storagePaths(before.gallery).filter((p) => !kept.has(p));
    if (removed.length)
      await supabase.storage.from(PHOTO_BUCKET).remove(removed);
  } else {
    const base = slugify(parsed.value.name);
    let saved = false;
    for (let n = 1; n <= 20 && !saved; n++) {
      const slug = n === 1 ? base : `${base}-${n}`;
      const { error } = await supabase
        .from("projects")
        .insert({ ...parsed.value, slug });
      if (!error) saved = true;
      // 23505: another project already uses this address, so try the next one.
      else if (error.code !== "23505") break;
    }
    if (!saved) return { error: "Couldn't save. Try again." };
  }

  updateTag(PROJECTS_TAG);
  redirect(`/admin?done=${parsed.value.published ? "live" : "draft"}`);
}

export async function setPublished(id: string, published: boolean) {
  const supabase = await requireAdmin();
  const { data, error } = await supabase
    .from("projects")
    .update({ published })
    .eq("id", id)
    .select("id");
  if (error || !data?.length)
    return { error: "Couldn't change it. Try again." };
  updateTag(PROJECTS_TAG);
  return null;
}

export async function deleteProject(id: string) {
  const supabase = await requireAdmin();
  const { data, error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id)
    .select("gallery");
  if (error || !data?.length)
    return { error: "Couldn't delete it. Try again." };
  const paths = storagePaths(data[0].gallery);
  if (paths.length) await supabase.storage.from(PHOTO_BUCKET).remove(paths);
  updateTag(PROJECTS_TAG);
  return null;
}
