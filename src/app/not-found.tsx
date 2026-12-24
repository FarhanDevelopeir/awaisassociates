import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="wrap py-28 sm:py-40">
        <h1 className="h1">This page isn&apos;t here</h1>
        <p className="mt-4 text-lg text-muted">
          The link may be old, or the listing may have been removed.
        </p>
        <Link href="/projects" className="btn btn-ink mt-8">
          See current projects
        </Link>
      </section>
    </SiteShell>
  );
}
