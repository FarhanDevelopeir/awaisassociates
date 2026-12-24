export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export const isSupabaseReady = Boolean(SUPABASE_URL && SUPABASE_KEY);

export const PHOTO_BUCKET = "project-photos";
export const PHOTO_BASE_URL = `${SUPABASE_URL}/storage/v1/object/public/${PHOTO_BUCKET}/`;
