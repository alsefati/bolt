const points = [
  {
    stat: "Demand gen",
    title: "The funnel got faster — and stranger",
    body: "Buyers self-serve with AI copilots before they ever reach your site. The classic MQL-to-pipeline motion no longer maps to how decisions actually get made.",
  },
  {
    stat: "Content",
    title: "Volume is free. Distinctiveness isn't.",
    body: "When anyone can generate a thousand articles overnight, the moat shifts to point of view, proprietary data, and brand. Your content engine needs a new operating model.",
  },
  {
    stat: "Analytics",
    title: "Attribution is being rewritten",
    body: "Zero-click search, AI answers, and privacy changes have gutted the old dashboards. Leaders need new signals — and the judgment to know which ones matter.",
  },
  {
    stat: "The org",
    title: "The CMO's mandate is expanding",
    body: "AI collapses the line between strategy and execution. The leaders who win will redesign teams, workflows, and governance — not just adopt another tool.",
  },
];

export default function TheShift() {
  return (
    <section id="the-shift" className="bg-ink-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            The Shift
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
            AI didn&apos;t just add a tool. It moved the ground under marketing.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Four forces are reshaping what marketing leadership demands. Ignore
            them and you manage decline. Master them and you compound advantage.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {points.map((point) => (
            <div
              key={point.stat}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-brand-500/40 hover:bg-white/[0.05]"
            >
              <p className="font-serif text-sm font-medium uppercase tracking-widest text-gold-400">
                {point.stat}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {point.title}
              </h3>
              <p className="mt-3 leading-relaxed text-white/60">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
