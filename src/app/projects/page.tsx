import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@/lib/projects";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  ProjectBrowser,
  ProjectList,
} from "@/components/projects/ProjectBrowser";

export const metadata: Metadata = {
  title: "Projects in Islamabad | Awais Associates",
  description:
    "Compare starting prices, plot sizes and payment plans in DHA, Bahria Town, Gulberg, Capital Smart City, Faisal Town and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects in Islamabad"
        intro={`Compare starting prices, plot sizes and payment plans across ${projects.length} societies. Prices are indicative, so confirm the current rate with Awais.`}
      />
      <section className="wrap pb-14 pt-5 sm:pb-24 sm:pt-10">
        <Suspense fallback={<ProjectList />}>
          <ProjectBrowser />
        </Suspense>
      </section>
    </>
  );
}
