import {
  Building2,
  PenLine,
  LineChart,
  GraduationCap,
  ShieldCheck,
  Target,
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Build an AI-native marketing org",
    body: "Design roles, workflows, and decision rights so your team ships faster with AI — without losing craft, accountability, or brand.",
  },
  {
    icon: PenLine,
    title: "Rethink the content engine",
    body: "Move from volume to a defensible content system built on point of view, proprietary data, and human editorial judgment.",
  },
  {
    icon: LineChart,
    title: "AI-driven analytics & attribution",
    body: "Replace broken dashboards with the signals that actually predict revenue in a zero-click, privacy-first, AI-answer world.",
  },
  {
    icon: GraduationCap,
    title: "Upskill your team for AI",
    body: "A practical framework for building AI fluency across the org — what to train, what to hire, and what to leave to the machines.",
  },
  {
    icon: ShieldCheck,
    title: "Governance & brand safety",
    body: "Put guardrails, review, and policy in place so AI accelerates output without exposing you to legal, factual, or reputational risk.",
  },
  {
    icon: Target,
    title: "Measure ROI in the post-AI funnel",
    body: "Connect AI-era activity to pipeline and revenue with a measurement model your CFO and board will actually trust.",
  },
];

export default function WhatYouLearn() {
  return (
    <section id="learn" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            What You&apos;ll Learn
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            A practical operating system for leading marketing in the AI era
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Not hype, not fear. A clear-eyed playbook you can put to work on
            Monday.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">
                  {feature.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600">
                  {feature.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
