"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { navItems } from "@/lib/nav";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className="sticky top-0 z-40 bg-ink text-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-15 items-center lg:h-18 justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="rounded">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className="border-b-2 border-transparent py-2 font-medium text-on-ink transition-colors hover:text-white aria-[current]:border-ember aria-[current]:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={PHONE_HREF}
            className="hidden font-medium hover:underline xl:block"
          >
            {PHONE_DISPLAY}
          </a>
          <WhatsAppButton message="Hi Awais Associates, I'd like to discuss property options in Islamabad.">
            WhatsApp
          </WhatsAppButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-3 flex min-h-12 items-center gap-2 rounded px-3 font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
          <svg
            viewBox="0 0 20 20"
            className="size-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={open ? "M4 4l12 12M16 4 4 16" : "M2 6h16M2 14h16"} />
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          data-lenis-prevent
          className="menu-in wrap absolute inset-x-0 top-full border-t border-white/15 max-h-[calc(100dvh-3.75rem)] overflow-y-auto bg-ink pb-24 pt-1 shadow-xl lg:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className="block border-b border-white/15 py-3.5 text-xl font-semibold aria-[current]:text-ember"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
