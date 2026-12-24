import { statusLabel, typeLabel } from "@/lib/projects";
import { PHOTO_BASE_URL } from "@/lib/supabase/config";
import type { Project, ProjectStatus, ProjectType } from "@/lib/types";

/** What the admin form sends to the server. */
export type ProjectInput = {
  name: string;
  developer: string;
  society: string;
  type: ProjectType;
  status: ProjectStatus;
  location: string;
  sizes: string[];
  price_from: number;
  down_payment: string;
  installments: string;
  possession: string;
  amenities: string[];
  highlights: string[];
  gallery: Project["gallery"];
  featured: boolean;
  published: boolean;
};

export const MAX_PHOTOS = 12;

const text = (value: unknown, max = 160) =>
  (typeof value === "string" ? value : "").trim().slice(0, max);

const list = (value: unknown) =>
  Array.isArray(value)
    ? [...new Set(value.map((v) => text(v)).filter(Boolean))].slice(0, 30)
    : [];

const isOurPhoto = (src: string) =>
  (src.startsWith(PHOTO_BASE_URL) && !src.includes("..")) ||
  /^\/photos\/[\w-]+\.jpg$/.test(src);

/** Never trust the browser: rebuild the record from known fields only. */
export function parseProjectInput(
  raw: unknown,
): { ok: true; value: ProjectInput } | { ok: false; error: string } {
  const r = (raw ?? {}) as Record<string, unknown>;
  const name = text(r.name, 120);
  const society = text(r.society);
  const location = text(r.location);
  const price = Math.round(Number(r.price_from));

  if (name.length < 2) return { ok: false, error: "Enter the project name." };
  if (!society) return { ok: false, error: "Enter the society." };
  if (!location) return { ok: false, error: "Enter the location." };
  if (!Number.isSafeInteger(price) || price < 0)
    return { ok: false, error: "Enter the price as a number." };
  if (!(String(r.type) in typeLabel))
    return { ok: false, error: "Choose the property type." };
  if (!(String(r.status) in statusLabel))
    return { ok: false, error: "Choose the project stage." };

  const photos = Array.isArray(r.gallery) ? r.gallery : [];
  const gallery = photos.slice(0, MAX_PHOTOS).map((p) => ({
    src: text(p?.src, 400),
    alt: text(p?.alt) || name,
  }));
  if (gallery.some((p) => !isOurPhoto(p.src)))
    return {
      ok: false,
      error: "One photo isn't valid. Remove it and upload it again.",
    };

  return {
    ok: true,
    value: {
      name,
      society,
      location,
      developer: text(r.developer),
      type: r.type as ProjectType,
      status: r.status as ProjectStatus,
      sizes: list(r.sizes),
      price_from: price,
      down_payment: text(r.down_payment),
      installments: text(r.installments),
      possession: text(r.possession),
      amenities: list(r.amenities),
      highlights: list(r.highlights),
      gallery,
      featured: r.featured === true,
      published: r.published === true,
    },
  };
}

export const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/, "") || "project";
