"use client";

import { useState, type FormEvent } from "react";
import { budgets } from "@/lib/projects";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

const label = "block text-sm font-semibold";

/** Turns the answers into a ready-to-send WhatsApp message. */
export function EnquiryForm() {
  const [link, setLink] = useState<string | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const lines = [
      `Hi Awais Associates, my name is ${get("name")}.`,
      `I want to: ${get("goal")}`,
      get("area") && `Area: ${get("area")}`,
      get("budget") && `Budget: ${get("budget")}`,
      get("message") && `Details: ${get("message")}`,
    ];
    const url = waLink(lines.filter(Boolean).join("\n"));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className={label}>
        Your name
        <input name="name" required autoComplete="name" className="field mt-1.5 font-normal" />
      </label>
      <label className={label}>
        I want to
        <select name="goal" className="field mt-1.5 font-normal">
          <option>Buy a home or plot</option>
          <option>Sell my property</option>
          <option>Invest</option>
          <option>Get a file checked</option>
        </select>
      </label>
      <label className={label}>
        Society or sector
        <input name="area" placeholder="DHA, Bahria, G-13, not sure yet" className="field mt-1.5 font-normal" />
      </label>
      <label className={label}>
        Budget
        <select name="budget" className="field mt-1.5 font-normal">
          <option value="">Not decided</option>
          {budgets.map((b) => (
            <option key={b.value}>{b.label}</option>
          ))}
          <option>Above 3 crore</option>
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Anything else (optional)
        <textarea
          name="message"
          rows={4}
          placeholder="Plot size, timeline, living or investment"
          className="field mt-1.5 font-normal"
        />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-ink w-full sm:w-auto">
          <WhatsAppIcon />
          Continue on WhatsApp
        </button>
        <p className="mt-3 text-sm text-muted" aria-live="polite">
          {link ? (
            <>
              WhatsApp should now be open with your message. If it isn&apos;t,{" "}
              <a href={link} target="_blank" rel="noopener noreferrer" className="link text-text">
                open it here
              </a>
              .
            </>
          ) : (
            "This opens WhatsApp with your message written. Nothing is sent until you press send."
          )}
        </p>
      </div>
    </form>
  );
}
