import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { Logo } from "@/components/layout/Logo";

export function AdminHeader() {
  return (
    <header className="bg-ink text-white">
      <div className="wrap flex min-h-15 flex-wrap items-center justify-between gap-x-6 py-2">
        <Link href="/admin" aria-label="Awais Associates admin, all projects">
          <Logo />
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium">
          <a href="/" target="_blank" className="py-3 hover:underline">
            View website
          </a>
          <form action={signOut}>
            <button type="submit" className="py-3 hover:underline">
              Log out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export function AdminLoading() {
  return (
    <p className="wrap py-16 text-muted" role="status">
      Loading…
    </p>
  );
}
