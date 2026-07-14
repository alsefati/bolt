"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

type Props = {
  /** Visual variant: "dark" for the hero, "light" for the closing CTA */
  variant?: "dark" | "light";
  id?: string;
};

export default function WaitlistForm({ variant = "dark", id }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || status === "loading") return;

    setStatus("loading");

    // TODO: wire to email provider (ConvertKit/Mailchimp/etc.)
    // For now this is front-end only — log the captured email and show success.
    console.log("Waitlist signup:", email);

    // Simulate a tiny async delay so the UI transition feels intentional.
    await new Promise((resolve) => setTimeout(resolve, 500));

    setStatus("success");
  }

  const isLight = variant === "light";

  if (status === "success") {
    return (
      <div
        className={`flex items-center gap-3 rounded-xl border px-5 py-4 ${
          isLight
            ? "border-brand-200 bg-brand-50 text-brand-800"
            : "border-white/15 bg-white/10 text-white"
        }`}
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
            isLight ? "bg-brand-600 text-white" : "bg-gold-400 text-ink-900"
          }`}
        >
          <Check className="h-5 w-5" strokeWidth={2.5} />
        </span>
        <div>
          <p className="font-semibold">You&apos;re on the list.</p>
          <p className={`text-sm ${isLight ? "text-brand-700" : "text-white/70"}`}>
            We&apos;ll email you the moment the book launches.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-3 sm:flex-row"
      noValidate
    >
      <label htmlFor={`${id ?? "waitlist"}-email`} className="sr-only">
        Email address
      </label>
      <input
        id={`${id ?? "waitlist"}-email`}
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        autoComplete="email"
        className={`w-full flex-1 rounded-xl border px-4 py-3.5 text-base outline-none transition focus:ring-4 ${
          isLight
            ? "border-slate-300 bg-white text-ink-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-brand-500/20"
            : "border-white/15 bg-white/10 text-white placeholder:text-white/50 focus:border-brand-400 focus:ring-brand-500/30"
        }`}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Joining…
          </>
        ) : (
          "Join the waitlist"
        )}
      </button>
    </form>
  );
}
