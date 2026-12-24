import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import servicesData from "@/data/services.json";
import testimonialsData from "@/data/testimonials.json";
import type { Service, Testimonial } from "@/lib/types";
import { budgets, statusLabel } from "@/lib/projects";
import { getProjects } from "@/lib/projects-data";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactBand } from "@/components/layout/ContactBand";
import { PurchaseSteps } from "@/components/home/PurchaseSteps";
import { CheckIcon } from "@/components/ui/icons";
import { CountUp } from "@/components/ui/CountUp";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "Awais Associates | Islamabad Real Estate",
  description:
    "Homes, plots and files in DHA, Bahria Town, Gulberg, Capital Smart City and CDA sectors, with documents checked before you pay. Talk to Awais on WhatsApp.",
};

const services = servicesData as Service[];
const testimonials = testimonialsData as Testimonial[];
const verification = services.find((s) => s.id === "verification");

const facts = [
  { value: "5+ years", label: "focused on Islamabad property" },
  { value: "50+", label: "families guided through a sale or purchase" },
  { value: "10+", label: "societies and sectors covered" },
];

const steps = [
  {
    title: "Tell us your budget",
    text: "Share your budget, preferred areas and timeline on WhatsApp.",
  },
  {
    title: "Get a shortlist",
    text: "Two or three options that fit, with the pros and cons of each.",
  },
  {
    title: "Visit the site",
    text: "See them in person, or by photo and video if you live abroad.",
  },
  {
    title: "Check the papers",
    text: "Ownership, approvals and dues are checked before token or bayana.",
  },
  {
    title: "Complete the transfer",
    text: "Awais stays with you through payment and the transfer office.",
  },
];

export default async function Home() {
  const projects = await getProjects();
  const picks = projects.some((p) => p.featured)
    ? projects.filter((p) => p.featured)
    : projects;
  const featured = [...picks].sort(
    (a, b) => Number(b.gallery.length > 0) - Number(a.gallery.length > 0),
  );

  return (
    <>
      <section className="relative isolate bg-ink text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden max-sm:bottom-32">
          <Parallax
            from={0}
            to={14}
            start="top top"
            className="absolute inset-0"
          >
            <Image
              src="/photos/margalla-hills.jpg"
              alt="Faisal Mosque and the rooftops of Islamabad below the Margalla Hills"
              fill
              preload
              sizes="100vw"
              className="hero-photo object-cover object-[50%_85%]"
            />
          </Parallax>
          <div className="absolute inset-0 bg-linear-to-b from-ink/75 via-ink/45 to-ink/10" />
        </div>
        <div className="wrap flex min-h-[min(34rem,calc(100svh-8.25rem))] sm:min-h-[min(46rem,calc(100svh-4.5rem))] flex-col justify-between gap-14 pb-5 pt-7 sm:gap-16 sm:pb-12 sm:pt-20">
          <div>
            <h1 className="h1 rise max-w-3xl">
              Buy in Islamabad with the paperwork checked first
            </h1>
            <p className="rise rise-2 mt-3 max-w-xl sm:mt-5 sm:text-xl">
              Awais helps you find homes, plots and files in DHA, Bahria Town,
              Gulberg, Capital Smart City and the CDA sectors.
            </p>
          </div>

          <form
            action="/projects"
            className="rise rise-3 grid grid-cols-2 gap-x-3 gap-y-3 rounded-xl bg-white p-3.5 text-text shadow-2xl sm:max-w-[30rem] sm:p-5"
          >
            <label className="text-sm font-semibold">
              Your budget
              <select name="budget" className="field mt-1.5 font-normal">
                <option value="">Any budget</option>
                {budgets.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-semibold">
              Project stage
              <select name="status" className="field mt-1.5 font-normal">
                <option value="">Any stage</option>
                {Object.entries(statusLabel).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="btn btn-ember col-span-2">
              Show projects
            </button>
          </form>
        </div>
      </section>

      <section className="section">
        <Reveal
          stagger
          className="wrap grid items-center gap-10 md:grid-cols-[5fr_7fr] lg:gap-20"
        >
          <Image
            src="/awais-portrait.jpg"
            alt="Awais of Awais Associates"
            width={768}
            height={1024}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-square w-full rounded-lg object-cover object-[50%_60%] md:aspect-[4/5]"
          />
          <div>
            <h2 className="h2">
              You deal with Awais, from first message to transfer
            </h2>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Buying here means choosing between dozens of societies, files and
              payment plans. Awais narrows it down to what suits your budget,
              tells you the risks as well as the upside, and checks the
              documents before you commit any money.
            </p>
            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-line pt-6 sm:gap-6 sm:pt-7">
              {facts.map((f) => (
                <div
                  key={f.value}
                  className="flex flex-col-reverse justify-end"
                >
                  <dt className="mt-1 text-sm leading-snug text-muted sm:text-base">
                    {f.label}
                  </dt>
                  <dd className="whitespace-nowrap text-2xl font-bold tracking-tight lg:text-3xl">
                    <CountUp value={f.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <WhatsAppButton
                className="btn-ink"
                message="Hi Awais, I'd like some advice about buying property in Islamabad."
              >
                Message Awais
              </WhatsAppButton>
              <Link href="/about" className="link">
                More about Awais
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section bg-ash">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 className="h2 max-w-xl">Projects Awais recommends right now</h2>
            <Link href="/projects" className="link">
              See all {projects.length}{" "}
              {projects.length === 1 ? "project" : "projects"}
            </Link>
          </div>
          <Reveal
            stagger
            className="swipe mt-7 sm:mt-10 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-6"
          >
            {featured.slice(0, 5).map((p, i) => (
              <div
                key={p.slug}
                className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <ProjectCard project={p} large={i < 2} />
              </div>
            ))}
          </Reveal>
          <p className="mt-7 text-sm text-muted sm:mt-10">
            Prices are indicative starting prices. Confirm the current rate
            before you decide.
          </p>
        </div>
      </section>

      <section className="section bg-ink text-white">
        <div className="wrap">
          <h2 className="h2 max-w-2xl">How a purchase works</h2>
          <PurchaseSteps steps={steps} highlight={3} />
          {verification && (
            <Reveal className="mt-14 grid gap-8 rounded-xl bg-ink-2 p-6 sm:p-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
              <div>
                <h3 className="text-2xl sm:text-3xl">
                  What gets checked before you pay
                </h3>
                <p className="mt-3 text-on-ink">
                  Already have a file or a deal in hand? Awais can check that
                  too.
                </p>
                <WhatsAppButton
                  className="btn-ember mt-6"
                  message="Hi Awais Associates, I want a property file checked before I pay."
                >
                  Get a file checked
                </WhatsAppButton>
              </div>
              <ul className="grid content-center gap-4 text-lg">
                {verification.bullets.map((b) => (
                  <li key={b} className="flex gap-3.5">
                    <CheckIcon className="mt-0.5 size-6 shrink-0 text-ember" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div>
            <h2 className="h2">Buying, selling, investing or building</h2>
            <Link href="/services" className="link mt-6 inline-block">
              What each service includes
            </Link>
          </div>
          <Reveal as="ul" stagger className="grid gap-x-10 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.id} className="border-t border-line">
                <Link
                  href={`/services#${s.id}`}
                  className="group block h-full py-4 sm:py-6"
                >
                  <h3 className="text-xl decoration-ember decoration-2 underline-offset-4 group-hover:underline">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-muted sm:mt-2">{s.short}</p>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="grid bg-ash lg:grid-cols-2">
        <div className="relative min-h-72 sm:min-h-96 lg:min-h-[34rem]">
          <Image
            src="/photos/centaurus-skyline.jpg"
            alt="The Centaurus towers above Islamabad's sectors, with Faisal Mosque behind"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-start justify-center px-[clamp(1.125rem,4vw,2.5rem)] py-14 lg:px-20">
          <h2 className="h2 max-w-lg">
            Prefer the city itself? Look at the CDA sectors
          </h2>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Ready houses and apartments in E-11, F-11, G-13, G-14 and I-8, close
            to schools, offices and markets.
          </p>
          <Link href="/societies/cda-sectors" className="btn btn-ink mt-7">
            Explore CDA sectors
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2">What clients say</h2>
          <Reveal
            stagger
            className="swipe mt-7 sm:mt-10 sm:grid-cols-3 sm:gap-8 lg:gap-14"
          >
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col border-t-2 border-ink pt-6"
              >
                <blockquote className="flex-1 text-lg">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-bold">{t.name}</span>
                  <span className="text-muted">
                    {t.role.replace(" – ", ", ")}
                  </span>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
