"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { deleteProject, setPublished } from "@/app/admin/actions";

type ProjectActionsProps = { id: string; name: string; published: boolean };

const button =
  "min-h-11 rounded-lg border border-line px-3.5 text-sm font-semibold hover:bg-ash disabled:opacity-50";

export function ProjectActions({ id, name, published }: ProjectActionsProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string>();

  const run = (action: () => Promise<{ error: string } | null>) =>
    startTransition(async () => {
      const result = await action();
      setError(result?.error);
    });

  return (
    <div className="max-sm:col-span-2">
      <div className="grid grid-cols-3 gap-2 sm:flex">
        <Link
          href={`/admin/projects/${id}`}
          className={`${button} inline-flex items-center justify-center`}
        >
          Edit
        </Link>
        <button
          type="button"
          disabled={pending}
          className={button}
          onClick={() => run(() => setPublished(id, !published))}
        >
          {published ? "Hide" : "Publish"}
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${button} text-red-700`}
          onClick={() => {
            if (
              window.confirm(
                `Delete "${name}" and its photos? This can't be undone.`,
              )
            )
              run(() => deleteProject(id));
          }}
        >
          Delete
        </button>
      </div>
      <p role="alert" className="mt-2 text-sm text-red-700 empty:hidden">
        {error}
      </p>
    </div>
  );
}
