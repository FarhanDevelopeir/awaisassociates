"use client";

import { useId, useState } from "react";

type ListInputProps = {
  label: string;
  hint?: string;
  values: string[];
  suggestions?: string[];
  placeholder: string;
  onChange: (values: string[]) => void;
};

/** A list the admin builds by tapping suggestions or typing their own. */
export function ListInput({
  label,
  hint,
  values,
  suggestions = [],
  placeholder,
  onChange,
}: ListInputProps) {
  const id = useId();
  const [draft, setDraft] = useState("");
  const unused = suggestions.filter((s) => !values.includes(s));

  const add = (value: string) => {
    const clean = value.trim();
    if (clean && !values.includes(clean)) onChange([...values, clean]);
    setDraft("");
  };

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {hint && <p className="text-sm text-muted">{hint}</p>}
      {values.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-2">
          {values.map((value) => (
            <li key={value}>
              <button
                type="button"
                onClick={() => onChange(values.filter((v) => v !== value))}
                aria-label={`Remove ${value}`}
                className="flex min-h-11 items-center gap-2 rounded-lg bg-ink px-3 text-left text-sm font-medium text-white"
              >
                {value}
                <span aria-hidden="true" className="text-lg leading-none">
                  ×
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-2 flex gap-2">
        <input
          id={id}
          value={draft}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            add(draft);
          }}
          onBlur={() => add(draft)}
          className="field"
        />
        <button
          type="button"
          onClick={() => add(draft)}
          className="btn btn-line"
        >
          Add
        </button>
      </div>
      {unused.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {unused.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => add(s)}
              className="min-h-11 rounded-lg border border-line px-3 text-sm font-medium hover:bg-ash"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
