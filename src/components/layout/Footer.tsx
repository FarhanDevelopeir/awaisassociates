import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { navItems } from "@/lib/nav";
import { getProjects } from "@/lib/projects-data";
import { PHONE_DISPLAY, PHONE_HREF, waLink } from "@/lib/whatsapp";

const COPYRIGHT_YEAR = 2026;

export async function Footer() {
  const projects = await getProjects();

  return (
    <footer className="bg-ink text-on-ink">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:gap-10 sm:py-14 lg:grid-cols-[1.6fr_1fr_1.4fr_1.2fr]">
        <div className="text-white max-sm:order-first max-sm:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-on-ink">
            Property advice for Islamabad&apos;s societies and CDA sectors.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-semibold tracking-normal text-white">Pages</h2>
          <ul className="mt-1 lg:mt-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-2.5 lg:py-1 hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-semibold tracking-normal text-white">
            Societies
          </h2>
          <ul className="mt-1 lg:mt-3">
            {projects
              .filter((p) => p.featured)
              .slice(0, 6)
              .map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="block py-2.5 lg:py-1 hover:text-white hover:underline"
                  >
                    {p.society}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div className="max-sm:order-first max-sm:col-span-2">
          <h2 className="font-semibold tracking-normal text-white">
            Talk to Awais
          </h2>
          <a
            href={PHONE_HREF}
            className="mt-2 block py-2 text-lg lg:py-1 font-semibold text-white hover:underline"
          >
            {PHONE_DISPLAY}
          </a>
          <a
            href={waLink(
              "Hi Awais Associates, I'd like to discuss property options in Islamabad.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="block py-2.5 lg:py-1 hover:text-white hover:underline"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t items-center border-white/15 py-3 text-sm">
          <span>© {COPYRIGHT_YEAR} Awais Associates, Islamabad</span>
          <Link
            href="/credits"
            className="py-3 hover:text-white hover:underline"
          >
            Photo credits
          </Link>
        </div>
      </div>
    </footer>
  );
}
