import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";
import { capitalise, formatPkr, statusLabel } from "@/lib/projects";
import { PlotPlan } from "@/components/projects/PlotPlan";

type ProjectCardProps = {
  project: Project;
  large?: boolean;
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({
  project,
  large = false,
  headingLevel: Heading = "h3",
}: ProjectCardProps) {
  const photo = project.gallery[0];

  return (
    <article className="group relative flex h-full flex-col">
      <div
        className={`relative overflow-hidden rounded-lg bg-ash ${large ? "aspect-[16/10]" : "aspect-[8/5]"}`}
      >
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={
              large
                ? "(min-width: 768px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <PlotPlan sizes={project.sizes} />
        )}
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <p className="whitespace-nowrap text-lg font-bold">
            {project.priceFrom ? "From " : ""}
            {formatPkr(project.priceFrom)}
          </p>
          <p className="shrink-0 text-sm text-muted">
            {statusLabel[project.status]}
          </p>
        </div>
        <Heading className={`mt-1 ${large ? "text-2xl" : "text-xl"}`}>
          <Link
            href={`/projects/${project.slug}`}
            className="decoration-ember decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {project.name}
          </Link>
        </Heading>
        <p className="mt-2 text-muted">{project.location}</p>
        <p className="mt-1 text-muted">{capitalise(project.sizes.join(", "))}</p>
      </div>
    </article>
  );
}
