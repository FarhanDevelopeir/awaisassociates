import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { capitalise, formatPkr, statusLabel, typeLabel } from "@/lib/projects";
import { getProjects } from "@/lib/projects-data";
import { PHONE_HREF } from "@/lib/whatsapp";
import { PlotPlan } from "@/components/projects/PlotPlan";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CheckIcon, PhoneIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  // Next.js needs at least one entry, even before the first project exists.
  if (projects.length === 0) return [{ slug: "none" }];
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found | Awais Associates" };
  return {
    title: `${project.name} | Awais Associates`,
    description: `${project.name}, ${project.location}. ${project.priceFrom ? `From ${formatPkr(project.priceFrom)}` : "Price on request"}.`,
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[90vh]" aria-busy="true" />}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}

async function ProjectDetails({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const photo = project.gallery[0];
  const similar = projects
    .filter((p) => p.slug !== project.slug)
    .sort(
      (a, b) =>
        Math.abs(a.priceFrom - project.priceFrom) -
        Math.abs(b.priceFrom - project.priceFrom),
    )
    .slice(0, 3);
  const plan = [
    { label: "Down payment", value: project.paymentPlan.downPayment },
    { label: "Installments", value: project.paymentPlan.installments },
    { label: "Possession", value: project.paymentPlan.possession },
  ].filter((row) => row.value);
  const details = [
    { label: "Developer", value: project.developer },
    { label: "Type", value: typeLabel[project.type] },
    { label: "Stage", value: statusLabel[project.status] },
    { label: "Sizes", value: capitalise(project.sizes.join(", ")) },
  ].filter((row) => row.value);

  return (
    <>
      <div className="wrap pb-14 pt-2 sm:pb-20 sm:pt-8">
        <Link
          href="/projects"
          className="inline-block py-2.5 font-medium text-muted hover:text-text hover:underline"
        >
          ← All projects
        </Link>
        <h1 className="h1 mt-1 max-w-4xl sm:mt-4">{project.name}</h1>
        <p className="mt-3 text-lg text-muted">{project.location}</p>

        <div className="mt-5 grid items-start gap-6 sm:mt-8 lg:grid-cols-[1fr_22rem] lg:gap-x-14 lg:gap-y-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-ash">
            {photo ? (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            ) : (
              <PlotPlan sizes={project.sizes} />
            )}
          </div>

          <aside className="rounded-xl bg-ink p-5 sm:p-6 text-white lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <p className="text-on-ink">
              {project.priceFrom ? "Starting from" : "Price"}
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight">
              {formatPkr(project.priceFrom)}
            </p>
            <p className="mt-1 text-sm text-on-ink">
              Indicative. Ask for today&apos;s rate.
            </p>
            <dl className="mt-5 border-t border-white/20">
              {details.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[6rem_1fr] gap-3 border-b border-white/20 py-3"
                >
                  <dt className="text-on-ink">{row.label}</dt>
                  <dd className="font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 grid gap-3">
              <WhatsAppButton
                message={`Hi Awais Associates, I am interested in ${project.name}. Please share the latest prices and payment plan.`}
              >
                Ask for current price
              </WhatsAppButton>
              <a href={PHONE_HREF} className="btn btn-line">
                <PhoneIcon />
                Call Awais
              </a>
            </div>
          </aside>

          <div className="min-w-0 lg:col-start-1">
            {project.highlights.length > 0 && (
              <div>
                {" "}
                <h2 className="text-2xl sm:text-3xl">Why consider it</h2>
                <ul className="mt-5 grid gap-3 text-lg">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckIcon className="mt-1 size-5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {plan.length > 0 && (
              <div>
                {" "}
                <h2 className="mt-10 text-2xl sm:mt-12 sm:text-3xl">
                  Payment plan
                </h2>
                <dl className="mt-5 grid gap-6 rounded-lg bg-ash p-6 sm:grid-cols-3">
                  {plan.map((row) => (
                    <div key={row.label}>
                      <dt className="text-muted">{row.label}</dt>
                      <dd className="mt-1 text-lg font-semibold leading-snug">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-sm text-muted">
                  Plans vary by unit, category and booking date.
                </p>
              </div>
            )}

            {project.amenities.length > 0 && (
              <div>
                <h2 className="mt-10 text-2xl sm:mt-12 sm:text-3xl">
                  In the community
                </h2>
                <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
                  {project.amenities.map((a) => (
                    <li key={a} className="border-t border-line py-3.5">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="section bg-ash">
          <div className="wrap">
            <h2 className="h2">Others at a similar price</h2>
            <Reveal
              stagger
              className="swipe mt-7 sm:mt-9 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3"
            >
              {similar.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
