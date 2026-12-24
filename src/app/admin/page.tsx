import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AdminHeader, AdminLoading } from "@/components/admin/AdminHeader";
import { ProjectActions } from "@/components/admin/ProjectActions";
import { PlotPlan } from "@/components/projects/PlotPlan";
import { requireAdmin } from "@/lib/auth";
import { formatPkr, statusLabel } from "@/lib/projects";
import type { ProjectRow } from "@/lib/types";

type AdminPageProps = { searchParams: Promise<{ done?: string }> };

const notices: Record<string, string> = {
  live: "Saved. The project is live on the website.",
  draft: "Saved as a draft. Buyers can't see it yet.",
};

export default function AdminPage({ searchParams }: AdminPageProps) {
  return (
    <>
      <AdminHeader />
      <Suspense fallback={<AdminLoading />}>
        <ProjectTable searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ProjectTable({ searchParams }: AdminPageProps) {
  const supabase = await requireAdmin();
  const { done } = await searchParams;
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  const rows = data as ProjectRow[];
  const live = rows.filter((r) => r.published).length;

  return (
    <main className="wrap py-7 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl">Projects</h1>
          <p className="mt-1 text-muted">
            {live} live, {rows.length - live} hidden
          </p>
        </div>
        <Link href="/admin/projects/new" className="btn btn-ember">
          Add project
        </Link>
      </div>

      {done && notices[done] && (
        <p
          role="status"
          className="mt-5 rounded-lg bg-[#12784a] px-4 py-3 font-medium text-white"
        >
          {notices[done]}
        </p>
      )}

      {rows.length === 0 ? (
        <div className="mt-6 rounded-xl bg-white px-6 py-14 text-center">
          <h2 className="text-xl">No projects yet</h2>
          <p className="mt-2 text-muted">
            Add your first project and it will show on the website.
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3">
          {rows.map((row) => (
            <li
              key={row.id}
              className="grid grid-cols-[5.5rem_1fr] items-start gap-x-4 gap-y-3 rounded-xl bg-white p-3 sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:pr-5"
            >
              <div className="relative aspect-[8/5] overflow-hidden rounded-md bg-ash">
                {row.gallery[0] ? (
                  <Image
                    src={row.gallery[0].src}
                    alt=""
                    fill
                    sizes="8rem"
                    className="object-cover"
                  />
                ) : (
                  <PlotPlan sizes={row.sizes} />
                )}
              </div>
              <div>
                <h2 className="text-lg leading-snug tracking-normal">
                  <Link
                    href={`/admin/projects/${row.id}`}
                    className="hover:underline"
                  >
                    {row.name}
                  </Link>
                </h2>
                <p className="mt-0.5 text-sm text-muted">
                  {formatPkr(row.price_from)},{" "}
                  {statusLabel[row.status].toLowerCase()}
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {row.published ? (
                    <span className="text-[#12784a]">Live</span>
                  ) : (
                    <span className="text-ember">Hidden</span>
                  )}
                  {row.featured && (
                    <span className="font-normal text-muted">
                      , on home page
                    </span>
                  )}
                </p>
              </div>
              <ProjectActions
                id={row.id}
                name={row.name}
                published={row.published}
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
