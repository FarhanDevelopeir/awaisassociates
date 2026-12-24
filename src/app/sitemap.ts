import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects-data";

const BASE_URL = "https://awaisassociates.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/` },
    { url: `${BASE_URL}/projects` },
    { url: `${BASE_URL}/services` },
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/contact` },
    { url: `${BASE_URL}/societies/cda-sectors` },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
  }));

  return [...staticRoutes, ...projectRoutes];
}

