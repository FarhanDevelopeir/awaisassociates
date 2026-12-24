"use client";

import { useSearchParams } from "next/navigation";
import { budgets, statusLabel } from "@/lib/projects";
import type { Project, ProjectStatus } from "@/lib/types";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const statuses = Object.keys(statusLabel) as ProjectStatus[];

/** Filters live in the URL, so a filtered list can be shared or reopened. */
export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const params = useSearchParams();
  const max = budgets.find((b) => String(b.value) === params.get("budget"));
  const status = statuses.find((s) => s === params.get("status"));
  const sort = params.get("sort") === "high" ? "high" : "low";

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    window.history.replaceState(null, "", query ? `?${query}` : "/projects");
  };

  return (
    <ProjectList
      projects={projects}
      budget={max?.value}
      status={status}
      sort={sort}
      onChange={update}
    />
  );
}

type ProjectListProps = {
  projects: Project[];
  budget?: number;
  status?: ProjectStatus;
  sort?: "low" | "high";
  onChange?: (key: string, value: string) => void;
};

export function ProjectList({
  projects,
  budget,
  status,
  sort = "low",
  onChange,
}: ProjectListProps) {
  const results = projects
    .filter((p) => !budget || (p.priceFrom > 0 && p.priceFrom <= budget))
    .filter((p) => !status || p.status === status)
    .sort((a, b) => {
      // Projects without a price go last in either order.
      if (!a.priceFrom || !b.priceFrom)
        return Number(!a.priceFrom) - Number(!b.priceFrom);
      return sort === "low"
        ? a.priceFrom - b.priceFrom
        : b.priceFrom - a.priceFrom;
    });
  const budgetLabel = budgets.find((b) => b.value === budget)?.label;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 rounded-lg bg-ash p-3.5 sm:grid-cols-3 sm:gap-4 sm:p-5">
        <label className="text-sm font-semibold">
          Budget
          <select
            className="field mt-1.5 font-normal"
            value={budget ?? ""}
            onChange={(e) => onChange?.("budget", e.target.value)}
          >
            <option value="">Any budget</option>
            {budgets.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Stage
          <select
            className="field mt-1.5 font-normal"
            value={status ?? ""}
            onChange={(e) => onChange?.("status", e.target.value)}
          >
            <option value="">Any stage</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {statusLabel[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="col-span-2 text-sm font-semibold sm:col-span-1">
          Sort by
          <select
            className="field mt-1.5 font-normal"
            value={sort}
            onChange={(e) => onChange?.("sort", e.target.value)}
          >
            <option value="low">Lowest price first</option>
            <option value="high">Highest price first</option>
          </select>
        </label>
      </div>

      <p className="mt-6 text-muted" aria-live="polite">
        {results.length} {results.length === 1 ? "project" : "projects"}
      </p>

      {results.length > 0 ? (
        <ul className="mt-5 grid gap-x-7 gap-y-9 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
          {results.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-lg bg-ash px-6 py-12 text-center">
          <h2 className="text-2xl">Nothing listed matches those filters</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Resale plots and files often don&apos;t reach the website. Send your
            budget and Awais will tell you what is available.
          </p>
          <WhatsAppButton
            className="btn-ink mt-6"
            message={`Hi Awais Associates, I'm looking for property in Islamabad. Budget: ${budgetLabel ?? "flexible"}. Stage: ${status ? statusLabel[status] : "any"}. What is available?`}
          >
            Ask on WhatsApp
          </WhatsAppButton>
        </div>
      )}
    </>
  );
}
