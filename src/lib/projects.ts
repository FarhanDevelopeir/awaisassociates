import projectsData from "@/data/projects.json";
import type { Project, ProjectStatus, ProjectType } from "@/lib/types";

export const projects = projectsData as Project[];

export const statusLabel: Record<ProjectStatus, string> = {
  ready: "Ready",
  "under-construction": "Under development",
  "booking-open": "Booking open",
};

export const typeLabel: Record<ProjectType, string> = {
  residential: "Residential",
  commercial: "Commercial",
  mixed: "Residential and commercial",
};

export const budgets = [
  { value: 5_000_000, label: "Up to 50 lakh" },
  { value: 10_000_000, label: "Up to 1 crore" },
  { value: 15_000_000, label: "Up to 1.5 crore" },
  { value: 30_000_000, label: "Up to 3 crore" },
];

const trim = (n: number) => String(Number(n.toFixed(2)));

/** Formats rupees the way buyers in Pakistan quote them: lakh and crore. */
export function formatPkr(value: number) {
  if (!value) return "Price on request";
  return value >= 10_000_000
    ? `PKR ${trim(value / 10_000_000)} crore`
    : `PKR ${trim(value / 100_000)} lakh`;
}

/** "10 marla" -> 10, "1 kanal" -> 20. Returns null for sizes such as "villas". */
export function toMarla(size: string) {
  const match = size.match(/^([\d.]+)\s*(marla|kanal)$/i);
  if (!match) return null;
  return Number(match[1]) * (match[2].toLowerCase() === "kanal" ? 20 : 1);
}

export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
