"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState(signIn, null);
  const message = state?.error ?? notice;

  return (
    <form action={action} className="grid gap-4">
      <label className="text-sm font-semibold">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          className="field mt-1.5 font-normal"
        />
      </label>
      <label className="text-sm font-semibold">
        Password
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="field mt-1.5 font-normal"
        />
      </label>
      <p role="alert" className="text-sm font-medium text-red-700 empty:hidden">
        {message}
      </p>
      <button type="submit" disabled={pending} className="btn btn-ember">
        {pending ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
