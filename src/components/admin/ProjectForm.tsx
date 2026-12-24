"use client";

import Link from "next/link";
import { useEffect, useState, useTransition, type ReactNode } from "react";
import { saveProject } from "@/app/admin/actions";
import { ListInput } from "@/components/admin/ListInput";
import { PhotoInput } from "@/components/admin/PhotoInput";
import type { ProjectInput } from "@/lib/project-input";
import { formatPkr, statusLabel, typeLabel } from "@/lib/projects";
import type { ProjectRow, ProjectStatus, ProjectType } from "@/lib/types";

const LAKH = 100_000;
const CRORE = 10_000_000;

const sizeSuggestions = [
  "3 marla",
  "5 marla",
  "7 marla",
  "8 marla",
  "10 marla",
  "1 kanal",
  "2 kanal",
  "Apartments",
  "Villas",
  "Commercial",
];
const amenitySuggestions = [
  "Gated community",
  "24/7 security",
  "Parks",
  "Masjid",
  "Schools",
  "Hospital",
  "Commercial area",
  "Carpeted roads",
  "Underground electricity",
];

const empty: ProjectInput = {
  name: "",
  developer: "",
  society: "",
  type: "residential",
  status: "ready",
  location: "",
  sizes: [],
  price_from: 0,
  down_payment: "",
  installments: "",
  possession: "",
  amenities: [],
  highlights: [],
  gallery: [],
  featured: false,
  published: false,
};

function toInput(row: ProjectRow): ProjectInput {
  const keys = Object.keys(empty) as (keyof ProjectInput)[];
  return Object.fromEntries(keys.map((k) => [k, row[k]])) as ProjectInput;
}

const label = "block text-sm font-semibold";
const field = "field mt-1.5 font-normal";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl bg-white p-4 sm:p-6">
      <h2 className="text-xl">{title}</h2>
      <div className="mt-4 grid gap-5">{children}</div>
    </section>
  );
}

export function ProjectForm({ project }: { project?: ProjectRow }) {
  const [data, setData] = useState(() => (project ? toInput(project) : empty));
  const [unit, setUnit] = useState(
    data.price_from >= CRORE || !data.price_from ? CRORE : LAKH,
  );
  const [price, setPrice] = useState(
    data.price_from ? String(data.price_from / unit) : "",
  );
  const [error, setError] = useState<string>();
  const [uploading, setUploading] = useState(false);
  const [changed, setChanged] = useState(false);
  const [saving, startSaving] = useTransition();

  const set = (change: Partial<ProjectInput>) => {
    setChanged(true);
    setData((d) => ({ ...d, ...change }));
  };
  const amount = Math.round(Number(price || 0) * unit);

  useEffect(() => {
    if (!changed || saving) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changed, saving]);

  const save = (published: boolean) =>
    startSaving(async () => {
      setError(undefined);
      const result = await saveProject(project?.id ?? null, {
        ...data,
        price_from: amount,
        published,
      });
      if (result?.error) setError(result.error);
    });

  return (
    <form
      className="wrap max-w-3xl! py-6 sm:py-10"
      onSubmit={(e) => {
        e.preventDefault();
        const button = (e.nativeEvent as SubmitEvent)
          .submitter as HTMLButtonElement | null;
        save(button?.value !== "draft");
      }}
    >
      <Link
        href="/admin"
        className="inline-block py-2.5 font-medium text-muted hover:underline"
      >
        ← All projects
      </Link>
      <h1 className="mt-1 text-3xl">
        {project ? "Edit project" : "Add project"}
      </h1>

      <div className="mt-6 grid gap-4">
        <Section title="Photos">
          <PhotoInput
            photos={data.gallery}
            onBusyChange={setUploading}
            onChange={(update) => {
              setChanged(true);
              setData((d) => ({ ...d, gallery: update(d.gallery) }));
            }}
          />
        </Section>

        <Section title="Basics">
          <label className={label}>
            Project name
            <input
              required
              maxLength={120}
              value={data.name}
              onChange={(e) => set({ name: e.target.value })}
              placeholder="Bahria Enclave Sector C plots"
              className={field}
            />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={label}>
              Society
              <input
                required
                value={data.society}
                onChange={(e) => set({ society: e.target.value })}
                placeholder="Bahria Enclave"
                className={field}
              />
            </label>
            <label className={label}>
              Location
              <input
                required
                value={data.location}
                onChange={(e) => set({ location: e.target.value })}
                placeholder="Near Park View City"
                className={field}
              />
            </label>
            <label className={label}>
              Property type
              <select
                value={data.type}
                onChange={(e) => set({ type: e.target.value as ProjectType })}
                className={field}
              >
                {Object.entries(typeLabel).map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
            </label>
            <label className={label}>
              Stage
              <select
                value={data.status}
                onChange={(e) =>
                  set({ status: e.target.value as ProjectStatus })
                }
                className={field}
              >
                {Object.entries(statusLabel).map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className={label}>
            Developer (optional)
            <input
              value={data.developer}
              onChange={(e) => set({ developer: e.target.value })}
              className={field}
            />
          </label>
        </Section>

        <Section title="Price and sizes">
          <div>
            <div className="grid grid-cols-2 gap-3">
              <label className={label}>
                Starting price
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  value={price}
                  placeholder="1.5"
                  onChange={(e) => {
                    setChanged(true);
                    setPrice(e.target.value);
                  }}
                  className={field}
                />
              </label>
              <label className={label}>
                Unit
                <select
                  value={unit}
                  onChange={(e) => {
                    setChanged(true);
                    setUnit(Number(e.target.value));
                  }}
                  className={field}
                >
                  <option value={LAKH}>Lakh</option>
                  <option value={CRORE}>Crore</option>
                </select>
              </label>
            </div>
            <p className="mt-2 text-sm text-muted" aria-live="polite">
              Buyers will see:{" "}
              {amount ? `From ${formatPkr(amount)}` : "Price on request"}
            </p>
          </div>
          <ListInput
            label="Sizes"
            values={data.sizes}
            suggestions={sizeSuggestions}
            placeholder="Another size"
            onChange={(sizes) => set({ sizes })}
          />
        </Section>

        <Section title="Payment plan">
          <label className={label}>
            Down payment
            <input
              value={data.down_payment}
              onChange={(e) => set({ down_payment: e.target.value })}
              placeholder="20% at booking"
              className={field}
            />
          </label>
          <label className={label}>
            Installments
            <input
              value={data.installments}
              onChange={(e) => set({ installments: e.target.value })}
              placeholder="3 year plan"
              className={field}
            />
          </label>
          <label className={label}>
            Possession
            <input
              value={data.possession}
              onChange={(e) => set({ possession: e.target.value })}
              placeholder="Available in developed blocks"
              className={field}
            />
          </label>
        </Section>

        <Section title="Why buyers like it">
          <ListInput
            label="Main reasons"
            hint="One or two short points work best."
            values={data.highlights}
            placeholder="Close to the Expressway"
            onChange={(highlights) => set({ highlights })}
          />
          <ListInput
            label="Amenities"
            values={data.amenities}
            suggestions={amenitySuggestions}
            placeholder="Another amenity"
            onChange={(amenities) => set({ amenities })}
          />
          <label className="flex min-h-11 items-center gap-3 font-semibold">
            <input
              type="checkbox"
              checked={data.featured}
              onChange={(e) => set({ featured: e.target.checked })}
              className="size-5 accent-ember"
            />
            Recommend on the home page
          </label>
        </Section>
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 mt-4 border-t border-line bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:mx-0 sm:rounded-t-xl">
        <p role="alert" className="mb-2 font-medium text-red-700 empty:hidden">
          {error}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-row-reverse sm:justify-start">
          <button
            type="submit"
            value="publish"
            disabled={saving || uploading}
            className="btn btn-ember order-2 disabled:opacity-60 sm:order-none"
          >
            {saving
              ? "Saving…"
              : project?.published
                ? "Save changes"
                : "Publish"}
          </button>
          <button
            type="submit"
            value="draft"
            disabled={saving || uploading}
            className="btn btn-line disabled:opacity-60"
          >
            {project?.published ? "Save and hide" : "Save as draft"}
          </button>
        </div>
      </div>
    </form>
  );
}
