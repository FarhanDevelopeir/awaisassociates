import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/layout/Logo";
import { isSupabaseReady } from "@/lib/supabase/config";

type LoginPageProps = { searchParams: Promise<{ error?: string }> };

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-ink px-4 py-10">
      <div className="w-full max-w-sm">
        <Logo />
        <div className="mt-8 rounded-xl bg-white p-6">
          <h1 className="text-2xl">Admin login</h1>
          <div className="mt-5">
            {isSupabaseReady ? (
              <Suspense fallback={<LoginForm />}>
                <LoginWithNotice searchParams={searchParams} />
              </Suspense>
            ) : (
              <p className="text-muted">
                The admin panel isn&apos;t connected to Supabase yet. Follow the
                steps in supabase/README.md.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

async function LoginWithNotice({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  return (
    <LoginForm
      notice={
        error === "not-admin"
          ? "This account can't manage the website."
          : undefined
      }
    />
  );
}
