import { Suspense, type ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBar } from "@/components/layout/MobileBar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { getProjects } from "@/lib/projects-data";

/** Header, footer and contact buttons for every public page. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const projects = await getProjects();

  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4.25rem+env(safe-area-inset-bottom))] md:pb-0">
      <a
        href="#main"
        className="btn btn-ember sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-5"
      >
        Skip to content
      </a>
      {/* These read the current address, which isn't known in advance on the
          page of a project added after the last deploy. */}
      <Suspense fallback={<div className="h-15 bg-ink lg:h-18" />}>
        <SmoothScroll />
        <Header />
      </Suspense>
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFab />
      <Suspense>
        <MobileBar
          projects={projects.map(({ slug, name }) => ({ slug, name }))}
        />
      </Suspense>
    </div>
  );
}
